
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close navigation after selecting a section
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// Subtle navbar scroll effect
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    navbar.style.boxShadow =
        window.scrollY > 30
            ? "0 5px 25px rgba(0,0,0,0.15)"
            : "none";
}, { passive: true });

/* ==========================================
   THE SHIVER EFFECT — TEMPERATURE SIMULATOR
========================================== */

const temperatureSlider = document.getElementById("temperatureSlider");

if (temperatureSlider) {

    const temperatureValue = document.getElementById("temperatureValue");
    const environmentLabel = document.getElementById("environmentLabel");

    const simVisual = document.getElementById("simVisual");

    const responseTag = document.getElementById("responseTag");
    const responseTitle = document.getElementById("responseTitle");
    const responseDescription = document.getElementById("responseDescription");

    const detectionStatus = document.getElementById("detectionStatus");
    const conservationStatus = document.getElementById("conservationStatus");
    const muscleStatus = document.getElementById("muscleStatus");

    const detectionBar = document.getElementById("detectionBar");
    const conservationBar = document.getElementById("conservationBar");
    const muscleBar = document.getElementById("muscleBar");

    const resetButton = document.getElementById("resetSimulation");

    const responseLevels = [

        {
            tag: "COMFORTABLE CONDITIONS",
            title: "Your body is maintaining its temperature.",
            description:
                "Under comfortable conditions, the body generally doesn't need cold-induced shivering. Normal heat production and heat loss remain balanced.",
            detection: "Baseline",
            conservation: "Baseline",
            muscle: "Baseline",
            detectionWidth: 10,
            conservationWidth: 10,
            muscleWidth: 10
        },

        {
            tag: "COOLING RESPONSE",
            title: "Your body begins responding to the cold.",
            description:
                "Temperature-sensitive receptors detect cooling. Your brain coordinates responses that can help conserve heat, including narrowing blood vessels near the skin.",
            detection: "Increased",
            conservation: "Increasing",
            muscle: "Baseline",
            detectionWidth: 40,
            conservationWidth: 40,
            muscleWidth: 10
        },

        {
            tag: "SHIVERING MAY OCCUR",
            title: "Your muscles can become your heating system.",
            description:
                "When the body's temperature-regulation system determines that more heat is needed, involuntary muscle contractions may begin. These contractions consume energy and release heat.",
            detection: "High",
            conservation: "Active",
            muscle: "Increasing",
            detectionWidth: 70,
            conservationWidth: 70,
            muscleWidth: 65
        },

        {
            tag: "STRONG COLD STRESS",
            title: "The demand for heat production increases.",
            description:
                "Significant cold exposure can increase the body's demand for heat production. Shivering may become more pronounced, although its intensity depends on many individual and environmental factors.",
            detection: "High",
            conservation: "Active",
            muscle: "High activity",
            detectionWidth: 95,
            conservationWidth: 90,
            muscleWidth: 90
        }

    ];

    function updateSimulation() {

        const temperature = Number(temperatureSlider.value);

        let level;

        if (temperature >= 20) {
            level = 0;
        } else if (temperature >= 12) {
            level = 1;
        } else if (temperature >= 5) {
            level = 2;
        } else {
            level = 3;
        }

        const response = responseLevels[level];

        // Temperature display

        temperatureValue.textContent = temperature;

        environmentLabel.textContent =
            `${temperature}°C ENVIRONMENT`;

        temperatureSlider.setAttribute(
            "aria-valuetext",
            `${temperature} degrees Celsius`
        );

        // Visual response

        simVisual.dataset.level = level;

        // Explanatory content

        responseTag.textContent = response.tag;
        responseTitle.textContent = response.title;
        responseDescription.textContent = response.description;

        // Indicator labels

        detectionStatus.textContent = response.detection;
        conservationStatus.textContent = response.conservation;
        muscleStatus.textContent = response.muscle;

        // Indicator progress

        detectionBar.style.width =
            `${response.detectionWidth}%`;

        conservationBar.style.width =
            `${response.conservationWidth}%`;

        muscleBar.style.width =
            `${response.muscleWidth}%`;

    }

    // Listen to temperature changes

    temperatureSlider.addEventListener(
        "input",
        updateSimulation
    );

    // Reset experiment

    resetButton.addEventListener("click", () => {

        temperatureSlider.value = 20;

        updateSimulation();

    });

    // Initialize

    updateSimulation();

}


/* ==========================================
   BIOLOGICAL PATHWAY EXPLORER
========================================== */

