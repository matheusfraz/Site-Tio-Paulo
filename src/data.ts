import type { LucideIcon } from 'lucide-react';
import {
  PaintRoller,
  Zap,
  Wrench,
  Clock,
  Sparkles,
  BadgeCheck,
  MessageCircle,
  ClipboardList,
  CalendarCheck,
  Hammer,
  ThumbsUp,
  HandCoins,
} from 'lucide-react';

export const CONTACT = {
  name: 'Paulo Spinace',
  phoneDisplay: '(11) 99692-6756',
  phoneE164: '5511996926756',
  region: 'São Paulo e região',
};

export function whatsappLink(message = 'Olá, Paulo! Vi seu site e gostaria de fazer um orçamento.'): string {
  return `https://wa.me/${CONTACT.phoneE164}?text=${encodeURIComponent(message)}`;
}

export interface Service {
  id: string;
  icon: LucideIcon;
  title: string;
  tagline: string;
  description: string;
  items: string[];
  accent: string;
}

export const SERVICES: Service[] = [
  {
    id: 'pintura',
    icon: PaintRoller,
    title: 'Pinturas',
    tagline: 'Cor nova, casa nova',
    description:
      'Pintura interna e externa com acabamento caprichado, proteção de móveis e piso, e tudo limpo no final.',
    items: [
      'Paredes e tetos internos',
      'Fachadas, muros e áreas externas',
      'Massa corrida e correção de imperfeições',
      'Texturas e efeitos decorativos',
      'Portas, portões e grades',
      'Tratamento de mofo e infiltração superficial',
    ],
    accent: 'var(--c-paint)',
  },
  {
    id: 'eletrica',
    icon: Zap,
    title: 'Instalações Elétricas',
    tagline: 'Segurança em cada fio',
    description:
      'Instalação, troca e manutenção elétrica residencial feitas com cuidado, organização e materiais adequados.',
    items: [
      'Tomadas, interruptores e pontos novos',
      'Chuveiros e resistências',
      'Luminárias, spots e lustres',
      'Ventiladores de teto',
      'Troca de disjuntores e quadros',
      'Identificação de curtos e falhas',
    ],
    accent: 'var(--c-electric)',
  },
  {
    id: 'reparos',
    icon: Wrench,
    title: 'Reparos em Geral',
    tagline: 'Aquele conserto que ficou para depois',
    description:
      'Os pequenos (e médios) serviços do dia a dia resolvidos de uma vez, sem dor de cabeça.',
    items: [
      'Instalação de prateleiras, quadros e nichos',
      'Cortinas, varões e persianas',
      'Montagem e ajuste de móveis',
      'Troca de fechaduras e maçanetas',
      'Torneiras, sifões e vedações',
      'Pequenos reparos em alvenaria',
    ],
    accent: 'var(--c-repair)',
  },
];

export interface Feature {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const FEATURES: Feature[] = [
  {
    icon: Clock,
    title: 'Pontualidade',
    text: 'Horário combinado é horário cumprido. Seu tempo é tão importante quanto o serviço.',
  },
  {
    icon: Sparkles,
    title: 'Casa limpa no final',
    text: 'Proteção de móveis e pisos durante o trabalho e limpeza do ambiente ao terminar.',
  },
  {
    icon: HandCoins,
    title: 'Orçamento sem compromisso',
    text: 'Preço justo, explicado de forma clara e combinado antes de começar.',
  },
  {
    icon: BadgeCheck,
    title: 'Atendimento direto',
    text: 'Você fala direto com quem executa o serviço — sem intermediários, sem surpresas.',
  },
];

export interface Step {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const STEPS: Step[] = [
  { icon: MessageCircle, title: 'Chame no WhatsApp', text: 'Conte o que precisa. Fotos ajudam a agilizar.' },
  { icon: ClipboardList, title: 'Receba o orçamento', text: 'Valor claro e prazo combinado, sem compromisso.' },
  { icon: CalendarCheck, title: 'Agende o dia', text: 'Escolha a data e o horário que forem melhores para você.' },
  { icon: Hammer, title: 'Serviço feito', text: 'Trabalho caprichado e ambiente entregue limpo.' },
];

export const QUICK_JOBS: string[] = [
  'Pintar um cômodo',
  'Pintar a casa toda',
  'Pintura externa / fachada',
  'Instalar chuveiro',
  'Instalar tomadas / interruptores',
  'Instalar luminárias / lustre',
  'Instalar ventilador de teto',
  'Trocar disjuntor / quadro',
  'Instalar prateleiras / quadros',
  'Instalar cortinas / persianas',
  'Montar móveis',
  'Trocar fechadura',
  'Consertar torneira / vazamento',
  'Outro reparo',
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: 'Como funciona o orçamento?',
    a: 'Você me chama no WhatsApp, explica o serviço e, se possível, envia fotos. Para serviços simples consigo passar o valor na hora; para os maiores, combino uma visita para avaliar. O orçamento é sem compromisso.',
  },
  {
    q: 'Quais regiões você atende?',
    a: 'Atendo São Paulo e região. Me chame no WhatsApp informando o seu bairro que confirmo a disponibilidade.',
  },
  {
    q: 'Preciso comprar o material?',
    a: 'Como preferir. Posso passar a lista exata do que comprar ou já levar o material, com o valor incluído no orçamento.',
  },
  {
    q: 'Você faz serviços pequenos?',
    a: 'Sim! Trocar uma tomada, instalar um suporte de TV, pendurar quadros… Nenhum serviço é pequeno demais. Dá até para juntar vários num mesmo dia.',
  },
  {
    q: 'Como fica a limpeza depois do serviço?',
    a: 'Móveis e pisos são protegidos durante o trabalho e o ambiente é limpo ao final. A ideia é você só aproveitar o resultado.',
  },
];

export const STATS = [
  { icon: ThumbsUp, value: '3 em 1', label: 'Pintura, elétrica e reparos' },
  { icon: Clock, value: 'Pontual', label: 'Horário combinado' },
  { icon: HandCoins, value: 'Grátis', label: 'Orçamento sem compromisso' },
];
