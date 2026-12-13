import { APP_CONFIG } from "./config.js";
import { state } from "./state.js";
import { storage } from "./storage.js";
import { cameraModule } from "./camera.js";
import { compositionModule } from "./composition.js";
import { colorMoodModule } from "./colorMood.js";
import { mannequin3dModule } from "./mannequin3d.js";
import { aiService } from "./aiService.js";

async function bootCheck() {
  const statusEl = document.getElementById("boot-status");
  const socialsEl = document.getElementById("social-links");

  if (socialsEl) {
    socialsEl.innerHTML = APP_CONFIG.socials
      .map(
        (s) =>
          `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label} · ${s.handle}</a>`
      )
      .join("");
  }

  try {
    const res = await fetch("./data/presets.index.json");
    if (!res.ok) throw new Error("Không tải được data/presets.index.json");
    const indexData = await res.json();

    const allOk =
      cameraModule.ready &&
      compositionModule.ready &&
      colorMoodModule.ready &&
      mannequin3dModule.ready &&
      aiService.ready;

    if (allOk && statusEl) {
      statusEl.classList.add("ok");
      statusEl.textContent = `Khung sườn OK (${indexData.categories.length} nhóm phong cách · Mode: ${state.viewMode})`;
    }
  } catch (err) {
    if (statusEl) {
      statusEl.textContent = `Lỗi khung sườn: ${err.message}`;
    }
  }
}

bootCheck();
