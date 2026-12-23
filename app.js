// ==========================================
// 1. CONFIGURACIÓN DE HÁBITOS Y RECOMPENSAS
// ==========================================
const HABITS_CONFIG = [
  { id: "wake",    label: "⏰ Levantarme a la hora", color: "#EAB308" },
  { id: "workout", label: "💪 Entrenar",             color: "#D96B52" },
  { id: "steps",   label: "👣 10.000 pasos",         color: "#4A7C59" },
  { id: "study",   label: "📚 Bloque estudio",       color: "#8B5E83" },
  { id: "protein", label: "🥩 Apuntar comida (verde)",       color: "#3B82F6" },
  { id: "sleep",   label: "🌙 Dormir +7.5h",  color: "#0D9488" },
  { id: "posture", label: "🧍‍♀️ Postura (cuello)",  color: "#EC4899" }
];

const DEFAULT_WEIGHT_GOALS = [
  { kg: 67, reward: "Procreate",                     done: true },
  { kg: 66, reward: "Riñonera para correr",                          done: false },
  { kg: 65, reward: "Proteina en polvo",                  done: false },
  { kg: 64, reward: "Ropa interior snoopy",          done: false },
  { kg: 63, reward: "Piercing con cierre de bolita", done: false },
  { kg: 62, reward: "Auriculares de cable",          done: false },
  { kg: 61, reward: "Ropa de deporte",              done: false },
  { kg: 60, reward: "Suplementación",                done: false },
  { kg: 59, reward: "Pijama nuevo",              done: false },
  { kg: 58, reward: "Ropa",              done: false },
  { kg: 57, reward: "Hacerme el helix",              done: false },
  { kg: 56, reward: "Garmin",                        done: false },
  { kg: 55, reward: "Tatuaje",                       done: false }
];

const DEFAULT_HABIT_REWARDS = [
  { id: "r1", type: "points",  target: 35,  title: "Café especial", claimed: false },
  { id: "r2", type: "topdays", target: 12,  title: "Tarde libre", claimed: false },
  { id: "r3", type: "points",  target: 115, title: "Capricho grande del mes", claimed: false }
];

let habitViewDate = new Date();

const CAL_DAYS_ORDER = [
  { id: 1, short: "Lun", full: "Lunes" },
  { id: 2, short: "Mar", full: "Martes" },
  { id: 3, short: "Mié", full: "Miércoles" },
  { id: 4, short: "Jue", full: "Jueves" },
  { id: 5, short: "Vie", full: "Viernes" },
  { id: 6, short: "Sáb", full: "Sábado" },
  { id: 0, short: "Dom", full: "Domingo" }
];

// ==========================================
// 2. TUS RUTINAS REALES DE HEVY
// ==========================================
const RUTINAS_GYM = {
  3: { // MIÉRCOLES: Pierna
    titulo: "Gimnasio · Pierna",
    bloques: [
      { nombre: "Sentadilla Goblet", objetivo: "4 × 10 reps", nota: "Descanso 3 min · Principal", express: true },
      { nombre: "Peso Muerto Rumano (Mancuerna)", objetivo: "4 × 6-10 reps", nota: "Descanso 3 min · Principal", express: true },
      { nombre: "Sentadilla Split (Mancuerna)", objetivo: "4 × 10 reps", nota: "Descanso 3 min · Unilateral", express: false },
      { nombre: "Extensión de Pierna", objetivo: "4 × 12 reps", nota: "Descanso 1 min · Cuádriceps", express: false },
      { nombre: "Curl de Pierna Sentado", objetivo: "4 × 12 reps", nota: "Descanso 1 min · Isquiosurales", express: false }
    ]
  },
  5: { // VIERNES: Tren Superior
    titulo: "Gimnasio · Tren Superior",
    bloques: [
      { nombre: "Jalón al Pecho (Cable)", objetivo: "4 × 6-10 reps", nota: "Descanso 3 min · Principal", express: true },
      { nombre: "Press de Banca Inclinado (Mancuerna)", objetivo: "4 × 6-10 reps", nota: "Descanso 3 min · Principal", express: true },
      { nombre: "Elevación Lateral (Mancuerna)", objetivo: "4 × 6-10 reps", nota: "Descanso 3 min · Hombro lateral", express: false },
      { nombre: "Curl Martillo (Mancuerna)", objetivo: "4 × 10-12 reps", nota: "Descanso 1 min · Bíceps", express: false },
      { nombre: "Jalón de tríceps con cuerda", objetivo: "4 × 8-12 reps", nota: "Descanso 1 min · Tríceps", express: false }
    ]
  },
  0: { // DOMINGO: Glúteo
    titulo: "Gimnasio · Glúteo",
    bloques: [
      { nombre: "Empuje de Caderas (Barra)", objetivo: "4 × 10 reps", nota: "Descanso 3 min · Principal", express: true },
      { nombre: "Peso Muerto (Mancuerna)", objetivo: "4 × 10 reps", nota: "Descanso 3 min · Principal", express: true },
      { nombre: "Sentadilla Búlgara (Mancuerna)", objetivo: "4 × 10 reps", nota: "Descanso 3 min · Unilateral", express: false },
      { nombre: "Patada de Glúteo con Cable", objetivo: "4 × 12 reps", nota: "Descanso 1 min · Aislamiento", express: false },
      { nombre: "Abducción de Cadera (Cable)", objetivo: "4 × 12 reps", nota: "Descanso 1 min · Glúteo medio", express: false }
    ]
  }
};

// ==========================================
// 3. PLAN DE 12 SEMANAS PARA EL 5K
// ==========================================
function getPlanCarrera(semana, dia) {
  const planes = {
    1: {
      1: ["5 min caminar rápido", "3 × (8 min trote a 7:30 + 2 min caminar)", "5 min vuelta a la calma"],
      4: ["5 min caminar rápido", "4 × (5 min trote a 7:15-7:30 + 2 min caminar)", "5 min vuelta a la calma"]
    },
    2: {
      1: ["5 min caminar", "3 × (10 min trote a 7:30 + 2 min caminar)", "5 min caminar"],
      4: ["5 min caminar", "4 × (6 min trote a 7:15 + 2 min caminar)", "5 min caminar"]
    },
    3: {
      1: ["5 min caminar", "2 × (15 min trote continuo a 7:30 + 2 min caminar)", "5 min caminar"],
      4: ["5 min caminar", "5 × (5 min trote a 7:10 + 90s caminar)", "5 min caminar"]
    },
    4: {
      1: ["5 min caminar", "22 min trote continuo suave (sin mirar ritmo)", "5 min caminar"],
      4: ["5 min caminar", "3 × (6 min trote cómodo + 2 min caminar)", "5 min caminar"]
    },
    5: {
      1: ["5 min caminar", "25 min trote continuo @ 7:20-7:30 min/km", "5 min caminar"],
      4: ["8 min trote suave", "5 × (1 min ritmo alegre ~6:30 + 2 min trote suave)", "5 min caminar"]
    },
    6: {
      1: ["5 min caminar", "28 min trote continuo @ 7:20-7:30 min/km", "5 min caminar"],
      4: ["8 min trote suave", "6 × (1 min ritmo alegre ~6:30 + 2 min trote suave)", "5 min caminar"]
    },
    7: {
      1: ["5 min caminar", "32 min trote continuo @ 7:15-7:30 min/km", "5 min caminar"],
      4: ["10 min trote suave", "4 × (2 min ritmo ~6:40 + 2 min trote suave)", "5 min caminar"]
    },
    8: {
      1: ["5 min caminar", "35 min trote continuo cómodo", "5 min caminar"],
      4: ["10 min trote suave", "5 × (2 min ritmo ~6:35 + 2 min trote suave)", "5 min caminar"]
    },
    9: {
      1: ["5 min caminar", "4,5 km continuos a ritmo cómodo", "5 min caminar"],
      4: ["10 min trote suave", "3 × (1 km @ 6:45-7:00 + 2 min caminar/trotar)", "5 min caminar"]
    },
    10: {
      1: ["5 min caminar", "5 km continuos a ritmo cómodo (test confianza)", "5 min caminar"],
      4: ["10 min trote suave", "3 × (1 km @ 6:40-6:55 + 2 min trote suave)", "5 min caminar"]
    },
    11: {
      1: ["5 min caminar", "5,5 km continuos muy cómodos", "5 min caminar"],
      4: ["10 min trote suave", "4 × (800m @ ritmo objetivo 5K + 90s suave)", "5 min caminar"]
    },
    12: {
      1: ["5 min caminar", "20 min trote muy suave para soltar piernas", "Estiramientos suaves"],
      4: ["5 min caminar", "15 min trote suave + 3 rectas de 60m alegres", "Descanso hasta el 5K"]
    }
  };

  const sesion = (planes[semana] || planes[1])[dia];
  return {
    titulo: dia === 1 ? `Carrera · Fondo (Semana ${semana})` : `Carrera · Ritmo (Semana ${semana})`,
    esCarrera: true,
    bloques: [
      { nombre: "1. Calentamiento", objetivo: "Activación", nota: sesion[0] },
      { nombre: "2. Bloque Principal", objetivo: "Garmin", nota: sesion[1] },
      { nombre: "3. Vuelta a la calma", objetivo: "Recuperación", nota: sesion[2] }
    ]
  };
}

// ==========================================
// 4. ESTADO GLOBAL, NAVEGACIÓN E INICIO
// ==========================================
let isExpressMode = false;
let isExamMode = localStorage.getItem('laura_exam_mode') === 'true';

const MENSAJES_CICLO = {
  folicular: "Buen momento para subir cargas en fuerza y disfrutar de los entrenamientos.",
  ovulacion: "Pico de fuerza y energía: aprovecha si te sientes fuerte, cuidando la técnica.",
  lutea: "Es normal notar más pulsaciones corriendo o retención de líquidos. Mantén el ritmo suave.",
  menstruacion: "Prioriza comodidad: si hay molestias, usa el Modo Express o un comodín sin culpa."
};

function getTodayStr() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function updateExamModeUI() {
  const btnHorario = document.getElementById('btnExamMode');
  const btnHome = document.getElementById('btnExamModeHome');

  if (btnHorario) {
    btnHorario.classList.toggle('active', isExamMode);
    btnHorario.textContent = isExamMode ? '🎓 Modo Exámenes: ON' : '🎓 Modo Exámenes';
  }
  if (btnHome) {
    btnHome.classList.toggle('active', isExamMode);
    btnHome.textContent = isExamMode
      ? '🎓 Modo Exámenes: ON (2 entrenos/sem · Comodines a salvo)'
      : '🎓 Modo Exámenes: OFF (2 entrenos/sem sin gastar comodines)';
  }
}

function toggleExamMode() {
  isExamMode = !isExamMode;
  localStorage.setItem('laura_exam_mode', String(isExamMode));
  updateExamModeUI();
  renderWildcards();
  recalculateAutoWorkouts(true);
}

