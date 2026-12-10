const MONTHS = { Jan:"01", Feb:"02", Mar:"03", Apr:"04", May:"05", Jun:"06", Jul:"07", Aug:"08", Sep:"09", Oct:"10", Nov:"11", Dec:"12" };
export const isAvailable = (v) => Boolean(v) && v !== "N/A";
export function formatDateFr(date) {if (!isAvailable(date)) return "Non disponible";const [day, month, year] = date.split(" ");if (!MONTHS[month] || !year) return "Non disponible";return `${day.padStart(2, "0")}/${MONTHS[month]}/${year}`;}
export function debounce(fn, delay =400) {let timer; return (...args) => {clearTimeout(timer); timer = setTimeout(() => fn(...args), delay);}};