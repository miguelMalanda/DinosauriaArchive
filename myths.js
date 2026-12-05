// Cambia este correo por el tuyo para recibir las sugerencias de los usuarios
const CONTACT_EMAIL = "mlopezm@fesb.hr";

const myths = [
    {
        claim: "T. rex could only see you if you moved",
        verdict: "myth",
        image: "img/especies/tRex.jpg",
        explanation: "Made famous by Jurassic Park, the idea of a movement-blind Tyrannosaurus rex has no basis in paleontology. In reality, T. rex had some of the largest eyes of any land animal—roughly the size of grapefruits—positioned facing forward for wide binocular depth perception. Vision studies estimate its visual acuity rivaled or surpassed that of a modern hawk, and combined with gigantic olfactory bulbs for smell and acute hearing, standing completely still would not have helped at all.",
        sourceName: "American Museum of Natural History",
        sourceUrl: "https://www.amnh.org/explore/news-blogs/t-rex-super-senses"
    },
    {
        claim: "Birds are living dinosaurs",
        verdict: "fact",
        image: "img/especies/oviraptor.jpg",
        explanation: "Modern birds did not merely descend from dinosaurs—taxonomically, they are a surviving branch of small, feathered theropod dinosaurs that originated during the Jurassic period. Traits once thought to be exclusively avian, such as feathers, hollow air-filled bones, wishbones, and brooding nests, all appeared first in non-avian dinosaurs. When the asteroid struck 66 million years ago, avian dinosaurs were the only lineage to survive, diversifying into over 10,000 living species today.",
        sourceName: "Smithsonian Magazine",
        sourceUrl: "https://www.smithsonianmag.com/science-nature/tracking-the-emergence-of-birds-85018424/"
    },
    {
        claim: "Pterosaurs and Mosasaurs were dinosaurs",
        verdict: "myth",
        image: "img/dinosauria.jpg",
        explanation: "Despite often sharing museum halls and toy sets with dinosaurs, neither flying pterosaurs nor giant marine reptiles like mosasaurs and plesiosaurs were dinosaurs. Pterosaurs were a separate lineage of flying archosaurs—close evolutionary cousins of dinosaurs that evolved skin wings supported by an elongated fourth finger. Mosasaurs were even more distant: massive sea-going lizards closely related to modern monitor lizards and snakes. True dinosaurs were strictly land-adapted archosaurs with upright legs tucked directly beneath their hips.",
        sourceName: "Smithsonian Magazine",
        sourceUrl: "https://www.smithsonianmag.com/science-nature/why-a-pterosaur-is-not-a-dinosaur-87082921/"
    },
    {
        claim: "Stegosaurus had a second brain in its hip",
        verdict: "myth",
        image: "img/especies/stegosaurus.jpg",
        explanation: "In the late 19th century, paleontologist Othniel Charles Marsh noticed an enlarged cavity in the hip region of Stegosaurus's spinal canal—much larger than its walnut-sized skull brain—and speculated it held a 'posterior brain' to control its hind legs and tail. Modern paleontology has thoroughly debunked this idea: like all vertebrates, dinosaurs only had one brain. Instead, that expanded space likely housed a glycogen body, an energy-storing structure still found in the lower spinal cord of modern birds, along with nerve bundles coordinating its massive hindquarters.",
        sourceName: "Smithsonian magazine",
        sourceUrl: "https://www.smithsonianmag.com/science-nature/the-double-dinosaur-brain-myth-12155823/"
    },
    {
        claim: "Velociraptor was human-sized and scaly",
        verdict: "myth",
        image: "img/especies/velociraptor.jpg",
        explanation: "The towering, scaly pack hunters from Jurassic Park were actually based on a larger North American relative called Deinonychus. The real Velociraptor mongoliensis from Late Cretaceous Mongolia was only about knee-high and 2 meters long—roughly the weight of a wild turkey (~15 kg). Even more striking, fossil forearm bones discovered in Mongolia preserve evenly spaced quill knobs, proving Velociraptor carried long wing-like feathers across its arms and body.",
        sourceName: "The Guardian",
        sourceUrl: "https://www.theguardian.com/science/2007/sep/21/1"
    },
    {
        claim: "Dilophosaurus had a neck frill and spat venom",
        verdict: "myth",
        image: "img/especies/dilophosaurus.jpg",
        explanation: "Both the rattling umbrella-like neck frill and the blinding venom spit were pure Hollywood inventions—and filmmakers also shrank the animal down to dog size so audiences wouldn't confuse it with the raptors. Comprehensive anatomical studies of real Dilophosaurus wetherilli fossils show no sign of venom glands or frill-supporting bones. Instead, it was a formidable 6 to 7 meter apex predator of the Early Jurassic with powerful jaws and twin bony crests on top of its head.",
        sourceName: "University of Texas at Austin",
        sourceUrl: "https://www.jsg.utexas.edu/news/2020/11/no-frills-for-jurassic-park-dino/"
    },
    {
        claim: "Some dinosaurs had colorful, patterned feathers",
        verdict: "fact",
        image: "img/guanlong.jpg",
        explanation: "For over a century, dinosaur colors were pure guesswork—until paleontologists discovered microscopic pigment-bearing structures called melanosomes preserved in fossilized feathers. By comparing their shapes to those in living birds, scientists mapped real colors and patterns: Sinosauropteryx had a ginger-and-white striped tail, Anchiornis wore black-and-white plumage with a rusty red crest, and Microraptor gleamed with iridescent blue-black feathers like a modern crow.",
        sourceName: "The Guardian",
        sourceUrl: "https://www.theguardian.com/science/2010/jan/27/fossil-hunters-dinosaur-true-colours"
    },
    {
        claim: "Dinosaurs were cold-blooded, sluggish reptiles",
        verdict: "myth",
        image: "img/especies/gallimimus.jpg",
        explanation: "Early reconstructions pictured dinosaurs as slow, swamp-bound lizards, but decades of modern evidence overturned that view. Rapid growth rings in their bones, upright posture, polar fossils living in freezing winters, insulating feathers, and isotopic analyses of fossil teeth all demonstrate that most dinosaurs—especially theropods like Tyrannosaurus rex—regulated their own body temperature with warm-blooded or active intermediate metabolisms.",
        sourceName: "CNN",
        sourceUrl: "https://www.cnn.com/2026/09/16/science/tyrannosaurus-rex-body-temperature-warm-blooded"
    },
    {
        claim: "Dinosaurs roared like lions or movie monsters",
        verdict: "myth",
        image: "img/especies/parasaurolophus.jpg",
        explanation: "Iconic movie roars were blended from baby elephants, tigers, and alligators, but dinosaurs lacked the mammalian vocal cords needed to roar with an open mouth. By studying their closest living relatives—birds and crocodilians—paleontologists conclude that large dinosaurs most likely produced closed-mouth vocalizations: deep, low-frequency booms, rumbles, coos, and hisses that traveled long distances and could be felt as vibrations in the chest.",
        sourceName: "Smithsonian Magazine",
        sourceUrl: "https://www.smithsonianmag.com/science-nature/did-dinosaurs-roar-48438337/"
    }
];

