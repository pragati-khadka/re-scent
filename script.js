
let allRecords = [];
let filteredRecords = [];

const recordsContainer = document.getElementById("records-container");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortOrder = document.getElementById("sortOrder");

// Get saved favourites
function getFavourites() {
  return JSON.parse(localStorage.getItem("favourites")) || [];
}

// Load survey records
async function loadRecords() {
  try {
    const response = await fetch("data.json");

    if (!response.ok) {
      throw new Error("Could not load data.json");
    }

    const savedRecords =
      JSON.parse(localStorage.getItem("addedRecords")) || [];

    allRecords = [...await response.json(), ...savedRecords];

    displaySummary(allRecords);
    updateRecords();

  } catch (error) {
    recordsContainer.textContent =
      "Sorry, survey records could not be loaded.";
    console.error(error);
  }
}

// Display respondent records
function displayRecords(records) {
  recordsContainer.innerHTML = "";

  if (records.length === 0) {
    recordsContainer.textContent = "No matching records found.";
    return;
  }

  records.forEach((record) => {
    const card = document.createElement("article");
    card.className = "record-card";

    const isFavourite = getFavourites().includes(record.id);

    card.innerHTML = `
      <h3>Response ${record.id}</h3>

      <button class="favourite-btn" data-id="${record.id}">
        ${isFavourite ? "♥ Remove Favourite" : "♡ Add Favourite"}
      </button>

      <p><strong>Age Group:</strong> ${record.ageGroup}</p>
      <p><strong>Perfumes Purchased:</strong>
        ${record.perfumesPurchasedResponse}</p>
      <p><strong>Purchase Location:</strong>
        ${record.purchaseLocation}</p>
      <p><strong>Authenticity Importance:</strong>
        ${record.authenticityImportance}</p>
      <p><strong>Authenticity Awareness:</strong>
        ${record.authenticityAwareness}</p>
      <p><strong>Purchase Checks:</strong>
        ${(record.purchaseChecks || []).join(", ")}</p>
      <p><strong>Counterfeit Concern:</strong>
        ${record.counterfeitConcern}</p>
      <p><strong>Counterfeit Risk Awareness:</strong>
        ${record.counterfeitRiskAwareness}</p>
      <p><strong>Empty Bottle Action:</strong>
        ${record.emptyBottleAction}</p>
      <p><strong>Reused Empty Bottle:</strong>
        ${record.hasReusedBottle}</p>
      <p><strong>Interested in Reuse and Disposal:</strong>
        ${record.interestedInReuseDisposal}</p>
      <p><strong>Interested in Authenticity Information:</strong>
        ${record.interestedInAuthenticityInfo}</p>
    `;

    recordsContainer.appendChild(card);
  });
}

// Search, filter and sort
function updateRecords() {
  const searchText = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;
  const selectedOrder = sortOrder.value;

  filteredRecords = allRecords.filter((record) => {
    const recordText = Object.values(record)
      .flat()
      .join(" ")
      .toLowerCase();

    const matchesSearch = recordText.includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      record.authenticityAwareness === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (selectedOrder === "ascending") {
    filteredRecords.sort((a, b) => {
      if (a.perfumesPurchased == null) return 1;
      if (b.perfumesPurchased == null) return -1;
      return a.perfumesPurchased - b.perfumesPurchased;
    });

  } else if (selectedOrder === "descending") {
    filteredRecords.sort((a, b) => {
      if (a.perfumesPurchased == null) return 1;
      if (b.perfumesPurchased == null) return -1;
      return b.perfumesPurchased - a.perfumesPurchased;
    });
  }
displaySummary(filteredRecords);
  displayRecords(filteredRecords);
}

// Favourite button event delegation
recordsContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("favourite-btn")) {
    const recordId = event.target.dataset.id;
    let favourites = getFavourites();

    if (favourites.includes(recordId)) {
      favourites = favourites.filter((id) => id !== recordId);
    } else {
      favourites.push(recordId);
    }

    localStorage.setItem("favourites", JSON.stringify(favourites));

    displayRecords(filteredRecords);
  }
});

// Calculate survey statistics
function displaySummary(records) {
  const totalRespondents = records.length;

  const veryImportant = records.reduce((total, record) => {
    return total +
      (record.authenticityImportance === "Very important" ? 1 : 0);
  }, 0);

  const confidentRespondents = records.reduce((total, record) => {
    return total +
      (record.authenticityAwareness === "Yes, confidently" ? 1 : 0);
  }, 0);

  const interestedRespondents = records.reduce((total, record) => {
    return total +
      (record.interestedInAuthenticityInfo === "Yes" ? 1 : 0);
  }, 0);

  const summaryContainer =
    document.getElementById("summary-container");

  summaryContainer.innerHTML = `
    <div class="summary-card">
      <h3>Total Respondents</h3>
      <p>${totalRespondents}</p>
    </div>

    <div class="summary-card">
      <h3>Authenticity is Very Important</h3>
      <p>${veryImportant}</p>
    </div>

    <div class="summary-card">
      <h3>Confident Identifiers</h3>
      <p>${confidentRespondents}</p>
    </div>

    <div class="summary-card">
      <h3>Want to Learn More</h3>
      <p>${interestedRespondents}</p>
    </div>
  `;
}

// Listen for search, filter and sort actions
searchInput.addEventListener("input", updateRecords);
categoryFilter.addEventListener("change", updateRecords);
sortOrder.addEventListener("change", updateRecords);

// Form elements
const recordForm = document.getElementById("recordForm");
const formMessage = document.getElementById("formMessage");

// Handle new record submissions
recordForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const newRecord = {
    id: "R" + Date.now(),
    submittedAt: new Date().toLocaleString(),

    ageGroup: document.getElementById("ageGroup").value,

    perfumesPurchased: Number(
      document.getElementById("perfumesPurchased").value
    ),

    perfumesPurchasedResponse:
      document.getElementById("perfumesPurchased").value,

    purchaseLocation:
      document.getElementById("purchaseLocation").value,

    authenticityImportance:
      document.getElementById("authenticityImportance").value,

    authenticityAwareness:
      document.getElementById("authenticityAwareness").value,

    purchaseChecks: Array.from(
      document.querySelectorAll(
        'input[name="purchaseChecks"]:checked'
      )
    ).map((checkbox) => checkbox.value),

    counterfeitConcern:
      document.getElementById("counterfeitConcern").value,

    counterfeitRiskAwareness:
      document.getElementById("counterfeitRiskAwareness").value,

    emptyBottleAction:
      document.getElementById("emptyBottleAction").value,

    hasReusedBottle:
      document.getElementById("hasReusedBottle").value,

    interestedInReuseDisposal:
      document.getElementById("interestedInReuseDisposal").value,

    interestedInAuthenticityInfo:
      document.getElementById("interestedInAuthenticityInfo").value
  };

  const savedRecords =
    JSON.parse(localStorage.getItem("addedRecords")) || [];

  savedRecords.push(newRecord);

  localStorage.setItem(
    "addedRecords",
    JSON.stringify(savedRecords)
  );

  allRecords.push(newRecord);

  displaySummary(allRecords);
  updateRecords();

  recordForm.reset();

  formMessage.textContent =
    "Your record was submitted successfully!";
});

// Start the website
loadRecords();