function switchTab(tab, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  document.getElementById('view-hoy').classList.toggle('hidden', tab !== 'hoy');
  document.getElementById('view-entreno').classList.toggle('hidden', tab !== 'entreno');
  document.getElementById('view-horario').classList.toggle('hidden', tab !== 'horario');
  document.getElementById('view-progreso').classList.toggle('hidden', tab !== 'progreso');
  document.getElementById('view-premios').classList.toggle('hidden', tab !== 'premios');

  if (tab === 'horario') {
    renderWeeklyCalendar();
  } else if (tab === 'progreso') {
    renderHabitMatrix();
    renderChart();
    renderSummary();
  } else if (tab === 'premios') {
    renderHabitRewards();
    renderWeightGoals();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function init() {
  const hoy = new Date().getDay();
  document.getElementById('daySelector').value = hoy;

  const savedWeek = localStorage.getItem('plan_week') || '1';
  document.getElementById('weekSelector').value = savedWeek;

  const savedCycle = localStorage.getItem('cycle_phase') || 'folicular';
  document.getElementById('cycleSelector').value = savedCycle;
  updateCycleAdvice();

  const savedKey = localStorage.getItem('gemini_api_key');
  if (!savedKey) {
    document.getElementById('apiKeyBox').classList.remove('hidden');
  } else {
    document.getElementById('geminiKeyInput').value = savedKey;
  }

  checkMissedWorkoutsAndApplyRules();
  snapshotTodayWorkoutSchedule();
  renderPendingPenalties();

  renderTodayHabits();
  renderWildcards();
  updateExamModeUI();
  renderWeeklyCalendar();
  updateDaySelectorLabels();
  renderSession();
  updateQuickWorkoutCheckUI();
  renderChatMessages();
  renderHabitMatrix();
  renderHabitRewards();
  renderChart();
  renderWeightGoals();
  updatePostureCardUI();
  renderSummary();
}

function saveCycleAndRender() {
  const phase = document.getElementById('cycleSelector').value;
  localStorage.setItem('cycle_phase', phase);
  updateCycleAdvice();
}

function updateCycleAdvice() {
  const phase = document.getElementById('cycleSelector').value;
  document.getElementById('cycleAdvice').textContent = MENSAJES_CICLO[phase];
}

// ==========================================
// 5. CHAT FLOTANTE DESPLEGABLE CON GEMINI
// ==========================================
function toggleChatDrawer() {
  const drawer = document.getElementById('chatDrawer');
  drawer.classList.toggle('hidden');
  if (!drawer.classList.contains('hidden')) {
    const box = document.getElementById('chatMessages');
    box.scrollTop = box.scrollHeight;
  }
}

function toggleApiKeyBox() {
  document.getElementById('apiKeyBox').classList.toggle('hidden');
}

function saveGeminiKey() {
  const key = document.getElementById('geminiKeyInput').value.trim();
  if (!key) return;
  localStorage.setItem('gemini_api_key', key);
  document.getElementById('apiKeyBox').classList.add('hidden');
}

function getChatHistory() {
  let hist = JSON.parse(localStorage.getItem('mochi_chat_history') || 'null');
  if (!hist || hist.length === 0) {
    hist = [
      {
        role: "model",
        text: "¡Hola! Soy **Mochi** 🤖✨ Cuéntame qué tal ha ido tu día, si se te ha torcido algún plan o cómo te encuentras, y reorganizamos mañana sin culpa."
      }
    ];
    localStorage.setItem('mochi_chat_history', JSON.stringify(hist));
  }
  return hist;
}

function clearChatMessages() {
  if (confirm("¿Empezar una conversación limpia con Mochi?")) {
    localStorage.removeItem('mochi_chat_history');
    renderChatMessages();
  }
}

function formatMarkdownBasic(text) {
  let safe = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  safe = safe.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  const lines = safe.split('\n');
  let html = '';
  let inList = false;

  lines.forEach(line => {
    const trimmed = line.trim();
    if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
      if (!inList) {
        html += '<ul>';
        inList = true;
      }
      html += `<li>${trimmed.substring(2)}</li>`;
    } else {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
      if (trimmed.length > 0) {
        html += `<p>${trimmed}</p>`;
      }
    }
  });
  if (inList) html += '</ul>';
  return html || `<p>${safe}</p>`;
}

function renderChatMessages() {
  const hist = getChatHistory();
  const box = document.getElementById('chatMessages');
  box.innerHTML = hist.map(m => {
    if (m.role === 'user') {
      const safeUser = m.text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>");
      return `<div class="msg-bubble user">${safeUser}</div>`;
    } else {
      return `<div class="msg-bubble bot">${formatMarkdownBasic(m.text)}</div>`;
    }
  }).join('');
  box.scrollTop = box.scrollHeight;
}

function handleChatKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    handleChatSubmit(e);
  }
}

async function callGeminiModels(apiKey, systemPrompt, contentsArray) {
  const modelsToTry = ['gemini-3.5-flash-lite', 'gemini-3.8-flash'];
  let lastError = null;

  for (const model of modelsToTry) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: contentsArray,
          generationConfig: {
            temperature: 0.75,
            maxOutputTokens: 2048
          }
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error?.message || `Error HTTP ${res.status}`);
      }

      const replyText = data?.candidates?.[0]?.content?.parts
        ?.map(p => p.text || '')
        .join('')
        .trim();

      if (replyText) {
        return replyText;
      }
      throw new Error("El modelo devolvió una respuesta vacía.");
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

async function handleChatSubmit(e) {
  e.preventDefault();
  const inputEl = document.getElementById('chatInput');
  const btnSend = document.getElementById('btnSendChat');
  const userText = inputEl.value.trim();
  if (!userText) return;

  const apiKey = localStorage.getItem('gemini_api_key');
  if (!apiKey) {
    document.getElementById('apiKeyBox').classList.remove('hidden');
    return;
  }

  const hist = getChatHistory();
  hist.push({ role: 'user', text: userText });
  localStorage.setItem('mochi_chat_history', JSON.stringify(hist));
  inputEl.value = '';
  renderChatMessages();

  const box = document.getElementById('chatMessages');
  const typingDiv = document.createElement('div');
  typingDiv.className = 'msg-bubble bot typing-dots';
  typingDiv.textContent = 'Mochi está escribiendo...';
  box.appendChild(typingDiv);
  box.scrollTop = box.scrollHeight;
  btnSend.disabled = true;

  const todayStr = getTodayStr();
  const log = getHabitsLog();
  const doneIds = log[todayStr] || [];
  const hechos = HABITS_CONFIG.filter(h => doneIds.includes(h.id)).map(h => h.label);
  const pendientes = HABITS_CONFIG.filter(h => !doneIds.includes(h.id)).map(h => h.label);
  const faseCiclo = document.getElementById('cycleSelector').selectedOptions[0].text;
  const sesionHoy = document.getElementById('sessionBadge').textContent;
  const wildcards = getWildcardData();
  const comodinesRestantes = Math.max(0, 4 - wildcards.usedDates.length);

  const effortLog = JSON.parse(localStorage.getItem('workout_effort_log') || '{}');
  const recentEfforts = Object.entries(effortLog)
    .sort((a, b) => b[0].localeCompare(a[0]))
    .slice(0, 5)
    .map(([fecha, info]) => `${fecha}: ${info.session || 'Entreno'} → ${info.label}`)
    .join(' | ');
  
  const systemPrompt = `Eres Mochi, un asistente personal cercano, cálido y práctico para una estudiante universitaria que vive sola y combina carrera exigente, gimnasio (Hevy), preparación 5K y recomposición corporal.
Su sistema incluye:
- 7 hábitos diarios: levantarse a la hora, entrenar, 10.000 pasos, bloque estudio, ~130g proteína, dormir +7.5h/agua, postura (cuello).
- "Modo Express" de 30 min para gimnasio (solo 2 ejercicios principales).
- "Modo Exámenes" que reduce la semana a 2 entrenamientos (1 Full Body + 1 Carrera 5K) sin gastar comodines.
- 4 comodines al mes (máx. 2/semana) para descansar sin culpa en emergencias, enfermedad o días duros de regla.

CONTEXTO ACTUAL DE HOY (${todayStr}):
- Modo Exámenes activo: ${isExamMode ? 'SÍ (semana de 2 entrenos)' : 'NO (semana habitual)'}
- Sesión programada: ${sesionHoy}
- Fase del ciclo menstrual: ${faseCiclo}
- Comodines restantes este mes: ${comodinesRestantes}/4
- Hábitos cumplidos hoy (${hechos.length}/${HABITS_CONFIG.length}): ${hechos.length ? hechos.join(', ') : 'Ninguno aún'}
- Hábitos pendientes hoy: ${pendientes.length ? pendientes.join(', ') : 'Todos cumplidos'}
- Sensaciones en últimos entrenamientos: ${recentEfforts || 'Sin registros aún'}

INSTRUCCIONES:
- Responde en español, con tono de amiga cercana y práctica (como un chat de WhatsApp, sin párrafos eternos).
- Si está mala (como dolor de tripa o enferma), dile claramente que hoy prioridad absoluta es recuperarse, hidratarse y descansar sin culpa, y que use un comodín si toca entreno.
- Si lleva días atascada en el estudio, dale 1 o 2 micro-estrategias muy concretas para desbloquearse mañana (ej. bloques cortos de 25 min, empezar por lo más fácil).`;

  const recentTurns = hist.slice(-10).map(m => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.text }]
  }));

  try {
    const reply = await callGeminiModels(apiKey, systemPrompt, recentTurns);
    hist.push({ role: 'model', text: reply });
    localStorage.setItem('mochi_chat_history', JSON.stringify(hist.slice(-30)));
  } catch (err) {
    hist.push({
      role: 'model',
      text: `⚠️ No pude conectar con Gemini (${err.message}). Revisa tu clave en el icono 🔑 de arriba.`
    });
    localStorage.setItem('mochi_chat_history', JSON.stringify(hist));
  } finally {
    btnSend.disabled = false;
    renderChatMessages();
  }
}

// ==========================================
// 6. SISTEMA DE HÁBITOS Y RECOMPENSAS DE CONSTANCIA
// ==========================================
function getHabitsLog() {
  return JSON.parse(localStorage.getItem('habits_log') || '{}');
}

function toggleHabit(dateStr, habitId) {
  const log = getHabitsLog();
  if (!log[dateStr]) log[dateStr] = [];

  const idx = log[dateStr].indexOf(habitId);
  if (idx === -1) {
    log[dateStr].push(habitId);
  } else {
    log[dateStr].splice(idx, 1);
  }

  localStorage.setItem('habits_log', JSON.stringify(log));
  renderTodayHabits();
  renderHabitMatrix();
  renderHabitRewards();
  updateQuickWorkoutCheckUI();
  updatePostureCardUI();
  renderSummary();
}

function toggleWorkoutCheck(event) {
  if (event) event.stopPropagation();
  const todayStr = getTodayStr();
  const log = getHabitsLog();
  const wasDone = (log[todayStr] || []).includes('workout');

  toggleHabit(todayStr, 'workout');

  // Solo abrimos la ventanita al MARCAR como hecho (no al desmarcar)
  if (!wasDone) {
    openEffortModal();
  }
}

function togglePostureCheck() {
  toggleHabit(getTodayStr(), 'posture');
  updatePostureCardUI();
}

function updatePostureCardUI() {
  const btn = document.getElementById('btnPostureCheck');
  if (!btn) return;
  const todayStr = getTodayStr();
  const log = getHabitsLog();
  const isDone = (log[todayStr] || []).includes('posture');

  btn.textContent = isDone ? '✓ Postura hecha' : 'Marcar hecho';
  btn.classList.toggle('active', isDone);
}

function openEffortModal() {
  const modal = document.getElementById('effortModal');
  if (modal) modal.classList.remove('hidden');
}

function closeEffortModal() {
  const modal = document.getElementById('effortModal');
  if (modal) modal.classList.add('hidden');
}

function saveWorkoutEffort(level, label) {
  const todayStr = getTodayStr();
  const effortLog = JSON.parse(localStorage.getItem('workout_effort_log') || '{}');
  const sessionTitle = (document.getElementById('quickWorkoutTitle')?.textContent || '').trim();

  effortLog[todayStr] = {
    level,
    label,
    session: sessionTitle
  };
  localStorage.setItem('workout_effort_log', JSON.stringify(effortLog));
  closeEffortModal();
}

function updateQuickWorkoutCheckUI() {
  const btn = document.getElementById('btnQuickWorkoutCheck');
  if (!btn) return;

  const todayStr = getTodayStr();
  const log = getHabitsLog();
  const isDone = (log[todayStr] || []).includes('workout');

  btn.textContent = isDone ? '✓ Entreno hecho' : 'Marcar hecho';
  btn.classList.toggle('active', isDone);
}

function renderTodayHabits() {
  const todayStr = getTodayStr();
  const log = getHabitsLog();
  const todayDone = log[todayStr] || [];

  document.getElementById('todayHabitsCount').textContent = `${todayDone.length} / ${HABITS_CONFIG.length}`;

  const container = document.getElementById('todayHabitsContainer');
  container.innerHTML = HABITS_CONFIG.map(h => {
    const isActive = todayDone.includes(h.id);
    return `
      <button 
        class="habit-chip ${isActive ? 'active' : ''}" 
        style="--chip-color: ${h.color}"
        onclick="toggleHabit('${todayStr}', '${h.id}')">
        <span class="dot-indicator" style="background-color: ${h.color}"></span>
        <span>${h.label}</span>
      </button>
    `;
  }).join('');
}

function changeHabitMonth(delta) {
  habitViewDate.setMonth(habitViewDate.getMonth() + delta);
  renderHabitMatrix();
  renderHabitRewards();
}

function renderHabitMatrix() {
  const year = habitViewDate.getFullYear();
  const month = habitViewDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = getTodayStr();
  const log = getHabitsLog();

  const monthName = habitViewDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
  document.getElementById('habitMonthLabel').textContent =
    `${monthName.charAt(0).toUpperCase() + monthName.slice(1)} · Toca un punto`;

  let headerCells = '';
  for (let d = 1; d <= 31; d++) {
    headerCells += `<span>${d <= daysInMonth ? d : ''}</span>`;
  }

  let html = `
    <div class="matrix-row">
      <div></div>
      <div class="matrix-days-header">${headerCells}</div>
    </div>
  `;

  HABITS_CONFIG.forEach(h => {
    let dotsHtml = '';
    for (let d = 1; d <= 31; d++) {
      if (d > daysInMonth) {
        dotsHtml += `<span class="dot-cell empty-day"></span>`;
      } else {
        const mStr = String(month + 1).padStart(2, '0');
        const dStr = String(d).padStart(2, '0');
        const dateKey = `${year}-${mStr}-${dStr}`;
        const isDone = (log[dateKey] || []).includes(h.id);
        const isToday = dateKey === todayStr;

        dotsHtml += `
          <button 
            class="dot-cell ${isToday ? 'today-ring' : ''}" 
            style="${isDone ? `background-color: ${h.color};` : ''}"
            title="${h.label} · ${d}/${month + 1}"
            onclick="toggleHabit('${dateKey}', '${h.id}')">
          </button>
        `;
      }
    }

    html += `
      <div class="matrix-row">
        <div class="matrix-label">${h.label}</div>
        <div class="matrix-dots">${dotsHtml}</div>
      </div>
    `;
  });

  document.getElementById('habitMatrix').innerHTML = html;
}

