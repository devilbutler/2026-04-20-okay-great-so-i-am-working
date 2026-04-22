const goals = [
  {
    id: "tokyo",
    label: "Tokyo Trip",
    title: "Tokyo trip",
    subtitle: "Food, train pass, hotel, and shopping buffer.",
    saved: 1680,
    target: 2800,
    monthlyContribution: 160,
    monthsLeft: 7,
    note: "At the current pace, this trip stays on track if dining stays under your meal cap.",
  },
  {
    id: "camera",
    label: "Camera",
    title: "Camera upgrade",
    subtitle: "Body, lens, battery, and used-market buffer.",
    saved: 540,
    target: 1450,
    monthlyContribution: 182,
    monthsLeft: 5,
    note: "A few smaller spending cuts keep this purchase from touching your debt plan.",
  },
  {
    id: "moveout",
    label: "Move-Out",
    title: "Move-out fund",
    subtitle: "Deposit, utilities, moving van, and starter furniture.",
    saved: 730,
    target: 2200,
    monthlyContribution: 184,
    monthsLeft: 8,
    note: "This goal makes tradeoffs easy to explain because every extra purchase moves the date.",
  },
];

const monthlyChanges = [
  {
    title: "Dining up $68",
    detail: "Three late-night delivery orders caused most of the change.",
    tone: "warning",
  },
  {
    title: "Transport down $24",
    detail: "More biking gave you back about two meals of room.",
    tone: "positive",
  },
  {
    title: "Auto-save up $40",
    detail: "Two Friday sweeps landed on time and kept the streak alive.",
    tone: "positive",
  },
];

const notifications = [
  {
    title: "7 meals left this month",
    detail: "You are on pace. Keep takeout focused on social nights.",
    meta: "Budget reminder",
  },
  {
    title: "Concert in 6 days",
    detail: "Ticket is paid for. Hold back $34 for transit, food, and merch.",
    meta: "Event reminder",
  },
  {
    title: "Student loan autopay in 3 days",
    detail: "Leave $145 in checking so debt momentum stays on track.",
    meta: "Debt reminder",
  },
];

const bucketData = [
  { label: "Daily living", value: 47, amount: "$1,420", color: "linear-gradient(90deg, #24463b, #4f6f61)" },
  { label: "Long term", value: 28, amount: "$860", color: "linear-gradient(90deg, #e7b86c, #ca865f)" },
  { label: "Debt", value: 25, amount: "$760", color: "linear-gradient(90deg, #db9280, #c56f55)" },
];

const spendState = {
  mealPlan: 18,
  mealCost: 19,
  mealsUsed: 11,
  daysLeft: 10,
  weeklySaveStreak: 9,
  recoveryTransfer: 24,
  otherFunBudget: 240,
  otherFunSpent: 219,
};

const spendBase = [
  { category: "Rent + Utilities", amount: 960, color: "rgba(36, 70, 59, 0.92)" },
  { category: "Groceries", amount: 320, color: "rgba(99, 122, 106, 0.88)" },
  { category: "Dining + Delivery", amount: 0, color: "rgba(202, 134, 95, 0.9)" },
  { category: "Transport", amount: 160, color: "rgba(231, 184, 108, 0.9)" },
  { category: "Shopping", amount: 96, color: "rgba(120, 146, 133, 0.84)" },
  { category: "Social", amount: 124, color: "rgba(176, 124, 97, 0.84)" },
];

const tradeoffItems = [
  {
    title: "Concert merch drop",
    cost: 74,
    detail: "Uses some of your remaining meal room and slows move-out progress.",
  },
  {
    title: "Weekend getaway upgrade",
    cost: 140,
    detail: "Pushes the Tokyo goal back unless you trim delivery and shopping.",
  },
  {
    title: "Sneaker restock",
    cost: 210,
    detail: "Takes a big bite out of your short-term cushion.",
  },
];

