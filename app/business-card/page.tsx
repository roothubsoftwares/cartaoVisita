/**
 * File: page.tsx
 * Description: Entrada principal para a exibição do Cartão de Visita.
 * Define o layout centralizado e injeta dados mockados realistas.
 */

import React from 'react';
import BusinessCard from '../../components/BusinessCard';
import { CardData } from '../../types/CardData';

export default function BusinessCardPage() {
  // Mock de dados com informações mais completas para teste de layout
  const mockData: CardData = {
    name: 'Henrique Almeida',
    role: 'Especialista em Cloud Architecture',
    phone: '+55 (11) 98765-4321',
    email: 'henrique.almeida@techsolutions.com',
    whatsapp: '5511987654321',
    instagram: '@henrique_cloud',
    // image: 'https://i.pravatar.cc/150?u=henrique' // Avatar mockado opcional
  };

  return (
    <main className="container-centered">
      <BusinessCard data={mockData} />
    </main>
  );
}