const scienceExplorer = document.querySelector(".science-explorer");

if (scienceExplorer) {

    const stages = [
        {
            category: "SENSORY SYSTEM",
            icon: "❄",
            title: "Your skin detects the cold.",
            description:
                "Temperature-sensitive sensory nerve endings detect changes in skin temperature. Signals from these receptors travel through sensory nerves towards the central nervous system.",
            fact:
                "Cold-sensitive receptors include specialised sensory neurons that respond to decreases in temperature."
        },
        {
            category: "BRAIN · HYPOTHALAMUS",
            icon: "◉",
            title: "Meet your body's thermostat.",
            description:
                "The hypothalamus is a region of the brain that plays a central role in thermoregulation. It integrates temperature information and coordinates responses that help maintain a stable internal temperature.",
            fact:
                "The preoptic area of the hypothalamus is particularly important in temperature regulation."
        },
        {
            category: "NERVOUS SYSTEM",
            icon: "⌁",
            title: "The message travels.",
            description:
                "The brain coordinates a response through neural pathways. Motor commands travel through the nervous system to skeletal muscles, allowing involuntary muscle activity to occur.",
            fact:
                "Shivering is involuntary, meaning it does not require a conscious decision to move."
        },
        {
            category: "SKELETAL MUSCLES",
            icon: "✳",
            title: "Your muscles start working.",
            description:
                "Skeletal muscles repeatedly contract and relax in a coordinated but involuntary pattern. These contractions increase muscle activity and energy consumption.",
            fact:
                "Shivering can involve multiple muscle groups across the body."
        },
        {
            category: "ENERGY · THERMOGENESIS",
            icon: "♨",
            title: "Energy becomes heat.",
            description:
                "Muscle contractions require ATP. As muscles use chemical energy to perform work, some of that energy is released as heat. This helps the body defend its core temperature.",
            fact:
                "Thermogenesis simply means heat production. Shivering is one form of thermogenesis."
        }
    ];

    let currentStage = 0;

    const nodes = document.querySelectorAll(".anatomy-node");

    const detailNumber = document.getElementById("detailNumber");
    const detailCategory = document.getElementById("detailCategory");
    const detailIcon = document.getElementById("detailIcon");
    const detailTitle = document.getElementById("detailTitle");
    const detailDescription = document.getElementById("detailDescription");
    const detailFact = document.getElementById("detailFact");

    const previousButton = document.getElementById("previousStage");
    const nextButton = document.getElementById("nextStage");
    const stageCounter = document.getElementById("stageCounter");

    function showStage(index) {

        currentStage = Math.max(
            0,
            Math.min(index, stages.length - 1)
        );

        const stage = stages[currentStage];

        detailNumber.textContent =
            `STAGE ${String(currentStage + 1).padStart(2, "0")} / 05`;

        detailCategory.textContent = stage.category;
        detailIcon.textContent = stage.icon;
        detailTitle.textContent = stage.title;
        detailDescription.textContent = stage.description;
        detailFact.textContent = stage.fact;

        stageCounter.textContent =
            `${String(currentStage + 1).padStart(2, "0")} — 05`;

        scienceExplorer.dataset.stage = currentStage;

        nodes.forEach((node, index) => {
            node.classList.toggle("active", index === currentStage);

            node.setAttribute(
                "aria-pressed",
                String(index === currentStage)
            );
        });

        previousButton.disabled = currentStage === 0;
        nextButton.disabled = currentStage === stages.length - 1;
    }

    nodes.forEach((node, index) => {

        node.setAttribute("role", "button");
        node.setAttribute("tabindex", "0");
        node.setAttribute("aria-pressed", "false");

        node.addEventListener("click", () => {
            showStage(index);
        });

        node.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                showStage(index);
            }
        });

    });

    previousButton.addEventListener("click", () => {
        showStage(currentStage - 1);
    });

    nextButton.addEventListener("click", () => {
        showStage(currentStage + 1);
    });

    showStage(0);

}


/* =========================================
   STAGE 4 — ATP AND MUSCLE ENERGY
========================================= */

