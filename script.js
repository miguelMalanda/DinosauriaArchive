const dietIcons = {
    carnivore: { icon: "🍖", label: "Carnivore" },
    herbivore: { icon: "🌿", label: "Herbivore" },
    omnivore:  { icon: "🍖🌿", label: "Omnivore" }
};

function openSpeciesModal(species) {
    const modal = document.getElementById("species-modal");
    if (!modal) return;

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

// Cerrar el modal si el usuario hace clic fuera del contenido (solo en páginas que tengan modal)
const speciesModal = document.getElementById("species-modal");
if (speciesModal) {
    speciesModal.addEventListener("click", (e) => {
        if (e.target === e.currentTarget) {
            e.currentTarget.close();
        }
    });
}
