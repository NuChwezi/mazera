/**
 * MAZERA Site-Wide Seasonal Theme & Hero Configuration
 */
const MAZERA_THEMES = {
  // 1. Default: Molten Gold & Dark Chocolate (Dry Season / Ritual Fire)
  ritual: {
    name: "Ritual Fire",
    bgMain: "#140c08",       // Deep dark chocolate
    bgCard: "#1f130d",       // Elevated cocoa card
    textMain: "#f4ece6",     // Warm parchment white
    textMuted: "#a8958a",    // Muted warm grey
    accent: "#e07a2e",       // Burnt amber / copper
    accentGlow: "rgba(224, 122, 46, 0.35)",
    heroImage: "assets/promo-art-1.jpg"
  },
  // 2. Crimson Metal (Blood Moon / Heavy Tour Season)
  crimson: {
    name: "Crimson Metal",
    bgMain: "#14090a",
    bgCard: "#210f11",
    textMain: "#f5eaea",
    textMuted: "#ad8e90",
    accent: "#d92b3a",
    accentGlow: "rgba(217, 43, 58, 0.35)",
    heroImage: "assets/promo-art-2.jpg"
  },
  // 3. Emerald Rain (Ugandan Wet Season / Forest Djembe)
  emerald: {
    name: "Equatorial Rain",
    bgMain: "#0b120e",
    bgCard: "#132019",
    textMain: "#e8f2ec",
    textMuted: "#8ca697",
    accent: "#2eb872",
    accentGlow: "rgba(46, 184, 114, 0.35)",
    heroImage: "assets/promo-art-3.jpg"
  },
  // 4. Electric Violet (Synth / Yamaha Keyboard Mode)
  synth: {
    name: "Midnight Synth",
    bgMain: "#110b14",
    bgCard: "#1c1321",
    textMain: "#f0e8f5",
    textMuted: "#9e8ea8",
    accent: "#a855f7",
    accentGlow: "rgba(168, 85, 247, 0.35)",
    heroImage: "assets/promo-art-1.jpg"
  }
};

// >>> CHANGE THIS KEY TO SWITCH SITE-WIDE SEASON <<<
const ACTIVE_SEASON = "ritual"; 

function applyMazeraTheme(seasonKey = ACTIVE_SEASON) {
  const theme = MAZERA_THEMES[seasonKey] || MAZERA_THEMES.ritual;
  const root = document.documentElement;

  root.style.setProperty("--bg-main", theme.bgMain);
  root.style.setProperty("--bg-card", theme.bgCard);
  root.style.setProperty("--text-main", theme.textMain);
  root.style.setProperty("--text-muted", theme.textMuted);
  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty("--accent-glow", theme.accentGlow);

  // Swap hero image on Landing Page if present
  const heroImg = document.getElementById("seasonal-hero-img");
  if (heroImg) {
    // Fallback to an atmospheric online metal/stage visual if local file isn't found yet
    heroImg.onerror = function() {
      this.onerror = null;
      this.src = "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=80";
    };
    heroImg.src = theme.heroImage;
  }
}

document.addEventListener("DOMContentLoaded", () => applyMazeraTheme());
