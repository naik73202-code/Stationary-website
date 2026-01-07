
  const form = document.getElementById("contactForm");
  const successText = document.querySelector(".success-text");
  const submitBtn = document.querySelector(".submit-btn");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;
    successText.textContent = "";
    submitBtn.textContent = "Sending...";

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");

    clearErrors();

    if (name.value.trim() === "") {
      showError(name, "Name is required");
      isValid = false;
    }

    if (!validateEmail(email.value)) {
      showError(email, "Please enter a valid email");
      isValid = false;
    }

    if (subject.value.trim().length < 3) {
      showError(subject, "Subject must be at least 3 characters");
      isValid = false;
    }

    if (message.value.trim().length < 10) {
      showError(message, "Message must be at least 10 characters");
      isValid = false;
    }

    if (!isValid) {
      submitBtn.textContent = "Submit";
      return;
    }

    // If form is valid
    setTimeout(() => {
      successText.textContent = "Message sent successfully. We will contact you soon.";
      submitBtn.textContent = "Submit";
      form.reset();
    }, 800);
  });

  function showError(input, message) {
    input.classList.add("is-invalid");
    input.nextElementSibling.textContent = message;
  }

  function clearErrors() {
    document.querySelectorAll(".error-text").forEach(el => el.textContent = "");
    document.querySelectorAll(".form-control").forEach(input => {
      input.classList.remove("is-invalid");
    });
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

