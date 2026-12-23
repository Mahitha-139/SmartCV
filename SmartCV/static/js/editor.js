// ========================================
// 1. PERSONAL INFORMATION
// ========================================

const personalFields = [
    ["fullName", "previewName", "Your Name"],
    ["jobTitle", "previewJobTitle", "Your Professional Title"],
    ["email", "previewEmail", "your@email.com"],
    ["phone", "previewPhone", "Phone Number"],
    ["location", "previewLocation", "Your Location"],
    ["linkedin", "previewLinkedIn", "LinkedIn"],
    ["github", "previewGitHub", "GitHub"],
    ["portfolio", "previewPortfolio", "Portfolio"]
];

personalFields.forEach(function (field) {
    const input = document.getElementById(field[0]);
    const preview = document.getElementById(field[1]);
    const placeholder = field[2];

    input.addEventListener("input", function () {
        preview.textContent = input.value.trim() || placeholder;
    });
});

document.getElementById("summary").addEventListener("input", function () {
    document.getElementById("previewSummary").textContent =
        this.value.trim() || "Your professional summary will appear here.";
});


// ========================================
// 2. SECTION CONFIGURATION
// ========================================

const sectionConfig = {
    education: {
        container: "educationFields",
        preview: "previewEducation",
        fields: [
            {
                name: "degree", label: "Degree / Course",
                placeholder: "Example: B.Tech Computer Science"
            },
            {
                name: "institution", label: "Institution",
                placeholder: "College or University name"
            },
            {
                name: "year", label: "Year",
                placeholder: "Example: 2022 - 2026"
            }
        ]
    },

    skills: {
        container: "skillsFields",
        preview: "previewSkills",
        fields: [
            {
                name: "skill", label: "Skill",
                placeholder: "Example: Python"
            }
        ]
    },

    projects: {
        container: "projectsFields",
        preview: "previewProjects",
        fields: [
            {
                name: "title", label: "Project Name",
                placeholder: "Example: SmartCV Resume Builder"
            },
            {
                name: "description", label: "Project Description",
                placeholder: "Describe what you developed...", textarea: true
            }
        ]
    },

    experience: {
        container: "experienceFields",
        preview: "previewExperience",
        fields: [
            {
                name: "role", label: "Job Role",
                placeholder: "Example: Web Development Intern"
            },
            {
                name: "company", label: "Company",
                placeholder: "Company name"
            },
            {
                name: "duration", label: "Duration",
                placeholder: "Example: June 2025 - August 2025"
            },
            {
                name: "description", label: "Description",
                placeholder: "Describe your responsibilities...", textarea: true
            }
        ]
    },

    internships: {
        container: "internshipsFields",
        preview: "previewInternships",
        fields: [
            {
                name: "role", label: "Internship Role",
                placeholder: "Example: Python Development Intern"
            },
            {
                name: "company", label: "Company / Organization",
                placeholder: "Example: ABC Technologies"
            },
            {
                name: "duration", label: "Duration",
                placeholder: "Example: May 2026 - July 2026"
            },
            {
                name: "description", label: "Responsibilities / What You Learned",
                placeholder: "Describe your work, contributions and skills gained...",
                textarea: true
            }
        ]
    },

    certifications: {
        container: "certificationsFields",
        preview: "previewCertifications",
        fields: [
            {
                name: "name",
                label: "Certification Name",
                placeholder: "Example: Python Programming"
            },
            {
                name: "issuer",
                label: "Issuing Organization",
                placeholder: "Example: Coursera"
            },
            {
                name: "date",
                label: "Issue Date",
                placeholder: "Example: December 2026"
            },
            {
                name: "link",
                label: "Credential URL",
                placeholder: "https://example.com/certificate"
            }
        ]
    },

    achievements: {
        container: "achievementsFields",
        preview: "previewAchievements",
        fields: [
            {
                name: "title",
                label: "Achievement Title",
                placeholder: "Example: First Prize in Coding Competition"
            },
            {
                name: "date",
                label: "Date",
                placeholder: "Example: 2026"
            },
            {
                name: "description",
                label: "Description",
                placeholder: "Describe your achievement...",
                textarea: true
            }
        ]
    },

    languages: {
        container: "languagesFields",
        preview: "previewLanguages",
        fields: [
            {
                name: "language",
                label: "Language",
                placeholder: "Example: English"
            },
            {
                name: "proficiency",
                label: "Proficiency",
                placeholder: "Select proficiency",
                select: true,
                options: [
                    "Beginner",
                    "Intermediate",
                    "Fluent",
                    "Native"
                ]
            }
        ]
    }
};


