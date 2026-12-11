export function displayHome() {
  const page = document.querySelector("#content");
  const about = document.createElement("div");
  const hours = document.createElement("div");
  const location = document.createElement("div");
  page.replaceChildren();

  about.classList.add("about");
  about.textContent =
    "Welcome to the best digital Steakhouse and Bar on the Wild Wild Web. Established in 2026 Donttblink's SteakHouse has become an instant hit with the casual fine dining folks expecting value for their dollars while still enjoying the theatre of the fine dining experience.";

  hours.classList.add("hours");
  hours.textContent =
    "Monday: Closed Tuesday: 4 - 10 p.m.  Wednesday: 4 - 10 p.m. Thursday: 4 - 10 p.m. Friday: 4 - 10p.m. Saturday: 4 - 10p.m. Sunday: 4 - 10p.m.";

  location.classList.add("location");
  location.textContent =
    "Located at the historical Number 2 Magaret Drive, Nipissing First Nation";

  page.appendChild(about);
  page.appendChild(hours);
  page.appendChild(location);
}
