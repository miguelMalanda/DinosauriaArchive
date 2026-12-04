// Recorre el árbol de dinosaurs.js y extrae todas las especies en una lista plana
function collectSpecies(node, list = []) {
    if (node.type === "species") {
        list.push(node);
    } else if (node.children) {
        node.children.forEach(child => collectSpecies(child, list));
    }
    return list;
}

const allSpecies = collectSpecies(tree).sort((a, b) => a.name.localeCompare(b.name));
const availableLetters = new Set(allSpecies.map(s => s.name[0].toUpperCase()));
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// Empezamos abriendo el libro en la primera letra disponible (A)
let activeLetter = alphabet.find(letter => availableLetters.has(letter)) || "ALL";

function createSpeciesCard(species) {
    const card = document.createElement("button");
    card.className = "link-card clade-card";

    const imgStyle = species.imagePosition
        ? ` style="object-position: ${species.imagePosition}"`
        : "";
    const imgHTML = species.image
        ? `<img src="${species.image}" alt="${species.name}"${imgStyle}>`
        : "";

    card.innerHTML = `
        ${imgHTML}
        <h3>${species.name}</h3>
        <p>${species.description}<br>
           <small>${species.era}</small>
        </p>
    `;

    card.addEventListener("click", () => openSpeciesModal(species));
    return card;
}

function renderTabs() {
    const tabs = document.querySelector(".alphabet-tabs");
    tabs.innerHTML = "";

    // Pestaña "All" para ver todas las especies a la vez
    const allBtn = document.createElement("button");
    allBtn.textContent = "All";
    allBtn.className = activeLetter === "ALL" ? "active" : "";
    allBtn.addEventListener("click", () => {
        activeLetter = "ALL";
        renderEncyclopedia();
    });
    tabs.appendChild(allBtn);

    // Pestañas A-Z
    alphabet.forEach(letter => {
        const btn = document.createElement("button");
        btn.textContent = letter;

        if (!availableLetters.has(letter)) {
            btn.disabled = true;
        } else {
            if (letter === activeLetter) btn.className = "active";
            btn.addEventListener("click", () => {
                activeLetter = letter;
                renderEncyclopedia();
            });
        }
        tabs.appendChild(btn);
    });
}

function renderEncyclopedia() {
    renderTabs();

    const filtered = activeLetter === "ALL"
        ? allSpecies
        : allSpecies.filter(s => s.name[0].toUpperCase() === activeLetter);

    document.getElementById("current-letter").textContent =
        activeLetter === "ALL" ? "A – Z" : activeLetter;

    const countText = filtered.length === 1 ? "1 species" : `${filtered.length} species`;
    document.getElementById("letter-count").textContent = countText;

    const container = document.getElementById("encyclopedia-list");
    container.innerHTML = "";
    filtered.forEach(species => container.appendChild(createSpeciesCard(species)));
}

renderEncyclopedia();
