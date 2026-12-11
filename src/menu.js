export function displayMenu() {
  const page = document.querySelector("#content");
  page.replaceChildren();

  const drinks = 4;
  const appetizers = 5;
  const entrees = 6;

  const menuItems = document.createElement("div");

  function createMenu(items) {
    const section = document.createElement("div");
    for (let i = 0; i < items; i++) {
      menuItem.classList.add(`menu-item-${[i]}`);
      section.appendChild(menuItem);
    }
  }

  menuItems.classList.add("menu-items");
  menuItems.textContent = "Coming soon!";

  page.appendChild(menuItem);
}
