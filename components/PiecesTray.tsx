import React, { useState, useEffect, useRef } from 'react';
import { PROVINCES } from '../constants';
import { Province } from '../types';

interface PiecesTrayProps {
  placedProvinces: string[];
}

// Inner component to handle individual piece lazy loading
const LazyPiece: React.FC<{
  province: Province;
  zoomSize: number;
  handleDragStart: (e: React.DragEvent<HTMLDivElement>, id: string) => void;
}> = ({ province, zoomSize, handleDragStart }) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Load once, then stop observing
        }
      },
      {
        root: null, // viewport
        rootMargin: '100px', // Load 100px before it enters viewport
        threshold: 0.01
      }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const minX = province.centerX - (zoomSize / 2);
  const minY = province.centerY - (zoomSize / 2);
  const viewBox = `${minX} ${minY} ${zoomSize} ${zoomSize}`;
  const BASE_IMAGE_SIZE = 300;
  const imgX = province.centerX - (BASE_IMAGE_SIZE / 2);
  const imgY = province.centerY - (BASE_IMAGE_SIZE / 2);

  return (
    <div
      ref={elementRef}
      key={province.id}
      data-testid={`piece-${province.id}`}
      draggable
      onDragStart={(e) => handleDragStart(e, province.id)}
      className="
          cursor-grab active:cursor-grabbing
          group flex items-center justify-center 
          aspect-square w-full
          rounded-xl transition-all duration-300
          bg-blue-50 hover:bg-white hover:scale-105 hover:shadow-lg hover:z-10
          border border-blue-100 hover:border-blue-400
          shadow-sm
      "
      title={`Arrastra ${province.name}`}
    >
      <div className="w-full h-full pointer-events-none p-0 flex items-center justify-center overflow-hidden">
        {isVisible ? (
          <svg
            viewBox={viewBox}
            className="w-full h-full overflow-hidden animate-fade-in"
            preserveAspectRatio="xMidYMid meet"
          >
            <g className="filter drop-shadow-sm transition-all duration-300 group-hover:drop-shadow-md">
              <image
                href={province.imageUrl}
                x={imgX}
                y={imgY}
                width={BASE_IMAGE_SIZE}
                height={BASE_IMAGE_SIZE}
                className="pointer-events-none"
                preserveAspectRatio="xMidYMid meet"
              />
            </g>
          </svg>
        ) : (
          /* Placeholder while loading or out of view */
          <div className="w-8 h-8 rounded-full border-2 border-blue-100 border-t-blue-300 animate-spin opacity-50" />
        )}
      </div>
    </div>
  );
};

const PiecesTray: React.FC<PiecesTrayProps> = React.memo(({ placedProvinces }) => {
  // State to hold the shuffled order of provinces
  const [shuffledProvinces, setShuffledProvinces] = useState<Province[]>([]);

  // Shuffle pieces whenever the game is reset (placedProvinces becomes empty)
  useEffect(() => {
    if (placedProvinces.length === 0) {
      const shuffled = [...PROVINCES].sort(() => Math.random() - 0.5);
      setShuffledProvinces(shuffled);
    }
  }, [placedProvinces.length]);

  // If pieces haven't been shuffled yet (initial load), use default order temporarily
  const displayList = shuffledProvinces.length > 0 ? shuffledProvinces : PROVINCES;

  // Filter out placed provinces from the shuffled list
  const unplacedPieces = displayList.filter(p => !placedProvinces.includes(p.id));

  if (unplacedPieces.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-400 p-4 border-2 border-dashed border-gray-200 rounded-2xl">
        <span className="text-4xl mb-2">✨</span>
        <p className="text-sm font-bold uppercase">¡Bandeja vacía!</p>
      </div>
    );
  }

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, id: string) => {
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="bg-white p-3 rounded-2xl shadow-lg border border-gray-100 h-full flex flex-col">
      <h3 className="text-gray-400 font-bold mb-2 uppercase tracking-wider text-xs text-center border-b border-gray-100 pb-2 flex-shrink-0">
        Piezas disponibles
      </h3>

      {/* Grid Layout: Auto-fill rows/cols to fit available space without scroll */}
      <div className="flex-grow overflow-hidden">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 h-full content-start overflow-y-auto pr-1">
          {unplacedPieces.map((province) => {
            // Slight adjustments to zoom for the smaller preview boxes
            let zoomSize = 200;

            switch (province.id) {
              case 'leon':
                zoomSize = 280;
                break;
              case 'burgos':
                zoomSize = 210;
                break;
              case 'salamanca':
                zoomSize = 330;
                break;
              case 'zamora':
                zoomSize = 220;
                break;
              case 'palencia':
                zoomSize = 215;
                break;
              case 'valladolid':
                zoomSize = 190;
                break;
              case 'soria':
                zoomSize = 235;
                break;
              case 'avila':
                zoomSize = 335;
                break;
              case 'segovia':
                zoomSize = 285;
                break;
              default:
                zoomSize = 160;
                break;
            }

            return (
              <LazyPiece
                key={province.id}
                province={province}
                zoomSize={zoomSize}
                handleDragStart={handleDragStart}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
});

export default PiecesTray;