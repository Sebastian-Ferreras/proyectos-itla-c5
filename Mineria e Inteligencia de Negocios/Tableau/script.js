const directorsChart = document.getElementById("directors-chart");
const typesChart = document.getElementById("types-chart");
const genresChart = document.getElementById("genres-chart");

const CLASE_PELICULA = "movie";
const CLASE_SERIE = "show";

function createBarRow(label, value, max, className) {
    const row = document.createElement("div");
    row.className = "bar-row";

    const name = document.createElement("span");
    name.textContent = label;

    const track = document.createElement("div");
    track.className = "bar-track";
    const fill = document.createElement("div");
    fill.className = "bar-fill " + className;
    fill.style.width = (value / max) * 100 + "%";
    track.appendChild(fill);

    const amount = document.createElement("span");
    amount.className = "bar-value";
    amount.textContent = value;

    row.append(name, track, amount);
    return row;
}

function renderBars(container, items, className) {
    const max = Math.max(...items.map((item) => item.value));
    items.forEach((item) => {
        container.appendChild(createBarRow(item.label, item.value, max, item.className || className));
    });
}

function renderDirectors() {
    const items = DATOS.directores.map((d) => ({ label: d.nombre, value: d.titulos }));
    renderBars(directorsChart, items, CLASE_PELICULA);
}

function renderTypes() {
    renderBars(typesChart, [
        { label: "Peliculas", value: DATOS.tipos.peliculas, className: CLASE_PELICULA },
        { label: "Series", value: DATOS.tipos.series, className: CLASE_SERIE }
    ]);
}

function renderGenres() {
    const items = DATOS.clasificaciones.map((c) => ({
        label: c.nombre,
        value: c.titulos,
        className: c.peliculas >= c.series ? CLASE_PELICULA : CLASE_SERIE
    }));
    renderBars(genresChart, items);
}

renderDirectors();
renderTypes();
renderGenres();
