// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Don't cry, snowman, not in front of me", time: 6 },
  { text: "Who will catch your tears if you can't catch me, darling?", time: 10 },
  { text: "If you can't catch me, darling", time: 15 },
  { text: "Don't cry, snowman, don't leave me this way", time: 19 },
  { text: "A puddle of water can't hold me close, baby", time: 22 },
  { text: "Turururururu", time: 28 },
  { text: "Quiero que sepas que nunca me iré", time: 33 },
  { text: "Porque soy Fenanis hasta que la muerte me congele", time: 35 },
  { text: "Sí, eres mi hogar, mi hogar por todas las estaciones", time: 39 },
  { text: "Así que vamos, vamos", time: 42 },
  { text: "Vamos bajo cero y nos escondamos del sol", time: 48 },
  { text: "Te amaré por siempre y nos vamos a divertir", time: 52 },
  { text: "Sí, vayamos juntos y vivamos felices", time: 55 },
  { text: "Por favor, no llores, sin lágrimas ahora", time: 57 },
  { text: "Mi amoooor", time: 61 },
  { text: "Te amo te amo", time: 65 },
  { text: "Peshosha peshoshaa", time: 70 },
  { text: "Ciertas cosas que nos ocurrieron en el pasado han desaparecido", time: 75 },
  { text: "Pero otras se cuelan en el futuro y son estas las que busco rescatar", time: 80 },
  { text: "El amor es una palabra, un pedacito de utopía", time: 85 },
  { text: "Y un pedacito es mas que suficiente, si es con tigo", time: 90 },
  { text: "Todo tiene sentido <3 <3 ", time: 95 },
  { text: "Gracias por ser tan amable, linda, inteligente", time: 100 },
  { text: "cariñosa, graciosa, empatica, paciente..", time: 105 },
  { text: "Nunca pensé encontrarme con tigo, perooo..", time: 110 },
  { text: "Ahora quiero que nunca me faltes ", time: 115 },
  { text: "TE AMO TE AMO TE AMO ", time: 120 },
  { text: "Feliz día mi JOLI <3", time: 125 },
  { text: "Sigamos siendo feices <3 <3 ", time: 162 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 500); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);