(() => {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  const status = form.querySelector(".form-status");
  const rules = [
    { field: form.elements.name, error: "name-error", validate: (value) => value.trim().length >= 2, message: "Please enter your name (at least 2 characters)." },
    { field: form.elements.email, error: "email-error", validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()), message: "Please enter a valid email address." },
    { field: form.elements.message, error: "message-error", validate: (value) => value.trim().length >= 10, message: "Please add a little more detail (at least 10 characters)." }
  ];

  function validateRule(rule) {
    const valid = rule.validate(rule.field.value);
    rule.field.setAttribute("aria-invalid", String(!valid));
    document.getElementById(rule.error).textContent = valid ? "" : rule.message;
    return valid;
  }

  rules.forEach((rule) => {
    rule.field.addEventListener("input", () => {
      validateRule(rule);
      status.textContent = "";
      status.className = "form-status";
    });
    rule.field.addEventListener("blur", () => validateRule(rule));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const valid = rules.map(validateRule).every(Boolean);
    if (!valid) {
      status.textContent = "Please check the highlighted fields and try again.";
      status.className = "form-status error";
      const firstInvalid = rules.find((rule) => rule.field.getAttribute("aria-invalid") === "true");
      if (firstInvalid) firstInvalid.field.focus();
      return;
    }
    status.textContent = "Thanks! Your message is ready. This demo form isn’t connected to email yet—please write to alambutt835@gmail.com to send it.";
    status.className = "form-status success";
    form.reset();
    rules.forEach((rule) => rule.field.removeAttribute("aria-invalid"));
    rules.forEach((rule) => { document.getElementById(rule.error).textContent = ""; });
  });
})();