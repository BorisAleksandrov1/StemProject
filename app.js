const MAX_TICKS = 72;
const TICK_MS = 900;

const speciesTemplates = [
  {
    id: "grass",
    name: "Трева",
    groupKey: "producer",
    groupName: "Продуцент",
    shortGroup: "Продуцент",
    type: "producer",
    emoji: "🌾",
    color: "#8bc66a",
    wiki: { lang: "en", title: "Grass" },
    role: "Основен продуцент. Улавя слънчева енергия и поддържа най-ниското ниво на хранителната мрежа.",
    position: { x: 12, y: 84 },
    initial: 84,
    carrying: 158,
    baseGrowth: 6.8,
    seedRecovery: 1.6,
    pollutionSensitivity: 1.05,
    sunSensitivity: 1.2,
    motion: { duration: 6.2, delay: 0.2 },
  },
  {
    id: "shrubs",
    name: "Храсти",
    groupKey: "producer",
    groupName: "Продуцент",
    shortGroup: "Продуцент",
    type: "producer",
    emoji: "🌿",
    color: "#71b16b",
    wiki: { lang: "en", title: "Shrub" },
    role: "Храстите осигуряват листна маса, укрития и преходна храна между тревата и дърветата.",
    position: { x: 34, y: 74 },
    initial: 68,
    carrying: 122,
    baseGrowth: 4.9,
    seedRecovery: 1.2,
    pollutionSensitivity: 1.18,
    sunSensitivity: 0.92,
    motion: { duration: 5.8, delay: 0.9 },
  },
  {
    id: "trees",
    name: "Горски дървета",
    groupKey: "producer",
    groupName: "Продуцент",
    shortGroup: "Продуцент",
    type: "producer",
    emoji: "🌲",
    color: "#2c8a55",
    wiki: { lang: "en", title: "Norway spruce" },
    role: "Дърветата формират гората, пазят почвата, задържат влага и хранят тревопасните чрез млади филизи и кора.",
    position: { x: 58, y: 73 },
    initial: 92,
    carrying: 142,
    baseGrowth: 3.7,
    seedRecovery: 0.7,
    pollutionSensitivity: 1.32,
    sunSensitivity: 0.72,
    motion: { duration: 6.6, delay: 1.3 },
  },
  {
    id: "mouse",
    name: "Мишка",
    groupKey: "herbivore",
    groupName: "Първичен консумент",
    shortGroup: "Първичен",
    type: "consumer",
    emoji: "🐭",
    color: "#d8c39d",
    wiki: { lang: "en", title: "Wood mouse" },
    role: "Мишката изяжда семена и зелени части на растенията и пренася енергията към дребните хищници.",
    position: { x: 18, y: 53 },
    initial: 46,
    carrying: 84,
    appetite: 0.082,
    foodNeed: 0.75,
    reproduction: 5.4,
    mortality: 1.8,
    starvation: 3.8,
    predationSensitivity: 0.46,
    humanSensitivity: 0.92,
    climateSensitivity: 0.4,
    diet: [
      { id: "grass", weight: 0.64 },
      { id: "shrubs", weight: 0.36 },
    ],
    motion: { duration: 4.8, delay: 0.5 },
  },
  {
    id: "rabbit",
    name: "Заек",
    groupKey: "herbivore",
    groupName: "Първичен консумент",
    shortGroup: "Първичен",
    type: "consumer",
    emoji: "🐇",
    color: "#f0d6a5",
    wiki: { lang: "en", title: "European hare" },
    role: "Заекът е важен тревопасен консумент и бързо реагира на промяна в хищническия натиск.",
    position: { x: 39, y: 56 },
    initial: 34,
    carrying: 62,
    appetite: 0.094,
    foodNeed: 0.72,
    reproduction: 4.2,
    mortality: 1.35,
    starvation: 3.4,
    predationSensitivity: 0.57,
    humanSensitivity: 1.2,
    climateSensitivity: 0.5,
    diet: [
      { id: "grass", weight: 0.72 },
      { id: "shrubs", weight: 0.28 },
    ],
    motion: { duration: 4.5, delay: 0.1 },
  },
  {
    id: "roe",
    name: "Сърна",
    groupKey: "herbivore",
    groupName: "Първичен консумент",
    shortGroup: "Първичен",
    type: "consumer",
    emoji: "🦌",
    color: "#c9a16c",
    wiki: { lang: "en", title: "Roe deer" },
    role: "Сърната свързва дървесната и храстова растителност с върховите хищници.",
    position: { x: 68, y: 58 },
    initial: 21,
    carrying: 32,
    appetite: 0.088,
    foodNeed: 0.66,
    reproduction: 3.1,
    mortality: 0.82,
    starvation: 2.3,
    predationSensitivity: 0.62,
    humanSensitivity: 1.28,
    climateSensitivity: 0.35,
    diet: [
      { id: "grass", weight: 0.22 },
      { id: "shrubs", weight: 0.46 },
      { id: "trees", weight: 0.32 },
    ],
    motion: { duration: 5.1, delay: 0.8 },
  },
  {
    id: "fox",
    name: "Лисица",
    groupKey: "predator",
    groupName: "Вторичен консумент",
    shortGroup: "Вторичен",
    type: "consumer",
    emoji: "🦊",
    color: "#f08d69",
    wiki: { lang: "en", title: "Red fox" },
    role: "Лисицата регулира дребните тревопасни и влияе силно върху числеността на мишките и зайците.",
    position: { x: 24, y: 29 },
    initial: 12,
    carrying: 18,
    appetite: 0.072,
    foodNeed: 0.55,
    reproduction: 2.6,
    mortality: 0.58,
    starvation: 2.5,
    predationSensitivity: 0.46,
    humanSensitivity: 1.18,
    climateSensitivity: 0.25,
    diet: [
      { id: "mouse", weight: 0.56 },
      { id: "rabbit", weight: 0.44 },
    ],
    motion: { duration: 4.9, delay: 0.3 },
  },
  {
    id: "owl",
    name: "Бухал",
    groupKey: "predator",
    groupName: "Вторичен консумент",
    shortGroup: "Вторичен",
    type: "consumer",
    emoji: "🦉",
    color: "#d3af86",
    wiki: { lang: "en", title: "Eurasian eagle-owl" },
    role: "Бухалът ловува най-вече дребни бозайници и поддържа нощния баланс в гората.",
    position: { x: 50, y: 18 },
    initial: 10,
    carrying: 16,
    appetite: 0.066,
    foodNeed: 0.49,
    reproduction: 2.2,
    mortality: 0.46,
    starvation: 1.8,
    predationSensitivity: 0.18,
    humanSensitivity: 0.72,
    climateSensitivity: 0.2,
    diet: [
      { id: "mouse", weight: 0.68 },
      { id: "snake", weight: 0.18 },
      { id: "rabbit", weight: 0.14 },
    ],
    motion: { duration: 6, delay: 1.1 },
  },
  {
    id: "snake",
    name: "Змия",
    groupKey: "predator",
    groupName: "Вторичен консумент",
    shortGroup: "Вторичен",
    type: "consumer",
    emoji: "🐍",
    color: "#accb6d",
    wiki: { lang: "en", title: "Grass snake" },
    role: "Змията улавя дребни бозайници и сама е свързана както с хищници, така и с недостиг на плячка.",
    position: { x: 80, y: 40 },
    initial: 18,
    carrying: 24,
    appetite: 0.064,
    foodNeed: 0.46,
    reproduction: 2,
    mortality: 0.52,
    starvation: 1.7,
    predationSensitivity: 0.42,
    humanSensitivity: 0.82,
    climateSensitivity: 0.35,
    diet: [
      { id: "mouse", weight: 0.74 },
      { id: "rabbit", weight: 0.26 },
    ],
    motion: { duration: 5.6, delay: 0.6 },
  },
  {
    id: "wolf",
    name: "Вълк",
    groupKey: "apex",
    groupName: "Върхов хищник",
    shortGroup: "Върхов",
    type: "consumer",
    emoji: "🐺",
    color: "#d96f5f",
    wiki: { lang: "en", title: "Gray wolf" },
    role: "Вълкът е върхов хищник. Неговото присъствие ограничава прекомерния ръст на тревопасните и стабилизира мрежата.",
    position: { x: 88, y: 23 },
    initial: 7,
    carrying: 12,
    appetite: 0.08,
    foodNeed: 0.52,
    reproduction: 1.8,
    mortality: 0.66,
    starvation: 2.4,
    predationSensitivity: 0,
    humanSensitivity: 1.55,
    climateSensitivity: 0.26,
    diet: [
      { id: "rabbit", weight: 0.28 },
      { id: "roe", weight: 0.52 },
      { id: "fox", weight: 0.2 },
    ],
    motion: { duration: 5.3, delay: 0.4 },
  },
  {
    id: "fungi",
    name: "Гъби",
    groupKey: "decomposer",
    groupName: "Редуцент",
    shortGroup: "Редуцент",
    type: "decomposer",
    emoji: "🍄",
    color: "#ae89f6",
    wiki: { lang: "en", title: "Mushroom" },
    role: "Гъбите разграждат мъртвата органична материя и връщат хранителни вещества в почвата.",
    position: { x: 26, y: 92 },
    initial: 58,
    carrying: 92,
    reproduction: 3.1,
    mortality: 0.8,
    humanSensitivity: 1.28,
    motion: { duration: 6.2, delay: 0.6 },
  },
  {
    id: "bacteria",
    name: "Бактерии",
    groupKey: "decomposer",
    groupName: "Редуцент",
    shortGroup: "Редуцент",
    type: "decomposer",
    emoji: "🧫",
    color: "#88d6ff",
    wiki: { lang: "en", title: "Bacteria" },
    role: "Бактериите ускоряват минерализацията и подкрепят плодородието на почвата.",
    position: { x: 76, y: 91 },
    initial: 66,
    carrying: 102,
    reproduction: 3.5,
    mortality: 0.9,
    humanSensitivity: 1.42,
    motion: { duration: 5.7, delay: 1.2 },
  },
];