function getMonthHabitStats(year, month) {
  const log = getHabitsLog();
  const prefix = `${year}-${String(month + 1).padStart(2, '0')}-`;
  let totalPoints = 0;
  let topDays = 0;

  Object.keys(log).forEach(dateKey => {
    if (dateKey.startsWith(prefix)) {
      const count = log[dateKey].length;
      totalPoints += count;
      if (count >= 4) topDays++;
    }
  });

  return { totalPoints, topDays };
}

function getHabitRewardsStore() {
  const year = habitViewDate.getFullYear();
  const month = habitViewDate.getMonth() + 1;
  const key = `habit_rewards_${year}_${month}`;
  const saved = JSON.parse(localStorage.getItem(key) || '[]');

  // Conservamos solo qué recompensas ya estaban canjeadas este mes
  const claimedById = {};
  saved.forEach(r => {
    if (r && r.claimed) claimedById[r.id] = true;
  });

  // Usamos siempre los textos, puntos y objetivos actuales del código
  const synced = DEFAULT_HABIT_REWARDS.map(r => ({
    ...r,
    claimed: Boolean(claimedById[r.id])
  }));

  localStorage.setItem(key, JSON.stringify(synced));
  return { key, data: synced };
}

function updateHabitRewardTitle(idx, newTitle) {
  const { key, data } = getHabitRewardsStore();
  data[idx].title = newTitle;
  localStorage.setItem(key, JSON.stringify(data));
}

function toggleClaimHabitReward(idx) {
  const { key, data } = getHabitRewardsStore();
  data[idx].claimed = !data[idx].claimed;
  localStorage.setItem(key, JSON.stringify(data));
  renderHabitRewards();
}

