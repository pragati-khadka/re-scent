
// Display survey findings
function displayFindings(records) {
  const findingsContainer =
    document.getElementById("findings-container");

  if (!findingsContainer) return;

  const total = records.length;

  if (total === 0) {
    findingsContainer.textContent =
      "No survey findings are available.";
    return;
  }

  const veryImportant = records.filter(
    record => record.authenticityImportance === "Very important"
  ).length;

  const confident = records.filter(
    record => record.authenticityAwareness === "Yes, confidently"
  ).length;

  const interested = records.filter(
    record => record.interestedInAuthenticityInfo === "Yes"
  ).length;

  const interestedInReuse = records.filter(
    record => record.interestedInReuseDisposal === "Yes"
  ).length;

  const keepBottles = records.filter(
    record => record.emptyBottleAction === "Keep them"
  ).length;

  findingsContainer.innerHTML = `
    <div class="solution-card">
      <h3>Importance of Authenticity</h3>
      <p>${veryImportant} out of ${total} respondents consider
      perfume authenticity very important. This highlights the
      need for better awareness when purchasing perfumes.</p>
    </div>

    <div class="solution-card">
      <h3>Awareness of Authentic Perfumes</h3>
      <p>${confident} out of ${total} respondents say they can
      confidently identify authentic perfumes. This shows the
      importance of providing practical authenticity guidance.</p>
    </div>

    <div class="solution-card">
      <h3>Interest in Learning</h3>
      <p>${interested} out of ${total} respondents are interested
      in learning more about perfume authenticity and responsible
      purchasing.</p>
    </div>

    <div class="solution-card">
      <h3>Responsible Bottle Practices</h3>
      <p>${interestedInReuse} out of ${total} respondents are
      interested in learning about reusing and disposing of
      empty perfume bottles responsibly.</p>
    </div>

    <div class="solution-card">
      <h3>Empty Perfume Bottle Habits</h3>
      <p>${keepBottles} out of ${total} respondents say they keep
      their empty perfume bottles. This creates an opportunity
      to introduce creative reuse ideas.</p>
    </div>
  `;
}