const templateMap = new Map(speciesTemplates.map((template) => [template.id, template]));

speciesTemplates.forEach((template) => {
  template.predatorIds = speciesTemplates
    .filter((candidate) => candidate.diet?.some((entry) => entry.id === template.id))
    .map((candidate) => candidate.id);
});

const elements = {
  tickValue: document.getElementById("tickValue"),
  timeOfDayLabel: document.getElementById("timeOfDayLabel"),
  aliveSpeciesValue: document.getElementById("aliveSpeciesValue"),
  audioToggle: document.getElementById("audioToggle"),
  collapseBanner: document.getElementById("collapseBanner"),
  sunlight: document.getElementById("sunlight"),
  sunlightValue: document.getElementById("sunlightValue"),
  plantGrowth: document.getElementById("plantGrowth"),
  plantGrowthValue: document.getElementById("plantGrowthValue"),
  wolfStart: document.getElementById("wolfStart"),
  wolfStartValue: document.getElementById("wolfStartValue"),
  humanImpact: document.getElementById("humanImpact"),
  humanImpactValue: document.getElementById("humanImpactValue"),
  playPauseButton: document.getElementById("playPauseButton"),
  stepButton: document.getElementById("stepButton"),
  resetButton: document.getElementById("resetButton"),
  speciesSelect: document.getElementById("speciesSelect"),
  removeSpeciesButton: document.getElementById("removeSpeciesButton"),
  scenarioButtons: document.querySelectorAll("[data-scenario]"),
  skyCycle: document.getElementById("skyCycle"),
  forestMap: document.getElementById("forestMap"),
  speciesLayer: document.getElementById("speciesLayer"),
  webOverlay: document.getElementById("webOverlay"),
  stabilityDial: document.getElementById("stabilityDial"),
  stabilityValue: document.getElementById("stabilityValue"),
  stabilityStatus: document.getElementById("stabilityStatus"),
  metricPredators: document.getElementById("metricPredators"),
  metricProducers: document.getElementById("metricProducers"),
  metricBiodiversity: document.getElementById("metricBiodiversity"),
  metricDecomposers: document.getElementById("metricDecomposers"),
  infoName: document.getElementById("infoName"),
  infoPhoto: document.getElementById("infoPhoto"),
  infoGroup: document.getElementById("infoGroup"),
  infoPopulation: document.getElementById("infoPopulation"),
  infoRole: document.getElementById("infoRole"),
  infoDiet: document.getElementById("infoDiet"),
  infoPredators: document.getElementById("infoPredators"),
  infoTrend: document.getElementById("infoTrend"),
  eventLog: document.getElementById("eventLog"),
  populationChart: document.getElementById("populationChart"),
  chartLegend: document.getElementById("chartLegend"),
  reportButton: document.getElementById("reportButton"),
  reportOutput: document.getElementById("reportOutput"),
  detailTabs: document.querySelectorAll("[data-detail-tab]"),
  detailViews: document.querySelectorAll("[data-detail-view]"),
};

