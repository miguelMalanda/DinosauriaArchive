const tree = {
    name: "Dinosauria",
    image: "img/dinosauria.jpg",
    description: "The group that includes all dinosaurs, from the first small Triassic runners to modern birds.",
    era: "Late Triassic · ~230 million years ago",
    children: [
        {
            name: "Ornithischia",
            image: "img/ornithischia.jpg",
            imagePosition: "center 55%",
            description: "Bird-hipped dinosaurs. Mostly herbivorous, including armored, horned, and duck-billed dinosaurs.",
            era: "Late Triassic – Late Cretaceous",
            children: [
                {
                    name: "Thyreophora",
                    image: "img/thyreopora.jpg",
                    description: "Clade of herbivorous bird-hipped armored ornithischian dinosaurs",
                    era: "Early Jurassic – Late Cretaceous",
                    children:[
                        {
                            name: "Ankylosauria",
                            image: "img/ankylosauria.jpg",
                            description: "Group of heavily armored, four-legged, plant-eating dinosaurs",
                            era: "Early Jurassic – Late Cretaceous",
                            children:[]
                        },
                        {
                            name: "Stegosauria",
                            image: "img/stegosauria.jpg",
                            description: "Clade of hervivorous dinosaurs best known for two rows of bony plates and spikes running along their backs and tails",
                            era: "Middle Jurassic – Early Cretaceous",
                            children:[]
                        }
                    ]
                },
                {
                    name:"Cerapoda",
                    image:"img/cerapoda.jpg",
                    imagePosition: "center 40%",
                    description: "Clade defined by asymmetrical tooth enamel that wore down into self-sharpening ridges, allowing them to efficiently chew tough vegetation",
                    era: "Middle Jurassic – Late Cretaceous",
                    children: [
                        {
                            name: "Ornithopoda",
                            image: "img/ornithopoda.jpg",
                            description: "A group formed by fast bipeds and large, dominant plant-eaters, including the duck-billed hadrosaurs",
                            era: "Middle Jurassic – Late Cretaceous",
                            children:[]
                        },
                        {
                            name: "Marginocephala",
                            image: "img/marginocephalia.jpg",
                            imagePosition: "center 45%",
                            description: "A group Named for the bony ridge, shelf, or fringe at the back of the skull",
                            era: "Late Jurassic – Late Cretaceous",
                            children:[
                                {
                                    name: "Ceratopsia",
                                    image: "img/ceratopsia.jpg",
                                    imagePosition: "center 50%",
                                    description: "A group ranging from small, agile bipeds to massive, horned quadrupeds like Triceratops",
                                    era: "Late Jurassic – Late Cretaceous",
                                    children:[]
                                },
                                {
                                    name: "Pachycephalosauria",
                                    image: "img/pachycephalosauria.jpg",
                                    description: "A group of bipedal marginocephalian dinosaurs known for their thickened, often dome-shaped skulls and bony knobs or spikes",
                                    era: "Whole Cretaceous period",
                                    children:[]
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            name: "Saurischia",
            image: "img/saurischia.jpg", // añade aquí la ruta de la imagen, ej: "img/theropoda.jpg"
            description: "Lizard-hipped dinosaurs. Includes the giant long-necked sauropods and the bipedal theropods.",
            era: "Late Triassic – Present (birds)",
            children: [
                {
                    name: "Theropoda",
                    image: "img/theropoda.jpg",
                    imagePosition: "center 55%",
                    description: "A diverse clade of saurischian dinosaurs that first appeared in the Late Triassic (around 230–233 million years ago) and survive today as birds",
                    era: "Early Triassic – Present (birds)",
                    children:[] 
                },
                {
                    name: "Sauropodomorpha",
                    image: "img/sauropodomorpha.jpg",
                    description: "A clade that includes the giant, long-necked sauropods as well as earlier, smaller ancestors historically grouped as prosauropods",
                    era: "Late Triassic – Late Cretaceous",
                    children:[] 
                }
            ]
        }
    ]
};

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
        if (node.children && node.children.length > 0) {
            path.push(node);
            render();
        }
    });

    return card;
}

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
