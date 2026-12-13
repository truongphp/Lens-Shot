// Quản lý localStorage (API Key) & IndexedDB (Preset cá nhân)
const KEY_STORAGE = "lens_shot_gemini_key";

export const storage = {
  getApiKey: () => localStorage.getItem(KEY_STORAGE) || "",
  setApiKey: (key) => localStorage.setItem(KEY_STORAGE, (key || "").trim()),
  clearApiKey: () => localStorage.removeItem(KEY_STORAGE)
};