const retirementProjection = {
  labels: [22, 25, 30, 35, 40, 45, 50, 55, 60, 65],
  bandLow: [0, 12, 55, 108, 185, 273, 374, 487, 610, 744],
  bandHigh: [0, 18, 82, 166, 276, 420, 601, 824, 1096, 1430],
  current: [0, 15, 69, 131, 214, 317, 440, 586, 760, 925],
  boosted: [0, 18, 86, 168, 281, 427, 611, 840, 1120, 1458],
  stretch: [0, 22, 102, 202, 340, 522, 754, 1040, 1384, 1788],
};

const debtProjection = {
  labels: [0, 3, 6, 9, 12, 15, 18, 21],
  minimum: [16000, 15650, 15320, 14920, 14530, 14100, 13620, 13140],
  snowball: [16000, 14920, 13740, 12510, 11240, 9950, 8590, 7060],
  avalanche: [16000, 14680, 13240, 11790, 10220, 8590, 6920, 4980],
};

const creditFactors = [
  {
    label: "Utilization",
    value: "18%",
    note: "Down from 32% over 6 months.",
    growth: 78,
    flower: "#efcfbf",
    history: [32, 28, 24, 21, 19, 18],
  },
  {
    label: "Payment history",
    value: "100%",
    note: "No missed payments in the mock profile.",
    growth: 96,
    flower: "#d6e2b8",
    history: [100, 100, 100, 100, 100, 100],
  },
  {
    label: "Age of credit",
    value: "4.2y",
    note: "Steady but still early in the curve.",
    growth: 66,
    flower: "#ead9cb",
    history: [3.7, 3.8, 3.9, 4.0, 4.1, 4.2],
  },
  {
    label: "Credit mix",
    value: "4 accts",
    note: "Cards plus student loan looks healthy.",
    growth: 82,
    flower: "#f0d7b0",
    history: [3, 3, 4, 4, 4, 4],
  },
  {
    label: "Inquiries",
    value: "2",
    note: "Low recent pull activity.",
    growth: 58,
    flower: "#e7b7ab",
    history: [4, 4, 3, 3, 2, 2],
  },
];

const utilizationHistory = {
  labels: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
  values: [32, 28, 24, 21, 19, 18],
};

const memoryNodes = [
  { label: "Travel goals boost saving", x: 18, y: 22, tone: "positive" },
  { label: "Stable internship income", x: 50, y: 15, tone: "positive" },
  { label: "Stress spending at night", x: 81, y: 24, tone: "warning" },
  { label: "Budgets work better in meals", x: 21, y: 67, tone: "positive" },
  { label: "Weekend social spikes are predictable", x: 80, y: 62, tone: "neutral" },
  { label: "Merch and beauty are impulse zones", x: 68, y: 42, tone: "warning" },
  { label: "Visible streaks help a lot", x: 50, y: 82, tone: "positive" },
];

const tabButtons = Array.from(document.querySelectorAll("[data-tab-target]"));
const tabPanels = Array.from(document.querySelectorAll("[data-tab-panel]"));
const bucketChart = document.getElementById("bucket-chart");
const notificationList = document.getElementById("notification-list");
const goalSelector = document.getElementById("goal-selector");
const goalDetail = document.getElementById("goal-detail");
const monthlyChangeList = document.getElementById("monthly-change-list");
const spendChart = document.getElementById("spend-chart");
const spendSummary = document.getElementById("spend-summary");
const mealSlider = document.getElementById("meal-slider");
const mealBudgetValue = document.getElementById("meal-budget-value");
const safeSpendValue = document.getElementById("safe-spend-value");
const mealsLeftValue = document.getElementById("meals-left-value");
const streakValue = document.getElementById("streak-value");
const overallScore = document.getElementById("overall-score");
const safeTodayHero = document.getElementById("safe-today-hero");
const mealsLeftHero = document.getElementById("meals-left-hero");
const treeStageTrack = document.getElementById("tree-stage-track");
const treeCaption = document.getElementById("tree-caption");
const magnoliaTree = document.getElementById("magnolia-tree");
const recoveryValue = document.getElementById("recovery-value");
const tradeoffList = document.getElementById("tradeoff-list");
const retirementChart = document.getElementById("retirement-chart");
const debtChart = document.getElementById("debt-chart");
const creditGarden = document.getElementById("credit-garden");
const creditDetailGrid = document.getElementById("credit-detail-grid");
const utilizationChart = document.getElementById("utilization-chart");
const memoryMap = document.getElementById("memory-map");
const assistantToggle = document.getElementById("assistant-toggle");
const assistantDrawer = document.getElementById("assistant-drawer");
const assistantClose = document.getElementById("assistant-close");
const assistantThread = document.getElementById("assistant-thread");
const assistantForm = document.getElementById("assistant-form");
const assistantInput = document.getElementById("assistant-input");
const suggestionButtons = Array.from(document.querySelectorAll(".suggestion-chip"));

