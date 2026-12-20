
// ========================================
// RE:SCENT - Survey Dashboard
// ========================================

let allRecords = [];

const summaryContainer =
    document.getElementById("summary-container");

const findingsContainer =
    document.getElementById("findings-container");


// ========================================
// COUNT ANSWERS
// ========================================

function countAnswers(records, field, answer) {
    return records.filter(record => record[field] === answer).length;
}


// ========================================
// CALCULATE PERCENTAGE
// ========================================

function getPercentage(value, total) {
    if (total === 0) return 0;
    return Math.round((value / total) * 100);
}


// ========================================
// GET SAVED WEBSITE RESPONSES
// ========================================

function getSavedRecords() {
    try {
        const savedRecords =
            JSON.parse(localStorage.getItem("addedRecords")) || [];

        return Array.isArray(savedRecords) ? savedRecords : [];

    } catch (error) {
        console.error("Could not read saved responses:", error);
        return [];
    }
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

        allRecords = dataRecords;

        displayCharts(allRecords);
        displayFindings(allRecords);

        displayRecords([
            ...allRecords,
            ...getSavedRecords()
        ]);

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
            <span>Survey responses currently displayed</span>
        </div>

        <div class="summary-card">
            <h3>Importance of Perfume Authenticity</h3>
            <p>${veryImportant} of ${total}</p>
            <span>
                ${getPercentage(veryImportant, total)}%
                consider it very important
            </span>
        </div>

        <div class="summary-card">
            <h3>Confident in Identifying Genuine Perfumes</h3>
            <p>${confident} of ${total}</p>
            <span>
                ${getPercentage(confident, total)}%
                identify genuine perfumes confidently
            </span>
        </div>

        <div class="summary-card">
            <h3>Interested in Learning</h3>
            <p>${interested} of ${total}</p>
            <span>
                ${getPercentage(interested, total)}%
                want authenticity information
            </span>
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

        if (
            answer !== undefined &&
            answer !== null &&
            answer !== ""
        ) {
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
        const percentage = getPercentage(
            count,
            totalAnswered
        );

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
            <p class="finding-number">${item.value} / ${total}</p>
            <p>${item.description}</p>
        </div>
    `).join("");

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
// DISCOVER SURVEY RESPONSES
// ========================================

function displayRecords(records) {
    const recordsContainer =
        document.getElementById("records-container");

    if (!recordsContainer) return;

    const searchInput =
        document.getElementById("search-input");

    const awarenessFilter =
        document.getElementById("awareness-filter");

    const sortOrder =
        document.getElementById("sort-order");

    const searchText =
        searchInput.value.toLowerCase().trim();

    const selectedAwareness =
        awarenessFilter.value;

    const selectedSort =
        sortOrder.value;


    // Search and filter records

    const filteredRecords = records.filter(record => {
        const searchableText =
            JSON.stringify(record).toLowerCase();

        const matchesSearch =
            searchableText.includes(searchText);

        const matchesAwareness =
            selectedAwareness === "all" ||
            record.authenticityAwareness === selectedAwareness;

        return matchesSearch && matchesAwareness;
    });


    // ========================================
    // NUMERIC SORTING
    // ========================================

    if (selectedSort !== "default") {

        filteredRecords.sort((a, b) => {

            const aValue = Number(a.perfumesPurchased);
            const bValue = Number(b.perfumesPurchased);

            const aMissing =
                a.perfumesPurchased === null ||
                a.perfumesPurchased === undefined ||
                a.perfumesPurchased === "" ||
                !Number.isFinite(aValue);

            const bMissing =
                b.perfumesPurchased === null ||
                b.perfumesPurchased === undefined ||
                b.perfumesPurchased === "" ||
                !Number.isFinite(bValue);

            if (aMissing && bMissing) return 0;
            if (aMissing) return 1;
            if (bMissing) return -1;

            return selectedSort === "ascending"
                ? aValue - bValue
                : bValue - aValue;
        });
    }


    // ========================================
    // DYNAMIC SUMMARY
    // ========================================

    displaySummary(filteredRecords);


    // ========================================
    // NO MATCHING RECORDS
    // ========================================

    if (filteredRecords.length === 0) {
        recordsContainer.innerHTML = `
            <p>No matching survey responses found.</p>
        `;
        return;
    }


    // ========================================
    // DISPLAY RESPONSE CARDS
    // ========================================

    recordsContainer.innerHTML = filteredRecords.map(record => `
        <div class="response-card">

            <h3>Respondent ${record.id}</h3>

            <p>
                <strong>Age Group:</strong>
                ${record.ageGroup || "Not provided"}
            </p>

            <p>
                <strong>Purchase Location:</strong>
                ${record.purchaseLocation || "Not provided"}
            </p>

            <p>
                <strong>Authenticity Awareness:</strong>
                ${record.authenticityAwareness || "Not provided"}
            </p>

            <p>
                <strong>Authenticity Importance:</strong>
                ${record.authenticityImportance || "Not provided"}
            </p>

            <p>
                <strong>Empty Bottle Action:</strong>
                ${record.emptyBottleAction || "Not provided"}
            </p>

            <p>
                <strong>Perfumes Purchased:</strong>
                ${record.perfumesPurchased ?? "Not provided"}
            </p>

            ${
                record.source === "Website submission"
                ? "<p><strong>Source:</strong> Website submission</p>"
                : ""
            }

        </div>
    `).join("");
}


// ========================================
// SEARCH, FILTER AND SORT
// ========================================

const searchInput =
    document.getElementById("search-input");

const awarenessFilter =
    document.getElementById("awareness-filter");

const sortOrder =
    document.getElementById("sort-order");


function refreshDisplayedRecords() {

    const allDisplayedRecords = [
        ...allRecords,
        ...getSavedRecords()
    ];

    displayRecords(allDisplayedRecords);
}


searchInput.addEventListener(
    "input",
    refreshDisplayedRecords
);

awarenessFilter.addEventListener(
    "change",
    refreshDisplayedRecords
);

sortOrder.addEventListener(
    "change",
    refreshDisplayedRecords
);


// ========================================
// ADD NEW SURVEY RESPONSE
// ========================================

const addRecordForm =
    document.getElementById("add-record-form");


addRecordForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const newRecord = {

        id: "NEW-" + Date.now(),

        ageGroup:
            document.getElementById("new-age").value,

        purchaseLocation:
            document.getElementById("new-location").value.trim(),

        authenticityAwareness:
            document.getElementById("new-awareness").value,

        authenticityImportance:
            document.getElementById("new-importance").value,

        emptyBottleAction:
            document.getElementById("new-bottle").value,

        source: "Website submission"
    };


    const addedRecords = getSavedRecords();

    addedRecords.push(newRecord);


    try {

        localStorage.setItem(
            "addedRecords",
            JSON.stringify(addedRecords)
        );

    } catch (error) {

        console.error("Could not save response:", error);

        document.getElementById("form-message").textContent =
            "Sorry, your response could not be saved in this browser.";

        return;
    }


    refreshDisplayedRecords();

    document.getElementById("form-message").textContent =
        "Thank you! Your response has been added successfully.";

    addRecordForm.reset();

});


// ========================================
// LIGHT AND DARK MODE
// ========================================

const themeToggle =
    document.getElementById("theme-toggle");

const savedTheme =
    localStorage.getItem("theme");


if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeToggle.textContent = "☀️ Light Mode";

    themeToggle.setAttribute(
        "aria-label",
        "Switch to light mode"
    );
}


themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    const isDarkMode =
        document.body.classList.contains("dark-mode");

    if (isDarkMode) {

        themeToggle.textContent = "☀️ Light Mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

        localStorage.setItem("theme", "dark");

    } else {

        themeToggle.textContent = "🌙 Dark Mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

        localStorage.setItem("theme", "light");
    }

});


// ========================================
// START WEBSITE
// ========================================

loadRecords();




