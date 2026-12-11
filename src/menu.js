export function displayMenu() {
  const page = document.querySelector("#content");
  const menu = document.createElement("div");
  page.replaceChildren();

  menu.classList.add("menu");
  menu.textContent = "Coming soon!";

  page.appendChild(menu);
}
