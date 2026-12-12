export function displayContact() {
  const page = document.querySelector("#content");
  const contactInfo = document.createElement("div");
  const contactCard = document.createElement("div");
  const contactForm = document.createElement("div");
  page.replaceChildren();

  const phoneNumber = document.createElement("div");
  const phoneNumberLabel = document.createElement("h3");
  const phoneNumberContent = document.createElement("p");

  phoneNumberLabel.textContent = "Phone Number:";
  phoneNumberContent.textContent = "416 555 5555";
  phoneNumber.appendChild(phoneNumberLabel);
  phoneNumber.appendChild(phoneNumberContent);

  const email = document.createElement("div");
  const emailLabel = document.createElement("h3");
  const emailContent = document.createElement("p");

  emailLabel.textContent = "Email:";
  emailContent.textContent = "Ddigitalsteakhouse@steak.house";
  email.appendChild(emailLabel);
  email.appendChild(emailContent);

  const address = document.createElement("div");
  const addressLabel = document.createElement("h3");
  const addressContent = document.createElement("p");

  addressLabel.textContent = "Address:";
  addressContent.textContent = "3 Margaret Dr, North Bay, Ontario, P2B 3N1";
  address.appendChild(addressLabel);
  address.appendChild(addressContent);

  contactCard.appendChild(phoneNumber);
  contactCard.appendChild(email);
  contactCard.appendChild(address);
  contactInfo.appendChild(contactCard);
  page.appendChild(contactInfo);
}
