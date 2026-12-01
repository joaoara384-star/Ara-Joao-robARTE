
let pantalla = "inicio"; 

let misImagenes = []; 
let fotosConfig = []; 
let anchoImg = 150;
let altoImg = 150;
let imagenFondoMuseo;

let imagenesTrivia = [];
let respuestasCorrectas = [true, false, true, false]; 
let indiceActual = 0;
let estadoTrivia = "JUGANDO"; 
let imgBackgroundTrivia;
let imgBackgroundGanaste;
let erroresImagenes = [];
let explicacionesErrores = [
  "En 1797 tropas francesas comandadas por Napoleón Bonaparte invadieron Venecia y se llevaron la pintura. Para transportarla a París, los soldados cortaron el lienzo a la mitad. En 1815, luego de la caída de Napoleón, Italia exigió su devolución, pero el director del Louvre se opuso argumentando que la pieza se encontraba muy frágil y un nuevo viaje a Venecia la destruiría... La pintura sigue en el Louvre.",
  "Fue saqueada junto con otras piezas arqueológicas y traficada internacionalmente. Formó parte de la colección del museo Metropolitan de Nueva York hasta que después de años de presión legal, en el año 2023, el museo devolvió 14 piezas a Camboya vinculadas al tráfico ilegal.",
  "Fue encargado por Tipu Sultan, gobernante del Reino de Mysore (sur de India) quien era conocido como el tigre de Mysore (símbolo personal y de resistencia). En 1799, luego de la derrota de Tipu Sultan, las tropas de la Compañía Británica de las Indias Orientales saquearon su palacio y se llevaron esta pieza al Reino Unido, donde se exhibe en el Museo Victoria y Alberto hasta el día de hoy.",
  "A diferencia de otras producciones Yorubas, esta máscara se mantuvo resguardada por la monarquía local en la cámara Ominrin dentro del palacio del Ooni (rey) de Ife, pasando a través de generaciones como objeto sagrado de soberanía. Hoy se encuentra en el Museo Nacional de Lagos, Nigeria."
];

let miBotonInicio;       
let miBotonComenzar;     
let botonVerdadero;      
let botonFalso;          
let botonReiniciar;  
let escenario;

async function cargarImagen(nombre) {
  try {
    let imagen = await loadImage(nombre);
    console.log("OK - Imagen cargada:", nombre);
    return imagen;
  } catch (error) {
    console.error("ERROR - No se pudo cargar:", nombre, error);
    erroresImagenes.push(nombre);
    return null;
  }
}

