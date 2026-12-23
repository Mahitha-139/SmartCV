
from flask import (
    Flask,
    render_template,
    request,
    jsonify,
    send_file
)

from playwright.sync_api import sync_playwright
from io import BytesIO


app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/editor")
def editor():
    return render_template("editor.html")


# =====================================
# PDF GENERATION ROUTE
# =====================================

@app.route("/generate-pdf", methods=["POST"])
def generate_pdf():

    try:
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({
                "error": "Invalid resume data."
            }), 400

        # Check incoming data size
        if len(request.get_data()) > 500_000:
            return jsonify({
                "error": "Resume data is too large."
            }), 413

        personal = data.get("personal", {})

        if not isinstance(personal, dict):
            return jsonify({
                "error": "Invalid personal information."
            }), 400

        # =================================
        # CLEAN PERSONAL INFORMATION
        # =================================

        clean_data = {
            "personal": {
                "name": str(personal.get("name", ""))[:150],
                "job_title": str(personal.get("job_title", ""))[:150],
                "email": str(personal.get("email", ""))[:200],
                "phone": str(personal.get("phone", ""))[:50],
                "location": str(personal.get("location", ""))[:150],
                "linkedin": str(personal.get("linkedin", ""))[:300],
                "github": str(personal.get("github", ""))[:300],
                "portfolio": str(personal.get("portfolio", ""))[:300]
            },
            "summary": str(data.get("summary", ""))[:3000]
        }

        sections = [
            "education",
            "skills",
            "projects",
            "experience",
            "internships",
            "certifications",
            "achievements",
            "languages"
        ]

        for section in sections:

            items = data.get(section, [])

            if not isinstance(items, list) or len(items) > 30:
                return jsonify({
                    "error": "Invalid entries in " + section
                }), 400

            clean_data[section] = []

            for item in items:

                if not isinstance(item, dict):
                    continue

                clean_item = {}

                allowed_fields = [
                    "degree",
                    "institution",
                    "year",
                    "skill",
                    "title",
                    "description",
                    "role",
                    "company",
                    "duration",
                    "name",
                    "issuer",
                    "date",
                    "link",
                    "language",
                    "proficiency"
                ]

                for key, value in item.items():

                    if key in allowed_fields:
                        clean_item[key] = str(value)[:3000]

                clean_data[section].append(clean_item)

        # =================================
        # FIXED PROFESSIONAL TYPOGRAPHY
        # =================================

        # All resume sections use the same readable typography. The editor no
        # longer exposes per-section font, alignment, bold/italic or separator
        # controls, so preview and PDF remain visually consistent.
        allowed_fonts = [
            "Arial, sans-serif",
            "Times New Roman, Times, serif",
            "Georgia, serif",
            "Calibri, Carlito, sans-serif",
            "Verdana, sans-serif"
        ]
        requested_font = data.get("font_family", "Arial, sans-serif")
        selected_font = (
            requested_font if requested_font in allowed_fonts
            else "Arial, sans-serif"
        )

        default_style = {
            "fontFamily": selected_font,
            "headingSize": "17",
            "bodySize": "13",
            "bold": False,
            "italic": False,
            "alignment": "left",
            "separator": "solid"
        }

        allowed_sections = [
            "summary",
            "education",
            "skills",
            "projects",
            "experience",
            "internships",
            "certifications",
            "achievements",
            "languages"
        ]

        clean_styles = {
            section: dict(default_style)
            for section in allowed_sections
        }

        # =================================
        # VALIDATE SECTION ORDER
        # =================================

        allowed_order = [
            "summary",
            "education",
            "skills",
            "projects",
            "experience",
            "internships",
            "certifications",
            "achievements",
            "languages"
        ]

        requested_order = data.get(
            "section_order",
            allowed_order
        )

        if (
            not isinstance(requested_order, list)
            or len(requested_order) != len(set(requested_order))
            or not all(
                section in allowed_order
                for section in requested_order
            )
        ):
            requested_order = allowed_order

        # =================================
        # GENERATE PDF USING PLAYWRIGHT
        # =================================

        requested_template = data.get("template", "classic")
        allowed_templates = ["classic", "modern", "creative", "ats"]
        selected_template = (
            requested_template
            if requested_template in allowed_templates
            else "classic"
        )

        html = render_template(
            "resume_pdf.html",
            data=clean_data,
            styles=clean_styles,
            section_order=requested_order,
            selected_template=selected_template,
            selected_font=selected_font
        )

        with sync_playwright() as playwright:

            browser = playwright.chromium.launch()

            page = browser.new_page()

            page.set_content(
                html,
                wait_until="networkidle"
            )

            pdf_bytes = page.pdf(
                format="A4",
                print_background=True
            )

            browser.close()

        return send_file(
            BytesIO(pdf_bytes),
            mimetype="application/pdf",
            as_attachment=True,
            download_name="SmartCV_Resume.pdf"
        )

    except Exception:

        app.logger.exception("PDF generation failed")

        return jsonify({
            "error": "PDF generation failed. Please check the server configuration."
        }), 500


if __name__ == "__main__":
    app.run(debug=True)