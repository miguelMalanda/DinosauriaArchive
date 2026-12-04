// Los datos del árbol están en dinosaurs.js (variable global `tree`)
// Pila con las ramas por las que ha ido entrando el usuario
let path = [];

function createCard(node) {
    const card = document.createElement("button");
    card.className = "link-card clade-card";

    const imgStyle = node.imagePosition
        ? ` style="object-position: ${node.imagePosition}"`
        : "";
    const imgHTML = node.image
        ? `<img src="${node.image}" alt="${node.name}"${imgStyle}>`
        : "";

    card.innerHTML = `
        ${imgHTML}
        <h3>${node.name}</h3>
        <p>${node.description}<br>
           <small>${node.era}</small>
        </p>
    `;

    card.addEventListener("click", () => {
        if (node.type === "species") {
            openSpeciesModal(node);
        } else if (node.children && node.children.length > 0) {
            path.push(node);
            render();
        }
    });

    return card;
}

const dietIcons = {
    carnivore: { icon: "🍖", label: "Carnivore" },
    herbivore: { icon: "🌿", label: "Herbivore" },
    omnivore:  { icon: "🍖🌿", label: "Omnivore" }
};

function openSpeciesModal(species) {
    const modal = document.getElementById("species-modal");

    const imgHTML = species.image
        ? `<img class="species-modal-img" src="${species.image}" alt="${species.name}">`
        : "";

    const diet = dietIcons[species.diet];
    const dietHTML = diet
        ? `<span class="species-diet" title="${diet.label}" aria-label="${diet.label}">${diet.icon}</span>`
        : "";

    modal.innerHTML = `
        <article class="species-modal-content">
            <button class="modal-close" aria-label="Close">&times;</button>
            ${imgHTML}
            <section class="species-modal-body">
                <header class="species-header">
                    <h2>${species.name}</h2>
                    ${dietHTML}
                </header>
                <h3 class="species-family">Family: ${species.family}</h3>
                <ul class="species-facts">
                    <li><strong>Where it lived:</strong>📍${species.location}</li>
                    <li><strong>When it lived:</strong> ${species.when}</li>
                    <li><strong>Duration:</strong> ${species.duration}</li>
                </ul>
                <p class="species-details">${species.details}</p>
            </section>
        </article>
    `;

    modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
    modal.showModal();
}

// Cerrar el modal si el usuario hace clic fuera del contenido
document.getElementById("species-modal").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) {
        e.currentTarget.close();
    }
});

function renderBreadcrumb() {
    const nav = document.querySelector(".breadcrumb");
    nav.innerHTML = "";

    // En la pantalla inicial (Dinosauria) no hay nada atrás
    if (path.length === 0) return;

    // Botón rápido para subir un nivel
    const backBtn = document.createElement("button");
    backBtn.className = "back-btn";
    backBtn.textContent = "← Back";
    backBtn.addEventListener("click", () => {
        path.pop();
        render();
    });
    nav.appendChild(backBtn);

    // Botón para volver al principio del todo
    const startBtn = document.createElement("button");
    startBtn.textContent = "Start";
    startBtn.addEventListener("click", () => {
        path = [];
        render();
    });
    nav.appendChild(startBtn);

    // Cada rama visitada en la ruta
    path.forEach((node, index) => {
        const sep = document.createElement("span");
        sep.className = "sep";
        sep.textContent = "›";
        nav.appendChild(sep);

        const isLast = index === path.length - 1;
        if (isLast) {
            const current = document.createElement("span");
            current.className = "current-clade";
            current.textContent = node.name;
            nav.appendChild(current);
        } else {
            const stepBtn = document.createElement("button");
            stepBtn.textContent = node.name;
            stepBtn.addEventListener("click", () => {
                path = path.slice(0, index + 1);
                render();
            });
            nav.appendChild(stepBtn);
        }
    });
}

function render() {
    renderBreadcrumb();

    const container = document.querySelector(".clades");
    container.innerHTML = "";

    // Si la pila está vacía mostramos la raíz; si no, los hijos del último nodo
    const nodes = path.length === 0 ? [tree] : path[path.length - 1].children;
    nodes.forEach(node => container.appendChild(createCard(node)));
}

// Al cargar la página, empezamos mostrando solo la raíz (Dinosauria)
render();
