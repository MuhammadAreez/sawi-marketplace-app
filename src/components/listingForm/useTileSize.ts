import { useWindowDimensions } from 'react-native';

export const GRID_COLUMNS = 4;
export const GRID_GAP_X = 8;
export const GRID_GAP_Y = 10;
const SIDE_PADDING = 20;
const TILE_RATIO = 108.66 / 81.5;

export type TileSize = { width: number; height: number };

/** Portrait tile size for a four-column grid across the screen. */
export function useTileSize(): TileSize {
  const { width } = useWindowDimensions();
  const tileWidth =
    (width - SIDE_PADDING * 2 - GRID_GAP_X * (GRID_COLUMNS - 1)) / GRID_COLUMNS;
  return { width: tileWidth, height: tileWidth * TILE_RATIO };
}
