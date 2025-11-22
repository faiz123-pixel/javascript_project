const username = document.getElementById("username");
const mobile = document.getElementById("mobile");
const email = document.getElementById("email");
const password1 = document.getElementById("password1");
const password2 = document.getElementById("password2");

const usernameError = document.getElementById("usernameError");
const mobileError = document.getElementById("mobileError");
const emailError = document.getElementById("emailError");
const password1Error = document.getElementById("password1Error");
const password2Error = document.getElementById("password2Error");

const body = document.getElementById("body");

const signupForm = document.getElementById("signupForm");

username.addEventListener("input", () => validateusername());
email.addEventListener("input", () => validateemail());
mobile.addEventListener("input", () => validatemobile());
password1.addEventListener("input", () => validatepassword1());
password2.addEventListener("input", () => validatepassword2());

function toggleTheme(){
  body.classList.toggle("dark_theme");

}

function validateusername() {
  const regex = /^[a-zA-Z0-9]{3,15}$/;
  if (!regex.test(username.value)) {
    usernameError.textContent = "Enter valid username";
    return false;
  }
  usernameError.textContent = "";
  return true;
}
function validatemobile() {
  const regex = /^[0-9]{10,10}$/;
  if (!regex.test(mobile.value)) {
    mobileError.textContent = "Enter valid Number";
    return false;
  }
  mobileError.textContent = "";
  return true;
}
function validateemail() {
  const regex = /^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/;
  if (!regex.test(email.value)) {
    emailError.textContent = "Enter valid Email";
    return false;
  }
  emailError.textContent = "";
  return true;
}
function validatepassword1() {
  const regex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{6,}$/;
  if (!regex.test(password1.value)) {
    password1Error.textContent = "Min 6 chars, 1 uppercase, 1 number";
    return false;
  }
  password1Error.textContent = "";
  return true;
}

function validatepassword2() {
  if (password2.value != password1.value) {
    password2Error.textContent = "Password not Match";
    return false;
  }
  password2Error.textContent = "";
  return true;
}

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  validateForm();
});

function validateForm() {
  let okusername = validateusername();
  let okemail = validateemail();
  let okmobile = validatemobile();
  let okpassword1 = validatepassword1();
  let okpassword2 = validatepassword2();
  if (okusername && okemail && okmobile && okpassword1 && okpassword2) {
    alert("Form Submitted Successfully!");
    window.location.href = "products.html";
  } else {
    alert("Please fix the errors.");
  }
}
