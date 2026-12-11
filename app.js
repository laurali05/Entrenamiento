// ==========================================
// 1. CONFIGURACIÓN DE HÁBITOS Y RECOMPENSAS
// ==========================================
const HABITS_CONFIG = [
  { id: "wake",    label: "⏰ Levantarme a la hora", color: "#EAB308" },
  { id: "workout", label: "💪 Entrenar",             color: "#D96B52" },
  { id: "steps",   label: "👣 10.000 pasos",         color: "#4A7C59" },
  { id: "study",   label: "📚 Bloque estudio",       color: "#8B5E83" },
  { id: "protein", label: "🥩 ~130g proteína",       color: "#3B82F6" },
  { id: "sleep",   label: "🌙 Dormir +7.5h / Agua",  color: "#0D9488" }
];

const DEFAULT_WEIGHT_GOALS = [
  { kg: 67, reward: "Procreate",                     done: true },
  { kg: 66, reward: "Ropa",                          done: false },
  { kg: 65, reward: "Vaso de café",                  done: false },
  { kg: 64, reward: "Ropa interior snoopy",          done: false },
  { kg: 63, reward: "Kit Parfois (joyero, neceser)", done: false },
  { kg: 62, reward: "Auriculares de cable",          done: false },
  { kg: 61, reward: "Chaqueta lefties",              done: false },
  { kg: 60, reward: "Suplementación",                done: false },
  { kg: 59, reward: "Botella rapunzel",              done: false },
  { kg: 58, reward: "Hacerme las uñas",              done: false },
  { kg: 57, reward: "Hacerme el helix",              done: false },
  { kg: 56, reward: "Garmin",                        done: false },
  { kg: 55, reward: "Tatuaje",                       done: false }
];

const DEFAULT_HABIT_REWARDS = [
  { id: "r1", type: "points",  target: 35,  title: "Café especial / Matcha", claimed: false },
  { id: "r2", type: "topdays", target: 12,  title: "Tarde libre + plan picnic", claimed: false },
  { id: "r3", type: "points",  target: 115, title: "Capricho grande del mes", claimed: false }
];

let habitViewDate = new Date();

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

