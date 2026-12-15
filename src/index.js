import "./styles.css";
import { displayHome } from "./home.js";
import { displayContact } from "./contact.js";
import { displayMenu } from "./menu.js";

const homeBtn = document.querySelector(".home-btn");
const contactBtn = document.querySelector(".contact-btn");
const menuBtn = document.querySelector(".menu-btn");
const navBtns = document.querySelectorAll(".nav-button");

function setActive(button) {
  for (const btn of navBtns) {
    btn.classList.remove("active");
  }
  button.classList.add("active");
}

homeBtn.addEventListener("click", () => {
  setActive(homeBtn);
  displayHome();
});

contactBtn.addEventListener("click", () => {
  setActive(contactBtn);
  displayContact();
});

menuBtn.addEventListener("click", () => {
  setActive(menuBtn);
  displayMenu();
});

displayHome();
setActive(homeBtn);
