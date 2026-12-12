let labInput = document.getElementById("labMark");
let projectInput = document.getElementById("projectMark");
let examInput = document.getElementById("examMark");
let resultBox = document.getElementById("result");

function getLetter(total) {
  if (total >= 90) {
    return "A";
  } else if (total >= 80) {
    return "B";
  } else if (total >= 70) {
    return "C";
  } else if (total >= 60) {
    return "D";
  } else {
    return "F";
  }
}

function isValid(input) {
  let value = Number(input.value);
  return input.value.trim() !== "" && value >= 0 && value <= 100;
}

function calculateGrade() {
  let inputs = [labInput, projectInput, examInput];
  let allValid = true;

  for (let i = 0; i < inputs.length; i++) {
    if (isValid(inputs[i])) {
      inputs[i].classList.remove("is-invalid");
    } else {
      inputs[i].classList.add("is-invalid");
      allValid = false;
    }
  }

  if (!allValid) {
    resultBox.innerHTML = '<div class="alert alert-warning mb-0">Please enter a mark between 0 and 100 in every box.</div>';
    return;
  }

  let total = Number(labInput.value) * 0.2 +
    Number(projectInput.value) * 0.3 +
    Number(examInput.value) * 0.5;

  let style = total >= 60 ? "success" : "danger";
  resultBox.innerHTML = '<div class="alert alert-' + style + ' mb-0">Final grade: <strong>' +
    total.toFixed(1) + '%</strong> (Grade ' + getLetter(total) + ')</div>';
}

document.getElementById("calcBtn").addEventListener("click", calculateGrade);
