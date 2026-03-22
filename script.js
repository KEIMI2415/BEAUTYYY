// 🌼 Flores
function crearFlor() {
  const flor = document.createElement("div");
  flor.className = "flor";
  flor.innerHTML = "🌼";

  flor.style.left = Math.random() * window.innerWidth + "px";
  flor.style.top = "-100px";

  let size = Math.random() * 20 + 10;
  flor.style.fontSize = size + "px";

  let duracion = Math.random() * 4 + 3;

  if (Math.random() < 0.2) duracion = 1.5;

  flor.style.animationDuration = duracion + "s";

  document.body.appendChild(flor);

  setTimeout(() => flor.remove(), duracion * 1000);
}

setInterval(crearFlor, 80);

// 🎬 Texto suave cinematográfico
const lineas = [
  "You don’t have to be afraid",
  "Take my hand and reload",
  "This is free love"
];

const contenedor = document.getElementById("texto");
let i = 0;

function mostrarLinea() {
  if (i < lineas.length) {
    const linea = document.createElement("div");
    linea.className = "linea";
    linea.textContent = lineas[i];

    contenedor.appendChild(linea);
    i++;

    setTimeout(mostrarLinea, 2600);
  }
}

// iniciar
setTimeout(mostrarLinea, 1000);

// glow final
setTimeout(() => {
  contenedor.style.textShadow = "0 0 20px #ffd700";
}, 7000);

// fade final flores
setTimeout(() => {
  document.querySelectorAll(".flor").forEach(f => {
    f.style.transition = "opacity 3s";
    f.style.opacity = "0.2";
  });
}, 12000);