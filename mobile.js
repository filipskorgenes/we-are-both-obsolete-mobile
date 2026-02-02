/* ------------------------------------------
   PNG-per-page router with pixel-accurate hotspots
   Folder: mobileassets/pages/
   ------------------------------------------ */

const BASE = "mobileassets/pages/";
const DESIGN_W = 945;
const DESIGN_H = 2048;

/* Helper: convert pixel rect -> % style */
function pxToPctRect({ x, y, w, h }) {
  return {
    left: `${(x / DESIGN_W) * 100}%`,
    top: `${(y / DESIGN_H) * 100}%`,
    width: `${(w / DESIGN_W) * 100}%`,
    height: `${(h / DESIGN_H) * 100}%`,
  };
}
function windowControls() {
  const MINIMIZE = { x: 630, y: 165, w: 90, h: 90 };
  const MAXIMIZE = { x: 735, y: 165, w: 90, h: 90 };
  const CLOSE    = { x: 840, y: 165, w: 90, h: 90 };

  const BACK = { x: 10, y: 1920, w: 120, h: 110 };

  return [
    { label: "Back", action: "go", to: "main", rect: BACK },
    { label: "Minimize", action: "minimize", rect: MINIMIZE },
    { label: "Maximize", action: "maximize", rect: MAXIMIZE },
    { label: "Close", action: "go", to: "main", rect: CLOSE },
  ];
}



/* Pages + hotspots */
const PAGES = {
  main: {
    file: "Main.png",
    alt: "Main page",
    hotspots: [
      { label: "Exhibition", to: "exhibition", rect: { x: 555, y: 1260, w: 220, h: 260 } },
      { label: "Projects", to: "projects", rect: { x: 160, y: 1560, w: 240, h: 280 } },
    ],
  },

  projects: {
    file: "Projects.png",
    alt: "Projects page",
    hotspots: [
      { label: "Back to Main", to: "main", rect: { x: 0, y: 0, w: 240, h: 140 } },

      { label: "Recycle Bin (Solid State)", to: "recycle", rect: { x: 190, y: 130, w: 170, h: 210 } },
      { label: "Ethernet Cable Fence", to: "ethernet", rect: { x: 650, y: 390, w: 130, h: 160 } },
      { label: "6pm on a Saturday Night", to: "sixpm", rect: { x: 175, y: 545, w: 210, h: 240 } },
      { label: "My Personal Graveyard", to: "graveyard", rect: { x: 585, y: 740, w: 220, h: 260 } },
      { label: "Advertise Here", to: "advertise", rect: { x: 175, y: 965, w: 210, h: 240 } },
      { label: "Activity Monitor", to: "activity", rect: { x: 585, y: 1140, w: 220, h: 260 } },
      { label: "Bryce 3D Weave", to: "bryce", rect: { x: 185, y: 1390, w: 210, h: 240 } },
      { label: "sudo kill", to: "sudokill", rect: { x: 590, y: 1590, w: 220, h: 240 } },

      { label: "Contact us", to: "contact", rect: { x: 660, y: 40, w: 260, h: 260 } },
    ],
  },

  exhibition: {
    file: "Exhibition.png",
    alt: "Exhibition page",
    hotspots: [{ label: "Back to Main", to: "main", rect: { x: 0, y: 0, w: 240, h: 140 } }],
  },

  recycle: {
    file: "Recycle Bin (Solid State).png",
    alt: "Recycle Bin (Solid State)",
    hotspots: [{ label: "Back to Projects", to: "projects", rect: { x: 0, y: 0, w: 240, h: 140 } }],
  },

  ethernet: {
    file: "ethernet cable fence.png",
    alt: "ethernet cable fence",
    hotspots: [{ label: "Back to Projects", to: "projects", rect: { x: 0, y: 0, w: 240, h: 140 } }],
  },

  // IMPORTANT: set this filename to the *exact* real filename in your folder
  sixpm: {
    file: "6pm on a Saturday Night (04:02:2004).png",
    alt: "6pm on a Saturday Night",
    hotspots: [{ label: "Back to Projects", to: "projects", rect: { x: 0, y: 0, w: 240, h: 140 } }],
  },

  graveyard: {
    file: "My Personal Graveyard.png",
    alt: "My Personal Graveyard",
    hotspots: [{ label: "Back to Projects", to: "projects", rect: { x: 0, y: 0, w: 240, h: 140 } }],
  },

  advertise: {
    file: "Advertise Here.png",
    alt: "Advertise Here",
    hotspots: [{ label: "Back to Projects", to: "projects", rect: { x: 0, y: 0, w: 240, h: 140 } }],
  },

  activity: {
    file: "Activity Monitor.png",
    alt: "Activity Monitor",
    hotspots: [{ label: "Back to Projects", to: "projects", rect: { x: 0, y: 0, w: 240, h: 140 } }],
  },

  bryce: {
    file: "Bryce 3D Weave.png",
    alt: "Bryce 3D Weave",
    hotspots: [{ label: "Back to Projects", to: "projects", rect: { x: 0, y: 0, w: 240, h: 140 } }],
  },

  sudokill: {
    file: "sudo kill.png",
    alt: "sudo kill",
    hotspots: [{ label: "Back to Projects", to: "projects", rect: { x: 0, y: 0, w: 240, h: 140 } }],
  },

  contact: {
    file: "contact us.png",
    alt: "contact us",
    hotspots: [{ label: "Back to Projects", to: "projects", rect: { x: 0, y: 0, w: 240, h: 140 } }],
  },
};

/* ---------- Router ---------- */

const imgEl = document.getElementById("pageImage");
const hotspotsEl = document.getElementById("hotspots");
const screenEl = document.getElementById("screen");

function setRatioFromDesign() {
  screenEl.style.setProperty("--ratio", `${DESIGN_W} / ${DESIGN_H}`);
}

function renderPage(pageKey) {
  const page = PAGES[pageKey] || PAGES.main;

  // Merge page hotspots + global window controls
  const allHotspots = [...(page.hotspots || []), ...windowControls()];

  // Update hash (without stacking history)
  if (location.hash.replace("#", "") !== pageKey) {
    history.replaceState(null, "", `#${pageKey}`);
  }

  // Load image
  imgEl.src = encodeURI(BASE + page.file);
  imgEl.alt = page.alt || "";

  // Clear + rebuild hotspots
  hotspotsEl.innerHTML = "";

  allHotspots.forEach((h) => {
    const a = document.createElement("a");
    a.className = "hotspot";
    a.href = `#${h.to}`;
    a.setAttribute("aria-label", h.label || h.to);

    const pct = pxToPctRect(h.rect);
    a.style.left = pct.left;
    a.style.top = pct.top;
    a.style.width = pct.width;
    a.style.height = pct.height;

a.addEventListener("click", (e) => {
  e.preventDefault();

  // Window controls
  if (h.action === "maximize") {
    document.body.classList.toggle("is-maximized");
    return;
  }

  if (h.action === "minimize") {
    if (history.length > 1) {
      history.back();
    } else {
      renderPage("projects");
    }
    return;
  }

  // Default navigation
  if (h.to) {
    renderPage(h.to);
  }
});


    hotspotsEl.appendChild(a);
  });

  setRatioFromDesign();
}

function getRoute() {
  const key = location.hash.replace("#", "").trim();
  return key || "main";
}

window.addEventListener("hashchange", () => renderPage(getRoute()));

// Initial load
renderPage(getRoute());
