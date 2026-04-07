/**
 * File: QRCodeDisplay.tsx
 * Description: Componente para a exibição do QR Code do lado direito do cartão.
 * Prepara o espaço visual em tamanho grande e legível, com ícone de representação.
 */

import React from 'react';

const QRCodeDisplay: React.FC = () => {
  return (
    <div className="qr-code-container">
      <div className="qr-code-placeholder">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7"></rect>
          <rect x="14" y="3" width="7" height="7"></rect>
          <rect x="14" y="14" width="7" height="7"></rect>
          <rect x="3" y="14" width="7" height="7"></rect>
          <circle cx="6.5" cy="6.5" r="1.5"></circle>
          <circle cx="17.5" cy="6.5" r="1.5"></circle>
          <circle cx="17.5" cy="17.5" r="1.5"></circle>
          <path d="M8 19h2M11 14v2m0 3v2M4 11h2"></path>
        </svg>
      </div>
      <p>Aponte a câmera<br/>para salvar o contato</p>
    </div>
  );
};

export default QRCodeDisplay;