// ========================================
// 3. CREATE A NEW ENTRY
// ========================================

function addEntry(sectionName) {

    const config = sectionConfig[sectionName];
    const container = document.getElementById(config.container);

    const card = document.createElement("div");
    card.className = "entry-card";

    config.fields.forEach(function (field) {

        const label = document.createElement("label");
        label.textContent = field.label;

        let input;

        if (field.textarea) {

            input = document.createElement("textarea");
            input.rows = 3;

        } else if (field.select) {

            input = document.createElement("select");

            const placeholderOption = document.createElement("option");
            placeholderOption.value = "";
            placeholderOption.textContent = field.placeholder;
            input.appendChild(placeholderOption);

            field.options.forEach(function (option) {
                const optionElement = document.createElement("option");
                optionElement.value = option;
                optionElement.textContent = option;
                input.appendChild(optionElement);
            });

        } else {

            input = document.createElement("input");
            input.type = "text";
        }

        input.placeholder = field.placeholder;
        input.dataset.field = field.name;

        card.appendChild(label);
        card.appendChild(input);
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-button";
    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", function () {
        card.remove();
        updateSectionPreview(sectionName);
    });

    card.appendChild(removeButton);
    container.appendChild(card);

    updateSectionPreview(sectionName);
}


// ========================================
// 4. ADD BUTTONS
// ========================================

document.querySelectorAll("[data-add]").forEach(function (button) {

    button.addEventListener("click", function () {
        const sectionName = button.dataset.add;
        addEntry(sectionName);
    });

});


// ========================================
// 5. UPDATE SECTION PREVIEW
// ========================================

function updateSectionPreview(sectionName) {

    const config = sectionConfig[sectionName];

    const container = document.getElementById(config.container);
    const preview = document.getElementById(config.preview);

    // Clear old preview content
    preview.replaceChildren();

    const cards = container.querySelectorAll(".entry-card");

    cards.forEach(function (card) {

        const values = {};

        card.querySelectorAll("[data-field]").forEach(function (input) {
            values[input.dataset.field] = input.value.trim();
        });

        const hasContent = Object.values(values).some(value => value);

        if (!hasContent) {
            return;
        }

        // Skills are displayed as a bullet list
        if (sectionName === "skills") {

            const list = document.createElement("ul");
            list.className = "preview-list";

            const item = document.createElement("li");
            item.textContent = values.skill || "";

            list.appendChild(item);
            preview.appendChild(list);

            return;
        }

        const entry = document.createElement("div");
        entry.className = "preview-entry";

        let heading = "";
        let details = "";

        if (sectionName === "education") {
            heading = values.degree;
            details = [values.institution, values.year]
                .filter(Boolean).join(" | ");
        }

        if (sectionName === "projects") {
            heading = values.title;
            details = values.description;
        }

        if (sectionName === "experience" || sectionName === "internships") {
            heading = values.role;
            details = [values.company, values.duration]
                .filter(Boolean).join(" | ");

            if (values.description) {
                details += (details ? "\n" : "") + values.description;
            }
        }

        if (sectionName === "certifications") {
            heading = values.name;
            details = [values.issuer, values.date, values.link]
                .filter(Boolean).join(" | ");
        }

        if (sectionName === "achievements") {
            heading = values.title;
            details = [values.date, values.description]
                .filter(Boolean).join(" | ");
        }

        if (sectionName === "languages") {
            heading = values.language;
            details = values.proficiency;
        }

        if (heading) {
            const strong = document.createElement("strong");
            strong.textContent = heading;
            entry.appendChild(strong);
        }

        if (details) {
            const paragraph = document.createElement("p");
            paragraph.textContent = details;
            entry.appendChild(paragraph);
        }

        preview.appendChild(entry);
    });
}