const state = {
  controls: {
    sunlight: 78,
    plantGrowth: 100,
    wolfStart: 7,
    humanImpact: 10,
  },
  species: [],
  tick: 0,
  running: true,
  timerId: null,
  selectedId: "wolf",
  history: [],
  deadMatter: 18,
  stability: {
    index: 82,
    status: "stable",
    predatorBalance: 82,
    producerSufficiency: 82,
    biodiversity: 100,
    decomposerActivity: 76,
  },
  intervention: null,
  reportBaseline: {},
  pendingReportTick: null,
  loggedExtinctions: new Set(),
  eventLog: [],
  audio: {
    enabled: false,
    context: null,
    master: null,
    rustleSource: null,
    ambienceTimer: null,
  },
  activeDetailTab: "stability",
};

const chartLegendColors = speciesTemplates.map((template) => ({
  id: template.id,
  name: template.name,
  color: template.color,
}));

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function round(value) {
  return Math.round(value);
}

function getTimeLabel() {
  const hour = (6 + state.tick) % 24;
  return `${String(hour).padStart(2, "0")}:00`;
}

function getSpeciesById(id) {
  return state.species.find((species) => species.id === id);
}

function snapshotPopulations() {
  return Object.fromEntries(state.species.map((species) => [species.id, species.population]));
}

function getAliveSpeciesCount() {
  return state.species.filter((species) => species.population > 0).length;
}

function createSpeciesState(template) {
  const initialPopulation =
    template.id === "wolf" ? state.controls.wolfStart : template.initial;

  return {
    ...template,
    photoUrl: template.photoUrl || "",
    population: initialPopulation,
    previousPopulation: initialPopulation,
    trend: "стабилна",
    change: 0,
    locked: false,
    extinctionCause: null,
  };
}

function seedHistory() {
  state.history = [];
  for (let step = 0; step < 10; step += 1) {
    state.history.push({
      tick: step,
      populations: snapshotPopulations(),
      stability: state.stability.index,
    });
  }
}

function syncControlsToDom() {
  elements.sunlight.value = String(state.controls.sunlight);
  elements.plantGrowth.value = String(state.controls.plantGrowth);
  elements.wolfStart.value = String(state.controls.wolfStart);
  elements.humanImpact.value = String(state.controls.humanImpact);
  elements.sunlightValue.textContent = `${state.controls.sunlight}%`;
  elements.plantGrowthValue.textContent = `${state.controls.plantGrowth}%`;
  elements.wolfStartValue.textContent = `${state.controls.wolfStart}`;
  elements.humanImpactValue.textContent = `${state.controls.humanImpact}%`;
}

function populateSpeciesSelect() {
  elements.speciesSelect.innerHTML = speciesTemplates
    .map(
      (template) =>
        `<option value="${template.id}">${template.name} · ${template.groupName}</option>`
    )
    .join("");
  elements.speciesSelect.value = state.selectedId;
}

function renderLegend() {
  elements.chartLegend.innerHTML = chartLegendColors
    .map(
      (entry) => `
        <span class="legend-item">
          <i class="legend-swatch" style="background:${entry.color}"></i>
          ${entry.name}
        </span>
      `
    )
    .join("");
}

function switchDetailTab(tabId) {
  state.activeDetailTab = tabId;
  elements.detailTabs.forEach((button) => {
    button.classList.toggle("active", button.dataset.detailTab === tabId);
  });
  elements.detailViews.forEach((view) => {
    view.classList.toggle("active", view.dataset.detailView === tabId);
  });
}

function foodLabelFor(species) {
  if (species.type === "producer") {
    return "слънчева енергия, вода и минерали";
  }

  if (species.type === "decomposer") {
    return "мъртва органична материя";
  }

  return species.diet.map((entry) => templateMap.get(entry.id).name.toLowerCase()).join(", ");
}

function predatorLabelFor(species) {
  if (!species.predatorIds.length) {
    return "няма естествен хищник";
  }

  return species.predatorIds
    .map((predatorId) => templateMap.get(predatorId).name.toLowerCase())
    .join(", ");
}

function trendLabel(species) {
  if (species.population <= 0) {
    return "изчезнал";
  }

  if (species.change > 0.75) {
    return "расте";
  }

  if (species.change < -0.75) {
    return "намалява";
  }

  return "стабилна";
}

function trendGlyph(species) {
  if (species.population <= 0) {
    return "✕";
  }

  if (species.change > 0.75) {
    return "▲";
  }

  if (species.change < -0.75) {
    return "▼";
  }

  return "•";
}

function renderSpeciesNodes() {
  elements.speciesLayer.innerHTML = state.species
    .map((species) => {
      const lowPopulation =
        species.population > 0 && species.population <= species.initial * 0.33;
      const selectedClass = species.id === state.selectedId ? "selected" : "";
      const extinctClass = species.population <= 0 ? "extinct" : "";
      const endangeredClass = lowPopulation ? "endangered" : "";
      const imageMarkup = species.photoUrl
        ? `<img src="${species.photoUrl}" alt="${species.name}" />`
        : `<span class="fallback">${species.emoji}</span>`;

      return `
        <button
          class="species-node group-${species.groupKey} ${selectedClass} ${extinctClass} ${endangeredClass}"
          type="button"
          data-species-id="${species.id}"
          style="
            left: ${species.position.x}%;
            top: ${species.position.y}%;
            animation-duration: ${species.motion.duration}s;
            animation-delay: ${species.motion.delay}s;
          "
        >
          <div class="photo">${imageMarkup}</div>
          <div class="meta">
            <div>
              <h3>${species.name}</h3>
              <span class="group-tag">${species.shortGroup}</span>
            </div>
            <span class="trend-tag">${trendGlyph(species)}</span>
          </div>
          <div class="population-row">
            <div>
              <span>Популация</span>
              <strong>${round(species.population)}</strong>
            </div>
            <span>${trendLabel(species)}</span>
          </div>
        </button>
      `;
    })
    .join("");

  requestAnimationFrame(drawFoodWeb);
}

