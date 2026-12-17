// Lista de películas del catálogo (aquí puedes agregar más en el futuro)
const movies = [
    {
        id: "doomsday",
        title: "Avengers: Doomsday",
        year: "2026",
        genre: "Acción · Sci-Fi",
        quality: "1080p HD",
        embedUrl: "https://drive.google.com/file/d/10RSVZ8PasOPw6cM4CuN8ETcFP-GymysF/preview",
        // Usa la imagen PORTADA.jpg que subas a la carpeta (o un degradado de respaldo)
        coverBg: "url('PORTADA.jpg') center/cover no-repeat, linear-gradient(135deg, #0b2e1e 0%, #1c5938 50%, #0d1410 100%)",
        available: true
    },
    {
        id: "prox-1",
        title: "Próximo estreno #1",
        year: "2026",
        genre: "Próximamente",
        quality: "HD",
        embedUrl: "",
        coverBg: "linear-gradient(135deg, #2b1315 0%, #1a1a1a 100%)",
        available: false
    },
    {
        id: "prox-2",
        title: "Próximo estreno #2",
        year: "2026",
        genre: "Próximamente",
        quality: "HD",
        embedUrl: "",
        coverBg: "linear-gradient(135deg, #131c2b 0%, #1a1a1a 100%)",
        available: false
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.getElementById("navbar");
    const movieGrid = document.getElementById("movie-grid");
    const modal = document.getElementById("video-modal");
    const modalBackdrop = document.getElementById("modal-backdrop");
    const closeModalBtn = document.getElementById("close-modal");
    const movieFrame = document.getElementById("movie-frame");
    const modalTitle = document.getElementById("modal-title");
    const openHeroBtn = document.getElementById("open-hero-movie");
    const moreInfoBtn = document.getElementById("more-info-btn");

    // Efecto de barra oscura al bajar
    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 40);
    });

    // Renderizar tarjetas del catálogo
    movies.forEach(movie => {
        const card = document.createElement("div");
        card.className = `movie-card ${movie.available ? "" : "coming-soon"}`;

        card.innerHTML = `
            <div class="card-poster" style="background: ${movie.coverBg};">
                ${movie.available ? '<div class="play-overlay">▶</div>' : ''}
            </div>
            <div class="card-info">
                <div class="card-title">${movie.title}</div>
                <div class="card-meta">
                    <span>${movie.year}</span>
                    <span>•</span>
                    <span>${movie.genre}</span>
                </div>
            </div>
        `;

        if (movie.available) {
            card.addEventListener("click", () => openPlayer(movie));
        }

        movieGrid.appendChild(card);
    });

    // Abrir reproductor
    function openPlayer(movie) {
        modalTitle.textContent = movie.title;
        movieFrame.src = movie.embedUrl;
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    // Cerrar reproductor y detener el video
    function closePlayer() {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        movieFrame.src = ""; // Detiene el audio/video al cerrar
        document.body.style.overflow = "";
    }

    openHeroBtn.addEventListener("click", () => openPlayer(movies[0]));
    moreInfoBtn.addEventListener("click", () => {
        document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
    });

    closeModalBtn.addEventListener("click", closePlayer);
    modalBackdrop.addEventListener("click", closePlayer);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open")) {
            closePlayer();
        }
    });
});