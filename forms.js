/**
 * Royal Ice-Cream - Contact & Newsletter form validation
 */
(function () {
  function showError(group, message) {
    group.classList.add("has-error");
    const err = group.querySelector(".error");
    if (err) err.textContent = message;
  }

  function clearError(group) {
    group.classList.remove("has-error");
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validatePhone(value) {
    // Simple Indian-friendly check: 10 digits, optional +91
    const cleaned = value.replace(/[\s\-()]/g, "");
    return /^(\+91)?[6-9]\d{9}$/.test(cleaned);
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Contact form
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        let valid = true;

        const nameGroup = document.getElementById("name-group");
        const emailGroup = document.getElementById("email-group");
        const phoneGroup = document.getElementById("phone-group");
        const messageGroup = document.getElementById("message-group");

        const name = contactForm.name.value.trim();
        const email = contactForm.email.value.trim();
        const phone = contactForm.phone.value.trim();
        const message = contactForm.message.value.trim();

        clearError(nameGroup);
        clearError(emailGroup);
        clearError(phoneGroup);
        clearError(messageGroup);

        if (name.length < 2) {
          showError(nameGroup, "Please enter your name.");
          valid = false;
        }
        if (!validateEmail(email)) {
          showError(emailGroup, "Please enter a valid email address.");
          valid = false;
        }
        if (phone && !validatePhone(phone)) {
          showError(phoneGroup, "Enter a valid 10-digit mobile number.");
          valid = false;
        }
        if (message.length < 10) {
          showError(messageGroup, "Message should be at least 10 characters.");
          valid = false;
        }

        if (valid) {
          const success = document.getElementById("contact-success");
          if (success) {
            success.textContent = `Thank you, ${name}! We have received your message and will reply within 24 hours.`;
            success.classList.add("show");
          }
          contactForm.reset();
          setTimeout(() => {
            if (success) success.classList.remove("show");
          }, 6000);
        }
      });
    }

    // Newsletter form
    const newsForm = document.getElementById("newsletter-form");
    if (newsForm) {
      newsForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const group = document.getElementById("news-email-group");
        const email = newsForm.email.value.trim();
        clearError(group);

        if (!validateEmail(email)) {
          showError(group, "Please enter a valid email.");
          return;
        }

        const success = document.getElementById("news-success");
        if (success) {
          success.textContent = "You're subscribed! Welcome to the Royal Ice-Cream family.";
          success.classList.add("show");
        }
        newsForm.reset();
        setTimeout(() => {
          if (success) success.classList.remove("show");
        }, 5000);
      });
    }
  });
})();
