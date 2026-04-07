# Cartão de Visita Digital

## Descrição do Projeto
Este projeto entrega uma base estruturada para um sistema de cartões de visita digitais interativos. O objetivo é fornecer uma interface limpa e moderna onde usuários podem compartilhar seus contatos de forma rápida e profissional.

## Tecnologias Utilizadas
- **Next.js (App Router)**: Framework principal para React com roteamento moderno e SSR.
- **TypeScript**: Garantia de tipagem forte e manutenção segura.
- **React**: Biblioteca para construção de interfaces orientadas a componentes.
- **Vanilla CSS**: Estilização flexível utilizando variáveis nativas para um sistema de design consistente.

## Estrutura de Pastas
- `/app`: Roteamento e layouts (especificamente `/app/business-card`).
- `/components`: Componentes reutilizáveis (BusinessCard, ProfileImage, etc).
- `/types`: Definição de interfaces e tipos globais (ex: CardData).
- `/styles`: Estilos globais e variáveis CSS.

## Padrões Adotados
1.  **Cabeçalho de Arquivos**: Todo arquivo possui uma descrição de sua responsabilidade e conexões.
2.  **Limpeza de Código**: Componentes com responsabilidade única e sem o uso de `any`.
3.  **Comentários Inteligentes**: Foco em lógica de implementação e decisões técnicas.
4.  **CSS Variables**: Uso extensivo de variáveis `:root` para fácil customização técnica e visual.

## Como rodar o projeto

### Instalação
```bash
npm install
```

### Execução em Desenvolvimento
```bash
npm run dev
```
Acesse [http://localhost:3000/business-card](http://localhost:3000/business-card) para ver o cartão.

---

## Próximos passos
- [ ] Implementar geração real de QR Code.
- [ ] Adicionar funcionalidade "Adicionar aos Contatos" (vCard).
- [ ] Integrar com backend para dados dinâmicos via URL.
- [ ] Aplicar design final detalhado (UI Premium).
