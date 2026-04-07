"use client";

/**
 * File: BusinessCard.tsx
 * Description: Componente principal do cartão de visita digital.
 * Implementa layout horizontal na frente e interatividade de giro 3D para revelar a logo no verso.
 */

import React, { useState } from 'react';
import { CardData } from '../types/CardData';
import ProfileImage from './ProfileImage';
import ContactActions from './ContactActions';
import QRCodeDisplay from './QRCodeDisplay';
import Image from 'next/image';

interface BusinessCardProps {
  data: CardData;
}

const BusinessCard: React.FC<BusinessCardProps> = ({ data }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => setIsFlipped(!isFlipped);

  return (
    <div className="business-card-scene">
      <article className={`business-card-inner ${isFlipped ? 'is-flipped' : ''}`}>
        
        {/* Face da Frente */}
        <section className="business-card-face business-card-front">
          <div className="front-left">
            <ProfileImage src={data.image} name={data.name} />
            <div className="business-card-info">
              <h1>{data.name}</h1>
              {data.role && <p className="role">{data.role}</p>}
            </div>
            <ContactActions 
              phone={data.phone} 
              email={data.email} 
              whatsapp={data.whatsapp} 
              instagram={data.instagram} 
            />
          </div>
          
          <div className="front-separator"></div>

          <div className="front-right">
            <QRCodeDisplay />
            
            {/* Botão para Girar */}
            <button className="flip-button" onClick={handleFlip} aria-label="Ver a logo da empresa">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 2v6h-6"></path>
                <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
                <path d="M3 22v-6h6"></path>
                <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
              </svg>
              <span>Ver Logo</span>
            </button>
          </div>
        </section>

        {/* Verso do Cartão */}
        <section className="business-card-face business-card-back" onClick={handleFlip}>
           <div className="logo-container">
             <Image 
               src="/company-logo.png" 
               alt="Logo da Empresa" 
               width={300} 
               height={150}
               style={{ objectFit: 'contain' }}
               priority
             />
           </div>
           
           <button className="flip-button back-flip" aria-label="Voltar para a frente">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5"></path>
                <path d="M12 19l-7-7 7-7"></path>
             </svg>
             <span>Voltar</span>
           </button>
        </section>
        
      </article>
    </div>
  );
};

export default BusinessCard;
