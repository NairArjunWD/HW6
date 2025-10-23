/* Tutorial 4
Example 2 JavaScript code
*/
console.log("Arjun's Output from Tutorial 4 Example 2");

// Country list
const countryList = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Anguilla",
  "Antarctica",
  "Antigua-and-Barbuda",
  "Argentina",
  "Armenia",
  "Aruba",
  "Australia",
  "Autria",
  "Azerbaïjan"
];

window.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("country");
  const box = document.getElementById("suggestions");

  // Helper to compare accent insensitive and case insensitive
  const norm = (s) =>
    s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

  const renderSuggestions = (items) => {
    box.innerHTML = "";
    if (!items.length) {
      box.style.display = "none";
      return;
    }
    items.forEach((name) => {
      const div = document.createElement("div");
      div.className = "suggestion";
      div.textContent = name;
      div.addEventListener("click", () => {
        input.value = name;
        box.innerHTML = "";
        box.style.display = "none";
        input.focus();
      });
      box.appendChild(div);
    });
    box.style.display = "block";
  };

  // Update list on each keystroke
  input.addEventListener("input", () => {
    const q = norm(input.value);
    if (!q) {
      box.innerHTML = "";
      box.style.display = "none";
      return;
    }
    // Only countries starting with "A" will filter by prefix match
    const matches = countryList.filter((c) => norm(c).startsWith(q));
    renderSuggestions(matches);
  });

  // Hide suggestions on ESC or click outside 
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      box.innerHTML = "";
      box.style.display = "none";
    }
    // Enter picks the first suggestion if present
    if (e.key === "Enter") {
      const first = box.querySelector(".suggestion");
      if (first) {
        input.value = first.textContent;
        box.innerHTML = "";
        box.style.display = "none";
        e.preventDefault();
      }
    }
  });

  document.addEventListener("click", (e) => {
    if (!box.contains(e.target) && e.target !== input) {
      box.innerHTML = "";
      box.style.display = "none";
    }
  });
});