async function setup() {
escenario = createDiv();
escenario.id('escenario');
escenario.parent('contenedor');

let lienzo = createCanvas(650, 450);
lienzo.parent(escenario);
 // PORTADA
misImagenes.push(await cargarImagen('estatua.jpg'));
misImagenes.push(await cargarImagen('robo.jpg'));
misImagenes.push(await cargarImagen('WhatsApp Image 2026-11-10 at 12.59.05 PM.png'));
imagenFondoMuseo = await cargarImagen('museo britanico (1).jpg');

// TRIVIA
imgBackgroundTrivia = await cargarImagen('salon museo (1).png');
imgBackgroundGanaste = await cargarImagen('barco pirata.jpg');

imagenesTrivia.push(await cargarImagen('bodas de cana 1 (2).png'));
imagenesTrivia.push(await cargarImagen('camboya 1.png'));
imagenesTrivia.push(await cargarImagen('tigre tipu 1.png'));
imagenesTrivia.push(await cargarImagen('mascara 1.png'));

  let maxMargenX = width - anchoImg;
  let maxMargenY = height - altoImg;

  for (let i = 0; i < misImagenes.length; i++) {
    fotosConfig.push({
      img: misImagenes[i],
      centroX: random(0, maxMargenX),
      centroY: random(0, maxMargenY),
      velocidadX: random([-2.5, -1.3, 1.3, 2.5]), 
      velocidadY: random([-1.8, -1, 1, 1.8]),
      angulo: random(0, TWO_PI),
      velocidadGiro: random(0.03, 0.07),
      radio: random(30, 60) 
    });
  }

  miBotonInicio = createButton('Iniciar'); 
  miBotonInicio.size(120, 45);
  miBotonInicio.position(width / 2 - 60, height / 2 + 60); 
  miBotonInicio.style('font-size', '16px');
  miBotonInicio.style('cursor', 'pointer');
  miBotonInicio.mousePressed(irABienvenida);
  
  miBotonComenzar = createButton('Comenzar'); 
  miBotonComenzar.size(120, 45);
  miBotonComenzar.position(width - 120 - 30, height - 45 - 30); 
  miBotonComenzar.style('font-size', '16px');
  miBotonComenzar.style('cursor', 'pointer');
  miBotonComenzar.mousePressed(irAlJuego); 
  miBotonComenzar.hide(); 

  botonVerdadero = createButton('Está en el museo extranjero');
  botonVerdadero.position(40, 200);
  botonVerdadero.size(100, 60);
  botonVerdadero.style('font-family', 'Georgia');
  botonVerdadero.style('font-size', '14px');
  botonVerdadero.mousePressed(() => verificarRespuesta(true));
  botonVerdadero.hide();
  
  botonFalso = createButton('Está en su país');
  botonFalso.position(510, 210);
  botonFalso.size(100, 40);
  botonFalso.style('font-family', 'Georgia');
  botonFalso.style('font-size', '14px');
  botonFalso.mousePressed(() => verificarRespuesta(false));
  botonFalso.hide();
  
  botonReiniciar = createButton('Volver a empezar');
  botonReiniciar.position(250, 380);
  botonReiniciar.size(150, 40);
  botonReiniciar.style('font-family', 'Georgia');
  botonReiniciar.style('font-size', '14px');
  botonReiniciar.mousePressed(reiniciarJuego);
  botonReiniciar.hide();
  miBotonInicio.parent(escenario);
miBotonComenzar.parent(escenario);
botonVerdadero.parent(escenario);
botonFalso.parent(escenario);
botonReiniciar.parent(escenario);
  actualizarBotones();
}

function irABienvenida() {
  pantalla = "bienvenida"; 
  miBotonInicio.hide();      
  miBotonComenzar.show();    
}

function irAlJuego() {
  pantalla = "juego"; 
  miBotonComenzar.hide();    
  estadoTrivia = "JUGANDO";
}

function reiniciarJuego() {
  indiceActual = 0;
  estadoTrivia = "JUGANDO";
  botonReiniciar.hide();
}

function draw() {

  if (erroresImagenes.length > 0) {
    background(255);
    fill(0);
    textAlign(LEFT, TOP);
    textSize(16);
    text("No se pudieron cargar estas imágenes:", 20, 20);

    for (let i = 0; i < erroresImagenes.length; i++) {
      text(erroresImagenes[i], 20, 50 + i * 25);
    }

  } else if (imagenesTrivia.length < 4 || misImagenes.length < 3) {
    background(240);
    textAlign(CENTER, CENTER);
    textSize(18);
    fill(0);
    text("Cargando imágenes...", width / 2, height / 2);

  } else if (pantalla === "inicio") {
    dibujarPantallaInicio();

  } else if (pantalla === "bienvenida") {
    dibujarPantallaBienvenida();

  } else if (pantalla === "juego") {
    dibujarPantallaJuego();
  }
}

function dibujarPantallaInicio() {
  background(225, 10, 90); 
  
  if (fotosConfig.length > 0) {    
    for (let i = 0; i < fotosConfig.length; i++) {
      let f = fotosConfig[i]; 
      f.centroX += f.velocidadX;
      f.centroY += f.velocidadY;      

      if (f.centroX > (width - anchoImg) || f.centroX < 0) f.velocidadX *= -1;
      if (f.centroY > (height - altoImg) || f.centroY < 0) f.velocidadY *= -1;

      let posX = f.centroX + cos(f.angulo) * f.radio;
      let posY = f.centroY + sin(f.angulo) * f.radio;
      
      image(f.img, posX, posY, anchoImg, altoImg);
      f.angulo += f.velocidadGiro;
    }   
  }
  
  fill(255); 
  textSize(90); 
  textAlign(CENTER, CENTER);
  textFont('Georgia');
  text("robARTE", width / 2, height / 2 - 40); 
}

