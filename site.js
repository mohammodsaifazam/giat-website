const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");
function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
}
menu.addEventListener("click", () => {
  const expanded = menu.getAttribute("aria-expanded") === "true";
  menu.setAttribute("aria-expanded", String(!expanded));
  nav.classList.toggle("open", !expanded);
});
nav.addEventListener("click", closeMenu);
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

const home = location.pathname.endsWith("index.html") || location.pathname.endsWith("/");
const section = id => home ? "#" + id : "index.html#" + id;
const pages = [
  ["About the institute", section("about")],
  ["Academic departments", section("departments")],
  ["Admissions guide", section("admissions")],
  ["Student resources and results", section("resources")],
  ["Research", section("research")],
  ["Campus and facilities gallery", section("campus")],
  ["Noticeboard and news", section("noticeboard")],
  ["Contact", section("contact")],
  ["Agriculture", "agriculture.html"],
  ["Fisheries", "fisheries.html"],
  ["Food and Nutritional Science", "food.html"],
  ["Microbiology", "microbiology.html"]
];
const searchDialog = document.querySelector("#search-dialog");
const input = document.querySelector("#search-input");
const results = document.querySelector("#search-results");
function updateResults() {
  const query = input.value.trim().toLowerCase();
  const matches = pages.filter(([name]) => name.toLowerCase().includes(query));
  results.replaceChildren();
  if (!matches.length) {
    const empty = document.createElement("p");
    empty.textContent = "No matching pages.";
    results.append(empty);
  }
  matches.forEach(([name, href]) => {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = name;
    link.addEventListener("click", () => searchDialog.close());
    results.append(link);
  });
}
document.querySelector("#search-open").addEventListener("click", () => {
  input.value = "";
  updateResults();
  searchDialog.showModal();
  input.focus();
});
input.addEventListener("input", updateResults);
document.querySelector(".close").addEventListener("click", () => searchDialog.close());
