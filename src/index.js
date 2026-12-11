import "./styles.css";
import { displayHome } from "./home.js";
import { displayContact } from "./contact.js";
import { displayMenu } from "./menu.js";

const page = document.querySelector("#content");
const homeBtn = document.querySelector(".home-btn");
const contactBtn = document.querySelector(".contact-btn");
const menuBtn = document.querySelector(".menu-btn");

homeBtn.addEventListener("click", () => {
  if (page.classList.contains("home-page")) {
    return;
  } else {
    displayHome();
  }
});

contactBtn.addEventListener("click", () => {
  if (page.classList.contains("contact-page")) {
    return;
  } else {
    displayContact();
  }
});

menuBtn.addEventListener("click", () => {
  if (page.classList.contains("menu")) {
    return;
  } else {
    displayMenu();
  }
});

displayHome();