// ========================================
// 6. UPDATE WHEN USER TYPES
// ========================================

Object.keys(sectionConfig).forEach(function (sectionName) {

    const container = document.getElementById(
        sectionConfig[sectionName].container
    );

    container.addEventListener("input", function () {
        updateSectionPreview(sectionName);
    });

});


// ========================================
// 7. CREATE ONE EMPTY ENTRY PER SECTION
// ========================================

Object.keys(sectionConfig).forEach(function (sectionName) {
    addEntry(sectionName);
});
// ========================================
// TYPOGRAPHY: fixed professional resume styling
// ========================================

// ========================================
// STAGE 5: PDF DOWNLOAD
// ========================================


// 1. Collect personal information

function collectPersonalInformation() {

    return {
        name: document.getElementById("fullName").value,
        job_title: document.getElementById("jobTitle").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        location: document.getElementById("location").value,
        linkedin: document.getElementById("linkedin").value,
        github: document.getElementById("github").value,
        portfolio: document.getElementById("portfolio").value
    };

}


// 2. Collect dynamic section entries

function collectSectionEntries(sectionName) {

    const container = document.getElementById(
        sectionConfig[sectionName].container
    );

    const cards = container.querySelectorAll(".entry-card");

    const entries = [];

    cards.forEach(function (card) {

        const item = {};

        card.querySelectorAll("[data-field]").forEach(function (input) {

            item[input.dataset.field] = input.value.trim();

        });

        entries.push(item);

    });

    return entries;

}


// 3. Styling is now fixed and consistent across all resume sections.

function collectCustomizationSettings() {
    return {};
}


// 4. Prepare complete resume data

function collectResumeData() {

    return {
        personal: collectPersonalInformation(),

        summary: document.getElementById("summary").value,

        education: collectSectionEntries("education"),
        skills: collectSectionEntries("skills"),
        projects: collectSectionEntries("projects"),
        experience: collectSectionEntries("experience"),
        internships: collectSectionEntries("internships"),

        certifications: collectSectionEntries("certifications"),
        achievements: collectSectionEntries("achievements"),
        languages: collectSectionEntries("languages"),

        styles: collectCustomizationSettings(),

        template: document.getElementById("templateSelect").value,
        font_family: document.getElementById("fontFamilySelect").value,

        section_order: Array.from(
            document.querySelectorAll(
                "#resumeContent > .resume-section"
            )
        )
            .filter(section => section.dataset.visible !== "false")
            .map(section => section.dataset.section)
    };
}

// 5. Download PDF when button is clicked

document.getElementById("downloadPDF").addEventListener(
    "click",
    async function () {

        const button = this;

        const message = document.getElementById("downloadMessage");

        button.disabled = true;
        button.textContent = "Generating PDF...";

        message.textContent = "Please wait while your resume is generated.";
        message.style.color = "#3157d5";

        try {

            const resumeData = collectResumeData();

            const response = await fetch("/generate-pdf", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(resumeData)

            });


            if (!response.ok) {

                let errorMessage = "Unable to generate PDF.";

                try {
                    const result = await response.json();
                    errorMessage = result.error || errorMessage;
                } catch (error) {
                    // Keep the default error message.
                }

                throw new Error(errorMessage);

            }


            // Convert server response into a downloadable PDF

            const pdfBlob = await response.blob();

            const downloadUrl = URL.createObjectURL(pdfBlob);

            const downloadLink = document.createElement("a");

            downloadLink.href = downloadUrl;
            downloadLink.download = "SmartCV_Resume.pdf";

            document.body.appendChild(downloadLink);

            downloadLink.click();

            downloadLink.remove();

            URL.revokeObjectURL(downloadUrl);


            message.textContent = "Your resume PDF was generated successfully!";
            message.style.color = "#16834a";

        }

        catch (error) {

            console.error("PDF Error:", error);

            message.textContent = error.message;
            message.style.color = "#e74c3c";

        }

        finally {

            button.disabled = false;
            button.textContent = "Download Resume as PDF";

        }

    }
);

