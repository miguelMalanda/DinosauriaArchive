# The Dinosauria Archive

**The Dinosauria Archive** is an interactive web guide for exploring the taxonomic classification of dinosaurs. Built with plain **HTML5, CSS3, and vanilla JavaScript** without external frameworks or build tools, it lets users navigate the evolutionary branches of *Dinosauria*, browse an A–Z encyclopedia of 59 species, and review common paleontology myths and facts.

> Developed for the *Internet Programming* course (FESB of Split, Croatia).

## Features

- **Home (`index.html`)**: Landing page with quick links to the Evolution Tree and Encyclopedia, plus a section featuring recent paleontology news.
- **Interactive Evolution Tree (`evolution.html`)**: Step-by-step taxonomic browser starting from *Dinosauria* (*Ornithischia* and *Saurischia*, spanning 13 clades including *Theropoda*, *Sauropodomorpha*, *Ceratopsia*, *Ankylosauria*, and *Stegosauria*), with clickable breadcrumb navigation and a back button.
- **A–Z Encyclopedia (`encyclopedia.html`)**: Alphabetical catalog of all **59 species** in the archive, with dynamic letter tabs (letters with no entries are automatically disabled) and a species counter.
- **Species Detail Modal (`script.js`)**: Shared native `<dialog>` modal accessible from both the Evolution Tree and the Encyclopedia, displaying each species' image, diet, family, geographic location, geological era, duration, and detailed notes.
- **Myths & Facts (`myths.html`)**: Filterable collection (*All*, *Myths*, *Facts*) of 9 popular dinosaur myths and scientific facts with external source links, along with a suggestion form that opens a pre-filled `mailto:` email to propose new myths or species.

## Tech Stack

- **HTML5**: Semantic markup using native elements such as `<dialog>`, `<menu>`, `<article>`, and `<section>`.
- **CSS3**: Responsive layout with CSS Grid, Flexbox, custom properties, `clamp()`, `mask-image`, and Google Fonts (*Bungee Inline*).
- **Vanilla JavaScript**: Dynamic DOM rendering from a nested tree data structure (`dinosaurs.js`), interactive filtering, and event handling with no third-party dependencies.

## Running Locally

This is a static site with no build step required:

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Open `index.html` directly in your browser (or serve the folder with a local static server such as VS Code Live Server).
