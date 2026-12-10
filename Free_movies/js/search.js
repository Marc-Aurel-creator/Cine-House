import { searchMovies } from "./api.js";
import { createMovieCard, setStatus } from "./ui.js";
import { debounce } from "./utils.js";
const MIN_LENGTH = 2;
const form = document.querySelector("#search-form");
const input = document.querySelector("#search-input");
const results = document.querySelector("#results");
const status = document.querySelector("#status");
const loadMoreBtn = document.querySelector("#load-more");
const state = { query: "", page: 1, total: 0, loaded: 0 };
let controller = null;
async function fetchPage() {controller?.abort(); controller = new AbortController(); setStatus(status, "Recherche en cours...");loadMoreBtn.disabled = true; try {const { movies, total, error } = await searchMovies(state.query, state.page, controller.signal); if (error) { loadMoreBtn.hidden = true; const notFound = error === "Movie not found!"; setStatus(status, notFound ? "Aucun film trouvé." :`Erreur de l'API : ${error}`, !notFound); return;} movies.forEach((m) => results.append(createMovieCard(m))); state.total = total; state.loaded += movies.length; setStatus(status, `${total} résultat(s) pour " ${state.query} ". `); loadMoreBtn.hidden = state.loaded >= state.total;} catch (err) { if (err.name === "AbortError") return; setStatus(status, "Erreur réseau, réessayer.", true);} finally { loadMoreBtn.disabled = false;}}
function startSearch() { const query = input.value.trim(); controller?.abort(); results.replaceChildren(); loadMoreBtn.hidden = true; Object.assign(state, { query, page: 1, total: 0, loaded: 0 }); if (query.length < MIN_LENGTH) {setStatus(status, query ? `Tapez au moins ${MIN_LENGTH} caractères.` : ""); return;} fetchPage();}
input.addEventListener("input", debounce(startSearch, 400));
form.addEventListener("submit",(e) => {e.preventDefault(); startSearch(); });
loadMoreBtn.addEventListener("click", () => { state.page += 1; fetchPage(); });