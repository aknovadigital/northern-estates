const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll("[data-property]").forEach((link) => {
  link.addEventListener("click", () => {
    const propertySelect = document.querySelector('select[name="property"]');
    if (propertySelect) propertySelect.value = link.dataset.property;
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const enquiryForm = document.querySelector("#enquiry-form");
enquiryForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!enquiryForm.reportValidity()) return;

  const status = enquiryForm.querySelector(".form-status");
  status.textContent = "Thank you. Your details have been entered successfully. The enquiry form still needs to be connected to the business's lead destination to receive submissions.";
  enquiryForm.reset();
});