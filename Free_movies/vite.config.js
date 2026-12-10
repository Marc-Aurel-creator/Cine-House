import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
const page = (n) => fileURLToPath(new URL(`./${n}.html`, import.meta.url));
export default defineConfig({ build: { rollupOptions: { input: {index: page("index"), search: page("search"), movie: page("movie"), confidentialite: page("confidentialite"), contact: page("contact")},},},});