// ========================================
// STAGE 6: SECTION REORDERING
// ========================================

const reorderableSections = [
    { id: "summary", name: "Professional Summary" },
    { id: "education", name: "Education" },
    { id: "skills", name: "Skills" },
    { id: "projects", name: "Projects" },
    { id: "experience", name: "Work Experience" },
    { id: "internships", name: "Internships" },
    { id: "certifications", name: "Certifications" },
    { id: "achievements", name: "Achievements & Awards" },
    { id: "languages", name: "Languages" }
];

const reorderContainer = document.getElementById("reorderControls");

function updateReorderControls() {
    reorderContainer.replaceChildren();

    const sections = Array.from(
        document.querySelectorAll("#resumeContent > .resume-section")
    );

    sections.forEach(function (section, index) {
        const row = document.createElement("div");
        row.className = "reorder-row";

        const title = document.createElement("strong");
        const sectionInfo = reorderableSections.find(
            item => item.id === section.dataset.section
        );

        title.textContent = sectionInfo
            ? sectionInfo.name
            : section.dataset.section;

        const visibilityLabel = document.createElement("label");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = section.dataset.visible !== "false";

        visibilityLabel.appendChild(checkbox);
        visibilityLabel.append(" Show");

        checkbox.addEventListener("change", function () {
            section.dataset.visible = checkbox.checked ? "true" : "false";
            section.classList.toggle("section-hidden", !checkbox.checked);
        });

        const buttons = document.createElement("div");
        buttons.className = "reorder-buttons";

        const upButton = document.createElement("button");
        upButton.type = "button";
        upButton.textContent = "↑";
        upButton.disabled = index === 0;

        upButton.addEventListener("click", function () {
            const previous = section.previousElementSibling;
            if (previous) {
                section.parentElement.insertBefore(section, previous);
                updateReorderControls();
            }
        });

        const downButton = document.createElement("button");
        downButton.type = "button";
        downButton.textContent = "↓";
        downButton.disabled = index === sections.length - 1;

        downButton.addEventListener("click", function () {
            const next = section.nextElementSibling;
            if (next) {
                section.parentElement.insertBefore(next, section);
                updateReorderControls();
            }
        });

        buttons.append(upButton, downButton);
        row.append(title, visibilityLabel, buttons);
        reorderContainer.appendChild(row);
    });
}
updateReorderControls();

// ========================================
// STAGE 9: RESUME TEMPLATE SELECTION
// ========================================

const templateSelect = document.getElementById("templateSelect");
const resumePaper = document.getElementById("resumePaper");

function applyResumeTemplate(templateName) {
    const allowedTemplates = ["classic", "modern", "creative", "ats"];
    const safeTemplate = allowedTemplates.includes(templateName)
        ? templateName
        : "classic";

    resumePaper.classList.remove(
        "template-classic",
        "template-modern",
        "template-creative",
        "template-ats"
    );
    resumePaper.classList.add("template-" + safeTemplate);
    templateSelect.value = safeTemplate;
}

templateSelect.addEventListener("change", function () {
    applyResumeTemplate(templateSelect.value);
});

applyResumeTemplate(templateSelect.value || "classic");


// ========================================
// GLOBAL RESUME FONT SELECTION
// ========================================

const fontFamilySelect = document.getElementById("fontFamilySelect");

function applyResumeFont(fontFamily) {
    const allowedFonts = [
        "Arial, sans-serif",
        "Times New Roman, Times, serif",
        "Georgia, serif",
        "Calibri, Carlito, sans-serif",
        "Verdana, sans-serif"
    ];

    const selectedFont = allowedFonts.includes(fontFamily)
        ? fontFamily
        : "Arial, sans-serif";

    // Apply the selected family to the whole resume. The CSS inheritance rule
    // also covers preview content created later while the user edits sections.
    resumePaper.style.fontFamily = selectedFont;
    fontFamilySelect.value = selectedFont;
}

fontFamilySelect.addEventListener("change", function () {
    applyResumeFont(fontFamilySelect.value);
});

applyResumeFont(fontFamilySelect.value || "Arial, sans-serif");
