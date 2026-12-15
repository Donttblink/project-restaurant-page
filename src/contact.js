export function displayContact() {
  const page = document.querySelector("#content");
  const contactInfo = document.createElement("div");
  contactInfo.classList.add("contact-info");
  const contactCard = document.createElement("div");
  contactCard.classList.add("contact-card");
  const contactFormCard = document.createElement("div");
  contactFormCard.classList.add("contact-form-card");
  const contactForm = document.createElement("form");
  const formButton = document.createElement("button");
  page.replaceChildren();

  function createInfoRow(labelText, contentText) {
    const info = document.createElement("div");
    const label = document.createElement("h3");
    const content = document.createElement("p");

    label.textContent = labelText;
    label.classList.add("info-label");
    content.textContent = contentText;
    info.appendChild(label);
    info.classList.add("info-row");
    info.appendChild(content);
    return info;
  }

  function createFormRow(name, type = "text") {
    const input = document.createElement(
      type === "textarea" ? "textarea" : "input",
    );
    const label = document.createElement("label");
    if (type !== "textarea") {
      input.type = type;
    }
    label.textContent = name;
    label.classList.add("form-row");
    label.appendChild(input);
    return label;
  }

  formButton.type = "submit";
  formButton.textContent = "Submit";

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Success!");
    contactForm.reset();
  });

  contactForm.appendChild(createFormRow("Name: "));
  contactForm.appendChild(createFormRow("Email: ", "email"));
  contactForm.appendChild(createFormRow("Phone Number: ", "tel"));
  contactForm.appendChild(createFormRow("Address: "));
  contactForm.appendChild(createFormRow("Message: ", "textarea"));
  contactForm.appendChild(formButton);
  contactFormCard.appendChild(contactForm);

  contactCard.appendChild(createInfoRow("Phone Number: ", "416 555 5555"));
  contactCard.appendChild(
    createInfoRow("Email: ", "Ddigitalsteakhouse@steak.house"),
  );
  contactCard.appendChild(
    createInfoRow(
      "Address: ",
      "Number 3 Margaret Dr, North Bay, Ontario, P2B 3N1",
    ),
  );

  contactInfo.appendChild(contactCard);
  contactInfo.appendChild(contactFormCard);
  page.appendChild(contactInfo);
}
