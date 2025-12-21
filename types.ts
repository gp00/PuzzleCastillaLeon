// Circular Drop Zone interface for validation
export interface DropZone {
  cx: number;      // Center X percentage (0-100)
  cy: number;      // Center Y percentage (0-100)
  diameter: number; // Diameter percentage
}

// Province interface
export interface Province {
  id: string;
  name: string;
  color: string;
  imageUrl: string;
  centerX: number;
  centerY: number;
  dropZone: DropZone;
}

// Game state interface
export interface GameState {
  placedProvinces: string[];
  selectedProvinceId: string | null;
  isComplete: boolean;
  score: number;
  message: string | null;
}