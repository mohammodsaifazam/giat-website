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

const pages = [["Home","index.html"],["About","about.html"],["Departments","departments.html"],["Admissions","admissions.html"],["Faculty","faculty.html"],["Campus","campus.html"],["Students","students.html"],["Tuition & scholarships","fees.html"],["Research","research.html"],["Contact & map","contact.html"],["Photo gallery","gallery.html"],["Agriculture","agriculture.html"],["Fisheries","fisheries.html"],["Food and Nutritional Science","food.html"],["Microbiology","microbiology.html"],["Results, syllabus, notices and academic calendar","students.html"],["Hostel and facilities","campus.html"],["Scholarships and fees","fees.html"],["Directions and phone numbers","contact.html"],["Kbd. Md. Sadrul Anam Sardar · Agriculture","faculty.html#agriculture"],["Kbd. Md. Shahin Rana · Agriculture","faculty.html#agriculture"],["Kbd. Md. Zainal Abein · Agriculture","faculty.html#agriculture"],["Kbd. Md. Samial Hasan · Agriculture","faculty.html#agriculture"],["Kbd. Shamima Yesmin · Agriculture","faculty.html#agriculture"],["Kbd. Asmaul Husna · Agriculture","faculty.html#agriculture"],["Kbd. Md. Akteruzzaman · Agriculture","faculty.html#agriculture"],["Dr. Md. Asadujjaman Manik · Fisheries","faculty.html#fisheries"],["Dr. Md. Anisur Rahman Mridha · Fisheries","faculty.html#fisheries"],["Md. Nuruzzaman Khan · Fisheries","faculty.html#fisheries"],["Md. Hasnal Alom · Fisheries","faculty.html#fisheries"],["Mousumi Farjana · Fisheries","faculty.html#fisheries"],["Md. Niamat Hossain · Food and Nutritional Science","faculty.html#food"],["Md. Abdur Razzaque · Food and Nutritional Science","faculty.html#food"],["Md. Khademul Haque · Food and Nutritional Science","faculty.html#food"],["Avijit Kumar Mondal · Food and Nutritional Science","faculty.html#food"],["Md. Tanvir Rahman · Food and Nutritional Science","faculty.html#food"],["Md. Noor Hossain · Food and Nutritional Science","faculty.html#food"],["Dr. Md. Abdur Rahman · Microbiology","faculty.html#microbiology"],["Zannatun Nahar · Microbiology","faculty.html#microbiology"],["Shawkatul Islam · Microbiology","faculty.html#microbiology"],["Rina Khatun · Microbiology","faculty.html#microbiology"],["Serety Aktar · Microbiology","faculty.html#microbiology"]];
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
