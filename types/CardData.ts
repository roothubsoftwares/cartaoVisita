/**
 * File: CardData.ts
 * Description: Define a interface CardData para os dados do cartão de visita digital.
 * Esta interface é utilizada em diversos componentes para garantir tipagem forte e consistência.
 */

export interface CardData {
  name: string
  role?: string
  phone?: string
  email?: string
  whatsapp?: string
  instagram?: string
  image?: string
}
