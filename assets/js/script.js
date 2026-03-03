class FilmsAPI {
  constructor(baseUrl = "https://swapi.py4e.com/api/films/") {
    this.baseUrl = baseUrl;
    this.cache = null;
  }

  async getFilms() {
    if (this.cache) return this.cache;

    const res = await fetch(this.baseUrl);
    if (!res.ok) throw new Error("Error al obtener films");

    const data = await res.json();
    this.cache = data.results; // SWAPI trae results[]
    return this.cache;
  }

  async listarTitulosYDirectores() {
    const peliculas = await this.getFilms();
    const tabla = peliculas.map(p => ({ Titulo: p.title, Director: p.director }));
    console.table(tabla);
    return tabla.map(p => `${p.Titulo} - ${p.Director}`).join("\n");
  }

  async listarTitulosYAnio() {
    const peliculas = await this.getFilms();
    const tabla = peliculas.map(p => ({ Titulo: p.title, Año: p.release_date.slice(0, 4) }));
    console.table(tabla);
    return tabla.map(p => `${p.Titulo} (${p.Año})`).join("\n");
  }

  async filtrarPorAnio() {
    const anio = parseInt(prompt("Ingrese un año (YYYY):"), 10);
    if (Number.isNaN(anio)) {
      console.warn("Año inválido");
      return "Año inválido";
    }

    const peliculas = await this.getFilms();
    const deEseAnio = peliculas.filter(p => parseInt(p.release_date.slice(0, 4), 10) === anio);

    console.table(deEseAnio);

    if (deEseAnio.length === 0) return "No hay películas de ese año";

    return deEseAnio.map(p => `${p.title} (${p.release_date.slice(0, 4)})`).join("\n");
  }

  async listarTitulosYDescripcion() {
    const peliculas = await this.getFilms();
    const tabla = peliculas.map(p => ({ Titulo: p.title, Descripcion: p.opening_crawl.slice(0, 60) + "..." }));
    console.table(tabla);

    return peliculas
      .map(p => `${p.title}:\n${p.opening_crawl}\n`)
      .join("\n");
  }

  async listarIds() {
    const peliculas = await this.getFilms();
    // En SWAPI el "id" viene dentro de la URL
    const ids = peliculas.map(p => p.url);
    console.table(ids);
    return ids.join("\n");
  }
}

// ===== Uso con botones =====
const api = new FilmsAPI();
const salida = document.getElementById("salida");

document.getElementById("btnDirectores").onclick = async () => {
  try {
    salida.textContent = await api.listarTitulosYDirectores();
  } catch (e) {
    console.error(e.message);
  }
};

document.getElementById("btnAnio").onclick = async () => {
  try {
    salida.textContent = await api.listarTitulosYAnio();
  } catch (e) {
    console.error(e.message);
  }
};

document.getElementById("btnFiltrar").onclick = async () => {
  try {
    salida.textContent = await api.filtrarPorAnio();
  } catch (e) {
    console.error(e.message);
  }
};

document.getElementById("btnDescripcion").onclick = async () => {
  try {
    salida.textContent = await api.listarTitulosYDescripcion();
  } catch (e) {
    console.error(e.message);
  }
};

document.getElementById("btnIds").onclick = async () => {
  try {
    salida.textContent = await api.listarIds();
  } catch (e) {
    console.error(e.message);
  }
};