function dibujarPantallaBienvenida() {
  image(imagenFondoMuseo, 0, 0, width, height);
  
  fill(0);
  textSize(20);
  textAlign(CENTER, CENTER);
  let textoJuego = "Sean bienvenidos a esta experiencia donde podrán poner a prueba sus conocimientos piratas. En esta ocasión, el desafío será identificar obras robadas expuestas en diferentes museos... Buena suerte";
  
  let anchoMax = 600; 
  let altoMax = 110;  
  text(textoJuego, width / 2 - anchoMax / 2, 15 + 22, anchoMax, altoMax);
}

function dibujarPantallaJuego() {
  image(imgBackgroundTrivia, 0, 0, width, height);
  textFont('Times New Roman');

  if (estadoTrivia === "JUGANDO") {
    botonVerdadero.show();
    botonFalso.show();
    botonReiniciar.hide();
    
    image(imagenesTrivia[indiceActual], 160, 12, 310, 420);
    
    fill(0);
    noStroke();
    textSize(16);
    textAlign(CENTER, CENTER);
    text(`Pregunta ${indiceActual + 1} de 4`, width / 2, 20);
    
  } else if (estadoTrivia === "ERROR") {
    botonVerdadero.hide();
    botonFalso.hide();
    botonReiniciar.show();
    
    textStyle(BOLD); 
    fill(200, 50, 50);
    noStroke();
    textSize(28);
    textAlign(CENTER, CENTER);
    text("¡Respuesta Incorrecta!", width / 2, 75);
    
    textStyle(NORMAL);
    textSize(18);
    fill(10);
    text(explicacionesErrores[indiceActual], width / 2 - 200, 220, 400);
    
  } else if (estadoTrivia === "GANASTE") {
    image(imgBackgroundGanaste, 0, 0, width, height); 
    
    botonVerdadero.hide();
    botonFalso.hide();
    botonReiniciar.show(); 
    textStyle(BOLD);
    fill(255); 
    noStroke();
    textSize(32);
    textAlign(LEFT, TOP);
    text("Lo lograste", 40, 40); 
    
    textStyle(NORMAL);
    textSize(20);
    fill(240); 
    textAlign(LEFT, TOP); 
    text("Excelente olfato pirata", 40, 90); 
   
  }
}

function verificarRespuesta(respuestaUsuario) {
  if (respuestaUsuario === respuestasCorrectas[indiceActual]) {
    indiceActual++;

    if (indiceActual >= imagenesTrivia.length) {
      estadoTrivia = "GANASTE";
    }
  } else {
    estadoTrivia = "ERROR";
  }
}

// POSICIONAMIENTO RESPONSIVE DE BOTONES

function actualizarBotones() {
  if (!escenario || !escenario.elt) return;

  requestAnimationFrame(() => {
    let escala = escenario.elt.clientWidth / 650;

    if (escala <= 0) return;

    ubicar(miBotonInicio, 265, 285, 120, 45, 16, escala);
    ubicar(miBotonComenzar, 500, 375, 120, 45, 16, escala);
    ubicar(botonVerdadero, 40, 200, 100, 60, 14, escala);
    ubicar(botonFalso, 510, 210, 100, 40, 14, escala);
    ubicar(botonReiniciar, 250, 380, 150, 40, 14, escala);
  });
}

function ubicar(boton, x, y, ancho, alto, fuente, escala) {
  if (!boton) return;

  boton.position(x * escala, y * escala);
  boton.size(ancho * escala, alto * escala);
  boton.style('font-size', (fuente * escala) + 'px');
}

function windowResized() {
  actualizarBotones();
}}
