const contenedorPeliculas = document.getElementById("peliculas");
const buscador = document.getElementById("buscador");
const url = "https://ghibliapi.vercel.app/films";

let listaPeliculas = [];

function mostrarPeliculas(datos) {
  contenedorPeliculas.innerHTML = "";

  if (datos.length === 0) {
    contenedorPeliculas.innerHTML = `
      <p class="mensaje">No se encontraron películas con esa búsqueda.</p>
    `;
    return;
  }

  datos.forEach(function (pelicula) {
    contenedorPeliculas.innerHTML += `
      <article class="tarjeta">
        <div class="imagen-contenedor">
          <img src="${pelicula.image}" alt="Póster de ${pelicula.title}">
        </div>

        <div class="contenido-tarjeta">
          <h2>${pelicula.title}</h2>
          <p><strong>Director:</strong> ${pelicula.director}</p>
          <p><strong>Año de estreno:</strong> ${pelicula.release_date}</p>
          <p><strong>Puntuación:</strong> ${pelicula.rt_score}</p>
        </div>
      </article>
    `;
  });
}

function cargarPeliculas() {
  fetch(url)
    .then(function (respuesta) {
      return respuesta.json();
    })
    .then(function (datos) {
      listaPeliculas = datos;
      mostrarPeliculas(listaPeliculas);
    })
    .catch(function (error) {
      contenedorPeliculas.innerHTML = `
        <p class="mensaje error">Error al cargar las películas.</p>
      `;
      console.log(error);
    });
}

buscador.addEventListener("input", function () {
  const texto = buscador.value.toLowerCase().trim();

  const peliculasFiltradas = listaPeliculas.filter(function (pelicula) {
    return (
      pelicula.title.toLowerCase().includes(texto) ||
      pelicula.director.toLowerCase().includes(texto)
    );
  });

  mostrarPeliculas(peliculasFiltradas);
});

cargarPeliculas();