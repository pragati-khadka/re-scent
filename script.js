

// ========================================
// RE:SCENT - Survey Dashboard
// ========================================

let allRecords = [];

const summaryContainer = document.getElementById("summary-container");
const findingsContainer = document.getElementById("findings-container");

// Count how many records have a particular answer
function countAnswers(records, field, answer) {
    return records.filter(record => record[field] === answer).length;
}

// Calculate percentage
function getPercentage(value, total) {
    if (total === 0) return 0;
    return Math.round((value / total) * 100);
}

// ========================================
// LOAD SURVEY DATA
// ========================================

async function loadRecords() {
    try {
        const response = await fetch("./data.json");

        if (!response.ok) {
            throw new Error("Could not load data.json");
        }

        const dataRecords = await response.json();

        if (!Array.isArray(dataRecords)) {
            throw new Error("data.json must contain an array");
        }

        // Include records saved in this browser
        let savedRecords = [];

        try {
            savedRecords =
                JSON.parse(localStorage.getItem("addedRecords")) || [];

            if (!Array.isArray(savedRecords)) {
                savedRecords = [];
            }
        } catch {
            savedRecords = [];
        }

        allRecords = [...dataRecords, ...savedRecords];

        displaySummary(allRecords);
        displayCharts(allRecords);
        displayFindings(allRecords);

    } catch (error) {
        console.error("Error loading survey data:", error);

        if (summaryContainer) {
            summaryContainer.textContent =
                "Survey statistics could not be loaded. Please check data.json.";
        }

        if (findingsContainer) {
            findingsContainer.textContent =
                "Survey findings could not be loaded.";
        }
    }
}

// ========================================
// SURVEY OVERVIEW - SUMMARY CARDS
// ========================================

function displaySummary(records) {
    if (!summaryContainer) return;

    const total = records.length;

    const veryImportant = countAnswers(
        records,
        "authenticityImportance",
        "Very important"
    );

    const confident = countAnswers(
        records,
        "authenticityAwareness",
        "Yes, confidently"
    );

    const interested = countAnswers(
        records,
        "interestedInAuthenticityInfo",
        "Yes"
    );

    summaryContainer.innerHTML = `
        <div class="summary-card">
            <h3>Total Respondents</h3>
            <p>${total}</p>
            <span>Survey responses collected</span>
        </div>

        <div class="summary-card">
            <h3>Importance of Perfume Authenticity</h3>
            <p>${veryImportant} of ${total}</p>
            <span>${getPercentage(veryImportant, total)}% consider it very important</span>
        </div>

        <div class="summary-card">
            <h3>Confident in Identifying Genuine Perfumes</h3>
            <p>${confident} of ${total}</p>
            <span>${getPercentage(confident, total)}% identify genuine perfumes confidently</span>
        </div>

        <div class="summary-card">
            <h3>Interested in Learning</h3>
            <p>${interested} of ${total}</p>
            <span>${getPercentage(interested, total)}% want authenticity information</span>
        </div>
    `;
}

// ========================================
// CREATE BAR CHARTS
// ========================================

function createChart(records, field, title) {
    const counts = {};

    records.forEach(record => {
        const answer = record[field];

        if (answer !== undefined && answer !== null && answer !== "") {
            counts[answer] = (counts[answer] || 0) + 1;
        }
    });

    const entries = Object.entries(counts);

    const totalAnswered = entries.reduce(
        (sum, entry) => sum + entry[1],
        0
    );

    if (entries.length === 0) {
        return `
            <div class="chart-card">
                <h3>${title}</h3>
                <p>No data available.</p>
            </div>
        `;
    }

    const bars = entries.map(([answer, count]) => {
        const percentage = getPercentage(count, totalAnswered);

        return `
            <div class="bar-row">

                <div class="bar-label">
                    <span>${answer}</span>
                    <strong>${count}</strong>
                </div>

                <div class="bar-track">
                    <div
                        class="bar-fill"
                        style="width: ${percentage}%"
                    ></div>
                </div>

                <small>${percentage}%</small>

            </div>
        `;
    }).join("");

    return `
        <div class="chart-card">

            <h3>${title}</h3>

            ${bars}

        </div>
    `;
}

// ========================================
// DISPLAY SURVEY CHARTS
// ========================================

function displayCharts(records) {
    if (!findingsContainer) return;

    findingsContainer.innerHTML = `
        <div class="charts-grid">

            ${createChart(
                records,
                "authenticityImportance",
                "Importance of Perfume Authenticity"
            )}

            ${createChart(
                records,
                "authenticityAwareness",
                "Awareness of Authentic Perfumes"
            )}

            ${createChart(
                records,
                "interestedInAuthenticityInfo",
                "Interest in Authenticity Information"
            )}

            ${createChart(
                records,
                "emptyBottleAction",
                "What Consumers Do with Empty Bottles"
            )}

            ${createChart(
                records,
                "interestedInReuseDisposal",
                "Interest in Reuse and Proper Disposal"
            )}

        </div>
    `;
}

// ========================================
// SURVEY FINDINGS
// ========================================

function displayFindings(records) {
    if (!findingsContainer) return;

    const total = records.length;

    if (total === 0) return;

    const veryImportant = countAnswers(
        records,
        "authenticityImportance",
        "Very important"
    );

    const confident = countAnswers(
        records,
        "authenticityAwareness",
        "Yes, confidently"
    );

    const interested = countAnswers(
        records,
        "interestedInAuthenticityInfo",
        "Yes"
    );

    const reuseInterested = countAnswers(
        records,
        "interestedInReuseDisposal",
        "Yes"
    );

    const keepBottles = countAnswers(
        records,
        "emptyBottleAction",
        "Keep them"
    );

    const findings = [
        {
            title: "Importance of Authenticity",
            value: veryImportant,
            description:
                `${veryImportant} out of ${total} respondents consider perfume authenticity very important.`
        },
        {
            title: "Awareness of Genuine Perfumes",
            value: confident,
            description:
                `${confident} out of ${total} respondents say they can confidently identify authentic perfumes.`
        },
        {
            title: "Interest in Learning",
            value: interested,
            description:
                `${interested} out of ${total} respondents want to learn more about perfume authenticity.`
        },
        {
            title: "Responsible Bottle Practices",
            value: reuseInterested,
            description:
                `${reuseInterested} out of ${total} respondents are interested in learning about reuse and proper disposal.`
        },
        {
            title: "Empty Bottle Habits",
            value: keepBottles,
            description:
                `${keepBottles} out of ${total} respondents say they keep their empty perfume bottles.`
        }
    ];

    const findingsHTML = findings.map(item => `
        <div class="finding-card">

            <h3>${item.title}</h3>

            <p class="finding-number">
                ${item.value} / ${total}
            </p>

            <p>${item.description}</p>

        </div>
    `).join("");

    // Add key findings below the existing charts
    const findingsSection = document.createElement("div");

    findingsSection.innerHTML = `
        <h2 class="findings-heading">Key Survey Findings</h2>

        <div class="findings-grid">
            ${findingsHTML}
        </div>
    `;

    findingsContainer.appendChild(findingsSection);
}

// ========================================
// START WEBSITE
// ========================================

loadRecords();