let activeGoalId = goals[0].id;

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function formatProjectionLabel(value) {
  if (value === 0) {
    return "$0";
  }

  if (value >= 1000) {
    return `$${(value / 1000).toFixed(1)}M`;
  }

  return `$${value}k`;
}

function getSpendSnapshot() {
  const mealBudget = spendState.mealPlan * spendState.mealCost;
  const mealsLeft = Math.max(spendState.mealPlan - spendState.mealsUsed, 0);
  const currentShortTermSpent =
    spendState.mealsUsed * spendState.mealCost + spendState.otherFunSpent;
  const plannedShortTermBudget = mealBudget + spendState.otherFunBudget;
  const remainingShortTerm = plannedShortTermBudget - currentShortTermSpent;
  const safeToday = Math.max(Math.floor(remainingShortTerm / spendState.daysLeft), 0);
  const paceRatio = clamp(remainingShortTerm / plannedShortTermBudget, 0, 1);
  const spendingScore = clamp(Math.round(56 + paceRatio * 36), 48, 95);
  const streakScore = clamp(52 + spendState.weeklySaveStreak * 4, 52, 96);
  const debtScore = 74;
  const totalScore = Math.round(
    spendingScore * 0.42 + streakScore * 0.24 + debtScore * 0.34,
  );
  const stage = clamp(
    Math.ceil(
      ((spendState.weeklySaveStreak / 12) * 0.6 + (mealsLeft / spendState.mealPlan) * 0.4) * 5,
    ),
    1,
    5,
  );

  return {
    mealBudget,
    mealsLeft,
    plannedShortTermBudget,
    remainingShortTerm,
    safeToday,
    totalScore,
    stage,
  };
}

function setActiveTab(target) {
  tabButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.tabTarget === target);
  });

  tabPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.tabPanel === target);
  });
}

function renderBucketChart() {
  bucketChart.innerHTML = bucketData
    .map(
      (item) => `
        <div class="bucket-row">
          <span>${item.label}</span>
          <div class="bucket-track">
            <div class="bucket-fill" style="width: ${item.value}%; background: ${item.color};"></div>
          </div>
          <strong>${item.amount}</strong>
        </div>
      `,
    )
    .join("");
}

function renderNotifications() {
  notificationList.innerHTML = notifications
    .map(
      (item) => `
        <div class="notification-card">
          <strong>${item.title}</strong>
          <p>${item.detail}</p>
          <span class="notification-meta">${item.meta}</span>
        </div>
      `,
    )
    .join("");
}

function renderGoalChips() {
  goalSelector.innerHTML = "";

  goals.forEach((goal) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `goal-chip${goal.id === activeGoalId ? " active" : ""}`;
    chip.textContent = goal.label;
    chip.addEventListener("click", () => {
      activeGoalId = goal.id;
      renderGoalChips();
      renderGoalDetail();
    });
    goalSelector.appendChild(chip);
  });
}

