const form = document.getElementById("patientForm");
const addPatientButton = document.getElementById("addPatient");
const report = document.getElementById("report");

const patients = [];
const btnSearch = document.getElementById("btnSearch");

function addPatiant(e) {
  e.preventDefault();
  const nameElement = document.getElementById("name");
  const genderElement = document.querySelector('input[name="gender"]:checked');
  const ageElement = document.getElementById("age");
  const conditionElement = document.getElementById("condition");

  const nameValue = nameElement.value.trim();
  const ageValue = ageElement.value.trim();
  const conditionValue = conditionElement.value;

  if (!nameValue) {
    nameElement.setCustomValidity("Please, enter your name.");
    nameElement.reportValidity();
    nameElement.focus();
    nameElement.oninput = () => nameElement.setCustomValidity("");
    return;
  }

  if (ageValue === "" || isNaN(+ageValue) || +ageValue <= 0) {
    ageElement.setCustomValidity("Please, enter valid age.");
    ageElement.reportValidity();
    ageElement.focus();
    ageElement.oninput = () => ageElement.setCustomValidity("");
    return;
  } else {
    ageElement.oninput = () => ageElement.setCustomValidity("");
  }

  if (!genderElement) {
    alert("Please, select gender");
    return;
  }

  if (!conditionValue) {
    conditionElement.setCustomValidity("Select condition");
    conditionElement.reportValidity();
    conditionElement.focus();
    conditionElement.oninput = () => conditionElement.setCustomValidity("");
    return;
  }

  patients.push({
    name: nameValue,
    age: +ageValue,
    condition: conditionValue,
    gender: genderElement.value,
  });

  resetForm();
  generateReport();
}

addPatientButton.addEventListener("click", addPatiant);

function resetForm() {
  document.getElementById("name").value = "";
  document.querySelectorAll('input[name="gender"]').forEach((element) => {
    element.checked = false;
  });
  document.getElementById("age").value = "";
  document.getElementById("condition").value = "";
}

function generateReport() {
  const numPatients = patients.length;
  const conditionsCount = {
    Diabetes: 0,
    Thyroid: 0,
    "High Blood Pressure": 0,
  };
  const genderConditionsCount = {
    Male: {
      Diabetes: 0,
      Thyroid: 0,
      "High Blood Pressure": 0,
    },
    Female: {
      Diabetes: 0,
      Thyroid: 0,
      "High Blood Pressure": 0,
    },
  };

  for (const patient of patients) {
    conditionsCount[patient.condition]++;
    genderConditionsCount[patient.gender][patient.condition]++;
  }

  report.innerHTML = `Number of patients: ${numPatients}<br><br>`;
  report.innerHTML += `Conditions Breakdown:<br>`;
  for (const condition in conditionsCount) {
    report.innerHTML += `${condition}: ${conditionsCount[condition]}<br>`;
  }

  report.innerHTML += `<br>Gender-Based Conditions:<br>`;
  for (const gender in genderConditionsCount) {
    report.innerHTML += `${gender}:<br>`;
    for (const condition in genderConditionsCount[gender]) {
      report.innerHTML += `&nbsp;&nbsp;${condition}: ${genderConditionsCount[gender][condition]}<br>`;
    }
  }
}

function searchCondition() {
  const input = document.getElementById("conditionInput").value.toLowerCase();
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = "";

  fetch("health_analysis.json")
    .then((response) => response.json())
    .then((data) => {
      const condition = data.conditions.find(
        (item) => item.name.toLowerCase() === input
      );

      if (condition) {
        const symptoms = condition.symptoms.join(", ");
        const prevention = condition.prevention.join(", ");
        const treatment = condition.treatment;

        resultDiv.innerHTML += `<h2>${condition.name}</h2>`;
        resultDiv.innerHTML += `<img src="${condition.imagesrc}" alt="hjh">`;

        resultDiv.innerHTML += `<p><strong>Symptoms:</strong> ${symptoms}</p>`;
        resultDiv.innerHTML += `<p><strong>Prevention:</strong> ${prevention}</p>`;
        resultDiv.innerHTML += `<p><strong>Treatment:</strong> ${treatment}</p>`;
      } else {
        resultDiv.innerHTML = "Condition not found.";
      }
    })
    .catch((error) => {
      console.error("Error:", error);
      resultDiv.innerHTML = "An error occurred while fetching data.";
    });
}
btnSearch.addEventListener("click", searchCondition);
