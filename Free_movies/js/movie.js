import { getMovieById } from "./api.js";
import { posterUrl, setStatus } from "./ui.js";
import { formatDateFr, isAvailable } from "./utils.js";
const container = document.querySelector("#movie-details");
const status = document.querySelector("#status");
function create(tag, className, text) {const el = document.createElement(tag); if (className) el.className = className; if (text !== undefined) el.textContent = text; return el;}
const addRow = (dl, label, value) => dl.append(create("dt", "", label), create("dd", "", value));
const orNA = (v) => (isAvailable(v) ? v : "Non disponible");
function renderMovie(movie) {document.title = `${movie.Title} - Cinéma du village`; const poster = create("img", "movie__poster"); poster.src = posterUrl(movie.Poster); poster.alt = `Affiche du film ${movie.Title}`; const infos = create("div", "movie__infos"); infos.append(create("h2", "movie__title", movie.Title)); infos.append(create("p", "movie__plot", orNA(movie.Plot))); const dl = create("dl", "movie__list"); addRow(dl, "Genre", orNA(movie.Genre)); addRow(dl, "Acteurs", orNA(movie.Actors)); addRow(dl, "Date de sortie", formatDateFr(movie.Released)); addRow(dl, "Sortie en DVD", formatDateFr(movie.DVD)); infos.append(dl); if (Array.isArray(movie.Ratings) && movie.Ratings.length) { infos.append(create("h3", "", "Notes")); const ul = create("ul", "movie__ratings"); movie.Ratings.forEach((r) => ul.append(create("li", "", `${r.Source} : ${r.Value}`))); infos.append(ul);} container.replaceChildren(poster, infos);}
async function init() { const id = new URLSearchParams(location.search).get("id"); if (!id) return setStatus(status, "Aucun film sélectionné.", true); setStatus(status, "Chargement du film..."); try { renderMovie(await getMovieById(id, "full")); setStatus(status, "");} catch (e) { setStatus(status, `Film introuvable (${e.message}).`, true);}}
init()