function switchTab(tab, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  document.getElementById('view-hoy').classList.toggle('hidden', tab !== 'hoy');
  document.getElementById('view-entreno').classList.toggle('hidden', tab !== 'entreno');
  document.getElementById('view-progreso').classList.toggle('hidden', tab !== 'progreso');
  document.getElementById('view-premios').classList.toggle('hidden', tab !== 'premios');

  if (tab === 'progreso') {
    renderHabitMatrix();
    renderChart();
  } else if (tab === 'premios') {
    renderHabitRewards();
    renderWeightGoals();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToWorkoutTab() {
  const entrenoBtn = document.querySelector('.tab-btn[data-tab="entreno"]');
  switchTab('entreno', entrenoBtn);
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

  renderTodayHabits();
  renderWildcards();
  renderSession();
  renderChatMessages();
  renderHabitMatrix();
  renderHabitRewards();
  renderChart();
  renderWeightGoals();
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
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        signal: controller.signal,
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

      clearTimeout(timeoutId);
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
      } else {
        throw new Error("El modelo devolvió una respuesta vacía.");
      }
    } catch (err) {
      clearTimeout(timeoutId);
      lastError = err.name === 'AbortError'
        ? new Error(`El modelo ${model} tardó más de 15 segundos en responder.`)
        : err;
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

  const systemPrompt = `Eres Mochi, un asistente personal cercano, cálido y práctico para una estudiante universitaria que combina carrera exigente, gimnasio 3 días/semana (Hevy), preparación 5K 2 días/semana y recomposición corporal.
Su sistema incluye:
- 6 hábitos diarios: levantarse a la hora, entrenar, 10.000 pasos, bloque estudio, ~130g proteína, dormir +7.5h/agua.
- "Modo Express" de 30 min para gimnasio (solo 2 ejercicios principales).
- 4 comodines al mes (máx. 2/semana) para descansar sin culpa en exámenes, enfermedad o días duros de regla.

CONTEXTO ACTUAL DE HOY (${todayStr}):
- Sesión programada: ${sesionHoy}
- Fase del ciclo menstrual: ${faseCiclo}
- Comodines restantes este mes: ${comodinesRestantes}/4
- Hábitos cumplidos hoy (${hechos.length}/6): ${hechos.length ? hechos.join(', ') : 'Ninguno aún'}
- Hábitos pendientes hoy: ${pendientes.length ? pendientes.join(', ') : 'Todos cumplidos'}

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
  let data = JSON.parse(localStorage.getItem(key) || 'null');
  if (!data) {
    data = JSON.parse(JSON.stringify(DEFAULT_HABIT_REWARDS));
    localStorage.setItem(key, JSON.stringify(data));
  }
  return { key, data };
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
  const usedThisWeek = data.usedDates.filter(d => getISOWeekKey(new Date(d)) === currentWeek).length;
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
    statusEl.textContent = `Usados esta semana: ${usedThisWeek}/2 · Máx. 2 por semana.`;
  }
}

function useWildcard() {
  const data = getWildcardData();
  const now = new Date();
  const todayStr = getTodayStr();
  const currentWeek = getISOWeekKey(now);
  const usedThisWeek = data.usedDates.filter(d => getISOWeekKey(new Date(d)) === currentWeek).length;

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
  // Si no existe o quedó vacía/corrupta, se reconstruye desde RUTINAS_GYM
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

// Devuelve la sesión del día: carrera y pasos se calculan, el gym viene de la rutina guardada
function getPlanForDay(dia) {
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
  const bloquesMostrar = (plan.esGym && isExpressMode)
    ? bloquesConIndice.filter(b => b.express)
    : bloquesConIndice;

  const expressBanner = (plan.esGym && isExpressMode)
    ? `<div style="background:var(--accent-soft); color:var(--accent); padding:0.65rem 0.9rem; border-radius:12px; font-size:0.78rem; font-weight:700; margin-bottom:0.75rem;">
         ⚡ Selección clave activa: haz 3 series efectivas por ejercicio con 90s-2m de descanso. Toca ⚡ en modo normal para elegir qué ejercicios entran aquí.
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
        ${plan.esGym ? `
          <button type="button"
            onclick="toggleExerciseExpress(${dia}, ${b.realIdx})"
            title="${b.express ? 'Incluido en Modo Express' : 'Añadir a Modo Express'}"
            style="border:1px solid var(--border); background:${b.express ? 'var(--accent-soft)' : 'transparent'}; color:${b.express ? 'var(--accent)' : 'var(--text-muted)'}; border-radius:8px; width:28px; height:28px; font-size:0.8rem; cursor:pointer; opacity:${b.express ? '1' : '0.45'};">
            ⚡
          </button>
        ` : ''}
        ${plan.esGym ? `<button type="button" class="del-btn" onclick="deleteExerciseFromDay(${dia}, ${b.realIdx})" title="Eliminar">✕</button>` : ''}
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    ${expressBanner}
    <div class="guide-card">
      ${rowsHtml || '<div class="guide-row"><div class="guide-note">No hay ejercicios marcados con ⚡ para este día.</div></div>'}
    </div>
  `;
}
// ==========================================
// 9. GRÁFICA DE PROGRESO Y OBJETIVOS POR KILO
// ==========================================
function getWeightGoals() {
  let goals = JSON.parse(localStorage.getItem('weight_goals_list') || 'null');
  if (!goals) {
    goals = JSON.parse(JSON.stringify(DEFAULT_WEIGHT_GOALS));
    localStorage.setItem('weight_goals_list', JSON.stringify(goals));
  }
  return goals;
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

function exportData() {
  const backup = {
    plan_week: localStorage.getItem('plan_week'),
    cycle_phase: localStorage.getItem('cycle_phase'),
    wildcards_data: JSON.parse(localStorage.getItem('wildcards_data') || 'null'),
    habits_log: JSON.parse(localStorage.getItem('habits_log') || '{}'),
    weight_log: JSON.parse(localStorage.getItem('weight_log') || '[]'),
    weight_goals_list: JSON.parse(localStorage.getItem('weight_goals_list') || 'null'),
    mochi_chat_history: JSON.parse(localStorage.getItem('mochi_chat_history') || '[]')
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
      if (data.wildcards_data) localStorage.setItem('wildcards_data', JSON.stringify(data.wildcards_data));
      if (data.habits_log) localStorage.setItem('habits_log', JSON.stringify(data.habits_log));
      if (data.weight_log) localStorage.setItem('weight_log', JSON.stringify(data.weight_log));
      if (data.weight_goals_list) localStorage.setItem('weight_goals_list', JSON.stringify(data.weight_goals_list));
      if (data.mochi_chat_history) localStorage.setItem('mochi_chat_history', JSON.stringify(data.mochi_chat_history));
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
    // 1. Borrar todas las cachés del Service Worker
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    }

    // 2. Desregistrar Service Workers antiguos para que se reinstalen limpios
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r => r.unregister()));
    }

    // 3. Forzar descarga fresca de los archivos clave antes de recargar
    await Promise.all([
      fetch('./index.html', { cache: 'reload' }),
      fetch('./app.js', { cache: 'reload' }),
      fetch('./style.css', { cache: 'reload' })
    ]).catch(() => {});
  } finally {
    // Recargar sin parámetros raros que rompan el start_url de la PWA
    window.location.reload(true);
  }
}

init();