function renderInfoPanel() {
  const species = getSpeciesById(state.selectedId) || state.species[0];

  if (!species) {
    return;
  }

  elements.infoName.textContent = species.name;
  elements.infoPhoto.src =
    species.photoUrl ||
    "data:image/svg+xml;charset=UTF-8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="520">
          <rect width="100%" height="100%" fill="#203326"/>
          <text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" font-size="132">${species.emoji}</text>
        </svg>`
      );
  elements.infoPhoto.alt = species.name;
  elements.infoGroup.textContent = species.groupName;
  elements.infoPopulation.textContent = `${round(species.population)} · ${trendLabel(species)}`;
  elements.infoRole.textContent = species.role;
  elements.infoDiet.textContent = foodLabelFor(species);
  elements.infoPredators.textContent = predatorLabelFor(species);
  elements.infoTrend.textContent = trendLabel(species);
}

function renderEventLog() {
  elements.eventLog.innerHTML = state.eventLog
    .slice(0, 7)
    .map(
      (entry) => `
        <li>
          <strong>Tick ${entry.tick}</strong><br />
          ${entry.text}
        </li>
      `
    )
    .join("");
}

function renderStability() {
  const { index, status, predatorBalance, producerSufficiency, biodiversity, decomposerActivity } =
    state.stability;

  const statusLabel =
    status === "stable"
      ? "🟢 стабилна екосистема"
      : status === "risky"
        ? "🟡 рискова"
        : "🔴 колапс";

  elements.stabilityDial.style.setProperty(
    "--score-angle",
    `${210 + clamp(index, 0, 100) * 3}deg`
  );
  elements.stabilityValue.textContent = String(round(index));
  elements.stabilityStatus.textContent = statusLabel;
  elements.metricPredators.style.width = `${predatorBalance}%`;
  elements.metricProducers.style.width = `${producerSufficiency}%`;
  elements.metricBiodiversity.style.width = `${biodiversity}%`;
  elements.metricDecomposers.style.width = `${decomposerActivity}%`;
}

function renderHeroStats() {
  elements.tickValue.textContent = String(state.tick);
  elements.timeOfDayLabel.textContent = getTimeLabel();
  elements.aliveSpeciesValue.textContent = `${getAliveSpeciesCount()} / ${speciesTemplates.length}`;
  elements.playPauseButton.textContent = state.running ? "Пауза" : "Пусни";
}

function renderWarningBanner() {
  const collapseSignal =
    state.stability.index < 42 ||
    state.species.filter((species) => species.population <= species.initial * 0.2 && species.population > 0)
      .length >= 3 ||
    getAliveSpeciesCount() <= 8;

  elements.collapseBanner.hidden = !collapseSignal;
}

function renderReport(reportHtml) {
  elements.reportOutput.innerHTML = reportHtml;
}

function renderAll() {
  renderHeroStats();
  renderSpeciesNodes();
  renderInfoPanel();
  renderEventLog();
  renderStability();
  renderWarningBanner();
  drawChart();
  updateSky();
}

function addEvent(text) {
  state.eventLog.unshift({ tick: state.tick, text });
  state.eventLog = state.eventLog.slice(0, 8);
  renderEventLog();
}

function calculateStability() {
  const populations = snapshotPopulations();
  const predatorSum = populations.fox + populations.owl + populations.snake + populations.wolf;
  const herbivoreSum = populations.mouse + populations.rabbit + populations.roe;
  const producerSum = populations.grass + populations.shrubs + populations.trees;
  const predatorTarget = 0.48;
  const predatorRatio = predatorSum / (herbivoreSum + 1);
  const predatorBalance = clamp(
    100 * (1 - Math.abs(predatorRatio - predatorTarget) / predatorTarget),
    0,
    100
  );
  const producerTarget = 2.35;
  const producerRatio = producerSum / (herbivoreSum + 1);
  const producerBalance = clamp(
    100 * (1 - Math.abs(producerRatio - producerTarget) / producerTarget),
    0,
    100
  );
  const producerHealth =
    ((populations.grass / templateMap.get("grass").initial +
      populations.shrubs / templateMap.get("shrubs").initial +
      populations.trees / templateMap.get("trees").initial) /
      3) *
    100;
  const producerSufficiency = clamp(producerBalance * 0.55 + producerHealth * 0.45, 0, 100);
  const aliveCount = getAliveSpeciesCount();
  const threatenedCount = state.species.filter(
    (species) => species.population > 0 && species.population <= species.initial * 0.28
  ).length;
  const biodiversity = clamp((aliveCount / speciesTemplates.length) * 100 - threatenedCount * 4, 0, 100);
  const decomposerActivity =
    ((populations.fungi / templateMap.get("fungi").initial +
      populations.bacteria / templateMap.get("bacteria").initial) /
      2) *
    100;
  const index =
    predatorBalance * 0.3 +
    producerSufficiency * 0.3 +
    biodiversity * 0.25 +
    clamp(decomposerActivity, 0, 100) * 0.15;

  state.stability = {
    index: clamp(index, 0, 100),
    status: index >= 72 ? "stable" : index >= 45 ? "risky" : "collapse",
    predatorBalance: clamp(predatorBalance, 0, 100),
    producerSufficiency,
    biodiversity,
    decomposerActivity: clamp(decomposerActivity, 0, 100),
  };
}

function resetSimulation() {
  clearInterval(state.timerId);
  state.tick = 0;
  state.running = true;
  state.deadMatter = 18;
  state.loggedExtinctions = new Set();
  state.eventLog = [];
  state.species = speciesTemplates.map(createSpeciesState);
  state.reportBaseline = snapshotPopulations();
  state.intervention = {
    type: "baseline",
    label: "Начално състояние на екосистемата",
    speciesId: null,
    tick: 0,
  };
  state.pendingReportTick = 18;
  calculateStability();
  seedHistory();
  addEvent("Екосистемата е рестартирана. Наблюдението започва от стабилно състояние.");
  syncControlsToDom();
  switchDetailTab("stability");
  renderAll();
  startLoop();
}

function computeFoodAvailability(species, resourceMap) {
  if (!species.diet?.length) {
    return 0;
  }

  return species.diet.reduce((total, entry) => {
    const targetTemplate = templateMap.get(entry.id);
    const abundance = (resourceMap[entry.id] || 0) / targetTemplate.carrying;
    return total + abundance * entry.weight;
  }, 0);
}

function simulateTick() {
  const previousStatus = state.stability.status;
  const currentPopulations = snapshotPopulations();
  const nextPopulations = { ...currentPopulations };
  const environment = {
    sunlight: state.controls.sunlight / 100,
    plantGrowth: state.controls.plantGrowth / 100,
    humanImpact: state.controls.humanImpact / 100,
  };

  const foodRatios = {};
  speciesTemplates.forEach((template) => {
    if (template.type === "consumer") {
      foodRatios[template.id] =
        computeFoodAvailability(template, currentPopulations) / template.foodNeed;
    }
  });

  const plantLosses = { grass: 0, shrubs: 0, trees: 0 };
  const preyLosses = Object.fromEntries(speciesTemplates.map((template) => [template.id, 0]));

  speciesTemplates.forEach((template) => {
    const sourceSpecies = getSpeciesById(template.id);
    if (
      template.type !== "consumer" ||
      !template.diet?.length ||
      !sourceSpecies ||
      sourceSpecies.population <= 0
    ) {
      return;
    }

    const demandMultiplier = clamp(
      1.18 + Math.max(0, 1 - (foodRatios[template.id] || 0)) * 0.32,
      0.74,
      1.56
    );
    const demand = sourceSpecies.population * template.appetite * demandMultiplier;

    template.diet.forEach((entry) => {
      const targetTemplate = templateMap.get(entry.id);
      if (targetTemplate.type === "producer") {
        plantLosses[entry.id] += demand * entry.weight;
      } else {
        preyLosses[entry.id] += demand * entry.weight;
      }
    });
  });

  const potentialLosses =
    Object.values(preyLosses).reduce((sum, value) => sum + value, 0) * 1.08 +
    Object.values(plantLosses).reduce((sum, value) => sum + value, 0) * 0.32;
  const plantMass =
    currentPopulations.grass + currentPopulations.shrubs + currentPopulations.trees;
  const carrionSupply = state.deadMatter * 0.48 + potentialLosses + plantMass * 0.018;

  ["fungi", "bacteria"].forEach((speciesId) => {
    const template = templateMap.get(speciesId);
    const species = getSpeciesById(speciesId);

    if (!species || species.locked) {
      nextPopulations[speciesId] = 0;
      return;
    }

    const growth =
      template.reproduction *
      clamp(carrionSupply / 40, 0.3, 1.8) *
      Math.max(0, 1 - species.population / (template.carrying * 0.9));
    const loss = template.mortality + environment.humanImpact * template.humanSensitivity;
    nextPopulations[speciesId] = clamp(species.population + growth - loss, 0, template.carrying * 1.08);
  });

  const soilFertility = clamp(
    0.72 +
      (((nextPopulations.fungi || 0) / templateMap.get("fungi").carrying +
        (nextPopulations.bacteria || 0) / templateMap.get("bacteria").carrying) /
        2) *
        0.72 -
      environment.humanImpact * 0.14,
    0.28,
    1.65
  );

  const weatherPulse = 0.92 + 0.14 * Math.sin((state.tick + 1) / 4.8);

  ["grass", "shrubs", "trees"].forEach((speciesId) => {
    const template = templateMap.get(speciesId);
    const species = getSpeciesById(speciesId);

    if (!species || species.locked) {
      nextPopulations[speciesId] = 0;
      return;
    }

    const growth =
      template.baseGrowth *
      environment.sunlight *
      environment.plantGrowth *
      soilFertility *
      weatherPulse *
      Math.max(0, 1 - species.population / (template.carrying * 0.82));
    const recovery =
      species.population > 0
        ? template.seedRecovery * Math.max(0, 0.44 - species.population / template.carrying)
        : 0;
    const grazingLoss = plantLosses[speciesId] * 0.26;
    const pollutionLoss =
      environment.humanImpact * template.pollutionSensitivity * (1.15 + (1 - environment.sunlight) * 0.4);
    const lightStress = (1 - environment.sunlight) * template.sunSensitivity;

    nextPopulations[speciesId] = clamp(
      species.population + growth + recovery - grazingLoss - pollutionLoss - lightStress,
      0,
      template.carrying * 1.06
    );
  });

  const resourceAfterPlants = { ...currentPopulations, ...nextPopulations };

  ["mouse", "rabbit", "roe"].forEach((speciesId) => {
    const template = templateMap.get(speciesId);
    const species = getSpeciesById(speciesId);

    if (!species || species.locked) {
      nextPopulations[speciesId] = 0;
      return;
    }

    const foodRatio = computeFoodAvailability(template, resourceAfterPlants) / template.foodNeed;
    const reproduction =
      template.reproduction *
      clamp(foodRatio, 0, 1.55) *
      Math.max(0, 1 - species.population / (template.carrying * 0.9)) *
      (0.78 + environment.sunlight * 0.18);
    const naturalLoss = template.mortality * (0.52 + species.population / template.carrying);
    const starvationLoss = template.starvation * Math.max(0, 1 - foodRatio);
    const predationLoss = preyLosses[speciesId] * template.predationSensitivity;
    const humanLoss = environment.humanImpact * template.humanSensitivity;
    const climateLoss = Math.max(0, 0.46 - environment.sunlight) * template.climateSensitivity;

    nextPopulations[speciesId] = clamp(
      species.population +
        reproduction -
        naturalLoss -
        starvationLoss -
        predationLoss -
        humanLoss -
        climateLoss,
      0,
      template.carrying * 1.06
    );
  });

  const resourceAfterHerbivores = { ...resourceAfterPlants, ...nextPopulations };

  ["fox", "owl", "snake"].forEach((speciesId) => {
    const template = templateMap.get(speciesId);
    const species = getSpeciesById(speciesId);

    if (!species || species.locked) {
      nextPopulations[speciesId] = 0;
      return;
    }

    const foodRatio = computeFoodAvailability(template, resourceAfterHerbivores) / template.foodNeed;
    const reproduction =
      template.reproduction *
      clamp(foodRatio, 0, 1.45) *
      Math.max(0, 1 - species.population / (template.carrying * 0.9));
    const naturalLoss = template.mortality * (0.52 + species.population / template.carrying);
    const starvationLoss = template.starvation * Math.max(0, 1 - foodRatio);
    const predationLoss = preyLosses[speciesId] * template.predationSensitivity;
    const humanLoss = environment.humanImpact * template.humanSensitivity;
    const climateLoss = Math.max(0, 0.42 - environment.sunlight) * template.climateSensitivity;

    nextPopulations[speciesId] = clamp(
      species.population +
        reproduction -
        naturalLoss -
        starvationLoss -
        predationLoss -
        humanLoss -
        climateLoss,
      0,
      template.carrying * 1.06
    );
  });

  {
    const template = templateMap.get("wolf");
    const species = getSpeciesById("wolf");

    if (!species || species.locked) {
      nextPopulations.wolf = 0;
    } else {
      const resourceAfterPredators = { ...resourceAfterHerbivores, ...nextPopulations };
      const foodRatio = computeFoodAvailability(template, resourceAfterPredators) / template.foodNeed;
      const reproduction =
        template.reproduction *
        clamp(foodRatio, 0, 1.35) *
        Math.max(0, 1 - species.population / (template.carrying * 0.9));
      const naturalLoss = template.mortality * (0.52 + species.population / template.carrying);
      const starvationLoss = template.starvation * Math.max(0, 1 - foodRatio);
      const humanLoss = environment.humanImpact * template.humanSensitivity * 1.08;
      const climateLoss = Math.max(0, 0.38 - environment.sunlight) * template.climateSensitivity;

      nextPopulations.wolf = clamp(
        species.population + reproduction - naturalLoss - starvationLoss - humanLoss - climateLoss,
        0,
        template.carrying * 1.05
      );
    }
  }

  let biomassLoss = 0;
  const baselineDamping =
    state.intervention?.type === "baseline" && state.tick < 8 ? 0.5 : 1;

  state.species.forEach((species) => {
    const nextValue = species.locked ? 0 : nextPopulations[species.id] || 0;
    const softenedValue =
      species.population + (nextValue - species.population) * baselineDamping;
    const clampedValue = softenedValue < 0.45 ? 0 : softenedValue;

    species.previousPopulation = species.population;
    species.population = clamp(clampedValue, 0, species.carrying * 1.08);
    species.change = species.population - species.previousPopulation;
    species.trend = trendLabel(species);

    if (species.change < 0) {
      biomassLoss += Math.abs(species.change);
    }

    if (species.population <= 0 && species.previousPopulation > 0) {
      species.locked = true;
      species.extinctionCause = species.extinctionCause || "natural";
    }
  });

  state.deadMatter = clamp(state.deadMatter * 0.56 + biomassLoss * 1.1 + plantMass * 0.015, 6, 120);
  state.tick += 1;
  calculateStability();

  const newStatus = state.stability.status;
  if (previousStatus !== newStatus) {
    const statusText =
      newStatus === "stable"
        ? "Индексът отново показва стабилна екосистема."
        : newStatus === "risky"
          ? "Индексът навлезе в рискова зона. Балансът започва да се разклаща."
          : "Индексът премина в колапс. Верижният ефект се ускорява.";
    addEvent(statusText);
  }

  state.species.forEach((species) => {
    if (species.population <= 0 && !state.loggedExtinctions.has(species.id)) {
      state.loggedExtinctions.add(species.id);
      addEvent(`${species.name} изчезна от симулацията и вече не участва в хранителната мрежа.`);
      scheduleReport(`Изчезване на ${species.name}`, species.id);
    }
  });

  if (state.tick % 5 === 0) {
    const biggestShift = [...state.species]
      .sort((left, right) => Math.abs(right.change) - Math.abs(left.change))[0];

    if (biggestShift && Math.abs(biggestShift.change) > 1.2) {
      addEvent(
        `${biggestShift.name} ${biggestShift.change > 0 ? "се увеличава" : "намалява"} най-силно на този етап.`
      );
    }
  }

  state.history.push({
    tick: state.tick,
    populations: snapshotPopulations(),
    stability: state.stability.index,
  });

  if (state.history.length > 80) {
    state.history.shift();
  }

  if (state.pendingReportTick !== null && state.tick >= state.pendingReportTick) {
    generateScientificReport();
    state.pendingReportTick = null;
  }

  if (state.tick >= MAX_TICKS) {
    state.running = false;
    clearInterval(state.timerId);
    addEvent("Симулацията достигна края на наблюдавания период.");
    generateScientificReport();
  }

  renderAll();
}

function scheduleReport(label, speciesId = null) {
  state.intervention = {
    type: speciesId ? "removal" : "scenario",
    label,
    speciesId,
    tick: state.tick,
  };
  state.pendingReportTick = state.tick + 8;
}

function removeSpecies(speciesId, label = null) {
  const species = getSpeciesById(speciesId);

  if (!species || species.population <= 0) {
    return;
  }

  state.reportBaseline = snapshotPopulations();
  state.intervention = {
    type: "removal",
    label: label || `Премахнат вид: ${species.name}`,
    speciesId,
    tick: state.tick,
  };
  state.pendingReportTick = state.tick + 8;
  species.previousPopulation = species.population;
  species.population = 0;
  species.change = -species.previousPopulation;
  species.trend = "изчезнал";
  species.locked = true;
  species.extinctionCause = "manual";
  addEvent(`${species.name} беше премахнат ръчно. Започва верижна реакция.`);
  calculateStability();
  renderAll();
}

function applyScenario(scenarioId) {
  state.reportBaseline = snapshotPopulations();

  switch (scenarioId) {
    case "remove-wolves":
      removeSpecies("wolf", "Сценарий: Remove Wolves");
      return;
    case "remove-rabbits":
      removeSpecies("rabbit", "Сценарий: Remove Rabbits");
      return;
    case "low-sun":
      state.controls.sunlight = 22;
      state.controls.plantGrowth = 62;
      syncControlsToDom();
      scheduleReport("Сценарий: Low Sun Scenario");
      addEvent("Слънчевата енергия рязко намаля. Фотосинтезата отслабва.");
      break;
    case "human-overhunting":
      state.controls.humanImpact = 78;
      syncControlsToDom();
      scheduleReport("Сценарий: Human Overhunting");
      addEvent("Човешкият натиск се усилва. Ловът и замърсяването дестабилизират мрежата.");
      break;
    default:
      break;
  }

  renderAll();
}

function explainChange(diff, removedId) {
  const template = templateMap.get(diff.id);

  if (removedId && template.predatorIds.includes(removedId)) {
    return `${template.name} се освободи от част от хищническия натиск.`;
  }

  if (removedId && template.diet?.some((entry) => entry.id === removedId)) {
    return `${template.name} загуби част от хранителната си база.`;
  }

  if (template.type === "producer" && diff.delta < 0) {
    return `${template.name} беше подложен на по-силен натиск от тревопасните и на по-слаба фотосинтеза.`;
  }

  if (template.type === "producer" && diff.delta > 0) {
    return `${template.name} се възстанови, защото тревопасните са по-малко или редуцентите обогатяват почвата.`;
  }

  if (template.groupKey === "decomposer" && diff.delta > 0) {
    return `${template.name} се увеличи, защото в системата има повече мъртва органична материя.`;
  }

  if (template.groupKey === "predator" || template.groupKey === "apex") {
    return diff.delta < 0
      ? `${template.name} страда от недостиг на плячка или от човешки натиск.`
      : `${template.name} намира повече плячка и се стабилизира.`;
  }

  return diff.delta < 0
    ? `${template.name} намалява заради недостиг на ресурси или засилен натиск от хищници.`
    : `${template.name} се увеличава, защото условията временно са по-благоприятни.`;
}

function generateScientificReport() {
  const baseline = Object.keys(state.reportBaseline).length
    ? state.reportBaseline
    : snapshotPopulations();
  const current = snapshotPopulations();
  const diffs = speciesTemplates.map((template) => ({
    id: template.id,
    name: template.name,
    delta: current[template.id] - (baseline[template.id] || 0),
    current: current[template.id],
    baseline: baseline[template.id] || 0,
  }));

  const removedId = state.intervention?.speciesId || null;
  const increased = diffs.filter((entry) => entry.delta > 3).sort((a, b) => b.delta - a.delta).slice(0, 3);
  const decreased = diffs.filter((entry) => entry.delta < -3).sort((a, b) => a.delta - b.delta).slice(0, 3);
  const vanished = diffs.filter((entry) => entry.current <= 0 && entry.baseline > 0);

  const intro =
    state.intervention?.type === "removal" && removedId
      ? `В този експеримент премахнахме вида ${templateMap.get(removedId).name.toLowerCase()}.`
      : state.intervention?.label
        ? `В този експеримент проследихме ефекта от интервенцията „${state.intervention.label}“.`
        : "В този експеримент наблюдавахме динамиката на хранителната мрежа в горска екосистема.";

  const increaseText =
    increased.length > 0
      ? increased
          .map((entry) => `${entry.name} (+${round(entry.delta)}) — ${explainChange(entry, removedId)}`)
          .join(" ")
      : "Не се наблюдава силно увеличение на нито една популация.";

  const decreaseText =
    decreased.length > 0
      ? decreased
          .map((entry) => `${entry.name} (${round(entry.delta)}) — ${explainChange(entry, removedId)}`)
          .join(" ")
      : "Не се наблюдава силен спад извън естествените колебания.";

  const extinctionText =
    vanished.length > 0
      ? `До края на наблюдението изчезнаха: ${vanished
          .map((entry) => entry.name.toLowerCase())
          .join(", ")}.`
      : "До края на наблюдението не настъпи пълно изчезване на допълнителни видове.";

  const conclusion =
    state.stability.status === "stable"
      ? "Заключение: мрежата остана устойчива, защото биоразнообразието и редуцентите компенсираха промяната."
      : state.stability.status === "risky"
        ? "Заключение: екосистемата навлезе в рискова фаза. Това показва, че липсата на един компонент променя достъпа до храна и натиска между видовете."
        : "Заключение: наблюдава се екологичен колапс. Когато един вид изчезне или средата бъде силно нарушена, настъпва верижен ефект върху цялата хранителна мрежа.";

  renderReport(`
    <p>${intro}</p>
    <p>Най-силно се увеличиха: ${increaseText}</p>
    <p>Най-силно намаляха: ${decreaseText}</p>
    <p>${extinctionText}</p>
    <p>${conclusion}</p>
  `);
}

function drawChart() {
  const canvas = elements.populationChart;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const padding = { top: 24, right: 18, bottom: 30, left: 42 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  ctx.beginPath();

  for (let index = 0; index < 5; index += 1) {
    const y = padding.top + (plotHeight / 4) * index;
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
  }

  ctx.stroke();
  ctx.fillStyle = "rgba(239,245,234,0.58)";
  ctx.font = '12px "Manrope"';

  const maxPopulation = Math.max(
    110,
    ...state.history.flatMap((entry) => Object.values(entry.populations).map((value) => Math.ceil(value)))
  );

  for (let index = 0; index < 5; index += 1) {
    const value = Math.round(maxPopulation - (maxPopulation / 4) * index);
    const y = padding.top + (plotHeight / 4) * index + 4;
    ctx.fillText(String(value), 10, y);
  }

  ctx.fillText(`Tick ${state.tick}`, width - 72, height - 8);

  speciesTemplates.forEach((template) => {
    ctx.beginPath();
    ctx.lineWidth = template.id === state.selectedId ? 3.5 : 1.8;
    ctx.strokeStyle = template.color;

    state.history.forEach((entry, index) => {
      const x =
        padding.left +
        (state.history.length === 1 ? 0 : (index / (state.history.length - 1)) * plotWidth);
      const y =
        padding.top +
        plotHeight -
        ((entry.populations[template.id] || 0) / maxPopulation) * plotHeight;

      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.stroke();
  });
}

function drawFoodWeb() {
  const mapRect = elements.forestMap.getBoundingClientRect();
  const speciesNodes = [...elements.speciesLayer.querySelectorAll("[data-species-id]")];
  const nodePositions = new Map();

  speciesNodes.forEach((node) => {
    const rect = node.getBoundingClientRect();
    nodePositions.set(node.dataset.speciesId, {
      x: rect.left - mapRect.left + rect.width / 2,
      y: rect.top - mapRect.top + rect.height / 2,
    });
  });

  const edges = [];
  speciesTemplates.forEach((template) => {
    if (!template.diet?.length) {
      return;
    }

    template.diet.forEach((entry) => {
      const from = nodePositions.get(template.id);
      const to = nodePositions.get(entry.id);
      if (!from || !to) {
        return;
      }

      const faded =
        (getSpeciesById(template.id)?.population || 0) <= 0 ||
        (getSpeciesById(entry.id)?.population || 0) <= 0;
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const cx1 = from.x + dx * 0.3;
      const cy1 = from.y + dy * 0.08 - Math.sign(dy || 1) * 18;
      const cx2 = from.x + dx * 0.74;
      const cy2 = from.y + dy * 0.92 + Math.sign(dy || 1) * 18;
      const path = `M ${from.x} ${from.y} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${to.x} ${to.y}`;

      edges.push(`
        <path
          class="food-link ${faded ? "faded" : ""}"
          d="${path}"
          stroke="${template.color}"
          marker-end="url(#foodArrow)"
        />
      `);
    });
  });

  elements.webOverlay.setAttribute("viewBox", `0 0 ${mapRect.width} ${mapRect.height}`);
  elements.webOverlay.innerHTML = `
    <defs>
      <marker
        id="foodArrow"
        viewBox="0 0 10 10"
        refX="8.6"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M 0 0 L 10 5 L 0 10 z" fill="rgba(255,255,255,0.78)"></path>
      </marker>
    </defs>
    ${edges.join("")}
  `;
}

function updateSky() {
  const hour = (6 + state.tick) % 24;
  const daylight = clamp(Math.sin(((hour - 6) / 12) * Math.PI), 0, 1);
  const isNight = hour < 6 || hour >= 20;
  const sunX = clamp(((hour - 6) / 12) * 86, 0, 86);
  const sunY = 42 - daylight * 24;
  const moonProgress = hour >= 18 ? (hour - 18) / 12 : (hour + 6) / 12;
  const moonX = clamp(moonProgress * 86, 0, 86);
  const sun = elements.skyCycle.querySelector(".sun");
  const moon = elements.skyCycle.querySelector(".moon");
  const stars = elements.skyCycle.querySelector(".stars");

  elements.skyCycle.style.background = isNight
    ? "linear-gradient(180deg, #07111c, #163447)"
    : "linear-gradient(180deg, #dcebd4, #98c3af)";

  sun.style.transform = `translate(${sunX}%, ${sunY}px) scale(${0.8 + daylight * 0.35})`;
  sun.style.opacity = String(0.2 + daylight * 0.95);
  moon.style.transform = `translate(-${moonX}%, ${12 - (1 - daylight) * 8}px) scale(${isNight ? 1 : 0.75})`;
  moon.style.opacity = isNight ? "0.88" : "0.15";
  stars.style.opacity = isNight ? "0.72" : "0";
}

function startLoop() {
  clearInterval(state.timerId);
  if (!state.running) {
    return;
  }
  state.timerId = setInterval(() => {
    if (state.running) {
      simulateTick();
    }
  }, TICK_MS);
}

function toggleRunning() {
  state.running = !state.running;
  renderHeroStats();
  startLoop();
}

function stepOnce() {
  if (state.running) {
    state.running = false;
    clearInterval(state.timerId);
  }
  simulateTick();
  renderHeroStats();
}

function createNoiseBuffer(context) {
  const length = context.sampleRate * 2;
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0;

  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    lastOut = (lastOut + 0.02 * white) / 1.02;
    data[i] = lastOut * 3.3;
  }

  return buffer;
}

function setupAudio() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    addEvent("Този браузър не поддържа Web Audio API.");
    return false;
  }

  if (state.audio.context) {
    return true;
  }

  const context = new AudioContextClass();
  const master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);

  const rustleSource = context.createBufferSource();
  rustleSource.buffer = createNoiseBuffer(context);
  rustleSource.loop = true;

  const filter = context.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 860;

  const rustleGain = context.createGain();
  rustleGain.gain.value = 0.05;

  rustleSource.connect(filter);
  filter.connect(rustleGain);
  rustleGain.connect(master);
  rustleSource.start();

  state.audio.context = context;
  state.audio.master = master;
  state.audio.rustleSource = rustleSource;
  return true;
}

function playAmbientCall(type) {
  if (!state.audio.context || !state.audio.enabled) {
    return;
  }

  const context = state.audio.context;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const now = context.currentTime;

  oscillator.type = type === "night" ? "sine" : "triangle";
  oscillator.frequency.setValueAtTime(type === "night" ? 220 : 1500, now);
  oscillator.frequency.exponentialRampToValueAtTime(
    type === "night" ? 160 : 2200,
    now + (type === "night" ? 0.8 : 0.32)
  );
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(type === "night" ? 0.012 : 0.008, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + (type === "night" ? 0.9 : 0.45));

  oscillator.connect(gain);
  gain.connect(state.audio.master);
  oscillator.start(now);
  oscillator.stop(now + (type === "night" ? 1 : 0.5));
}

function toggleAudio() {
  if (!setupAudio()) {
    return;
  }

  const { context, master } = state.audio;
  if (!state.audio.enabled) {
    context.resume();
    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.linearRampToValueAtTime(0.18, context.currentTime + 0.4);
    state.audio.enabled = true;
    elements.audioToggle.textContent = "Изключи звук на гората";
    state.audio.ambienceTimer = setInterval(() => {
      const hour = (6 + state.tick) % 24;
      playAmbientCall(hour >= 20 || hour < 6 ? "night" : "day");
    }, 4200);
    addEvent("Горският шум е включен.");
  } else {
    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.linearRampToValueAtTime(0, context.currentTime + 0.35);
    state.audio.enabled = false;
    elements.audioToggle.textContent = "Включи звук на гората";
    clearInterval(state.audio.ambienceTimer);
    addEvent("Горският шум е изключен.");
  }
}

function bindControls() {
  elements.sunlight.addEventListener("input", (event) => {
    state.controls.sunlight = Number(event.target.value);
    syncControlsToDom();
  });

  elements.plantGrowth.addEventListener("input", (event) => {
    state.controls.plantGrowth = Number(event.target.value);
    syncControlsToDom();
  });

  elements.wolfStart.addEventListener("input", (event) => {
    state.controls.wolfStart = Number(event.target.value);
    syncControlsToDom();

    const wolves = getSpeciesById("wolf");
    if (wolves && !wolves.locked && state.tick === 0) {
      wolves.population = state.controls.wolfStart;
      wolves.previousPopulation = wolves.population;
      renderAll();
    }
  });

  elements.humanImpact.addEventListener("input", (event) => {
    state.controls.humanImpact = Number(event.target.value);
    syncControlsToDom();
  });

  elements.playPauseButton.addEventListener("click", toggleRunning);
  elements.stepButton.addEventListener("click", stepOnce);
  elements.resetButton.addEventListener("click", resetSimulation);

  elements.speciesSelect.addEventListener("change", (event) => {
    state.selectedId = event.target.value;
    switchDetailTab("species");
    renderInfoPanel();
    renderSpeciesNodes();
    drawChart();
  });

  elements.removeSpeciesButton.addEventListener("click", () => {
    removeSpecies(elements.speciesSelect.value);
  });

  elements.scenarioButtons.forEach((button) => {
    button.addEventListener("click", () => {
      applyScenario(button.dataset.scenario);
    });
  });

  elements.speciesLayer.addEventListener("click", (event) => {
    const card = event.target.closest("[data-species-id]");
    if (!card) {
      return;
    }
    state.selectedId = card.dataset.speciesId;
    elements.speciesSelect.value = state.selectedId;
    switchDetailTab("species");
    renderInfoPanel();
    renderSpeciesNodes();
    drawChart();
  });

  elements.detailTabs.forEach((button) => {
    button.addEventListener("click", () => {
      switchDetailTab(button.dataset.detailTab);
    });
  });

  elements.reportButton.addEventListener("click", () => {
    switchDetailTab("report");
    generateScientificReport();
  });
  elements.audioToggle.addEventListener("click", toggleAudio);

  window.addEventListener("resize", () => {
    requestAnimationFrame(drawFoodWeb);
  });
}

async function loadSpeciesPhotos() {
  const tasks = speciesTemplates.map(async (template) => {
    try {
      const response = await fetch(
        `https://${template.wiki.lang}.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&titles=${encodeURIComponent(
          template.wiki.title
        )}&pithumbsize=640&origin=*`
      );
      const data = await response.json();
      const page = Object.values(data.query.pages)[0];
      template.photoUrl = page?.thumbnail?.source || "";
    } catch {
      template.photoUrl = "";
    }
  });

  await Promise.allSettled(tasks);
  state.species.forEach((species) => {
    species.photoUrl = templateMap.get(species.id).photoUrl || "";
  });
  renderAll();
}

function init() {
  populateSpeciesSelect();
  renderLegend();
  bindControls();
  resetSimulation();
  loadSpeciesPhotos();
}

init();