function renderGoalDetail() {
  const goal = goals.find((item) => item.id === activeGoalId);

  if (!goal) {
    return;
  }

  const progress = Math.round((goal.saved / goal.target) * 100);
  const remaining = goal.target - goal.saved;

  goalDetail.innerHTML = `
    <div class="goal-card">
      <div class="goal-card-header">
        <div>
          <p class="eyebrow">Selected Goal</p>
          <h3>${goal.title}</h3>
          <p class="goal-meta">${goal.subtitle}</p>
        </div>
        <div class="goal-amount">${formatCurrency(goal.saved)}</div>
      </div>

      <div>
        <div class="goal-bar" aria-label="${progress}% complete">
          <span style="width: ${progress}%"></span>
        </div>
        <p class="goal-status">${progress}% funded toward ${formatCurrency(goal.target)}</p>
      </div>

      <div class="goal-grid">
        <div class="goal-stat">
          <span>Still needed</span>
          <strong>${formatCurrency(remaining)}</strong>
        </div>
        <div class="goal-stat">
          <span>Per month</span>
          <strong>${formatCurrency(goal.monthlyContribution)}</strong>
        </div>
        <div class="goal-stat">
          <span>Months left</span>
          <strong>${goal.monthsLeft}</strong>
        </div>
      </div>

      <div class="goal-note">${goal.note}</div>
    </div>
  `;
}

function renderMonthlyChanges() {
  monthlyChangeList.innerHTML = monthlyChanges
    .map(
      (item) => `
        <div class="summary-item ${item.tone}">
          <strong>${item.title}</strong>
          <p>${item.detail}</p>
        </div>
      `,
    )
    .join("");
}

function renderTradeoffs(snapshot) {
  tradeoffList.innerHTML = tradeoffItems
    .map((item) => {
      const dayImpact = Math.max(Math.round(item.cost / Math.max(snapshot.safeToday, 1)), 1);
      return `
        <div class="tradeoff-item warning">
          <strong>${item.title}</strong>
          <p>${formatCurrency(item.cost)} delays goals by about ${dayImpact} days. ${item.detail}</p>
        </div>
      `;
    })
    .join("");
}

function renderSpendChart(snapshot) {
  const expenses = spendBase.map((item) =>
    item.category === "Dining + Delivery"
      ? { ...item, amount: snapshot.mealBudget }
      : item,
  );

  const maxAmount = Math.max(...expenses.map((item) => item.amount));
  const total = expenses.reduce((sum, item) => sum + item.amount, 0);
  const discretionary = expenses
    .filter((item) => ["Dining + Delivery", "Shopping", "Social"].includes(item.category))
    .reduce((sum, item) => sum + item.amount, 0);

  spendChart.innerHTML = expenses
    .map((item) => {
      const width = Math.round((item.amount / maxAmount) * 100);
      return `
        <div class="spend-line">
          <span>${item.category}</span>
          <div class="spend-track">
            <div class="spend-fill" style="width: ${width}%; background: linear-gradient(90deg, ${item.color}, rgba(219, 146, 128, 0.72));"></div>
          </div>
          <strong>${formatCurrency(item.amount)}</strong>
        </div>
      `;
    })
    .join("");

  spendSummary.innerHTML = `
    <div class="spend-highlight">
      <span>Total spend</span>
      <strong>${formatCurrency(total)}</strong>
    </div>
    <div class="spend-highlight">
      <span>Fun spend</span>
      <strong>${formatCurrency(discretionary)}</strong>
    </div>
    <div class="spend-highlight highlight">
      <span>Biggest pressure</span>
      <strong>Dining + Delivery</strong>
    </div>
  `;
}

