export function displayHome() {
  const page = document.querySelector("#content");
  const about = document.createElement("div");
  const hours = document.createElement("div");
  const location = document.createElement("div");
  page.replaceChildren();

  const days = [
    { day: "Monday", hours: "Closed" },
    { day: "Tuesday", hours: "4 - 10 P.M." },
    { day: "Wednesday", hours: "4 - 10 P.M." },
    { day: "Thursday", hours: "4 - 10 P.M." },
    { day: "Friday", hours: "4 - 10 P.M." },
    { day: "Saturday", hours: "4 - 10 P.M." },
    { day: "Sunday", hours: "4 - 10 P.M." },
  ];

  about.classList.add("about");
  about.textContent =
    "Welcome to the best digital Steakhouse and Bar on the Wild Wild Web. Established in 2026 Donttblink's SteakHouse has become an instant hit with the casual fine dining folks expecting value for their dollars while still enjoying the theatre of the fine dining experience.";

  for (const entry of days) {
    const dayName = document.createElement("p");
    const dayHours = document.createElement("p");
    dayName.textContent = entry.day;
    dayHours.textContent = entry.hours;
    hours.appendChild(dayName);
    hours.appendChild(dayHours);
  }

  hours.classList.add("hours");

  location.classList.add("location");
  location.textContent =
    "Located at the historical Number 3 Magaret Drive, Nipissing First Nation";

  page.appendChild(about);
  page.appendChild(hours);
  page.appendChild(location);
}
