/* Tutorial 4
Example 1 JavaScript code
*/
console.log("Arjun's Output from Tutorial 4 Example 1");


// House list
const houses = [
  { code: "ST", name: "Stark" },
  { code: "LA", name: "Lannister" },
  { code: "BA", name: "Baratheon" },
  { code: "TA", name: "Targaryen" }
];

// Return an array of characters belonging to their House
const getCharacters = (houseCode) => {
  switch (houseCode) {
    case "ST":
      return ["Eddard", "Catelyn", "Robb", "Sansa", "Arya", "Jon Snow"];
    case "LA":
      return ["Tywin", "Cersei", "Jaime", "Tyrion"];
    case "BA":
      return ["Robert", "Stannis", "Renly"];
    case "TA":
      return ["Aerys", "Daenerys", "Viserys"];
    default:
      return []; // Empty array
  }
};

// Run when DOM is ready
window.addEventListener("DOMContentLoaded", () => {
  const houseSelect = document.getElementById("house");
  const characterList = document.getElementById("characters");

  // Fill dropdown with Houses
  houses.forEach((house) => {
    const opt = document.createElement("option");
    opt.value = house.code;
    opt.textContent = house.name;
    houseSelect.appendChild(opt);
  });

  // Helper to render characters
  const renderCharacters = (chars) => {
    characterList.innerHTML = ""; // clear list
    chars.forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name;
      characterList.appendChild(li);
    });
  };

  // Update the character list when House selection changes
  houseSelect.addEventListener("change", () => {
    const selected = houseSelect.value;
    renderCharacters(getCharacters(selected));
  });
});