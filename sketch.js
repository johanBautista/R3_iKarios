// --- VARIABLES GLOBALES ---
let currentTheme = 'classic';
let showTime = false;
let appState = 'dashboard'; // 'dashboard' o 'clock'

// Configuración de la cuadrícula
let cellSize = 18;
let gap = 4;
let rows = 6;
let cols = 6;

// Elementos del DOM
let dom = {};

// Paletas de colores (Temas)
const themes = {
  classic: {
    bg: [10, 17, 36],
    day: '#824a73',
    hour: '#156579',
    ten: '#b88400',
    unit: '#1e7167',
    am_pm: '#9E1A30',
    base: [255, 255, 255, 20]
  },
  desert: {
    bg: [10, 17,36],
    day: '#F6E5A2', 
    hour: '#EFC56C', 
    ten: '#AD9999', 
    unit: '#ADADAD', 
    am_pm: '#236FA9',
    base: [255, 255, 255, 20]
  },
  matrix: {
    bg: [10, 17, 36],
    day: '#E0E0E0',
    hour: '#008F00',
    ten: '#33FF66',
    unit: '#718F94', 
    am_pm: '#1463A7',
    base: [255, 255, 255, 20]
  }
};

function setup() {
  // 1. Crear Canvas y asignarlo al contenedor del reloj
  let cnv = createCanvas(300, 150);
  cnv.parent('clock-view'); 
  
  textFont('Helvetica');
  textAlign(CENTER, CENTER);

  // 2. Capturar elementos del DOM
  dom.dashboard = select('#dashboard-view');
  dom.clockView = select('#clock-view');
  dom.btnAccess = select('#btn-access');
  dom.btnBack = select('#btn-back');
  dom.themeSelect = select('#theme-select');
  dom.toggleClock = select('#toggle-clock');
  dom.linkInfo = select('#link-info');

  // 3. Cargar Datos Persistentes (Local Storage)
  loadSettings();

  // 4. Asignar Eventos a la UI
  dom.btnAccess.mousePressed(goToClock);
  dom.btnBack.mousePressed(goToDashboard);
  
  // Guardar cambios inmediatamente cuando se tocan los controles
  dom.themeSelect.changed(() => {
    currentTheme = dom.themeSelect.value();
    storeItem('kairos_theme', currentTheme);
  });

  dom.toggleClock.changed(() => {
    showTime = dom.toggleClock.checked();
    storeItem('kairos_show_time', showTime);
  });

  dom.linkInfo.mousePressed(() => {
    // Abrir link en nueva pestaña (funciona en extensiones)
    window.open('https://jbautistap.folio.uoc.edu/2025/11/23/ikairos/', '_blank');
  });

  // Estado inicial: Dashboard visible, loop detenido (ahorra memoria)
  goToDashboard();
}

function draw() {
  // Solo dibujar si estamos en la vista del reloj
  if (appState === 'clock') {
    drawClock();
  }
}

// --- LÓGICA DE NAVEGACIÓN Y STORAGE ---

function loadSettings() {
  // Cargar Tema
  let savedTheme = getItem('kairos_theme');
  if (savedTheme) {
    currentTheme = savedTheme;
  } else {
    currentTheme = 'classic'; // Default
  }
  dom.themeSelect.value(currentTheme);

  // Cargar Toggle Hora
  let savedShowTime = getItem('kairos_show_time');
  // getItem devuelve null si no existe, o el valor. 
  if (savedShowTime !== null) {
    showTime = savedShowTime;
  } else {
    showTime = false; // Default desactivado
  }
  dom.toggleClock.checked(showTime);
}

function goToClock() {
  appState = 'clock';
  dom.dashboard.addClass('hidden');
  dom.clockView.removeClass('hidden');
  loop(); // Reactivar el loop de p5
}

function goToDashboard() {
  appState = 'dashboard';
  dom.clockView.addClass('hidden');
  dom.dashboard.removeClass('hidden');
  noLoop(); // Detener dibujo para ahorrar recursos en menú
}

// --- LÓGICA DEL RELOJ (DRAW) ---

