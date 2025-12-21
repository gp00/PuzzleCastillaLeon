import React, { useState, useRef, useEffect } from 'react';
import { PROVINCES } from '../constants';
import { DropZone } from '../types';

interface PuzzleMapProps {
    placedProvinces: string[];
    onPieceDrop: (draggedId: string, targetZoneId: string) => void;
    debugMode?: boolean;
}

// Helper to check if a point is within a circular drop zone
const isPointInCircle = (
    clickX: number,
    clickY: number,
    containerWidth: number,
    containerHeight: number,
    dropZone: DropZone
): boolean => {
    // 1. Calculate the center in pixels
    const centerX = (dropZone.cx / 100) * containerWidth;
    const centerY = (dropZone.cy / 100) * containerHeight;

    // 2. Calculate radius in pixels
    const radius = (dropZone.diameter / 100) * Math.min(containerWidth, containerHeight) / 2;

    // 3. OPTIMIZATION: Use squared distance to avoid Math.sqrt for better performance
    const dx = clickX - centerX;
    const dy = clickY - centerY;
    const distanceSquared = dx * dx + dy * dy;
    const radiusSquared = radius * radius;

    // 4. Check if inside
    return distanceSquared <= radiusSquared;
};

const PuzzleMap: React.FC<PuzzleMapProps> = ({ placedProvinces, onPieceDrop, debugMode = false }) => {
    const [dragOverZoneId, setDragOverZoneId] = useState<string | null>(null);
    const mapImageRef = useRef<HTMLImageElement>(null);

    const handleDragOver = (e: React.DragEvent, zoneId: string) => {
        e.preventDefault(); // Necessary to allow dropping
        if (dragOverZoneId !== zoneId) {
            setDragOverZoneId(zoneId);
        }
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setDragOverZoneId(null);
    };

    // New validation logic using geometric calculation
    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setDragOverZoneId(null);

        const draggedId = e.dataTransfer.getData("text/plain");
        if (!draggedId) return;

        // Get drop coordinates relative to the container
        const container = mapImageRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        // Find matching province using geometric check
        const matchedProvince = PROVINCES.find(province =>
            !placedProvinces.includes(province.id) &&
            province.dropZone && // Ensure dropZone exists
            isPointInCircle(clickX, clickY, rect.width, rect.height, province.dropZone)
        );

        if (matchedProvince) {
            onPieceDrop(draggedId, matchedProvince.id);
        } else {
            // Signal invalid drop to parent
            onPieceDrop(draggedId, 'INVALID');
        }
    };

    return (
        <div
            className="relative w-full h-full bg-white rounded-2xl overflow-hidden flex items-center justify-center p-4 select-none"
            onDrop={handleDrop} // Attach drop handler to the main container
            onDragLeave={handleDragLeave} // Attach drag leave to the main container
            onDragOver={(e) => e.preventDefault()} // Allow drops anywhere on the container
        >
            <div className="relative w-full h-full max-w-full max-h-full aspect-[4/3] mx-auto">
                {/* Base Map Image with Async Decoding Optimization */}
                <img
                    ref={mapImageRef}
                    src="./images/Mapa_CL.png"
                    alt="Mapa de Castilla y León"
                    className="w-full h-full object-contain pointer-events-none"
                    decoding="async"
                    loading="eager"
                />

                {/* Dynamic Province Overlays: Only shown when placed */}
                {PROVINCES.map(p => {
                    const isPlaced = placedProvinces.includes(p.id);
                    if (!isPlaced) return null;

                    // Normalize name for the filename: remove accents and replace spaces with underscores
                    // Matches: "Ávila" -> "Avila", "León" -> "Leon"
                    const normalizedName = p.name
                        .normalize("NFD")
                        .replace(/[\u0300-\u036f]/g, "")
                        .replace(/\s+/g, "_");

                    return (
                        <img
                            key={`overlay-${p.id}`}
                            src={`./images/Mapa_${normalizedName}.png`}
                            alt={`Capa ${p.name}`}
                            className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10 animate-[popIn_0.4s_ease-out]"
                            decoding="async"
                        />
                    );
                })}

                {/* Render Drop Zones (Interaction Layers) */}
                {PROVINCES.map((province) => {
                    const isPlaced = placedProvinces.includes(province.id);
                    const isHovered = dragOverZoneId === province.id;

                    if (!province.dropZone) return null;

                    return (
                        <div
                            key={`zone-${province.id}`}
                            className={`
                                absolute transition-colors duration-200 z-20
                                ${isPlaced ? 'opacity-0 pointer-events-none' : 'opacity-100'}
                                ${isHovered ? 'bg-blue-200/30 border-2 border-blue-400' : 'border border-transparent'}
                            `}
                            style={{
                                left: `${province.dropZone.cx}%`,
                                top: `${province.dropZone.cy}%`,
                                width: `${province.dropZone.diameter}%`,
                                height: `${province.dropZone.diameter}%`,
                                transform: 'translate(-50%, -50%)',
                                borderRadius: '50%',
                                pointerEvents: isPlaced ? 'none' : 'auto'
                            }}
                            onDragOver={(e) => !isPlaced && handleDragOver(e, province.id)}
                            onDragLeave={!isPlaced ? handleDragLeave : undefined}
                        />
                    );
                })}

                {/* Debug Visuals (Only if active) */}
                {debugMode && PROVINCES.map(province => (
                    !placedProvinces.includes(province.id) && province.dropZone && (
                        <div
                            key={`debug-${province.id}`}
                            className="absolute z-30 pointer-events-none"
                            style={{
                                left: `${province.dropZone.cx}%`,
                                top: `${province.dropZone.cy}%`,
                                width: `${province.dropZone.diameter}%`,
                                height: `${province.dropZone.diameter}%`,
                                transform: 'translate(-50%, -50%)',
                                borderRadius: '50%',
                                border: '1px dashed #ef4444',
                                background: 'rgba(239, 68, 68, 0.1)'
                            }}
                        >
                            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] bg-white/80 px-1 rounded text-red-700 font-bold">
                                {province.id}
                            </span>
                        </div>
                    )
                ))}
            </div>
        </div>
    );
};

export default PuzzleMap;