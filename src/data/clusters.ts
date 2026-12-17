// Posições do fundo animado do topo (pontos que se reúnem em clusters).
// Coordenadas no espaço 1440 × 810 do SVG; dx/dy é de onde cada ponto parte.

export interface ClusterPoint { x: number; y: number; r: number; dx: number; dy: number }
export interface Cluster { color: string; opacity: number; d: number; t: number; cx: number; cy: number; points: ClusterPoint[] }
export interface NoisePoint extends ClusterPoint { d: number; t: number }

export const CLUSTERS: Cluster[] = [
  { color: '#F4BE2C', opacity: 0.85, d: 13, t: -2, cx: 64, cy: 303, points: [
    { x: 40, y: 313, r: 2.0, dx: -41, dy: 81 },
    { x: 84, y: 283, r: 2.0, dx: -47, dy: -65 },
    { x: 37, y: 298, r: 3.2, dx: -118, dy: -27 },
    { x: 74, y: 337, r: 2.0, dx: 132, dy: 50 },
    { x: 40, y: 256, r: 2.6, dx: 127, dy: 31 },
    { x: 78, y: 316, r: 2.6, dx: 75, dy: 35 },
    { x: 95, y: 333, r: 2.6, dx: -165, dy: 85 },
    { x: 62, y: 291, r: 4.0, dx: 72, dy: 71 },
  ] },
  { color: '#B9A3E3', opacity: 0.8, d: 16, t: -9, cx: 338, cy: 49, points: [
    { x: 314, y: 46, r: 2.0, dx: -141, dy: -145 },
    { x: 344, y: 59, r: 4.0, dx: -111, dy: -58 },
    { x: 359, y: 50, r: 2.6, dx: 76, dy: -11 },
    { x: 239, y: 42, r: 2.6, dx: 70, dy: -86 },
    { x: 371, y: 54, r: 3.2, dx: 53, dy: 68 },
    { x: 343, y: 37, r: 2.6, dx: -66, dy: 172 },
    { x: 398, y: 53, r: 2.6, dx: 64, dy: 137 },
  ] },
  { color: '#F3EEF8', opacity: 0.6, d: 14, t: -5, cx: 715, cy: 408, points: [
    { x: 724, y: 427, r: 3.2, dx: -78, dy: -94 },
    { x: 712, y: 366, r: 2.6, dx: -75, dy: -23 },
    { x: 728, y: 383, r: 2.0, dx: 92, dy: 36 },
    { x: 716, y: 422, r: 2.0, dx: -55, dy: -118 },
    { x: 713, y: 409, r: 4.0, dx: -60, dy: 140 },
    { x: 699, y: 383, r: 2.0, dx: -107, dy: 32 },
    { x: 716, y: 466, r: 2.6, dx: 46, dy: -161 },
  ] },
  { color: '#F3EEF8', opacity: 0.6, d: 17, t: -12, cx: 343, cy: 769, points: [
    { x: 395, y: 764, r: 2.0, dx: 6, dy: 150 },
    { x: 318, y: 763, r: 4.0, dx: -190, dy: -30 },
    { x: 361, y: 778, r: 2.6, dx: -14, dy: -109 },
    { x: 353, y: 752, r: 2.0, dx: 86, dy: -11 },
    { x: 285, y: 780, r: 2.0, dx: -153, dy: 87 },
    { x: 375, y: 779, r: 2.0, dx: 80, dy: 113 },
    { x: 343, y: 758, r: 2.0, dx: 159, dy: 40 },
    { x: 317, y: 775, r: 3.2, dx: 14, dy: -150 },
  ] },
  { color: '#F4BE2C', opacity: 0.85, d: 12, t: -7, cx: 809, cy: 770, points: [
    { x: 829, y: 766, r: 3.2, dx: 81, dy: -80 },
    { x: 791, y: 758, r: 2.0, dx: -52, dy: -144 },
    { x: 824, y: 751, r: 2.0, dx: -117, dy: -64 },
    { x: 793, y: 776, r: 4.0, dx: 108, dy: -171 },
    { x: 807, y: 786, r: 2.6, dx: -161, dy: 26 },
    { x: 833, y: 753, r: 2.0, dx: 156, dy: 63 },
    { x: 783, y: 799, r: 2.6, dx: -126, dy: -167 },
  ] },
  { color: '#B9A3E3', opacity: 0.8, d: 15, t: -3, cx: 1189, cy: 762, points: [
    { x: 1237, y: 767, r: 3.2, dx: 48, dy: -99 },
    { x: 1148, y: 751, r: 3.2, dx: -123, dy: 108 },
    { x: 1178, y: 773, r: 4.0, dx: 133, dy: 19 },
    { x: 1270, y: 774, r: 2.6, dx: 43, dy: 75 },
    { x: 1096, y: 773, r: 2.6, dx: 166, dy: 64 },
    { x: 1221, y: 779, r: 3.2, dx: 72, dy: 76 },
    { x: 1162, y: 738, r: 2.0, dx: -149, dy: 121 },
    { x: 1197, y: 738, r: 3.2, dx: 116, dy: 64 },
  ] },
  { color: '#F3EEF8', opacity: 0.6, d: 18, t: -14, cx: 1383, cy: 244, points: [
    { x: 1389, y: 257, r: 2.6, dx: -184, dy: -59 },
    { x: 1392, y: 268, r: 2.6, dx: 81, dy: -173 },
    { x: 1368, y: 266, r: 2.0, dx: -23, dy: 126 },
    { x: 1407, y: 228, r: 2.6, dx: -122, dy: 150 },
    { x: 1361, y: 239, r: 2.6, dx: 88, dy: -24 },
    { x: 1367, y: 247, r: 3.2, dx: 46, dy: 92 },
    { x: 1390, y: 245, r: 4.0, dx: 14, dy: 137 },
    { x: 1387, y: 198, r: 2.6, dx: -90, dy: -57 },
  ] },
  { color: '#F4BE2C', opacity: 0.85, d: 13, t: -10, cx: 1388, cy: 549, points: [
    { x: 1387, y: 592, r: 3.2, dx: 129, dy: 3 },
    { x: 1395, y: 493, r: 2.6, dx: -102, dy: 109 },
    { x: 1394, y: 538, r: 2.6, dx: 159, dy: -48 },
    { x: 1365, y: 546, r: 2.0, dx: -156, dy: -15 },
    { x: 1395, y: 588, r: 2.0, dx: -35, dy: -69 },
    { x: 1400, y: 507, r: 2.6, dx: 145, dy: -106 },
    { x: 1378, y: 579, r: 4.0, dx: 128, dy: -129 },
  ] },
];

export const NOISE: NoisePoint[] = [
  { x: 150, y: 120, r: 1.6, dx: -14, dy: 12, d: 25, t: -11 },
  { x: 470, y: 90, r: 1.6, dx: -12, dy: 9, d: 25, t: -3 },
  { x: 690, y: 130, r: 1.6, dx: 17, dy: 14, d: 18, t: -10 },
  { x: 1030, y: 90, r: 2.0, dx: 8, dy: 11, d: 27, t: -1 },
  { x: 1290, y: 70, r: 2.0, dx: 14, dy: 7, d: 20, t: -11 },
  { x: 60, y: 520, r: 2.0, dx: 0, dy: 18, d: 25, t: -2 },
  { x: 180, y: 690, r: 2.0, dx: 15, dy: 13, d: 25, t: -8 },
  { x: 560, y: 720, r: 2.2, dx: -5, dy: 13, d: 23, t: -12 },
  { x: 1000, y: 790, r: 1.6, dx: -2, dy: 25, d: 26, t: -1 },
  { x: 1420, y: 380, r: 2.0, dx: 8, dy: 26, d: 20, t: -12 },
];
