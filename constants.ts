import { Province } from './types';

// Simplified SVG paths for Castilla y León provinces based on a standard projection.
// Coordinates are roughly normalized to a 0 0 800 600 viewbox.

export const PROVINCES: Province[] = [
  {
    id: 'leon',
    name: 'León',
    color: '#cca57b',
    imageUrl: './images/Leon.png',
    centerX: 200,
    centerY: 120,
    dropZone: {
      cx: 29.14,
      cy: 20.04,
      diameter: 21.5
    }
  },
  {
    id: 'palencia',
    name: 'Palencia',
    color: '#d63384',
    imageUrl: './images/Palencia.png',
    centerX: 390,
    centerY: 180,
    dropZone: {
      cx: 47.74,
      cy: 35.68,
      diameter: 13.5
    }
  },
  {
    id: 'burgos',
    name: 'Burgos',
    color: '#e08e0b',
    imageUrl: "./images/Burgos.png",
    centerX: 520,
    centerY: 160,
    dropZone: {
      cx: 62.31,
      cy: 24.07,
      diameter: 20
    }
  },
  {
    id: 'zamora',
    name: 'Zamora',
    color: '#198754',
    imageUrl: "./images/Zamora.png",
    centerX: 200,
    centerY: 270,
    dropZone: {
      cx: 28.65,
      cy: 51.3,
      diameter: 18
    }
  },
  {
    id: 'valladolid',
    name: 'Valladolid',
    color: '#146c43',
    imageUrl: "./images/Valladolid.png",
    centerX: 350,
    centerY: 280,
    dropZone: {
      cx: 45.32,
      cy: 50.66,
      diameter: 15.5
    }
  },
  {
    id: 'soria',
    name: 'Soria',
    color: '#0d6efd',
    imageUrl: "./images/Soria.png",
    centerX: 650,
    centerY: 310,
    dropZone: {
      cx: 74.12,
      cy: 49.4,
      diameter: 24
    }
  },
  {
    id: 'segovia',
    name: 'Segovia',
    color: '#0f4c9c',
    imageUrl: "./images/Segovia.png",
    centerX: 480,
    centerY: 360,
    dropZone: {
      cx: 56.13,
      cy: 66.71,
      diameter: 18
    }
  },
  {
    id: 'salamanca',
    name: 'Salamanca',
    color: '#883d78',
    imageUrl: "./images/Salamanca.png",
    centerX: 210,
    centerY: 390,
    dropZone: {
      cx: 28.43,
      cy: 74.1,
      diameter: 20.5
    }
  },
  {
    id: 'avila',
    name: 'Ávila',
    color: '#fbb918',
    imageUrl: "./images/Avila.png",
    centerX: 380,
    centerY: 440,
    dropZone: {
      cx: 45.98,
      cy: 84.02,
      diameter: 17
    }
  }
];