function drawClock() {
  let colors = themes[currentTheme]; // Obtener paleta actual
  
  background(colors.bg);

  // Calcular offsets para centrar
  let totalWidth = cols * cellSize + (cols - 1) * gap;
  let totalHeight = rows * cellSize + (rows - 1) * gap;
  let startX = (width - totalWidth) / 2;
  let startY = (height - totalHeight) / 2;

  // Si el usuario activó "Show Clock", mostramos la hora digital arriba pequeña
  if (showTime) {
    startY += 1; // Bajamos un poco la matriz
    fill(200);
    textSize(10);
    let nowStr = new Date().toLocaleTimeString();
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    let nowDay = new Date().toLocaleDateString('en-US', options);

    text(nowDay, 40, 70);
    text(nowStr, 40, 90);
  }

  // Variables de tiempo
  let now = new Date();
  let day = now.getDay();
  let hour = now.getHours();
  let minutes = now.getMinutes();
  let isPM = hour >= 12;
  hour = hour % 12 || 12;
  let tens = Math.floor(minutes / 10);
  let units = minutes % 10;

  // Dibujar Matriz
  for (let r = 1; r <= rows; r++) {
    for (let c = 1; c <= cols; c++) {
      let x = startX + (c - 1) * (cellSize + gap);
      let y = startY + (r - 1) * (cellSize + gap);
      
      let cellColor = color(colors.base);

      // --- Lógica de Patrones ---
      
      // Día
      if (c === 1) {
        let cant = { 0:0, 1:1, 2:2, 3:3, 4:4, 5:5, 6:6 }[day] || 0;
        if (6 - r < cant) cellColor = color(colors.day);
      }

      // Horas
      let patHora = {
        1: [[6,2]], 2: [[6,2],[6,3]], 3: [[6,2],[6,3],[5,2]], 
        4: [[6,2],[6,3],[5,2],[5,3]], 5: [[6,2],[6,3],[5,2],[5,3],[4,2]],
        6: [[6,2],[6,3],[5,2],[5,3],[4,2],[4,3]], 
        7: [[6,2],[6,3],[5,2],[5,3],[4,2],[4,3],[3,2]],
        8: [[6,2],[6,3],[5,2],[5,3],[4,2],[4,3],[3,2],[3,3]],
        9: [[6,2],[6,3],[5,2],[5,3],[4,2],[4,3],[3,2],[3,3],[2,2]],
        10:[[6,2],[6,3],[5,2],[5,3],[4,2],[4,3],[3,2],[3,3],[2,2],[2,3]],
        11:[[6,2],[6,3],[5,2],[5,3],[4,2],[4,3],[3,2],[3,3],[2,2],[2,3],[1,2]],
        12:[[6,2],[6,3],[5,2],[5,3],[4,2],[4,3],[3,2],[3,3],[2,2],[2,3],[1,2],[1,3]]
      };
      if (patHora[hour]?.some(([rr, cc]) => rr === r && cc === c)) {
        cellColor = color(colors.hour);
      }

      // Decenas Min
      let patDec = {
        1: [[6,4]], 2: [[6,4],[5,4]], 3: [[6,4],[5,4],[4,4]], 
        4: [[6,4],[5,4],[4,4],[3,4]], 5: [[6,4],[5,4],[4,4],[3,4],[2,4]]
      };
      if (patDec[tens]?.some(([rr, cc]) => rr === r && cc === c)) {
        cellColor = color(colors.ten);
      }

      // Unidades Min
      let patUni = {
        1: [[6,5]], 2: [[6,5],[6,6]], 3: [[6,5],[6,6],[5,5]], 
        4: [[6,5],[6,6],[5,5],[5,6]], 5: [[6,5],[6,6],[5,5],[5,6],[4,5]],
        6: [[6,5],[6,6],[5,5],[5,6],[4,5],[4,6]], 
        7: [[6,5],[6,6],[5,5],[5,6],[4,5],[4,6],[3,5]],
        8: [[6,5],[6,6],[5,5],[5,6],[4,5],[4,6],[3,5],[3,6]],
        9: [[6,5],[6,6],[5,5],[5,6],[4,5],[4,6],[3,5],[3,6],[2,5]]
      };
      if (patUni[units]?.some(([rr, cc]) => rr === r && cc === c)) {
        cellColor = color(colors.unit);
      }

      // AM/PM
      if (isPM && r === 1 && c === 6) {
        cellColor = color(colors.am_pm);
      }

      noStroke();
      fill(cellColor);
      rect(x, y, cellSize, cellSize, 4);
    }
  }
}