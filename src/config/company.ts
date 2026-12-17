const phoneNumber = '5511992909409'

export const company = {
  name: 'MP',
  fullName: 'MP Soluções Ambientais e Engenharia',
  legalName: 'MP Soluções Ambientais Ltda.',
  cnpj: '67.062.883/0001-35',
  description:
    'Soluções técnicas em engenharia, infraestrutura e meio ambiente com foco em qualidade, segurança e responsabilidade.',
  phoneLabel: '+55 (11) 99290-9409',
  phoneHref: `tel:+${phoneNumber}`,
  email: 'contato@exemplo.com.br',
  whatsappHref: `https://wa.me/${phoneNumber}?text=${encodeURIComponent('Olá! Gostaria de solicitar um orçamento.')}`,
  address: 'Rua José Manuel da Rocha, 255 - Progresso, Itu - SP',
  social: {
    instagram: '#',
    linkedin: '#',
  },
}