const energyStages = [
  {
    category: "THE ENERGY CARRIER",
    title: "Meet ATP",
    description:
      "ATP stands for adenosine triphosphate. It is a molecule cells use to transfer energy for many activities, including muscle contraction.",
    fact:
      "Muscle cells continually make and use ATP. It is recycled rather than kept in an unlimited store.",
    muscle: "READY"
  },
  {
    category: "THE CHEMICAL REACTION",
    title: "ATP is broken down",
    description:
      "During ATP hydrolysis, water helps split ATP into ADP and an inorganic phosphate (Pi). This reaction makes energy available to cellular processes.",
    fact:
      "The simplified reaction is: ATP + H₂O → ADP + Pi. The reaction is coupled to other processes that use its available energy.",
    muscle: "ENERGY AVAILABLE"
  },
  {
    category: "THE MUSCLE RESPONSE",
    title: "Contraction produces heat",
    description:
      "ATP powers the repeated interactions between myosin and actin proteins inside muscle fibres. During these energy transformations, some energy is dissipated as heat.",
    fact:
      "When you shiver, many skeletal muscles contract involuntarily and repeatedly. Their activity increases heat production.",
    muscle: "CONTRACTING"
  }
];

const energyCycle = document.getElementById("energyCycle");
const energyVisualIndex = document.getElementById("energyVisualIndex");
const energyCategory = document.getElementById("energyCategory");
const energyTitle = document.getElementById("energyTitle");
const energyDescription = document.getElementById("energyDescription");
const energyFact = document.getElementById("energyFact");
const muscleState = document.getElementById("muscleState");
const energyPrevious = document.getElementById("energyPrevious");
const energyNext = document.getElementById("energyNext");
const energyStepCounter = document.getElementById("energyStepCounter");
const energyProgressBar = document.getElementById("energyProgressBar");

let currentEnergyStage = 0;

function showEnergyStage(index) {
  if (!energyCycle) return;

  currentEnergyStage = Math.max(
    0,
    Math.min(index, energyStages.length - 1)
  );

  const stage = energyStages[currentEnergyStage];

  energyCycle.dataset.phase = String(currentEnergyStage);
  energyVisualIndex.textContent =
    `0${currentEnergyStage + 1} / 0${energyStages.length}`;

  energyCategory.textContent = stage.category;
  energyTitle.textContent = stage.title;
  energyDescription.textContent = stage.description;
  energyFact.textContent = stage.fact;
  muscleState.textContent = stage.muscle;

  energyStepCounter.textContent =
    `STEP ${currentEnergyStage + 1} OF ${energyStages.length}`;

  energyProgressBar.style.width =
    `${((currentEnergyStage + 1) / energyStages.length) * 100}%`;

  energyPrevious.disabled = currentEnergyStage === 0;
  energyNext.disabled =
    currentEnergyStage === energyStages.length - 1;

  energyNext.textContent =
    currentEnergyStage === energyStages.length - 1
      ? "You've reached the end"
      : "Next step →";
}

if (energyCycle) {
  energyPrevious.addEventListener("click", () => {
    showEnergyStage(currentEnergyStage - 1);
  });

  energyNext.addEventListener("click", () => {
    showEnergyStage(currentEnergyStage + 1);
  });

  showEnergyStage(0);
}


/* =========================================
   STAGE 5 — OTHER COLD DEFENCES
========================================= */

const defenceStages = [
  {
    category: "HEAT CONSERVATION",
    title: "Keeping heat inside",
    description:
      "When you get cold, blood vessels near the skin can narrow. This is called vasoconstriction. It reduces blood flow near the body's surface and helps limit heat loss to the surroundings.",
    fact:
      "This is one reason your skin may feel colder when the environment is cold."
  },
  {
    category: "AN ANCIENT REFLEX",
    title: "Why goosebumps appear",
    description:
      "Tiny muscles attached to hair follicles contract and make the hairs stand up. This creates the small bumps we call goosebumps.",
    fact:
      "In furry mammals, raised fur can trap insulating air. Humans have much less body hair, so this response offers little insulation."
  },
  {
    category: "HEAT WITHOUT SHIVERING",
    title: "Non-shivering thermogenesis",
    description:
      "Some tissues can produce heat without repeated muscle contractions. Brown adipose tissue, also called brown fat, can use stored fuel to generate heat through a process called non-shivering thermogenesis.",
    fact:
      "Brown fat is especially important in newborns. Some adults also retain active brown fat."
  }
];

const defenceButtons = document.querySelectorAll(".defence-card");
const defenceCategory = document.getElementById("defenceCategory");
const defenceNumber = document.getElementById("defenceNumber");
const defenceIllustration = document.getElementById("defenceIllustration");
const defenceTitle = document.getElementById("defenceTitle");
const defenceDescription = document.getElementById("defenceDescription");
const defenceFact = document.getElementById("defenceFact");
const defencePrevious = document.getElementById("defencePrevious");
const defenceNext = document.getElementById("defenceNext");