let activeFilter = "all";

function renderMyths() {
    const grid = document.getElementById("myths-grid");
    grid.innerHTML = "";

    const filtered = activeFilter === "all"
        ? myths
        : myths.filter(item => item.verdict === activeFilter);

    filtered.forEach(item => {
        const card = document.createElement("article");
        card.className = "myth-card";

        const badgeLabel = item.verdict === "fact" ? "Fact" : "Myth";
        const imgHTML = item.image
            ? `<img class="myth-img" src="${item.image}" alt="${item.claim}">`
            : "";

        const sourceHTML = item.sourceUrl
            ? `<a class="myth-source" href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer">Read more at ${item.sourceName} &#8599;</a>`
            : "";

        card.innerHTML = `
            ${imgHTML}
            <section class="myth-body">
                <header class="myth-header">
                    <h3>${item.claim}</h3>
                    <span class="verdict verdict-${item.verdict}">${badgeLabel}</span>
                </header>
                <p>${item.explanation}</p>
                ${sourceHTML}
            </section>
        `;
        grid.appendChild(card);
    });
}

// Filtros del tablón (All / Myths / Facts)
document.querySelectorAll(".myth-filters button").forEach(btn => {
    btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll(".myth-filters button").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderMyths();
    });
});

// Envío real por correo (mailto:) para que te lleguen las propuestas directamente
document.getElementById("submission-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const author = document.getElementById("author").value.trim();
    const type = document.getElementById("entry-type").value;
    const topic = document.getElementById("topic").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!author || !topic || !message) return;

    const subject = encodeURIComponent(`[Dinosauria Archive] ${type}: ${topic}`);
    const body = encodeURIComponent(
        `From: ${author}\nType: ${type}\nTopic: ${topic}\n\n${message}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    const feedback = document.getElementById("form-feedback");
    feedback.textContent = "Opening your email app to send your suggestion...";
    e.target.reset();
});

renderMyths();
