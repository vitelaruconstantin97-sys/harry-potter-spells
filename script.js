const spellBox = document.getElementById("spellBox");

async function genereazaVraja() {
  try {
    console.log("Fetch către Wizard World Spells API...");

    const response = await fetch("https://wizard-world-api.herokuapp.com/Spells");

    if (!response.ok) {
      throw new Error("Eroare HTTP: " + response.status);
    }

    const spells = await response.json();
    console.log("Vrăji primite:", spells);

    const randomIndex = Math.floor(Math.random() * spells.length);
    const spell = spells[randomIndex];

    console.log("Vraja aleasă:", spell);

    spellBox.textContent = `${spell.name} – ${spell.effect || "Efect necunoscut"}`;
  } catch (error) {
    console.error("Eroare:", error);
    spellBox.textContent = "Nu s-a putut genera vraja.";
  }
}
