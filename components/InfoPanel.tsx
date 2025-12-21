import React from 'react';

interface InfoPanelProps {
  message: string | null;
  type: 'info' | 'success' | 'neutral';
}

const InfoPanel: React.FC<InfoPanelProps> = React.memo(({ message, type }) => {
  // Configuración de estilos basada en el tipo de mensaje
  const getStyles = () => {
    switch (type) {
      case 'success':
        return {
          container: 'bg-green-100 border-green-300 text-green-800',
          icon: '🎉'
        };
      case 'info':
        return {
          container: 'bg-blue-50 border-blue-200 text-blue-800',
          icon: '💡'
        };
      default:
        return {
          container: 'bg-white border-gray-200 text-gray-700',
          icon: 'ℹ️'
        };
    }
  };

  const styles = getStyles();

  return (
    <div className={`p-4 rounded-xl border-2 shadow-sm transition-all duration-300 flex items-start gap-3 h-full ${styles.container}`}>
      <span className="text-2xl animate-pulse">{styles.icon}</span>
      <p className="font-medium text-sm leading-relaxed">{message}</p>
    </div>
  );
});

export default InfoPanel;
