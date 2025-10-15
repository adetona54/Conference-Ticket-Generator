const form = document.getElementById("ticket-form");
const userName = document.getElementById("fullName");
const email = document.getElementById("email");
const githubName = document.getElementById("userName");
const errorMessage = document.getElementById("error");
const errorMessage3 = document.getElementById("error3");
const errorMessage2 = document.getElementById("error2");
const imageUpload = document.getElementById("imageUpload");
const imageWarning = document.getElementById("imageWarning");
const imagePreview = document.getElementById("image-preview");
const previewImg = document.getElementById("preview-img");
const uploadBtn = document.getElementById("upload");
const instructText = document.getElementById("instructText");
const actionBtn = document.getElementById("actionBtn");
const changeBtn = document.getElementById("changeBtn");
const removeBtn = document.getElementById("removeBtn");
const uploadImageWarning = document.getElementById("uploadImageWarning");
const imageWarningIcon = document.getElementById("imageWarningIcon");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (validateInputs()) {
    // Only proceed if validation passes
    const userNameValue = userName.value;
    const emailValue = email.value;
    const githubValue = githubName.value;
    const imageFile = imageUpload.files[0];

    // Check if image is uploaded
    if (!imageFile) {
      imageWarning.style.display = "block"; // Show error for missing image
      return; // Stop submission
    }

    // Convert image to base64 and store
    const reader = new FileReader();
    reader.onload = function (event) {
      localStorage.setItem("user-name", userNameValue);
      localStorage.setItem("email", emailValue);
      localStorage.setItem("github", githubValue);
      localStorage.setItem("user-image", event.target.result);

      // Only navigate after everything is saved

      window.location.href = "ticket.html";
    };
    reader.readAsDataURL(imageFile);
  }
  // If validation fails, do nothing (user sees error messages)
});

function validateEmail(email) {
  // Regular expression for email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

function validateInputs() {
  let isValid = true;

  if (userName.value === "" || userName.value.trim() === "") {
    userName.style.borderColor = "hsl(7, 86%, 67%)";
    errorMessage.style.display = "flex";
    isValid = false;
  } else {
    userName.style.borderColor = "";
  }

  if (email.value === "" || email.value.trim() === "") {
    email.style.borderColor = "hsl(7, 86%, 67%)";
    errorMessage2.style.display = "flex";
  } else if (!validateEmail(email.value)) {
    email.style.borderColor = "hsl(7, 86%, 67%)";
    errorMessage2.style.display = "flex";
    isValid = false;
  } else {
    email.style.borderColor = "";
  }

  if (githubName.value.trim() === "" || githubName.value === "") {
    githubName.style.borderColor = "hsl(7, 86%, 67%)";
    errorMessage3.style.display = "flex";
    isValid = false;
  } else {
    githubName.style.borderColor = "";
  }

  return isValid;
}

imageUpload.addEventListener("change", function () {
  const file = this.files[0];

  if (file) {
    const fileSizeInKB = file.size / 1024;

    if (fileSizeInKB > 500) {
      imagePreview.style.display = "none";
      this.value = "";
      uploadImageWarning.style.color = "hsl(7, 86%, 67%)";
      uploadImageWarning.textContent =
        "File too large. Please upload a photo under 500KB";
      imageWarningIcon.style.display = "none";
    } else {
      const reader = new FileReader();
      reader.onload = function (e) {
        previewImg.src = e.target.result;
        imagePreview.style.display = "block";
      };
      reader.readAsDataURL(file);
      uploadBtn.style.display = "none";
      instructText.style.display = "none";
      changeBtn.style.display = "block";
      removeBtn.style.display = "block";
      uploadImageWarning.textContent =
        "Upload your photo (JPG or PNG, max size: 500KB).";
      uploadImageWarning.style.color = "hsl(252, 6%, 83%)";
      imageWarningIcon.style.display = "block";
    }
  }
});

function changeImg() {
  imageUpload.click();
}

removeBtn.addEventListener("click", function () {
  imagePreview.style.display = "none";
  changeBtn.style.display = "none";
  uploadBtn.style.display = "block";
  instructText.style.display = "block";
  removeBtn.style.display = "none";
});

userName.addEventListener("input", function () {
  if (userName.value.trim() !== "") {
    userName.style.borderColor = "";
    errorMessage.style.display = "none";
  }
});

email.addEventListener("input", function () {
  if (email.value.trim() !== "") {
    email.style.borderColor = "";
    errorMessage2.style.display = "none";
  }
});

githubName.addEventListener("input", function () {
  if (githubName.value.trim() !== "") {
    githubName.style.borderColor = "";
    errorMessage3.style.display = "none";
  }
});
