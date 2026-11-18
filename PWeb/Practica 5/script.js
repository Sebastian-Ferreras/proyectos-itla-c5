const API_URL = "https://rickandmortyapi.com/api/character";

const form = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const message = document.getElementById("message");
const grid = document.getElementById("characters");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const pageInfo = document.getElementById("page-info");

let currentPage = 1;
let currentQuery = "";

function buildUrl(page, query) {
    const params = new URLSearchParams();
    params.set("page", page);
    if (query) {
        params.set("name", query);
    }
    return API_URL + "/?" + params.toString();
}

function showMessage(text, isError) {
    message.textContent = text;
    message.classList.toggle("error", Boolean(isError));
}

function clearResults() {
    grid.innerHTML = "";
    pageInfo.textContent = "";
    prevBtn.disabled = true;
    nextBtn.disabled = true;
}

function createCard(character) {
    const card = document.createElement("article");
    card.className = "card";

    const image = document.createElement("img");
    image.src = character.image;
    image.alt = character.name;
    image.loading = "lazy";

    const body = document.createElement("div");
    body.className = "card-body";

    const name = document.createElement("h2");
    name.textContent = character.name;

    const status = document.createElement("p");
    status.innerHTML = 'Estado: <span class="status ' + character.status.toLowerCase() + '">' + character.status + "</span>";

    const species = document.createElement("p");
    species.textContent = "Especie: " + character.species;

    body.append(name, status, species);
    card.append(image, body);
    return card;
}

function renderCharacters(characters) {
    grid.innerHTML = "";
    characters.forEach(function (character) {
        grid.appendChild(createCard(character));
    });
}

function updatePagination(info) {
    prevBtn.disabled = !info.prev;
    nextBtn.disabled = !info.next;
    pageInfo.textContent = "Pagina " + currentPage + " de " + info.pages;
}

async function fetchCharacters(page, query) {
    clearResults();
    showMessage("Cargando...", false);

    try {
        const response = await fetch(buildUrl(page, query));

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("No se encontraron personajes");
            }
            throw new Error("Error al consultar la API");
        }

        const data = await response.json();
        currentPage = page;
        currentQuery = query;
        showMessage("", false);
        renderCharacters(data.results);
        updatePagination(data.info);
    } catch (error) {
        const text = error instanceof TypeError ? "No se pudo conectar con la API, intenta de nuevo en unos segundos" : error.message;
        showMessage(text, true);
    }
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    fetchCharacters(1, searchInput.value.trim());
});

prevBtn.addEventListener("click", function () {
    fetchCharacters(currentPage - 1, currentQuery);
});

nextBtn.addEventListener("click", function () {
    fetchCharacters(currentPage + 1, currentQuery);
});

fetchCharacters(1, "");
