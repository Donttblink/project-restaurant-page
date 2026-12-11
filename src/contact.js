export function displayContact() {
  const page = document.querySelector("#content");
  const contactUs = document.createElement("div");
  page.replaceChildren();

  contactUs.classList.add("contact-us");
  contactUs.textContent = "Contact us by phone at: 416 555 5555";

  page.appendChild(contactUs);
}