function renderSpendControls() {
  const snapshot = getSpendSnapshot();
  const stageLabels = ["Seed", "Sprout", "Branch", "Bud", "Bloom"];
  const stageSettings = {
    1: {
      trunk: 72,
      canopy: 0.58,
      branch: 0.2,
      petal: 0.05,
      leaf: 0.45,
      caption: "Sapling mode. One good week starts new growth.",
    },
    2: {
      trunk: 92,
      canopy: 0.72,
      branch: 0.5,
      petal: 0.12,
      leaf: 0.7,
      caption: "Small but stable. Recovery still works fast here.",
    },
    3: {
      trunk: 112,
      canopy: 0.86,
      branch: 0.8,
      petal: 0.3,
      leaf: 0.92,
      caption: "Branching well. The habit is visible now.",
    },
    4: {
      trunk: 126,
      canopy: 1,
      branch: 1,
      petal: 0.7,
      leaf: 1,
      caption: "Almost blooming. One calm weekend keeps the tree growing.",
    },
    5: {
      trunk: 138,
      canopy: 1.08,
      branch: 1,
      petal: 1,
      leaf: 1,
      caption: "Full bloom. Spending and saving are reinforcing each other.",
    },
  };
  const stage = stageSettings[snapshot.stage];

  mealBudgetValue.textContent = formatCurrency(snapshot.mealBudget);
  safeSpendValue.textContent = formatCurrency(snapshot.safeToday);
  mealsLeftValue.textContent = `${snapshot.mealsLeft}`;
  streakValue.textContent = `${spendState.weeklySaveStreak} weeks`;
  overallScore.textContent = snapshot.totalScore;
  safeTodayHero.textContent = formatCurrency(snapshot.safeToday);
  mealsLeftHero.textContent = `${snapshot.mealsLeft}`;
  recoveryValue.textContent = `${formatCurrency(spendState.recoveryTransfer)} sweep`;

  magnoliaTree.style.setProperty("--trunk-height", `${stage.trunk}px`);
  magnoliaTree.style.setProperty("--canopy-scale", stage.canopy);
  magnoliaTree.style.setProperty("--branch-opacity", stage.branch);
  magnoliaTree.style.setProperty("--petal-opacity", stage.petal);
  magnoliaTree.style.setProperty("--leaf-opacity", stage.leaf);

  treeStageTrack.innerHTML = stageLabels
    .map(
      (label, index) => `
        <div class="stage-pill${index + 1 === snapshot.stage ? " active" : ""}">
          <span></span>
          ${label}
        </div>
      `,
    )
    .join("");

  treeCaption.textContent = stage.caption;

  renderTradeoffs(snapshot);
  renderSpendChart(snapshot);
}

