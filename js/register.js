let nameInput = document.getElementById("fullName");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let form = document.getElementById("regForm");
let submitBtn = document.getElementById("submitBtn");
let resultBox = document.getElementById("result");

function setState(input, errorId, message) {
  let error = document.getElementById(errorId);
  if (message === "") {
    error.textContent = "";
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    return true;
  }
  error.textContent = message;
  input.classList.remove("is-valid");
  input.classList.add("is-invalid");
  return false;
}

function validateName() {
  if (nameInput.value.trim() === "") {
    return setState(nameInput, "nameError", "Please enter your full name.");
  }
  return setState(nameInput, "nameError", "");
}

function validateEmail() {
  let value = emailInput.value.trim();
  if (value === "" || !value.includes("@") || !value.includes(".")) {
    return setState(emailInput, "emailError", "Please enter a valid email address.");
  }
  return setState(emailInput, "emailError", "");
}

function validatePassword() {
  if (passwordInput.value.length < 6) {
    return setState(passwordInput, "passwordError", "Password must be at least 6 characters.");
  }
  return setState(passwordInput, "passwordError", "");
}

nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("blur", validatePassword);

function handleSubmit(event) {
  event.preventDefault();

  let okName = validateName();
  let okEmail = validateEmail();
  let okPassword = validatePassword();

  resultBox.innerHTML = "";
  if (okName && okEmail && okPassword) {
    let day = document.querySelector('input[name="day"]:checked').value;
    let alertBox = document.createElement("div");
    alertBox.className = "alert alert-success";
    alertBox.setAttribute("role", "alert");
    alertBox.textContent = "Thank you, " + nameInput.value.trim() +
      "! You are registered for " + day + ".";
    resultBox.appendChild(alertBox);
  }
}

submitBtn.addEventListener("click", handleSubmit);

form.addEventListener("reset", function () {
  let inputs = form.querySelectorAll(".is-valid, .is-invalid");
  for (let i = 0; i < inputs.length; i++) {
    inputs[i].classList.remove("is-valid", "is-invalid");
  }
  resultBox.innerHTML = "";
});