function renderHabitRewards() {
  const year = habitViewDate.getFullYear();
  const month = habitViewDate.getMonth();
  const { totalPoints, topDays } = getMonthHabitStats(year, month);
  const { data: rewards } = getHabitRewardsStore();

  document.getElementById('habitStatsBadges').innerHTML = `
    <span class="stat-chip">⭐ ${totalPoints} pts</span>
    <span class="stat-chip">🔥 ${topDays} días top</span>
  `;

  document.getElementById('habitRewardsList').innerHTML = rewards.map((r, idx) => {
    const current = r.type === 'points' ? totalPoints : topDays;
    const pct = Math.min(100, Math.round((current / r.target) * 100));
    const isUnlocked = current >= r.target;
    const reqLabel = r.type === 'points'
      ? `${current} / ${r.target} puntos`
      : `${current} / ${r.target} días top`;

    return `
      <div class="reward-box ${isUnlocked ? 'unlocked' : ''} ${r.claimed ? 'claimed' : ''}">
        <div>
          <div class="reward-req">${reqLabel}</div>
          <input 
            type="text" 
            class="reward-input" 
            value="${r.title}" 
            onchange="updateHabitRewardTitle(${idx}, this.value)"
            aria-label="Nombre del premio">
        </div>
        <div>
          <div class="reward-bar-bg" style="margin-bottom:0.45rem;">
            <div class="reward-bar-fill" style="width:${pct}%"></div>
          </div>
          <button class="btn-claim" style="width:100%;" onclick="toggleClaimHabitReward(${idx})">
            ${r.claimed ? 'Canjeado ✓' : (isUnlocked ? '¡Desbloqueado! Canjear' : `Faltan ${r.target - current}`)}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// ==========================================
// 7. COMODINES (4 AL MES, MÁX 2/SEMANA)
// ==========================================
function getISOWeekKey(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${weekNo}`;
}

function getWildcardData() {
  const now = new Date();
  const monthKey = `${now.getFullYear()}-${now.getMonth() + 1}`;
  let data = JSON.parse(localStorage.getItem('wildcards_data') || 'null');
  if (!data || data.month !== monthKey) {
    data = { month: monthKey, usedDates: [] };
    localStorage.setItem('wildcards_data', JSON.stringify(data));
  }
  return data;
}

function renderWildcards() {
  const data = getWildcardData();
  const now = new Date();
  const todayStr = getTodayStr();
  const currentWeek = getISOWeekKey(now);

  const usedTotal = data.usedDates.length;
  const remaining = Math.max(0, 4 - usedTotal);
  const usedThisWeek = data.usedDates.filter(d => {
    const [wy, wm, wd] = d.split('-').map(Number);
    return getISOWeekKey(new Date(wy, wm - 1, wd)) === currentWeek;
  }).length;
  const usedToday = data.usedDates.includes(todayStr);

  document.getElementById('wildcardCount').textContent = `${remaining} / 4`;
  const btn = document.getElementById('btnUseWildcard');
  const statusEl = document.getElementById('wildcardStatus');

  if (usedToday) {
    btn.textContent = "Comodín activo hoy ✓";
    btn.disabled = true;
    statusEl.textContent = `Usados esta semana: ${usedThisWeek}/2 · Hoy descansas sin culpa.`;
  } else if (remaining <= 0) {
    btn.textContent = "Sin comodines este mes";
    btn.disabled = true;
    statusEl.textContent = "Has agotado los 4 comodines del mes.";
  } else if (usedThisWeek >= 2) {
    btn.textContent = "Límite semanal (2/2)";
    btn.disabled = true;
    statusEl.textContent = "Ya usaste el máximo de 2 comodines esta semana.";
  } else {
    btn.textContent = "Usar comodín hoy";
    btn.disabled = false;
    statusEl.textContent = isExamMode
      ? `🎓 Modo Exámenes activo: semana de 2 entrenos sin gastar comodines (${usedThisWeek}/2 usados).`
      : `Usados esta semana: ${usedThisWeek}/2 · Máx. 2 por semana.`;
  }
}

function useWildcard() {
  const data = getWildcardData();
  const now = new Date();
  const todayStr = getTodayStr();
  const currentWeek = getISOWeekKey(now);
  const usedThisWeek = data.usedDates.filter(d => {
    const [wy, wm, wd] = d.split('-').map(Number);
    return getISOWeekKey(new Date(wy, wm - 1, wd)) === currentWeek;
  }).length;

  if (data.usedDates.length < 4 && usedThisWeek < 2 && !data.usedDates.includes(todayStr)) {
    data.usedDates.push(todayStr);
    localStorage.setItem('wildcards_data', JSON.stringify(data));
    renderWildcards();
  }
}

function resetWildcards() {
  if (confirm("¿Reiniciar los 4 comodines del mes?")) {
    const now = new Date();
    const monthKey = `${now.getFullYear()}-${now.getMonth() + 1}`;
    localStorage.setItem('wildcards_data', JSON.stringify({ month: monthKey, usedDates: [] }));
    renderWildcards();
  }
}

// ==========================================
// 8. RENDERIZADO DE GUÍA DE ENTRENAMIENTO
// ==========================================
// Guarda cada día qué fechas concretas (YYYY-MM-DD) tenían entreno programado
function snapshotTodayWorkoutSchedule() {
  const todayStr = getTodayStr();
  const todayDow = new Date().getDay();
  const autoWorkouts = getAutoWorkoutsStore();
  const hadWorkoutToday = (autoWorkouts[todayDow] || []).some(ev => ev.category === 'entreno');

  const history = JSON.parse(localStorage.getItem('laura_scheduled_history') || '{}');
  if (history[todayStr] === undefined) {
    history[todayStr] = hadWorkoutToday;
    localStorage.setItem('laura_scheduled_history', JSON.stringify(history));
  }
}

function saveWeekAndRender() {
  const w = document.getElementById('weekSelector').value;
  localStorage.setItem('plan_week', w);
  renderSession();
}

function toggleExpressMode() {
  isExpressMode = !isExpressMode;
  const btn = document.getElementById('btnExpress');
  btn.classList.toggle('active', isExpressMode);
  renderSession();
}

function getRoutineStore() {
  let r = null;
  try { r = JSON.parse(localStorage.getItem('custom_routine_store') || 'null'); } catch (e) { r = null; }
  if (!r || !r[3] || !r[5] || !r[0]) {
    r = JSON.parse(JSON.stringify(RUTINAS_GYM));
    localStorage.setItem('custom_routine_store', JSON.stringify(r));
  }
  Object.values(r).forEach(p => { p.esGym = true; });
  return r;
}

function getPlanPasos() {
  return {
    titulo: "Día de pasos · 10.000",
    esGym: false,
    bloques: [
      { nombre: "Objetivo del día", objetivo: "10.000 pasos", nota: "Camina a ritmo cómodo, repartidos durante el día" },
      { nombre: "Recuperación", objetivo: "Suave", nota: "Descanso de fuerza y carrera: movilidad y estiramientos si te apetece" }
    ]
  };
}

function buildExamFullBodyPlan() {
  const store = getRoutineStore();
  const legBloques = store[3]?.bloques || [];
  const upperBloques = store[5]?.bloques || [];
  const gluteBloques = store[0]?.bloques || [];

  const pickTopFromDay = (bloques, count, excludeNames = new Set()) => {
    const disponibles = bloques.filter(b => !excludeNames.has(b.nombre.toLowerCase()));
    const prioritarios = disponibles.filter(b => b.express);
    const secundarios = disponibles.filter(b => !b.express);
    return [...prioritarios, ...secundarios].slice(0, count);
  };

  const elegidos = [];
  const usados = new Set();

  pickTopFromDay(legBloques, 2, usados).forEach(b => {
    usados.add(b.nombre.toLowerCase());
    elegidos.push({ ...b, express: true, nota: `${b.nota} · Pierna` });
  });

  pickTopFromDay(upperBloques, 2, usados).forEach(b => {
    usados.add(b.nombre.toLowerCase());
    elegidos.push({ ...b, express: true, nota: `${b.nota} · Tren Superior` });
  });

  pickTopFromDay(gluteBloques, 1, usados).forEach(b => {
    usados.add(b.nombre.toLowerCase());
    elegidos.push({ ...b, express: true, nota: `${b.nota} · Glúteo` });
  });

  const bloquesFinales = isExpressMode
    ? [elegidos[0], elegidos[2], elegidos[4]].filter(Boolean)
    : elegidos;

  return {
    titulo: "Gimnasio · Full Body (Modo Exámenes)",
    esGym: true,
    esFullBodyExamenes: true,
    bloques: bloquesFinales
  };
}

function updateDaySelectorLabels() {
  const selector = document.getElementById('daySelector');
  if (!selector) return;

  const autoWorkouts = getAutoWorkoutsStore();

  const defaultLabels = {
    1: 'Lunes · Carrera (Fondo)',
    2: 'Martes · 10.000 pasos',
    3: 'Miércoles · Gimnasio (Pierna)',
    4: 'Jueves · Carrera (Ritmo)',
    5: 'Viernes · Gimnasio (Tren Sup.)',
    6: 'Sábado · 10.000 pasos',
    0: 'Domingo · Gimnasio (Glúteo)'
  };

  Array.from(selector.options).forEach(opt => {
    const d = parseInt(opt.value, 10);
    const dayInfo = CAL_DAYS_ORDER.find(x => x.id === d);
    const dayName = dayInfo ? dayInfo.full : '';

    if (!isExamMode) {
      opt.textContent = defaultLabels[d] || dayName;
      return;
    }

    const autoEvents = autoWorkouts[d] || [];
    const workout = autoEvents.find(ev => ev.category === 'entreno');

    if (workout) {
      const t = workout.title.toLowerCase();
      if (t.includes('full body') || t.includes('gym') || t.includes('💪')) {
        opt.textContent = `${dayName} · Gimnasio (Full Body)`;
      } else if (t.includes('carrera') || t.includes('🏃')) {
        opt.textContent = `${dayName} · Carrera (Plan 5K)`;
      } else {
        opt.textContent = `${dayName} · ${workout.title}`;
      }
    } else {
      opt.textContent = `${dayName} · Descanso activo`;
    }
  });
}

function getPlanForDay(dia) {
  if (isExamMode) {
    const wEl = document.getElementById('weekSelector');
    const semana = parseInt(wEl && wEl.value) || 1;
    const autoWorkouts = getAutoWorkoutsStore();
    const autoEvents = autoWorkouts[dia] || [];
    const workout = autoEvents.find(ev => ev.category === 'entreno');

    if (workout) {
      const t = workout.title.toLowerCase();
      if (t.includes('full body') || t.includes('gym') || t.includes('💪')) {
        return buildExamFullBodyPlan();
      }
      if (t.includes('carrera') || t.includes('🏃')) {
        return getPlanCarrera(semana, 1);
      }
    }

    return {
      titulo: "Modo Exámenes · Estudio y Descanso Activo",
      esGym: false,
      bloques: [
        { nombre: "Prioridad académica", objetivo: "Sin gastar comodín", nota: "Semana reducida a 2 entrenamientos para centrarte en estudiar" },
        { nombre: "Movimiento suave", objetivo: "Pausas activas", nota: "2 paseos cortos de 30 min tras estudiar para despejar la mente" }
      ]
    };
  }

  if (dia === 1 || dia === 4) {
    const wEl = document.getElementById('weekSelector');
    const semana = parseInt(wEl && wEl.value) || 1;
    return getPlanCarrera(semana, dia);
  }
  if (dia === 2 || dia === 6) return getPlanPasos();
  return getRoutineStore()[dia];
}

function deleteExerciseFromDay(dia, idx) {
  const routines = getRoutineStore();
  if (!routines[dia] || !routines[dia].bloques) return;
  if (!confirm('¿Eliminar este ejercicio de la rutina?')) return;
  routines[dia].bloques.splice(idx, 1);
  localStorage.setItem('custom_routine_store', JSON.stringify(routines));
  renderSession();
}

function toggleExerciseExpress(dia, idx) {
  const routines = getRoutineStore();
  if (!routines[dia] || !routines[dia].bloques || !routines[dia].bloques[idx]) return;
  routines[dia].bloques[idx].express = !routines[dia].bloques[idx].express;
  localStorage.setItem('custom_routine_store', JSON.stringify(routines));
  renderSession();
}

function renderSession() {
  const selector = document.getElementById('daySelector');
  if (!selector) return;
  const dia = parseInt(selector.value);
  const plan = getPlanForDay(dia);
  const container = document.getElementById('sessionContainer');
  const badge = document.getElementById('sessionBadge');
  const btnExpress = document.getElementById('btnExpress');
  const quickTitle = document.getElementById('quickWorkoutTitle');

  if (!plan || !plan.bloques) {
    if (badge) badge.textContent = 'Sin rutina cargada';
    if (quickTitle) quickTitle.textContent = 'Sin rutina cargada';
    if (container) container.innerHTML = '<div class="guide-card"><div class="guide-row"><div class="guide-note">No se encontraron ejercicios para este día.</div></div></div>';
    return;
  }

  if (btnExpress) {
    if (plan.esGym && plan.bloques.length > 0) {
      btnExpress.classList.remove('hidden');
    } else {
      btnExpress.classList.add('hidden');
      isExpressMode = false;
      btnExpress.classList.remove('active');
    }
  }

  const finalTitle = isExpressMode ? `${plan.titulo} (Express 30m)` : plan.titulo;
  if (badge) {
    badge.textContent = finalTitle;
    badge.className = plan.esGym ? 'session-badge' : 'session-badge run-badge';
  }
  if (quickTitle) quickTitle.textContent = finalTitle;

  const bloquesConIndice = plan.bloques.map((b, realIdx) => ({ ...b, realIdx }));
  const bloquesMostrar = (plan.esGym && isExpressMode && !plan.esFullBodyExamenes)
    ? bloquesConIndice.filter(b => b.express)
    : bloquesConIndice;

  const canEditExercises = plan.esGym && !plan.esFullBodyExamenes;

  const expressBanner = (plan.esGym && isExpressMode)
    ? `<div style="background:var(--accent-soft); color:var(--accent); padding:0.65rem 0.9rem; border-radius:12px; font-size:0.78rem; font-weight:700; margin-bottom:0.75rem;">
         ⚡ Selección clave activa: haz 3 series efectivas por ejercicio con 90s-2m de descanso.
       </div>`
    : '';

  const rowsHtml = bloquesMostrar.map((b) => `
    <div class="guide-row">
      <div class="guide-main">
        <div class="guide-title">${b.nombre}</div>
        <div class="guide-note">${b.nota || ''}</div>
      </div>
      <div style="display:flex; align-items:center; gap:0.35rem;">
        <span class="guide-pill ${!plan.esGym ? 'run-pill' : ''}">${b.objetivo}</span>
        ${canEditExercises ? `
          <button type="button"
            onclick="toggleExerciseExpress(${dia}, ${b.realIdx})"
            title="${b.express ? 'Incluido en Modo Express' : 'Añadir a Modo Express'}"
            style="border:1px solid var(--border); background:${b.express ? 'var(--accent-soft)' : 'transparent'}; color:${b.express ? 'var(--accent)' : 'var(--text-muted)'}; border-radius:8px; width:28px; height:28px; font-size:0.8rem; cursor:pointer; opacity:${b.express ? '1' : '0.45'};">
            ⚡
          </button>
        ` : ''}
        ${canEditExercises ? `<button type="button" class="del-btn" onclick="deleteExerciseFromDay(${dia}, ${b.realIdx})" title="Eliminar">✕</button>` : ''}
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    ${expressBanner}
    <div class="guide-card">
      ${rowsHtml || '<div class="guide-row"><div class="guide-note">No hay ejercicios marcados con ⚡ para este día.</div></div>'}
    </div>
  `;

  updateQuickWorkoutCheckUI();
}

// ==========================================
// 9. GRÁFICA DE PROGRESO Y OBJETIVOS POR KILO
// ==========================================
function getWeightGoals() {
  let saved = JSON.parse(localStorage.getItem('weight_goals_list') || '[]');
  // Conservamos solo qué kilos ya tenías marcados como conseguidos
  const doneByKg = {};
  saved.forEach(g => {
    if (g && g.done) doneByKg[g.kg] = true;
  });

  // Usamos siempre los textos nuevos de DEFAULT_WEIGHT_GOALS
  const synced = DEFAULT_WEIGHT_GOALS.map(g => ({
    ...g,
    done: Boolean(doneByKg[g.kg] || g.done)
  }));

  localStorage.setItem('weight_goals_list', JSON.stringify(synced));
  return synced;
}

function toggleWeightGoal(idx) {
  const goals = getWeightGoals();
  goals[idx].done = !goals[idx].done;
  localStorage.setItem('weight_goals_list', JSON.stringify(goals));
  renderWeightGoals();
}

function renderWeightGoals() {
  const goals = getWeightGoals();
  const weightLog = JSON.parse(localStorage.getItem('weight_log') || '[]');
  const minRecordedWeight = weightLog.length > 0
    ? Math.min(...weightLog.map(w => w.peso))
    : null;

  let changed = false;
  goals.forEach(g => {
    if (minRecordedWeight !== null && minRecordedWeight <= g.kg && !g.done) {
      g.done = true;
      changed = true;
    }
  });
  if (changed) {
    localStorage.setItem('weight_goals_list', JSON.stringify(goals));
  }

  const completedCount = goals.filter(g => g.done).length;
  document.getElementById('weightGoalsCounter').textContent = `${completedCount} / ${goals.length}`;

  document.getElementById('weightRewardsList').innerHTML = goals.map((g, idx) => {
    let statusTxt = 'Pendiente';
    if (g.done) {
      statusTxt = 'Conseguido ✓';
    } else if (minRecordedWeight !== null) {
      const diff = (minRecordedWeight - g.kg).toFixed(1);
      statusTxt = diff > 0 ? `Faltan ${diff} kg` : 'Conseguido ✓';
    }

    return `
      <div class="w-goal-item ${g.done ? 'achieved' : ''}">
        <div class="w-goal-left" onclick="toggleWeightGoal(${idx})">
          <div class="w-goal-check">${g.done ? '✓' : ''}</div>
          <div class="w-goal-text">
            <span class="w-goal-kg">${g.kg} kg</span> → ${g.reward}
          </div>
        </div>
        <span class="w-goal-status">${statusTxt}</span>
      </div>
    `;
  }).join('');
}

function addWeight() {
  const pesoVal = parseFloat(document.getElementById('weightInput').value);
  const grasaRaw = document.getElementById('fatInput').value.trim();
  const grasaVal = grasaRaw !== '' ? parseFloat(grasaRaw) : null;

  if (!pesoVal || pesoVal < 30 || pesoVal > 150) return;
  if (grasaVal !== null && (isNaN(grasaVal) || grasaVal < 5 || grasaVal > 65)) return;

  const list = JSON.parse(localStorage.getItem('weight_log') || '[]');
  const fecha = new Date().toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' });
  list.push({ fecha, peso: pesoVal, grasa: grasaVal });

  localStorage.setItem('weight_log', JSON.stringify(list));
  document.getElementById('weightInput').value = '';
  document.getElementById('fatInput').value = '';
  renderChart();
  renderWeightGoals();
}

function deleteWeight(idx) {
  const list = JSON.parse(localStorage.getItem('weight_log') || '[]');
  list.splice(idx, 1);
  localStorage.setItem('weight_log', JSON.stringify(list));
  renderChart();
  renderWeightGoals();
}

function renderChart() {
  const list = JSON.parse(localStorage.getItem('weight_log') || '[]');
  const listEl = document.getElementById('weightList');

  listEl.innerHTML = list.slice().reverse().map((item, i) => {
    const realIdx = list.length - 1 - i;
    const fatBadge = (item.grasa !== null && item.grasa !== undefined)
      ? `<span class="fat-tag">${item.grasa.toFixed(1)} % grasa</span>`
      : '';
    return `<div class="weight-row">
      <span>${item.fecha}</span>
      <div class="weight-metrics">
        <strong>${item.peso.toFixed(1)} kg</strong>
        ${fatBadge}
      </div>
      <button class="del-btn" onclick="deleteWeight(${realIdx})">Borrar</button>
    </div>`;
  }).join('');

  const canvas = document.getElementById('weightChart');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (list.length < 2) {
    ctx.fillStyle = '#78716C';
    ctx.font = '14px Plus Jakarta Sans, system-ui';
    ctx.textAlign = 'left';
    ctx.fillText('Añade al menos 2 registros para dibujar la gráfica.', 24, 120);
    return;
  }

  const padL = 52;
  const padR = 20;
  const padT = 20;
  const padB = 44;
  const w = canvas.width - padL - padR;
  const h = canvas.height - padT - padB;

  const minVal = 0;
  const maxVal = 100;
  const getX = i => padL + (i / (list.length - 1)) * w;
  const getY = val => padT + h - ((val - minVal) / (maxVal - minVal)) * h;

  ctx.strokeStyle = '#23201E';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(padL, padT, w, h);

  ctx.font = '500 11px Plus Jakarta Sans, system-ui';
  ctx.fillStyle = '#23201E';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';

  for (let v = 0; v <= 100; v += 20) {
    const y = getY(v);
    ctx.beginPath();
    ctx.moveTo(padL - 5, y);
    ctx.lineTo(padL, y);
    ctx.stroke();
    ctx.fillText(v, padL - 9, y);
  }

  ctx.save();
  ctx.translate(15, padT + h / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.font = '600 12px Plus Jakarta Sans, system-ui';
  ctx.fillText('Valor (kg / %)', 0, 0);
  ctx.restore();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.font = '500 11px Plus Jakarta Sans, system-ui';

  const step = Math.ceil(list.length / 7);
  list.forEach((d, i) => {
    if (i % step === 0 || i === list.length - 1) {
      const x = getX(i);
      ctx.beginPath();
      ctx.moveTo(x, padT + h);
      ctx.lineTo(x, padT + h + 5);
      ctx.stroke();
      ctx.fillText(d.fecha, x, padT + h + 8);
    }
  });

  ctx.font = '600 12px Plus Jakarta Sans, system-ui';
  ctx.fillText('Tiempo', padL + w / 2, padT + h + 26);

  ctx.strokeStyle = 'rgba(74, 124, 89, 0.45)';
  ctx.lineWidth = 1.2;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.moveTo(padL, getY(57));
  ctx.lineTo(padL + w, getY(57));
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = '#D96B52';
  ctx.lineWidth = 2.2;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  list.forEach((d, i) => {
    const x = getX(i);
    const y = getY(d.peso);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  const grasasValidas = list
    .map((d, i) => ({ idx: i, val: d.grasa }))
    .filter(item => item.val !== null && item.val !== undefined);

  if (grasasValidas.length >= 2) {
    ctx.strokeStyle = '#8B5E83';
    ctx.lineWidth = 2.2;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    grasasValidas.forEach((g, k) => {
      const x = getX(g.idx);
      const y = getY(g.val);
      if (k === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }
}

// ==========================================
// 10. CALENDARIO SEMANAL CON AUTO-ENCAJE IA
// ==========================================
const CAL_START_HOUR = 7;
const CAL_END_HOUR = 23;
const CAL_PX_PER_HOUR = 52;
const SCHEDULE_ALGO_VERSION = 'v6_gym_90min_fixed';
let aiScheduleDebounceTimer = null;

function getWeekCalendarEvents() {
  return JSON.parse(localStorage.getItem('laura_week_calendar_events') || '{}');
}

function saveWeekCalendarEvents(eventsObj) {
  localStorage.setItem('laura_week_calendar_events', JSON.stringify(eventsObj));
}

function getAutoWorkoutsStore() {
  return JSON.parse(localStorage.getItem('laura_auto_workouts') || '{}');
}

function parseTimeToHours(timeStr) {
  const [hh, mm] = (timeStr || '09:00').split(':').map(Number);
  return (isNaN(hh) ? 9 : hh) + ((isNaN(mm) ? 0 : mm) / 60);
}

function formatHoursToTime(decHours) {
  const clamped = Math.max(CAL_START_HOUR, Math.min(CAL_END_HOUR, decHours));
  const totalMins = Math.round(clamped * 60);
  const hh = Math.floor(totalMins / 60);
  const mm = totalMins % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

function addCalendarEvent() {
  const daySelect = document.getElementById('calDaySelect');
  const catSelect = document.getElementById('calCategorySelect');
  const startInput = document.getElementById('calStartTime');
  const endInput = document.getElementById('calEndTime');
  const titleInput = document.getElementById('calEventTitle');

  const dayId = daySelect ? parseInt(daySelect.value, 10) : 1;
  const category = catSelect ? catSelect.value : 'clase';
  const start = (startInput && startInput.value) || '09:00';
  const end = (endInput && endInput.value) || '11:00';
  const title = titleInput ? titleInput.value.trim() : '';

  if (!title) return;
  if (parseTimeToHours(end) <= parseTimeToHours(start)) {
    alert("La hora de fin debe ser posterior a la hora de inicio.");
    return;
  }

  const store = getWeekCalendarEvents();
  if (!store[dayId]) store[dayId] = [];

  store[dayId].push({ start, end, title, category });
  store[dayId].sort((a, b) => a.start.localeCompare(b.start));

  saveWeekCalendarEvents(store);
  if (titleInput) titleInput.value = '';
  recalculateAutoWorkouts(true);
}

function deleteCalendarEvent(dayId, idx) {
  const store = getWeekCalendarEvents();
  if (!store[dayId] || !store[dayId][idx]) return;
  const ev = store[dayId][idx];
  if (!confirm(`¿Quitar "${ev.title}" (${ev.start}-${ev.end})?`)) return;
  store[dayId].splice(idx, 1);
  saveWeekCalendarEvents(store);
  recalculateAutoWorkouts(true);
}

// Permite mover manualmente un entrenamiento automático (día y hora)
function editAutoWorkout(dayId, idx) {
  const autoWorkouts = getAutoWorkoutsStore();
  if (!autoWorkouts[dayId] || !autoWorkouts[dayId][idx]) return;

  const ev = autoWorkouts[dayId][idx];
  const dayNames = { 1: 'Lunes', 2: 'Martes', 3: 'Miércoles', 4: 'Jueves', 5: 'Viernes', 6: 'Sábado', 0: 'Domingo' };

  const newDayInput = prompt(
    `Mover "${ev.title}" (${dayNames[dayId]} ${ev.start}–${ev.end})\n\n¿A qué día lo pasas?\nEscribe el número: 1=Lun, 2=Mar, 3=Mié, 4=Jue, 5=Vie, 6=Sáb, 0=Dom`,
    String(dayId)
  );
  if (newDayInput === null) return;

  const newDayId = parseInt(newDayInput.trim(), 10);
  if (isNaN(newDayId) || newDayId < 0 || newDayId > 6) {
    alert("Día no válido. Usa un número del 0 (Dom) al 6 (Sáb).");
    return;
  }

  const newStartInput = prompt(`¿A qué hora quieres empezar? (formato HH:MM)`, ev.start);
  if (newStartInput === null) return;
  const newStart = newStartInput.trim();
  if (!/^\d{2}:\d{2}$/.test(newStart)) {
    alert("Formato de hora no válido. Usa HH:MM (ej. 09:30).");
    return;
  }

  const durationH = Math.max(0.25, parseTimeToHours(ev.end) - parseTimeToHours(ev.start));
  const newEnd = formatHoursToTime(parseTimeToHours(newStart) + durationH);

  // 1. Quitamos el entreno del día antiguo
  autoWorkouts[dayId].splice(idx, 1);

  // 2. Quitamos los paseos automáticos del día destino para no solapar
  autoWorkouts[newDayId] = (autoWorkouts[newDayId] || []).filter(item => item.category === 'entreno');

  // 3. Añadimos el entreno en el nuevo día y hora marcado como manual
  autoWorkouts[newDayId].push({
    ...ev,
    start: newStart,
    end: newEnd,
    isManual: true
  });

  // 4. Recalculamos las pausas activas en el día antiguo si ya no tiene entreno
  const store = getWeekCalendarEvents();
  const oldDayHasWorkout = autoWorkouts[dayId].some(item => item.category === 'entreno');
  if (!oldDayHasWorkout) {
    autoWorkouts[dayId] = isExamMode
      ? scheduleExamStudyWalksForDay(store[dayId] || [])
      : scheduleSplitWalkBlocksForDay(store[dayId] || []);
  }

  localStorage.setItem('laura_auto_workouts', JSON.stringify(autoWorkouts));
  renderWeeklyCalendar();
  updateDaySelectorLabels();
  renderSession();
}

function clearWeekEvents() {
  if (confirm("¿Borrar todos los bloques ocupados de la semana?")) {
    localStorage.removeItem('laura_week_calendar_events');
    localStorage.removeItem('laura_last_schedule_note');
    recalculateAutoWorkouts(false);
  }
}

function findFreeSlotsForDay(events, minDurationHours, customBuffer = 0.25, customStart = 8.0, customEnd = 22.0) {
  const busy = (events || [])
    .map(e => ({
      start: Math.max(customStart, parseTimeToHours(e.start) - customBuffer),
      end: Math.min(customEnd, parseTimeToHours(e.end) + customBuffer)
    }))
    .filter(b => b.end > b.start)
    .sort((a, b) => a.start - b.start);

  const merged = [];
  busy.forEach(b => {
    if (!merged.length || b.start > merged[merged.length - 1].end) {
      merged.push({ ...b });
    } else {
      merged[merged.length - 1].end = Math.max(merged[merged.length - 1].end, b.end);
    }
  });

  const free = [];
  let cursor = customStart;
  merged.forEach(b => {
    if (b.start - cursor >= minDurationHours - 0.001) {
      free.push({ start: cursor, end: b.start });
    }
    cursor = Math.max(cursor, b.end);
  });
  if (customEnd - cursor >= minDurationHours - 0.001) {
    free.push({ start: cursor, end: customEnd });
  }
  return free;
}

function scoreFreeSlotForActivity(slot, durationHours, dayEvents, activityType) {
  const step = 0.25;
  let bestStart = slot.start;
  let bestScore = -9999;

  const maxStart = Math.max(slot.start, slot.end - durationHours);
  for (let t = slot.start; t <= maxStart + 0.001; t += step) {
    const startCandidate = Math.min(t, maxStart);
    let score = 100;
    const mid = startCandidate + durationHours / 2;

    if (mid >= 13.5 && mid <= 15.0) score -= 50;
    if (mid >= 20.75 && mid <= 22.0) score -= 35;

    if (activityType === 'gym') {
      if ((startCandidate >= 9.0 && startCandidate <= 12.0) || (startCandidate >= 17.0 && startCandidate <= 19.0)) {
        score += 20;
      }
      if (slot.end - slot.start >= durationHours + 0.5) score += 10;
    } else if (activityType === 'run') {
      if ((startCandidate >= 8.5 && startCandidate <= 11.5) || (startCandidate >= 17.5 && startCandidate <= 19.5)) {
        score += 22;
      }
    } else if (activityType === 'walk') {
      if (startCandidate >= 8.5 && startCandidate <= 12.5) score += 35;
      else if (startCandidate >= 16.0 && startCandidate <= 19.5) score += 22;
      else if (startCandidate < 13.5) score += 15;

      const hasAfternoonStudyOrClass = dayEvents.some(ev => {
        const evStart = parseTimeToHours(ev.start);
        const evDur = parseTimeToHours(ev.end) - evStart;
        return (ev.category === 'estudio' || ev.category === 'clase') && evDur >= 1.5 && evStart >= 14.0;
      });
      if (hasAfternoonStudyOrClass && startCandidate < 13.0) {
        score += 20;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestStart = startCandidate;
    }
  }

  return { start: bestStart, score: bestScore };
}

function getDayBusyHours(events) {
  return (events || []).reduce((acc, ev) => {
    return acc + Math.max(0, parseTimeToHours(ev.end) - parseTimeToHours(ev.start));
  }, 0);
}

function scheduleSplitWalkBlocksForDay(dayEvents) {
  const TARGET_MINS = 120;
  const idealBlockHours = 40 / 60;
  const gapOptions = [2.25, 1.75, 1.25];

  for (const minGap of gapOptions) {
    const tempEvents = [...dayEvents];
    const placedBlocks = [];

    for (let i = 0; i < 3; i++) {
      const freeSlots = findFreeSlotsForDay(tempEvents, idealBlockHours, 0.25, 8.0, 21.5);
      if (!freeSlots.length) break;

      let bestChoice = null;
      freeSlots.forEach(slot => {
        const scored = scoreFreeSlotForActivity(slot, idealBlockHours, dayEvents, 'walk');
        if (!bestChoice || scored.score > bestChoice.score) {
          bestChoice = scored;
        }
      });

      const startH = bestChoice.start;
      const endH = startH + idealBlockHours;
      placedBlocks.push({
        start: formatHoursToTime(startH),
        end: formatHoursToTime(endH),
        title: '🚶‍♀️ Paseo (40m)',
        category: 'paseo'
      });

      tempEvents.push({
        start: formatHoursToTime(Math.max(7.0, startH - minGap)),
        end: formatHoursToTime(Math.min(23.0, endH + minGap))
      });
    }

    if (placedBlocks.length === 3) {
      return placedBlocks.sort((a, b) => a.start.localeCompare(b.start));
    }
  }

  let rawFree = findFreeSlotsForDay(dayEvents, 10 / 60, 10 / 60, 8.0, 22.0);
  let totalAvailMins = rawFree.reduce((sum, s) => sum + Math.floor((s.end - s.start) * 60), 0);

  if (totalAvailMins < TARGET_MINS) {
    rawFree = findFreeSlotsForDay(dayEvents, 10 / 60, 0, CAL_START_HOUR, CAL_END_HOUR);
    totalAvailMins = rawFree.reduce((sum, s) => sum + Math.floor((s.end - s.start) * 60), 0);
  }

  if (!rawFree.length || totalAvailMins <= 0) return [];

  const avgSlotMins = totalAvailMins / rawFree.length;
  let desiredCount = 3;
  if (avgSlotMins < 40) {
    desiredCount = Math.min(10, Math.max(rawFree.length, Math.ceil(TARGET_MINS / Math.max(12, avgSlotMins))));
  }

  const effectiveTarget = Math.min(TARGET_MINS, totalAvailMins);
  const slotCapacities = rawFree.map(s => ({
    start: s.start,
    end: s.end,
    capMins: Math.floor((s.end - s.start) * 60),
    assignedMins: 0
  }));

  let remaining = effectiveTarget;
  while (remaining > 0) {
    let progressed = false;
    for (const sc of slotCapacities) {
      if (remaining <= 0) break;
      const room = sc.capMins - sc.assignedMins;
      if (room > 0) {
        const chunk = Math.min(remaining, room, Math.max(1, Math.ceil(effectiveTarget / desiredCount)));
        sc.assignedMins += chunk;
        remaining -= chunk;
        progressed = true;
      }
    }
    if (!progressed) break;
  }

  const adaptiveBlocks = [];
  slotCapacities.forEach(sc => {
    if (sc.assignedMins < 10) return;

    const pieces = Math.max(1, Math.min(
      Math.floor(sc.assignedMins / 10),
      Math.round((sc.assignedMins / effectiveTarget) * desiredCount)
    ));

    const basePieceMins = Math.floor(sc.assignedMins / pieces);
    let extraMins = sc.assignedMins % pieces;
    const totalWindowMins = sc.capMins;
    const gapBetweenPieces = pieces > 1
      ? Math.max(0, Math.floor((totalWindowMins - sc.assignedMins) / (pieces - 1)))
      : 0;

    let cursorMins = Math.round(sc.start * 60);
    for (let p = 0; p < pieces; p++) {
      const durMins = basePieceMins + (extraMins > 0 ? 1 : 0);
      if (extraMins > 0) extraMins--;
      if (durMins < 8) continue;

      const startH = cursorMins / 60;
      const endH = (cursorMins + durMins) / 60;
      adaptiveBlocks.push({
        start: formatHoursToTime(startH),
        end: formatHoursToTime(endH),
        title: `🚶‍♀️ Paseo (${durMins}m)`,
        category: 'paseo'
      });

      cursorMins += durMins + gapBetweenPieces;
    }
  });

  return adaptiveBlocks.sort((a, b) => a.start.localeCompare(b.start));
}

function scheduleExamStudyWalksForDay(dayEvents) {
  const tempEvents = [...dayEvents];
  const blocks = [];
  const dur = 0.5;

  for (let i = 0; i < 2; i++) {
    const freeSlots = findFreeSlotsForDay(tempEvents, dur, 0.25, 8.0, 21.5);
    if (!freeSlots.length) break;

    let bestChoice = null;
    freeSlots.forEach(slot => {
      const scored = scoreFreeSlotForActivity(slot, dur, dayEvents, 'walk');
      if (!bestChoice || scored.score > bestChoice.score) {
        bestChoice = scored;
      }
    });

    const startH = bestChoice.start;
    const endH = startH + dur;
    blocks.push({
      start: formatHoursToTime(startH),
      end: formatHoursToTime(endH),
      title: '🚶‍♀️ Pausa activa (30m)',
      category: 'paseo'
    });

    tempEvents.push({
      start: formatHoursToTime(Math.max(7.0, startH - 2.5)),
      end: formatHoursToTime(Math.min(23.0, endH + 2.5))
    });
  }

  return blocks.sort((a, b) => a.start.localeCompare(b.start));
}

function recalculateAutoWorkouts(triggerAI = false) {
  const store = getWeekCalendarEvents();

  const sessionsToPlace = isExamMode
    ? [
        { id: 'exam_gym', type: 'gym', label: '💪 Full Body', preferredDays: [3, 4, 2, 5, 6, 1, 0], duration: 1.25 },
        { id: 'exam_run', type: 'run', label: '🏃 Carrera 5K', preferredDays: [6, 0, 1, 5, 2, 4, 3], duration: 0.75 }
      ]
    : [
        { id: 'gym1', type: 'gym', label: '💪 Pierna', preferredDays: [3, 2, 4, 6, 1, 5, 0], duration: 1.5 },
        { id: 'gym2', type: 'gym', label: '💪 Tren Sup.', preferredDays: [5, 6, 4, 2, 3, 1, 0], duration: 1.5 },
        { id: 'gym3', type: 'gym', label: '💪 Glúteo', preferredDays: [0, 6, 5, 2, 4, 3, 1], duration: 1.5 },
        { id: 'run1', type: 'run', label: '🏃 Carrera 1', preferredDays: [1, 2, 4, 6, 3, 5, 0], duration: 0.75 },
        { id: 'run2', type: 'run', label: '🏃 Carrera 2', preferredDays: [4, 2, 6, 0, 1, 3, 5], duration: 0.75 }
      ];

  const assignedByDay = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
  const usedWorkoutDays = new Set();

  // 1. Primero rescatamos los entrenos movidos manualmente para no duplicarlos ni perderlos
  const prevAuto = getAutoWorkoutsStore();
  const manualWorkoutTitles = new Set();

  CAL_DAYS_ORDER.forEach(d => {
    const manuals = (prevAuto[d.id] || []).filter(ev => ev.category === 'entreno' && ev.isManual);
    if (manuals.length > 0) {
      assignedByDay[d.id].push(...manuals);
      usedWorkoutDays.add(d.id);
      manuals.forEach(m => manualWorkoutTitles.add(m.title.toLowerCase()));
    }
  });

  // 2. Colocamos automáticamente solo los que no fueron movidos manualmente
  sessionsToPlace.forEach(sess => {
    if (manualWorkoutTitles.has(sess.label.toLowerCase()) ||
        [...manualWorkoutTitles].some(t => t.includes(sess.label.toLowerCase()))) {
      return;
    }

    let placed = false;

    for (const d of sess.preferredDays) {
      if (usedWorkoutDays.has(d)) continue;
      const dayEvents = store[d] || [];
      const busyHours = getDayBusyHours(dayEvents);

      if (busyHours >= 7.5 && d === sess.preferredDays[0]) continue;

      let finalDur = sess.duration;
      let expressTag = '';
      let freeSlots = findFreeSlotsForDay(dayEvents, finalDur);

      if ((!freeSlots.length || busyHours >= 5.5) && sess.type === 'gym') {
        const shortSlots = findFreeSlotsForDay(dayEvents, 0.75);
        if (shortSlots.length) {
          freeSlots = shortSlots;
          finalDur = 0.75;
          expressTag = ' (Express)';
        }
      }

      if (freeSlots.length) {
        let bestChoice = null;
        freeSlots.forEach(slot => {
          const candidate = scoreFreeSlotForActivity(slot, finalDur, dayEvents, sess.type);
          if (!bestChoice || candidate.score > bestChoice.score) {
            bestChoice = candidate;
          }
        });

        assignedByDay[d].push({
          start: formatHoursToTime(bestChoice.start),
          end: formatHoursToTime(bestChoice.start + finalDur),
          title: `${sess.label}${expressTag}`,
          category: 'entreno'
        });
        usedWorkoutDays.add(d);
        placed = true;
        break;
      }
    }

    if (!placed) {
      const fallbackDay = sess.preferredDays[0];
      assignedByDay[fallbackDay].push({
        start: '19:30',
        end: '20:15',
        title: `${sess.label} (Express)`,
        category: 'entreno'
      });
      usedWorkoutDays.add(fallbackDay);
    }
  });

  // 3. En los días sin entreno colocamos los bloques de paseo / pausas activas
  CAL_DAYS_ORDER.forEach(d => {
    if (!usedWorkoutDays.has(d.id)) {
      assignedByDay[d.id] = isExamMode
        ? scheduleExamStudyWalksForDay(store[d.id] || [])
        : scheduleSplitWalkBlocksForDay(store[d.id] || []);
    }
  });

  localStorage.setItem('laura_auto_workouts', JSON.stringify(assignedByDay));
  localStorage.setItem('laura_schedule_algo_version', `${SCHEDULE_ALGO_VERSION}_${isExamMode ? 'exam' : 'normal'}`);
  renderWeeklyCalendar();
  updateDaySelectorLabels();
  renderSession();

  if (triggerAI) {
    clearTimeout(aiScheduleDebounceTimer);
    aiScheduleDebounceTimer = setTimeout(() => {
      refineScheduleWithMochiBackground();
    }, 1200);
  }
}

async function refineScheduleWithMochiBackground() {
  const apiKey = (localStorage.getItem('gemini_api_key') || '').trim();
  const resultEl = document.getElementById('bestSlotResult');
  if (!apiKey || !resultEl) return;

  const store = getWeekCalendarEvents();
  const autoWorkouts = getAutoWorkoutsStore();
  const cycleSel = document.getElementById('cycleSelector');
  const fase = cycleSel ? cycleSel.selectedOptions[0].text : 'Folicular';

  const totalBloques = Object.values(store).reduce((acc, arr) => acc + arr.length, 0);
  if (totalBloques === 0) return;

  const categoryLabels = {
    clase: 'Clase/Lab',
    estudio: 'Estudio',
    casa: 'Casa/Comida',
    paseo: 'Paseo/Pasos',
    plan: 'Plan/Viaje'
  };

  const resumen = CAL_DAYS_ORDER.map(d => {
    const ocupados = (store[d.id] || []).map(e => `${e.start}-${e.end} [${categoryLabels[e.category] || 'Ocupado'}] ${e.title}`);
    const entrenos = (autoWorkouts[d.id] || []).map(e => `${e.start}-${e.end} ${e.title}`);
    return `- ${d.full}: Ocupado: ${ocupados.length ? ocupados.join(', ') : 'nada'} | Planificado: ${entrenos.length ? entrenos.join(', ') : 'descanso'}`;
  }).join('\n');

  const prompt = `Revisa cómo han quedado encajados mis entrenos (${isExamMode ? 'Modo Exámenes: 2 sesiones/semana sin gastar comodines' : 'semana habitual: fuerza + 5K'}) y los bloques de paseo en los días de descanso, según mis obligaciones (incluyendo comidas, cocina y tareas de casa porque vivo sola) y mi fase del ciclo (${fase}):

${resumen}

Dame 2 consejos brevísimos (máximo 3 líneas en total) sobre cómo aprovechar mejor esos bloques y si algún día conviene Modo Express (30m). Tono cercano y directo.`;

  try {
    const reply = await callGeminiModels(
      apiKey,
      "Eres Mochi, coach práctica que ayuda a encajar fuerza, 5K y paseos diarios alrededor de la vida universitaria.",
      [{ role: "user", parts: [{ text: prompt }] }]
    );
    localStorage.setItem('laura_last_schedule_note', reply);
    renderWeeklyCalendar();
  } catch (e) {
    // Si falla la red, se mantiene el encaje local
  }
}

function renderWeeklyCalendar() {
  const gridEl = document.getElementById('weekScheduleGrid');
  const resultEl = document.getElementById('bestSlotResult');
  if (!gridEl) return;

  const store = getWeekCalendarEvents();
  const autoWorkouts = getAutoWorkoutsStore();
  const savedAlgoVer = localStorage.getItem('laura_schedule_algo_version');
  const expectedVer = `${SCHEDULE_ALGO_VERSION}_${isExamMode ? 'exam' : 'normal'}`;

  if (!Object.keys(autoWorkouts).length || savedAlgoVer !== expectedVer) {
    recalculateAutoWorkouts(false);
    return;
  }

  const todayDay = new Date().getDay();
  const totalHours = CAL_END_HOUR - CAL_START_HOUR;
  const totalHeight = totalHours * CAL_PX_PER_HOUR;

  const headerHtml = `
    <div class="week-grid-header">
      <div class="week-grid-corner"></div>
      ${CAL_DAYS_ORDER.map(d => `
        <div class="week-day-col-header ${d.id === todayDay ? 'is-today' : ''}">${d.short}</div>
      `).join('')}
    </div>
  `;

  let hoursAxisHtml = `<div class="week-hours-axis" style="height:${totalHeight}px;">`;
  for (let h = CAL_START_HOUR; h <= CAL_END_HOUR; h++) {
    const topPx = (h - CAL_START_HOUR) * CAL_PX_PER_HOUR;
    const label = `${String(h).padStart(2, '0')}:00`;
    hoursAxisHtml += `<div class="week-hour-label" style="position:absolute; top:${topPx}px; left:0; right:0;">${label}</div>`;
  }
  hoursAxisHtml += `</div>`;

  const dayColumnsHtml = CAL_DAYS_ORDER.map(d => {
    const userEvents = (store[d.id] || []).map((ev, idx) => ({ ...ev, idx, isAuto: false }));
    const autoEvents = (autoWorkouts[d.id] || []).map((ev, idx) => ({ ...ev, idx, isAuto: true }));
    const allEvents = [...userEvents, ...autoEvents];

    const blocksHtml = allEvents.map(ev => {
      const startH = Math.max(CAL_START_HOUR, parseTimeToHours(ev.start));
      const endH = Math.min(CAL_END_HOUR, parseTimeToHours(ev.end));
      const durationH = Math.max(0.2, endH - startH);
      const topPx = (startH - CAL_START_HOUR) * CAL_PX_PER_HOUR;
      const heightPx = Math.max(24, durationH * CAL_PX_PER_HOUR - 2);
      const catClass = `cat-${ev.category || 'clase'}`;
      const isEditableWorkout = ev.isAuto && ev.category === 'entreno';
      const clickAttr = ev.isAuto
        ? (isEditableWorkout ? `onclick="editAutoWorkout(${d.id}, ${ev.idx})"` : '')
        : `onclick="deleteCalendarEvent(${d.id}, ${ev.idx})"`;
      const titleAttr = ev.isAuto
        ? (isEditableWorkout ? `${ev.start}-${ev.end} · ${ev.title} (Toca para mover de día/hora)` : `${ev.start}-${ev.end} · ${ev.title} (Asignado automáticamente)`)
        : `${ev.start}-${ev.end} · ${ev.title} (Toca para borrar)`;

      return `
        <div 
          class="cal-block ${catClass}" 
          style="top:${topPx}px; height:${heightPx}px;" 
          title="${titleAttr}"
          ${clickAttr}>
          <span class="cal-block-time">${ev.start}–${ev.end}</span>
          <span class="cal-block-title">${ev.title}</span>
        </div>
      `;
    }).join('');

    return `
      <div class="week-day-column" style="height:${totalHeight}px; --hour-px:${CAL_PX_PER_HOUR}px;">
        ${blocksHtml}
      </div>
    `;
  }).join('');

  gridEl.innerHTML = `${headerHtml}<div class="week-grid-body">${hoursAxisHtml}${dayColumnsHtml}</div>`;

  if (resultEl) {
    const resumenDias = CAL_DAYS_ORDER
      .filter(d => (autoWorkouts[d.id] || []).length > 0)
      .map(d => {
        const s = autoWorkouts[d.id].map(x => `${x.title} (${x.start})`).join(', ');
        return `<strong>${d.short}:</strong> ${s}`;
      })
      .join(' · ');

    const bannerTitle = isExamMode
      ? '🎓 Modo Exámenes activo · 2 entrenos/semana (comodines protegidos)'
      : '⚡ Encaje automático actualizado';
    const aiNote = localStorage.getItem('laura_last_schedule_note');
    resultEl.innerHTML = `
      <div class="best-slot-title">${bannerTitle}</div>
      <div>${resumenDias}</div>
      ${aiNote ? `<div style="margin-top:0.45rem; padding-top:0.45rem; border-top:1px dashed #B8D4BE;">${formatMarkdownBasic(aiNote)}</div>` : ''}
    `;
  }
}

let currentSummaryPeriod = 'week';

const HABIT_ADVICE_MAP = {
  wake: "Pon el móvil lejos de la cama y prepara la ropa/desayuno la noche anterior para reducir la fricción.",
  workout: "Si vas justa de tiempo o energía, activa el Modo Express (30 min): vale mucho más cumplir corto que fallar.",
  steps: "Intenta meter un paseo corto nada más desayunar o al terminar de comer para que no se acumule todo al final del día.",
  study: "Prueba a empezar con un bloque muy corto de 25 minutos sin móvil; lo que más cuesta es arrancar.",
  protein: "Asegura una fuente rápida de proteína en desayuno y merienda (yogur griego, huevos, pavo o batido) para no llegar justa a la cena.",
  sleep: "Ponte una alarma 30 minutos antes de dormir para ir bajando el ritmo y deja una botella de agua siempre a la vista.",
  posture: "Haz los 4 ejercicios de cuello en una pausa de estudio o justo antes de acostarte: solo te llevan 5 minutos."
};

function isSummaryUnlocked(period, now) {
  const day = now.getDay();          // 0 = Domingo
  const date = now.getDate();
  const month = now.getMonth();      // 0 = Enero, 11 = Diciembre
  const lastDayOfMonth = new Date(now.getFullYear(), month + 1, 0).getDate();

  if (period === 'week') return day === 0;                        // Solo domingos
  if (period === 'month') return date === lastDayOfMonth;         // Solo último día del mes
  if (period === 'year') return month === 11 && date === 31;      // Solo 31 de diciembre
  return false;
}

function formatDeltaBadge(current, previous, label) {
  const diff = current - previous;
  if (diff > 0) return `<span class="stat-delta up">▲ +${diff} vs. ${label}</span>`;
  if (diff < 0) return `<span class="stat-delta down">▼ ${diff} vs. ${label}</span>`;
  return `<span class="stat-delta same">= igual que ${label}</span>`;
}

function getMaxStreakInDates(dateKeys, log, minHabits = 4) {
  const topDates = dateKeys
    .filter(k => (log[k] || []).length >= minHabits)
    .sort();

  let maxStreak = 0;
  let currentStreak = 0;
  let prevTime = null;

  topDates.forEach(dStr => {
    const [y, m, d] = dStr.split('-').map(Number);
    const t = new Date(y, m - 1, d).getTime();
    if (prevTime !== null && Math.round((t - prevTime) / 86400000) === 1) {
      currentStreak++;
    } else {
      currentStreak = 1;
    }
    if (currentStreak > maxStreak) maxStreak = currentStreak;
    prevTime = t;
  });

  return maxStreak;
}

function renderSummary(period) {
  if (period) currentSummaryPeriod = period;

  const btnW = document.getElementById('btnSumWeek');
  const btnM = document.getElementById('btnSumMonth');
  const btnY = document.getElementById('btnSumYear');
  if (btnW && btnM && btnY) {
    btnW.classList.toggle('active', currentSummaryPeriod === 'week');
    btnM.classList.toggle('active', currentSummaryPeriod === 'month');
    btnY.classList.toggle('active', currentSummaryPeriod === 'year');
  }

  const lockedBox = document.getElementById('summaryLockedBox');
  const contentBox = document.getElementById('summaryContent');
  if (!lockedBox || !contentBox) return;

  const now = new Date();

  // Si hoy es día de cierre (domingo / fin de mes / 31 dic), mostramos el actual.
  // Si no, mostramos congelado el periodo ANTERIOR completo para que nunca cambie día a día.
  const isClosingDay = isSummaryUnlocked(currentSummaryPeriod, now);
  const offset = isClosingDay ? 0 : 1;

  lockedBox.classList.add('hidden');
  contentBox.classList.remove('hidden');

  const gridEl = document.getElementById('summaryStatsGrid');
  const effortEl = document.getElementById('summaryEffortLine');
  const goldEl = document.getElementById('summaryGoldBox');
  const highlightEl = document.getElementById('summaryHighlightBox');
  const breakdownEl = document.getElementById('summaryHabitsBreakdown');
  const adviceEl = document.getElementById('summaryAdviceBox');

  const log = getHabitsLog();
  const effortLog = JSON.parse(localStorage.getItem('workout_effort_log') || '{}');

  const targetWeekDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (7 * offset));
  const prevWeekDate = new Date(targetWeekDate.getFullYear(), targetWeekDate.getMonth(), targetWeekDate.getDate() - 7);
  const currentWeekKey = getISOWeekKey(targetWeekDate);
  const prevWeekKey = getISOWeekKey(prevWeekDate);

  const targetMonthDate = new Date(now.getFullYear(), now.getMonth() - offset, 1);
  const prevMonthDate = new Date(targetMonthDate.getFullYear(), targetMonthDate.getMonth() - 1, 1);
  const currentMonthPrefix = `${targetMonthDate.getFullYear()}-${String(targetMonthDate.getMonth() + 1).padStart(2, '0')}-`;
  const prevMonthPrefix = `${prevMonthDate.getFullYear()}-${String(prevMonthDate.getMonth() + 1).padStart(2, '0')}-`;

  const targetYear = now.getFullYear() - offset;
  const currentYearPrefix = `${targetYear}-`;
  const prevYearPrefix = `${targetYear - 1}-`;

  const prevLabel = currentSummaryPeriod === 'year'
    ? 'año ant.'
    : (currentSummaryPeriod === 'month' ? 'mes ant.' : 'sem. ant.');

  const totalDaysExpected = currentSummaryPeriod === 'year'
    ? ((targetYear % 4 === 0 && (targetYear % 100 !== 0 || targetYear % 400 === 0)) ? 366 : 365)
    : (currentSummaryPeriod === 'month'
        ? new Date(targetMonthDate.getFullYear(), targetMonthDate.getMonth() + 1, 0).getDate()
        : 7);

  const isInPeriod = (dateStr) => {
    if (currentSummaryPeriod === 'year') return dateStr.startsWith(currentYearPrefix);
    if (currentSummaryPeriod === 'month') return dateStr.startsWith(currentMonthPrefix);
    const [y, m, d] = dateStr.split('-').map(Number);
    return getISOWeekKey(new Date(y, m - 1, d)) === currentWeekKey;
  };

  const isInPrevPeriod = (dateStr) => {
    if (currentSummaryPeriod === 'year') return dateStr.startsWith(prevYearPrefix);
    if (currentSummaryPeriod === 'month') return dateStr.startsWith(prevMonthPrefix);
    const [y, m, d] = dateStr.split('-').map(Number);
    return getISOWeekKey(new Date(y, m - 1, d)) === prevWeekKey;
  };

  let totalPoints = 0, workouts = 0, topDays = 0;
  let prevPoints = 0, prevWorkouts = 0, prevTopDays = 0;
  const countsByHabit = {};
  HABITS_CONFIG.forEach(h => { countsByHabit[h.id] = 0; });

  const periodDateKeys = [];
  const pointsByDay = {};
  const pointsByWeek = {};
  const pointsByMonth = {};

  Object.keys(log).forEach(dateStr => {
    const habits = log[dateStr] || [];
    const pts = habits.length;

    if (isInPeriod(dateStr)) {
      periodDateKeys.push(dateStr);
      totalPoints += pts;
      if (habits.includes('workout')) workouts++;
      if (pts >= 4) topDays++;
      habits.forEach(id => {
        if (countsByHabit[id] !== undefined) countsByHabit[id]++;
      });

      pointsByDay[dateStr] = pts;

      const [y, m, d] = dateStr.split('-').map(Number);
      const wk = getISOWeekKey(new Date(y, m - 1, d));
      pointsByWeek[wk] = (pointsByWeek[wk] || 0) + pts;

      const mo = dateStr.slice(0, 7);
      pointsByMonth[mo] = (pointsByMonth[mo] || 0) + pts;
    } else if (isInPrevPeriod(dateStr)) {
      prevPoints += pts;
      if (habits.includes('workout')) prevWorkouts++;
      if (pts >= 4) prevTopDays++;
    }
  });

  const maxStreak = getMaxStreakInDates(periodDateKeys, log, 4);
  const missedLog = JSON.parse(localStorage.getItem('laura_missed_workouts_log') || '[]');
  const missedInPeriod = missedLog.filter(dateStr => isInPeriod(dateStr)).length;

  gridEl.innerHTML = `
    <div class="summary-stat-box">
      <div class="summary-stat-num">${workouts}</div>
      <div class="summary-stat-label">💪 Entrenos</div>
      ${formatDeltaBadge(workouts, prevWorkouts, prevLabel)}
    </div>
    <div class="summary-stat-box">
      <div class="summary-stat-num">${totalPoints}</div>
      <div class="summary-stat-label">⭐ Puntos</div>
      ${formatDeltaBadge(totalPoints, prevPoints, prevLabel)}
    </div>
    <div class="summary-stat-box">
      <div class="summary-stat-num">${topDays}</div>
      <div class="summary-stat-label">🔥 Días top</div>
      ${formatDeltaBadge(topDays, prevTopDays, prevLabel)}
    </div>
    <div class="summary-stat-box">
      <div class="summary-stat-num">${maxStreak}</div>
      <div class="summary-stat-label">🔗 Racha máx.</div>
      <span class="stat-delta same">días ≥4 hábitos</span>
    </div>
    <div class="summary-stat-box">
      <div class="summary-stat-num" style="color:${missedInPeriod > 0 ? '#DC2626' : 'var(--sage)'};">${missedInPeriod}</div>
      <div class="summary-stat-label">⚠️ Faltas</div>
      <span class="stat-delta same">sin comodín</span>
    </div>
  `;

  if (effortEl) {
    const counts = { facil: 0, normal: 0, duro: 0, agotada: 0 };
    Object.entries(effortLog).forEach(([dateStr, info]) => {
      if (isInPeriod(dateStr) && info && counts[info.level] !== undefined) {
        counts[info.level]++;
      }
    });
    const totalEffort = counts.facil + counts.normal + counts.duro + counts.agotada;
    const statusSuffix = isClosingDay ? '' : ' (mostrando último periodo cerrado)';
    effortEl.textContent = totalEffort === 0
      ? `Sensaciones: aún sin registros en este periodo.${statusSuffix}`
      : `Sensaciones: 😊 ${counts.facil} · 💪 ${counts.normal} · 🥵 ${counts.duro} · 😵 ${counts.agotada}${statusSuffix}`;
  }

  if (goldEl) {
    if (currentSummaryPeriod === 'year') {
      const weightLog = JSON.parse(localStorage.getItem('weight_log') || '[]');
      const goals = getWeightGoals();
      const goalsDone = goals.filter(g => g.done).length;

      let weightSummaryText = 'Añade registros de peso en Progreso para ver tu evolución anual.';
      if (weightLog.length >= 2) {
        const startW = weightLog[0].peso;
        const endW = weightLog[weightLog.length - 1].peso;
        const diffW = (endW - startW).toFixed(1);
        const diffLabel = parseFloat(diffW) < 0 ? `${diffW} kg` : `+${diffW} kg`;
        weightSummaryText = `Empezaste en <strong>${startW.toFixed(1)} kg</strong> y terminas en <strong>${endW.toFixed(1)} kg</strong> (<strong>${diffLabel}</strong>).`;
      } else if (weightLog.length === 1) {
        weightSummaryText = `Peso registrado: <strong>${weightLog[0].peso.toFixed(1)} kg</strong>.`;
      }

      goldEl.classList.remove('hidden');
      goldEl.innerHTML = `
        <div class="summary-gold-title">✨ Tu Resumen de Oro ${targetYear}</div>
        <div>${weightSummaryText}<br>Has desbloqueado <strong>${goalsDone} / ${goals.length} objetivos</strong> de tu lista de premios.</div>
      `;
    } else {
      goldEl.classList.add('hidden');
    }
  }

  if (highlightEl) {
    if (currentSummaryPeriod === 'week') {
      const entries = Object.entries(pointsByDay).sort((a, b) => b[1] - a[1]);
      if (entries.length) {
        const [bestDate, bestPts] = entries[0];
        const [y, m, d] = bestDate.split('-').map(Number);
        const dayName = new Date(y, m - 1, d).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric' });
        highlightEl.classList.remove('hidden');
        highlightEl.innerHTML = `
          <div class="summary-highlight-title">🏆 Tu día top de la semana ${isClosingDay ? '' : '(anterior)'}</div>
          <div>El <strong>${dayName}</strong> arrasaste con <strong>${bestPts} / ${HABITS_CONFIG.length} hábitos</strong> cumplidos. ¡Intenta repetir esa misma organización de horarios!</div>
        `;
      } else {
        highlightEl.classList.add('hidden');
      }
    } else if (currentSummaryPeriod === 'month') {
      const entries = Object.entries(pointsByWeek).sort((a, b) => b[1] - a[1]);
      if (entries.length) {
        const [bestWk, bestPts] = entries[0];
        const [, worstPts] = entries[entries.length - 1];
        const extraExamNote = isExamMode
          ? ' Este mes activaste el <strong>Modo Exámenes</strong>, así que es totalmente normal si alguna semana fue más floja: tus comodines quedaron a salvo.'
          : ' Piensa qué hiciste diferente en tu mejor semana (sueño, horarios o preparación de comidas) para replicarlo en las demás.';
        highlightEl.classList.remove('hidden');
        highlightEl.innerHTML = `
          <div class="summary-highlight-title">🏆 Tu semana perfecta del mes ${isClosingDay ? '' : '(anterior)'}</div>
          <div>Fue la semana <strong>${bestWk}</strong> con <strong>${bestPts} puntos</strong>${entries.length > 1 ? ` (la más floja tuvo ${worstPts} pts)` : ''}.${extraExamNote}</div>
        `;
      } else {
        highlightEl.classList.add('hidden');
      }
    } else {
      const entries = Object.entries(pointsByMonth).sort((a, b) => b[1] - a[1]);
      if (entries.length) {
        const [bestMo, bestPts] = entries[0];
        const [y, m] = bestMo.split('-').map(Number);
        const monthName = new Date(y, m - 1, 1).toLocaleDateString('es-ES', { month: 'long' });
        highlightEl.classList.remove('hidden');
        highlightEl.innerHTML = `
          <div class="summary-highlight-title">🎉 Tu mes top del año ${targetYear}</div>
          <div><strong>${monthName.charAt(0).toUpperCase() + monthName.slice(1)}</strong> fue tu mejor mes con <strong>${bestPts} puntos</strong> totales. ¡Qué gran constancia!</div>
        `;
      } else {
        highlightEl.classList.add('hidden');
      }
    }
  }

  const habitStats = HABITS_CONFIG.map(h => {
    const done = countsByHabit[h.id] || 0;
    const pct = totalDaysExpected > 0 ? Math.min(100, Math.round((done / totalDaysExpected) * 100)) : 0;
    return { ...h, done, total: totalDaysExpected, pct };
  }).sort((a, b) => a.pct - b.pct);

  if (breakdownEl) {
    breakdownEl.innerHTML = habitStats.map(h => `
      <div class="sum-habit-row">
        <div class="sum-habit-top">
          <span class="sum-habit-name">${h.label}</span>
          <span class="sum-habit-score">${h.done} / ${h.total} días (${h.pct}%)</span>
        </div>
        <div class="sum-habit-bar-bg">
          <div class="sum-habit-bar-fill" style="width:${h.pct}%; background-color:${h.color};"></div>
        </div>
      </div>
    `).join('');
  }

  if (adviceEl) {
    const weakest = habitStats.filter(h => h.pct < 80).slice(0, 2);
    adviceEl.classList.remove('hidden');
    if (weakest.length === 0) {
      adviceEl.innerHTML = `
        <div class="summary-advice-title">🌟 ¡Constancia impecable!</div>
        <div>Llevas todos los hábitos por encima del 80% en este periodo. Mantén el ritmo y disfruta tus recompensas.</div>
      `;
    } else {
      const tipsHtml = weakest.map(h => {
        const tip = HABIT_ADVICE_MAP[h.id] || "Empieza con una versión pequeña hoy para no perder la racha.";
        return `<li style="margin-top:0.25rem;"><strong>${h.label} (${h.done}/${h.total}):</strong> ${tip}</li>`;
      }).join('');
      adviceEl.innerHTML = `
        <div class="summary-advice-title">💡 Para mejorar tus hábitos más flojos</div>
        <ul style="margin:0.25rem 0 0 1.1rem;">${tipsHtml}</ul>
      `;
    }
  }
}

// ==========================================
// 10.5 AUTO-COMODÍN, FALTAS Y PENALIZACIONES
// ==========================================
const DEFAULT_PENALTIES_POOL = [
  "🚶‍♀️ +2.000 pasos extra hoy",
  "🧍‍♀️ Doble rutina de postura y cuello (10 min)",
  "⚡ Hacer un entreno Express extra (30 min) esta semana",
  "☕ Invitar a David a un café o capricho la próxima vez",
  "📵 1 hora extra sin móvil antes de dormir"
];

function formatDateYMD(dateObj) {
  return `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(dateObj.getDate()).padStart(2, '0')}`;
}

function getMissedWorkoutsLog() {
  return JSON.parse(localStorage.getItem('laura_missed_workouts_log') || '[]');
}

function getPenaltiesStore() {
  return JSON.parse(localStorage.getItem('laura_penalties_list') || '[]');
}

function checkMissedWorkoutsAndApplyRules() {
  const lastCheckStr = localStorage.getItem('laura_last_penalty_check');
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!lastCheckStr) {
    localStorage.setItem('laura_last_penalty_check', formatDateYMD(today));
    return;
  }

  const [ly, lm, ld] = lastCheckStr.split('-').map(Number);
  const cursor = new Date(ly, lm - 1, ld);
  const autoWorkouts = getAutoWorkoutsStore();
  const habitsLog = getHabitsLog();
  const wildcards = getWildcardData();
  const missedLog = getMissedWorkoutsLog();
  const penalties = getPenaltiesStore();
  const scheduledHistory = JSON.parse(localStorage.getItem('laura_scheduled_history') || '{}');

  let changed = false;

  while (cursor < today) {
    const dateStr = formatDateYMD(cursor);
    const dayOfWeek = cursor.getDay();

    const hadScheduledWorkout = scheduledHistory[dateStr] !== undefined
      ? scheduledHistory[dateStr]
      : (autoWorkouts[dayOfWeek] || []).some(ev => ev.category === 'entreno');
    const didWorkout = (habitsLog[dateStr] || []).includes('workout');
    const alreadyWildcard = wildcards.usedDates.includes(dateStr);
    const alreadyMissed = missedLog.includes(dateStr);

    if (hadScheduledWorkout && !didWorkout && !alreadyWildcard && !alreadyMissed) {
      const monthKey = `${cursor.getFullYear()}-${cursor.getMonth() + 1}`;
      const weekKey = getISOWeekKey(cursor);
      const isSameCurrentMonth = wildcards.month === monthKey;

      if (!isSameCurrentMonth) {
        cursor.setDate(cursor.getDate() + 1);
        continue;
      }

      const usedThisMonth = wildcards.usedDates.length;
      const usedThisWeek = wildcards.usedDates.filter(d => {
        const [wy, wm, wd] = d.split('-').map(Number);
        return getISOWeekKey(new Date(wy, wm - 1, wd)) === weekKey;
      }).length;

      if (usedThisMonth < 4 && usedThisWeek < 2) {
        wildcards.usedDates.push(dateStr);
        localStorage.setItem('wildcards_data', JSON.stringify(wildcards));
      } else {
        missedLog.push(dateStr);
        const task = DEFAULT_PENALTIES_POOL[(missedLog.length - 1) % DEFAULT_PENALTIES_POOL.length];
        penalties.push({
          id: `pen_${dateStr}`,
          date: dateStr,
          text: task,
          done: false
        });
      }
      changed = true;
    }

    cursor.setDate(cursor.getDate() + 1);
  }

  localStorage.setItem('laura_last_penalty_check', formatDateYMD(today));
  if (changed) {
    localStorage.setItem('laura_missed_workouts_log', JSON.stringify(missedLog));
    localStorage.setItem('laura_penalties_list', JSON.stringify(penalties));
  }
}

function renderPendingPenalties() {
  const box = document.getElementById('penaltyAlertBox');
  const badge = document.getElementById('penaltyCountBadge');
  const listEl = document.getElementById('penaltyListContainer');
  if (!box || !badge || !listEl) return;

  const pending = getPenaltiesStore().filter(p => !p.done);
  if (pending.length === 0) {
    box.classList.add('hidden');
    return;
  }

  box.classList.remove('hidden');
  badge.textContent = pending.length;
  listEl.innerHTML = pending.map(p => `
    <div class="penalty-item">
      <div>
        <div style="font-weight:700;">${p.text}</div>
        <div style="font-size:0.72rem; color:var(--text-muted);">Por no entrenar el ${p.date}</div>
      </div>
      <button type="button" class="btn-penalty-done" onclick="completePenalty('${p.id}')">Cumplido ✓</button>
    </div>
  `).join('');
}

function completePenalty(penaltyId) {
  const penalties = getPenaltiesStore();
  const target = penalties.find(p => p.id === penaltyId);
  if (target) target.done = true;
  localStorage.setItem('laura_penalties_list', JSON.stringify(penalties));
  renderPendingPenalties();
}

// ==========================================
// 11. COPIAS DE SEGURIDAD Y ACTUALIZACIÓN
// ==========================================
function exportData() {
  const backup = {
    plan_week: localStorage.getItem('plan_week'),
    cycle_phase: localStorage.getItem('cycle_phase'),
    laura_exam_mode: localStorage.getItem('laura_exam_mode'),
    wildcards_data: JSON.parse(localStorage.getItem('wildcards_data') || 'null'),
    habits_log: JSON.parse(localStorage.getItem('habits_log') || '{}'),
    weight_log: JSON.parse(localStorage.getItem('weight_log') || '[]'),
    weight_goals_list: JSON.parse(localStorage.getItem('weight_goals_list') || 'null'),
    laura_week_calendar_events: JSON.parse(localStorage.getItem('laura_week_calendar_events') || '{}'),
    mochi_chat_history: JSON.parse(localStorage.getItem('mochi_chat_history') || '[]'),
    workout_effort_log: JSON.parse(localStorage.getItem('workout_effort_log') || '{}'),
    laura_missed_workouts_log: JSON.parse(localStorage.getItem('laura_missed_workouts_log') || '[]'),
    laura_penalties_list: JSON.parse(localStorage.getItem('laura_penalties_list') || '[]'),
    laura_scheduled_history: JSON.parse(localStorage.getItem('laura_scheduled_history') || '{}')
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `mi-plan-backup-${getTodayStr()}.json`;
  a.click();
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      if (data.plan_week) localStorage.setItem('plan_week', data.plan_week);
      if (data.cycle_phase) localStorage.setItem('cycle_phase', data.cycle_phase);
      if (data.laura_exam_mode !== undefined) {
        localStorage.setItem('laura_exam_mode', data.laura_exam_mode);
        isExamMode = data.laura_exam_mode === 'true';
      }
      if (data.wildcards_data) localStorage.setItem('wildcards_data', JSON.stringify(data.wildcards_data));
      if (data.habits_log) localStorage.setItem('habits_log', JSON.stringify(data.habits_log));
      if (data.weight_log) localStorage.setItem('weight_log', JSON.stringify(data.weight_log));
      if (data.weight_goals_list) localStorage.setItem('weight_goals_list', JSON.stringify(data.weight_goals_list));
      if (data.laura_week_calendar_events) localStorage.setItem('laura_week_calendar_events', JSON.stringify(data.laura_week_calendar_events));
      if (data.mochi_chat_history) localStorage.setItem('mochi_chat_history', JSON.stringify(data.mochi_chat_history));
      if (data.workout_effort_log) localStorage.setItem('workout_effort_log', JSON.stringify(data.workout_effort_log));
      if (data.laura_missed_workouts_log) localStorage.setItem('laura_missed_workouts_log', JSON.stringify(data.laura_missed_workouts_log));
      if (data.laura_penalties_list) localStorage.setItem('laura_penalties_list', JSON.stringify(data.laura_penalties_list));
      if (data.laura_scheduled_history) localStorage.setItem('laura_scheduled_history', JSON.stringify(data.laura_scheduled_history));
      init();
      alert("Copia de seguridad restaurada correctamente.");
    } catch (err) {
      alert("El archivo no es válido.");
    }
  };
  reader.readAsText(file);
}

async function forceAppUpdate() {
  const btn = document.querySelector('.btn-refresh-app');
  if (btn) {
    btn.style.pointerEvents = 'none';
    btn.style.transform = 'rotate(360deg)';
  }

  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    }
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r => r.unregister()));
    }
    await Promise.all([
      fetch('./index.html', { cache: 'reload' }),
      fetch('./app.js', { cache: 'reload' }),
      fetch('./style.css', { cache: 'reload' })
    ]).catch(() => {});
  } finally {
    window.location.reload(true);
  }
}

init();