// State trung tâm của Lens Shot (Giai đoạn 1)
export const state = {
  viewMode: "combo", // 'composition' | 'pose' | 'combo'
  touchTarget: "pose", // 'grid' | 'pose' | 'lock'
  ev: 0,
  zoom: "1x",
  aspectRatio: "3:4",
  activeScenarioId: null,
  apiKey: ""
};