function buildLinePath(values, width, height, padding, maxValue) {
  return values
    .map((value, index) => {
      const x =
        padding.left + (index / (values.length - 1)) * (width - padding.left - padding.right);
      const y =
        height -
        padding.bottom -
        (value / maxValue) * (height - padding.top - padding.bottom);
      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");
}

function buildAreaPath(lowValues, highValues, width, height, padding, maxValue) {
  const upper = highValues
    .map((value, index) => {
      const x =
        padding.left + (index / (highValues.length - 1)) * (width - padding.left - padding.right);
      const y =
        height -
        padding.bottom -
        (value / maxValue) * (height - padding.top - padding.bottom);
      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  const lower = lowValues
    .map((value, index) => {
      const reverseIndex = lowValues.length - 1 - index;
      const x =
        padding.left +
        (reverseIndex / (lowValues.length - 1)) * (width - padding.left - padding.right);
      const y =
        height -
        padding.bottom -
        (lowValues[reverseIndex] / maxValue) * (height - padding.top - padding.bottom);
      return `L ${x} ${y}`;
    })
    .join(" ");

  return `${upper} ${lower} Z`;
}

function renderRetirementChart() {
  const width = 620;
  const height = 300;
  const padding = { top: 18, right: 14, bottom: 36, left: 44 };
  const maxValue = Math.max(...retirementProjection.bandHigh, ...retirementProjection.stretch);
  const gridValues = [0, 500, 1000, 1500];

  const gridLines = gridValues
    .map((value) => {
      const y =
        height -
        padding.bottom -
        (value / maxValue) * (height - padding.top - padding.bottom);
      return `
        <line class="grid-line" x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}"></line>
        <text class="axis-label" x="${padding.left - 8}" y="${y + 4}" text-anchor="end">${formatProjectionLabel(
          value,
        )}</text>
      `;
    })
    .join("");

  const xLabels = retirementProjection.labels
    .map((label, index) => {
      const x =
        padding.left +
        (index / (retirementProjection.labels.length - 1)) *
          (width - padding.left - padding.right);
      return `<text class="axis-label" x="${x}" y="${height - 10}" text-anchor="middle">${label}</text>`;
    })
    .join("");

  retirementChart.innerHTML = `
    ${gridLines}
    <path class="band-area" d="${buildAreaPath(
      retirementProjection.bandLow,
      retirementProjection.bandHigh,
      width,
      height,
      padding,
      maxValue,
    )}"></path>
    <path class="line-current" d="${buildLinePath(
      retirementProjection.current,
      width,
      height,
      padding,
      maxValue,
    )}"></path>
    <path class="line-boosted" d="${buildLinePath(
      retirementProjection.boosted,
      width,
      height,
      padding,
      maxValue,
    )}"></path>
    <path class="line-stretch" d="${buildLinePath(
      retirementProjection.stretch,
      width,
      height,
      padding,
      maxValue,
    )}"></path>
    ${xLabels}
  `;
}

function renderDebtChart() {
  const width = 620;
  const height = 300;
  const padding = { top: 18, right: 14, bottom: 36, left: 48 };
  const maxValue = Math.max(...debtProjection.minimum);
  const gridValues = [0, 4000, 8000, 12000, 16000];

  const gridLines = gridValues
    .map((value) => {
      const y =
        height -
        padding.bottom -
        (value / maxValue) * (height - padding.top - padding.bottom);
      return `
        <line class="grid-line" x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}"></line>
        <text class="axis-label" x="${padding.left - 8}" y="${y + 4}" text-anchor="end">${formatCurrency(
          value,
        )}</text>
      `;
    })
    .join("");

  const xLabels = debtProjection.labels
    .map((label, index) => {
      const x =
        padding.left +
        (index / (debtProjection.labels.length - 1)) * (width - padding.left - padding.right);
      return `<text class="axis-label" x="${x}" y="${height - 10}" text-anchor="middle">${label}m</text>`;
    })
    .join("");

  debtChart.innerHTML = `
    ${gridLines}
    <path class="line-minimum" d="${buildLinePath(
      debtProjection.minimum,
      width,
      height,
      padding,
      maxValue,
    )}"></path>
    <path class="line-snowball" d="${buildLinePath(
      debtProjection.snowball,
      width,
      height,
      padding,
      maxValue,
    )}"></path>
    <path class="line-avalanche" d="${buildLinePath(
      debtProjection.avalanche,
      width,
      height,
      padding,
      maxValue,
    )}"></path>
    ${xLabels}
  `;
}

function renderCreditGarden() {
  creditGarden.innerHTML = creditFactors
    .map(
      (item) => `
        <div class="plant" style="--growth: ${item.growth}; --flower: ${item.flower};">
          <div class="plant-stage">
            <div class="plant-bloom"></div>
            <div class="plant-leaf left"></div>
            <div class="plant-leaf right"></div>
            <div class="plant-stem"></div>
            <div class="plant-planter"></div>
          </div>
          <div class="plant-label">${item.label}<br />${item.value}</div>
        </div>
      `,
    )
    .join("");

  creditDetailGrid.innerHTML = creditFactors
    .map((item) => {
      const maxHistory = Math.max(...item.history);
      const rows = item.history
        .map((value, index) => {
          const label = utilizationHistory.labels[index] || `M${index + 1}`;
          const width = maxHistory === 0 ? 0 : (value / maxHistory) * 100;
          return `
            <div class="history-row">
              <span>${label}</span>
              <div class="history-track">
                <div class="history-fill" style="width: ${width}%; background: linear-gradient(90deg, #24463b, #ca865f);"></div>
              </div>
              <span>${value}</span>
            </div>
          `;
        })
        .join("");

      return `
        <div class="credit-detail-card">
          <span>${item.label}</span>
          <strong>${item.value}</strong>
          <p class="credit-detail-note">${item.note}</p>
          <div class="history-bars">${rows}</div>
        </div>
      `;
    })
    .join("");
}

function renderUtilizationChart() {
  const width = 620;
  const height = 260;
  const padding = { top: 18, right: 14, bottom: 36, left: 44 };
  const maxValue = 40;
  const gridValues = [0, 10, 20, 30, 40];

  const gridLines = gridValues
    .map((value) => {
      const y =
        height -
        padding.bottom -
        (value / maxValue) * (height - padding.top - padding.bottom);
      return `
        <line class="grid-line" x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}"></line>
        <text class="axis-label" x="${padding.left - 8}" y="${y + 4}" text-anchor="end">${value}%</text>
      `;
    })
    .join("");

  const xLabels = utilizationHistory.labels
    .map((label, index) => {
      const x =
        padding.left +
        (index / (utilizationHistory.labels.length - 1)) *
          (width - padding.left - padding.right);
      return `<text class="axis-label" x="${x}" y="${height - 10}" text-anchor="middle">${label}</text>`;
    })
    .join("");

  utilizationChart.innerHTML = `
    ${gridLines}
    <path class="line-utilization" d="${buildLinePath(
      utilizationHistory.values,
      width,
      height,
      padding,
      maxValue,
    )}"></path>
    ${xLabels}
  `;
}

function renderMemoryMap() {
  memoryMap.innerHTML = `
    <div class="memory-core">
      <strong>Kinsho memory core</strong>
      <div>Goals, triggers, habits, and timing.</div>
    </div>
    ${memoryNodes
      .map(
        (item) => `
          <div class="memory-node ${item.tone}" style="left: ${item.x}%; top: ${item.y}%;">
            ${item.label}
          </div>
        `,
      )
      .join("")}
  `;
}

function addMessage(role, text) {
  const bubble = document.createElement("div");
  bubble.className = `thread-bubble ${role}`;
  bubble.textContent = text;
  assistantThread.appendChild(bubble);
  assistantThread.scrollTop = assistantThread.scrollHeight;
}

function getAssistantReply(input) {
  const lower = input.toLowerCase();

  if (lower.includes("tokyo") || lower.includes("trip")) {
    return "Tokyo is still affordable if you keep dining near the current meal cap and hold the Friday save sweep.";
  }

  if (lower.includes("debt") || lower.includes("loan")) {
    return "Your avalanche path still looks strongest. Keeping the extra payment saves the most interest.";
  }

  if (lower.includes("month") || lower.includes("changed")) {
    return "This month, dining rose, transport fell, and auto-save transfers improved.";
  }

  if (lower.includes("score")) {
    return "Your score is driven by safe-to-spend pace, streak health, and debt momentum.";
  }

  if (lower.includes("meal") || lower.includes("spend")) {
    return "You have meal room left this month, but the biggest pressure is still dining and delivery.";
  }

  return "Kinsho would use linked account data, goals, and spending memory to answer that in context.";
}

function toggleAssistant(open) {
  const shouldOpen = typeof open === "boolean" ? open : !assistantDrawer.classList.contains("open");
  assistantDrawer.classList.toggle("open", shouldOpen);
  assistantDrawer.setAttribute("aria-hidden", String(!shouldOpen));
  assistantToggle.setAttribute("aria-expanded", String(shouldOpen));

  if (shouldOpen) {
    assistantInput.focus();
  }
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveTab(button.dataset.tabTarget);
  });
});

mealSlider.addEventListener("input", (event) => {
  spendState.mealPlan = Number(event.target.value);
  renderSpendControls();
});

assistantToggle.addEventListener("click", () => {
  toggleAssistant();
});

assistantClose.addEventListener("click", () => {
  toggleAssistant(false);
});

assistantForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = assistantInput.value.trim();

  if (!value) {
    return;
  }

  addMessage("user", value);
  addMessage("ai", getAssistantReply(value));
  assistantInput.value = "";
});

suggestionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const prompt = button.dataset.prompt;
    addMessage("user", prompt);
    addMessage("ai", getAssistantReply(prompt));
  });
});

renderBucketChart();
renderNotifications();
renderGoalChips();
renderGoalDetail();
renderMonthlyChanges();
renderSpendControls();
renderRetirementChart();
renderDebtChart();
renderCreditGarden();
renderUtilizationChart();
renderMemoryMap();
