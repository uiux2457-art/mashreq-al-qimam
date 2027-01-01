// Mainland outline from Natural Earth via world-atlas 2, 1:50m, public domain.
import ring from "./saudi.json";
export const project = ([lon, lat]: number[]) => [
  (lon - 45.2) * 0.91,
  lat - 24.5,
];
export const outline = ring.map(project);
export const position = (coord: number[]) => {
  const [x, y] = project(coord);
  return { left: 50 + (x / 25) * 100 + "%", top: 50 - (y / 20) * 100 + "%" };
};