let currentDefence = 0;

function showDefence(index) {
  if (!defenceIllustration) return;

  currentDefence = Math.max(
    0,
    Math.min(index, defenceStages.length - 1)
  );

  const stage = defenceStages[currentDefence];

  defenceCategory.textContent = stage.category;
  defenceNumber.textContent =
    `0${currentDefence + 1} / 0${defenceStages.length}`;

  defenceIllustration.dataset.defence = String(currentDefence);

  defenceTitle.textContent = stage.title;
  defenceDescription.textContent = stage.description;
  defenceFact.textContent = stage.fact;

  defenceButtons.forEach((button, index) => {
    const isActive = index === currentDefence;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  defencePrevious.disabled = currentDefence === 0;
  defenceNext.disabled =
    currentDefence === defenceStages.length - 1;

  defenceNext.textContent =
    currentDefence === defenceStages.length - 1
      ? "End of responses"
      : "Next response →";
}

if (defenceIllustration) {
  defenceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      showDefence(Number(button.dataset.defence));
    });
  });

  defencePrevious.addEventListener("click", () => {
    showDefence(currentDefence - 1);
  });

  defenceNext.addEventListener("click", () => {
    showDefence(currentDefence + 1);
  });

  showDefence(0);
}


/* =========================================
   STAGE 6 — COMPLETE PICTURE
========================================= */

const timelineStages = [
  {
    title: "The body detects cold.",
    description:
      "Thermoreceptors in the skin and deeper tissues detect changes in temperature. They send information through sensory pathways to the nervous system.",
    tag: "THERMAL SENSING",
    summary: "A signal begins."
  },
  {
    title: "The brain coordinates a response.",
    description:
      "The hypothalamus helps coordinate thermoregulation. It integrates temperature information and activates responses that help defend the body's internal temperature.",
    tag: "BRAIN COORDINATION",
    summary: "A response is organised."
  },
  {
    title: "The body conserves heat.",
    description:
      "Blood vessels near the skin narrow through vasoconstriction. This reduces heat transfer towards the body surface and helps limit heat loss.",
    tag: "HEAT CONSERVATION",
    summary: "Less heat escapes."
  },
  {
    title: "Muscles generate more heat.",
    description:
      "The nervous system activates involuntary, repeated skeletal muscle contractions. These contractions use energy and increase heat production. This is shivering thermogenesis.",
    tag: "SHIVERING THERMOGENESIS",
    summary: "More heat is produced."
  }
];

const timelineButtons = document.querySelectorAll(".timeline-step");
const timelineNumber = document.getElementById("timelineNumber");
const timelineTitle = document.getElementById("timelineTitle");
const timelineDescription = document.getElementById("timelineDescription");
const timelineTag = document.getElementById("timelineTag");
const timelineSummary = document.getElementById("timelineSummary");
const timelinePrevious = document.getElementById("timelinePrevious");
const timelineNext = document.getElementById("timelineNext");

let currentTimelineStage = 0;

function showTimelineStage(index) {
  if (!timelineTitle) return;

  currentTimelineStage = Math.max(
    0,
    Math.min(index, timelineStages.length - 1)
  );

  const stage = timelineStages[currentTimelineStage];

  timelineNumber.textContent =
    `STAGE 0${currentTimelineStage + 1} / 0${timelineStages.length}`;

  timelineTitle.textContent = stage.title;
  timelineDescription.textContent = stage.description;
  timelineTag.textContent = stage.tag;
  timelineSummary.textContent = stage.summary;

  timelineButtons.forEach((button, buttonIndex) => {
    const active = buttonIndex === currentTimelineStage;

    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  timelinePrevious.disabled = currentTimelineStage === 0;
  timelineNext.disabled =
    currentTimelineStage === timelineStages.length - 1;

  timelineNext.textContent =
    currentTimelineStage === timelineStages.length - 1
      ? "Journey complete"
      : "Next stage →";
}

if (timelineTitle) {
  timelineButtons.forEach((button) => {
    button.addEventListener("click", () => {
      showTimelineStage(Number(button.dataset.timeline));
    });
  });

  timelinePrevious.addEventListener("click", () => {
    showTimelineStage(currentTimelineStage - 1);
  });

  timelineNext.addEventListener("click", () => {
    showTimelineStage(currentTimelineStage + 1);
  });

  showTimelineStage(0);
}
