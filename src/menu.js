export function displayMenu() {
  const page = document.querySelector("#content");
  page.replaceChildren();

  const drinksList = [
    { name: "Coke", price: "$2.50", description: "The tasty classic." },
    {
      name: "Coffee",
      price: "$1.50",
      description: "Our famous home brewed java.",
    },
    {
      name: "Beer",
      price: "$7.50",
      description: "Classic Lager with zero hoppy hipster flavour.",
    },
    {
      name: "White Wine",
      price: "$9.50",
      description: "Beautiful glass of Chablis.",
    },
  ];

  const appetizersList = [
    {
      name: "Arancini",
      price: "$12.50",
      description: "Risotto balls filled with pecorino cheese.",
    },
    {
      name: "Spinach Dip",
      price: "$14.50",
      description: "Three cheese dip with spinach and artichoke.",
    },
    {
      name: "Calamari",
      price: "$17.50",
      description: "Fresh calamari done two ways, fried and grilled.",
    },
    {
      name: "Beef Tartare",
      price: "$19.50",
      description: "Chateaubriand sliced fresh and lightly marinated",
    },
  ];

  const entreesList = [
    {
      name: "Picanha 8oz",
      price: "$32.50",
      description: "Top grade sirloin with rump cap for extra flavour.",
    },
    {
      name: "Filet Mignon 9oz",
      price: "$41.50",
      description: "Tender bacon wrapped filet served with a bernaise sauce.",
    },
    {
      name: "The Strip 16oz",
      price: "$57.50",
      description: "Bone in striploin, thick cut.",
    },
    {
      name: "Ribeye 18oz",
      price: "$69.50",
      description: "Center cut ribeye aged minimum aged 42 days.",
    },
  ];

  const drinks = { name: "Drinks", items: drinksList };
  const appetizers = { name: "Appetizers", items: appetizersList };
  const entrees = { name: "Entrees", items: entreesList };

  function createItem(item) {
    const menuItem = document.createElement("div");

    const name = document.createElement("h3");
    name.textContent = item.name;
    name.classList.add("item-name");
    menuItem.appendChild(name);

    const price = document.createElement("p");
    price.textContent = item.price;
    price.classList.add("item-price");
    menuItem.appendChild(price);

    const description = document.createElement("p");
    description.textContent = item.description;
    description.classList.add("item-description");
    menuItem.appendChild(description);

    menuItem.classList.add("menu-item");
    return menuItem;
  }

  function createMenu(category) {
    const section = document.createElement("div");
    const sectionHeader = document.createElement("h2");
    sectionHeader.classList.add("section-header");
    section.appendChild(sectionHeader);
    sectionHeader.textContent = category.name;
    for (const item of category.items) {
      section.appendChild(createItem(item));
    }
    section.classList.add(category.name);
    return section;
  }

  page.appendChild(createMenu(drinks));
  page.appendChild(createMenu(appetizers));
  page.appendChild(createMenu(entrees));
}
