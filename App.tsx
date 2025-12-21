import React, { useState, useEffect } from 'react';
import PuzzleMap from './components/PuzzleMap';
import PiecesTray from './components/PiecesTray';
import InfoPanel from './components/InfoPanel';
import { PROVINCES } from './constants';

const App: React.FC = () => {
  const [placedProvinces, setPlacedProvinces] = useState<string[]>([]);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [errorCount, setErrorCount] = useState(0);

  const [infoMessage, setInfoMessage] = useState<string | null>("¡Arrastra las piezas a su lugar correcto en el mapa!");
  const [messageType, setMessageType] = useState<'info' | 'success' | 'neutral'>('neutral');
  const [isCompleted, setIsCompleted] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showFinalScreen, setShowFinalScreen] = useState(false);

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (!isCompleted && placedProvinces.length < PROVINCES.length) {
      interval = setInterval(() => {
        setElapsedTime(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isCompleted, placedProvinces.length]);

  // Check for completion
  useEffect(() => {
    if (placedProvinces.length === PROVINCES.length && !isCompleted && PROVINCES.length > 0) {
      handleGameCompletion();
    }
  }, [placedProvinces.length, isCompleted]);

  const handleGameCompletion = () => {
    setIsCompleted(true);
    setMessageType('success');
    setShowSuccessModal(true);
    setInfoMessage("¡Increíble! Has completado el mapa de Castilla y León, la comunidad autónoma más grande de España. ¡Eres un experto en geografía!");
  };

  const handlePieceDrop = (draggedId: string, targetZoneId: string) => {
    if (targetZoneId !== 'INVALID' && draggedId === targetZoneId) {
      if (placedProvinces.includes(targetZoneId)) return;

      const newPlaced = [...placedProvinces, targetZoneId];
      setPlacedProvinces(newPlaced);

      const provinceName = PROVINCES.find(p => p.id === targetZoneId)?.name || '';

      if (newPlaced.length < PROVINCES.length) {
        setMessageType('success');
        setInfoMessage(`¡Correcto! Eso es ${provinceName}. ¡Sigue así!`);
      }
    } else {
      setMessageType('info');
      setInfoMessage("¡Esa no es la ubicación correcta! Inténtalo de nuevo.");
      setErrorCount(prev => prev + 1);
    }
  };

  const resetGame = () => {
    setPlacedProvinces([]);
    setElapsedTime(0);
    setErrorCount(0);
    setIsCompleted(false);
    setShowSuccessModal(false);
    setMessageType('neutral');
    setInfoMessage("¡Arrastra las piezas a su lugar correcto en el mapa!");
  };

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  // IF FINAL SCREEN IS TRUE, RENDER COMPLETELY BLANK WHITE PAGE
  if (showFinalScreen) {
    return <div className="min-h-screen w-full bg-white"></div>;
  }

  return (
    <div className="min-h-screen p-4 flex flex-col items-center bg-[#f0f9ff] overflow-hidden relative">

      {/* Header with Reset Button */}
      <header className="mb-2 w-full max-w-[95vw] flex items-center justify-between flex-shrink-0">
        <div>
          <h1 className="text-3xl font-bold text-blue-900 drop-shadow-sm">
            Castilla y León
          </h1>
          <p className="text-xs text-blue-500">Juego educativo</p>
        </div>
        <button
          onClick={resetGame}
          className="flex items-center gap-2 px-4 py-2 bg-white text-blue-600 border border-blue-200 hover:bg-blue-50 hover:border-blue-300 rounded-full shadow-sm transition-all duration-200 text-sm font-bold"
          title="Reiniciar y mezclar piezas"
        >
          <span className="text-lg">↻</span> Reiniciar Mapa
        </button>
      </header>

      {/* Main Game Area */}
      <main className="w-full max-w-[95vw] flex flex-col gap-3 h-[85vh]">

        {/* Top Control Bar */}
        <div className="flex flex-row gap-4 items-stretch justify-between h-20 flex-shrink-0">
          <div className="flex-grow">
            <InfoPanel message={infoMessage} type={messageType} />
          </div>

          <div className="flex-shrink-0 flex flex-row gap-3 h-full">
            {/* Timer Block */}
            <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center items-center min-w-[90px]">
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Tiempo</div>
              <div className="text-xl font-mono font-bold text-blue-600 leading-none mt-1">
                {formatTime(elapsedTime)}
              </div>
            </div>

            {/* Errors Block */}
            <div className={`bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center items-center min-w-[80px] transition-colors duration-300 ${errorCount > 0 ? 'border-red-100' : ''}`}>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Fallos</div>
              <div className={`text-xl font-bold leading-none mt-1 ${errorCount > 0 ? 'text-red-500' : 'text-gray-300'}`}>
                {errorCount}
              </div>
            </div>

            {/* Progress Block */}
            <div className="bg-white px-5 py-2 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center min-w-[180px]">
              <div className="flex justify-between items-end mb-1">
                <span className="text-gray-400 text-[10px] uppercase font-bold tracking-wider">Progreso</span>
                <span className="text-lg font-bold text-blue-600 leading-none">
                  {placedProvinces.length} <span className="text-gray-300 text-sm">/</span> {PROVINCES.length}
                </span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-400 to-blue-600 h-full rounded-full transition-all duration-500 ease-out shadow-sm"
                  style={{ width: `${(placedProvinces.length / PROVINCES.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex flex-row gap-4 items-stretch flex-grow overflow-hidden">
          <div className="w-[65%] h-full">
            <PuzzleMap
              placedProvinces={placedProvinces}
              onPieceDrop={handlePieceDrop}
              debugMode={false}
            />
          </div>

          <div className="w-[35%] h-full">
            <PiecesTray
              placedProvinces={placedProvinces}
            />
          </div>
        </div>
      </main>

      {/* Success Modal Overlay */}
      {showSuccessModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-lg w-full text-center animate-bounce-in relative overflow-hidden border-4 border-yellow-400">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500"></div>

            <div className="text-6xl mb-4">🏆</div>
            <h2 className="text-4xl font-black text-blue-900 mb-2">¡Enhorabuena!</h2>
            <h3 className="text-xl text-blue-600 font-bold mb-6">Has completado Castilla y León</h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 p-3 rounded-xl">
                <p className="text-xs uppercase text-gray-500 font-bold">Tiempo</p>
                <p className="text-2xl font-black text-blue-600">{formatTime(elapsedTime)}</p>
              </div>
              <div className="bg-red-50 p-3 rounded-xl">
                <p className="text-xs uppercase text-gray-500 font-bold">Errores</p>
                <p className="text-2xl font-black text-red-500">{errorCount}</p>
              </div>
            </div>

            <p className="text-gray-600 mb-8 text-lg leading-relaxed bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
              {infoMessage}
            </p>

            <button
              onClick={() => setShowFinalScreen(true)}
              className="w-full py-4 bg-gradient-to-r from-gray-700 to-gray-900 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all text-xl flex items-center justify-center gap-2"
            >
              <span>➜</span> Finalizar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;