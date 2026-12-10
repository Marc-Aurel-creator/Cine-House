// CONFIGURATION OMDb
import { getMovieById } from "./api.js";
import { createMovieCard, setStatus } from "./ui.js"; 
const TRENDING_IDS = [
    "tt15398776", "tt1517268", "tt1160419", "tt1745960", "tt4154796", "tt1375666",
  "tt0816692", "tt0468569", "tt6751668", "tt2380307", "tt2582802", "tt0133093",
  "tt0110912", "tt0137523", "tt0482571", "tt0172495", "tt0245429", "tt0111161",
];

// FILMS DU CARROUSEL

const carouselMovies = [
    {
        title: "Spider-Man: Brand New Day",
        image: "/Free_movies/img/spiderman.jpg.jpg",
        description: "Four years have passed since the events of No Way Home, and Peter is now an adult living entirely alone, having voluntarily erased himself from the lives and memories of those he loves. Crime-fighting in a New York that no longer knows his name, he's devoted himself entirely to protecting his city - a full-time Spider-Man - but as the demands on him intensify, the pressure sparks a surprising physical evolution that threatens his existence, even as a strange new pattern of...",
        id: "tt22084616"
    },
    {
        title: "Toy Story 5",
        image: "/Free_movies/img/toy story.jpg.jpg",
        description: "A group of beloved toys finds their place in a child's life threatened when a new piece of interactive technology captures her attention and begins replacing traditional play. As old friends reunite to confront an uncertain future, they must navigate changing times, unexpected challenges, and the growing influence of the digital world. Along the way, they rediscover the enduring value of imagination, friendship, and loyalty, learning that...",
        id: "tt29355505"
    },
    {
        title: "Red Notice",
        image: "/Free_movies/img/red notice.jpg.jpg",
        description: "When an Interpol-issued Red Notice--the highest-level warrant to hunt and capture the world's most wanted--goes out, the FBI's top profiler, John Hartley (Dwayne Johnson), is on the case. His global pursuit lands him smack-dab in the middle of a daring heist where he's forced to partner with the world's greatest art thief, Nolan Booth (Ryan Reynolds), in order to catch the world's most wanted art thief, The Bishop (Gal Gadot). The high-flying adventure that ensues takes the...",
        id: "tt7991608"
    }
];
let currentSlide = 0;

function showSlide(index) {

    const movie = carouselMovies[index];

    document.querySelector(".carousel").style.backgroundImage =
        `linear-gradient(to right, #000, transparent), url('${movie.image}')`;

    document.getElementById("carousel-title").textContent = movie.title;

    document.getElementById("carousel-description").textContent =
        movie.description;

    document.getElementById("carousel-link").href =
        `movie.html?id=${movie.id}`;
}

document.getElementById("next-btn").addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % carouselMovies.length;
    showSlide(currentSlide);
});

document.getElementById("prev-btn").addEventListener("click", () => {
    currentSlide =
        (currentSlide - 1 + carouselMovies.length) % carouselMovies.length;

    showSlide(currentSlide);
});

// Défilement automatique
setInterval(() => {
    currentSlide = (currentSlide + 1) % carouselMovies.length;
    showSlide(currentSlide);
}, 5000);

showSlide(currentSlide);

const BATCH_SIZE = 6;
const list = document.querySelector("#movie-list");
const status = document.querySelector("#status");
const loadMoresBtn = document.querySelector("#load-more");
let offset = 0;
async function loadMovies() {const ids = TRENDING_IDS.slice(offset, offset + BATCH_SIZE); loadMoresBtn.disabled = true; setStatus(status, "Chargement des films..."); try { const movies = await Promise.all(ids.map((id) => getMovieById(id, "short"))); movies.forEach((m) => list.append(createMovieCard(m, { withPlot: true }))); offset += ids.length; setStatus(status, ""); loadMoresBtn.hidden = offset >= TRENDING_IDS.length; }catch (e) {setStatus(status, `Impossible de charger les films (${e.message}).`, true); } finally { loadMoresBtn.disabled = false; }}
loadMoresBtn.addEventListener("click", loadMovies);
loadMovies();