// Conteúdo do site — edite aqui sem mexer nos componentes.

const PHONE = '5511973088424';
export const wa = (msg = 'Olá! Vim pelo site da MD Odonto Forte e gostaria de agendar uma avaliação.') =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;

export const CLINIC = {
  name: 'MD Odonto Forte',
  phoneLabel: '(11) 97308-8424',
  street: 'R. Jurubatuba, 1350 – Loja 9',
  district: 'Centro, São Bernardo do Campo – SP',
  cep: '09725-000',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Odonto+Forte+R.+Jurubatuba+1350+S%C3%A3o+Bernardo+do+Campo',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8780.688420063962!2d-46.55329841134272!3d-23.70916540713022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47b7dee71e76d275%3A0xbc0e505b8a83d874!2sOdonto%20Forte!5e1!3m2!1spt-BR!2sbr!4v1796260286610!5m2!1spt-BR!2sbr',
  reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Odonto+Forte+S%C3%A3o+Bernardo+do+Campo',
  rating: 5,
  reviewsCount: 20,
  patients: 1500,
  cro: 'CROSP 147368',
  croClinic: 'CROSP 030689',
  cnpj: '52.365.596/0001-27',
  legalName: 'Maélio Dantas Odonto Forte Ltda – ME'
};

export const NAV = [
  { id: 'tratamentos', label: 'Tratamentos' },
  { id: 'doutor', label: 'Dr. Maélio' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'avaliacoes', label: 'Avaliações' },
  { id: 'contato', label: 'Contato' }
];

export const PAINS = [
  { quote: 'Escondo a boca nas fotos e evito rir perto dos outros.', label: 'Vergonha de sorrir' },
  { quote: 'Carne, maçã, pão francês… tudo virou problema para mastigar.', label: 'Deixou de comer o que gosta' },
  { quote: 'Tenho medo de a dentadura cair enquanto falo, e ela machuca a gengiva.', label: 'Dentadura solta' },
  { quote: 'Sei que preciso tratar, mas não sei por onde começar nem quanto custa.', label: 'Adiando há anos' }
];

export const TREATMENTS = [
  {
    title: 'Implante dentário',
    tag: 'Mais procurado',
    text: 'Repõe um ou mais dentes perdidos com um pino de titânio e uma coroa fixa. Fica firme como um dente natural e não desgasta os dentes vizinhos.',
    cta: 'Quero saber sobre implante',
    msg: 'Olá! Vim pelo site e quero agendar uma avaliação para implante dentário.',
    featured: true
  },
  {
    title: 'Prótese protocolo',
    tag: 'Adeus, dentadura',
    text: 'Uma arcada inteira de dentes fixos, presa sobre implantes. Para quem usa dentadura ou perdeu todos os dentes de cima ou de baixo.',
    cta: 'Quero dentes fixos',
    msg: 'Olá! Vim pelo site e quero saber sobre a prótese protocolo (dentes fixos).',
    featured: true
  },
  {
    title: 'Reabilitação oral',
    text: 'Planejamento completo para recuperar vários dentes, a mordida e a função da boca como um todo.',
    cta: 'Agendar avaliação',
    msg: 'Olá! Vim pelo site e quero agendar uma avaliação de reabilitação oral.'
  },
  {
    title: 'Próteses dentárias',
    text: 'Prótese fixa, total e parcial removível, feitas sob medida para devolver a mastigação e a estética.',
    cta: 'Saber sobre próteses',
    msg: 'Olá! Vim pelo site e quero saber sobre próteses dentárias.'
  },
  {
    title: 'Facetas',
    text: 'Lâminas finas aplicadas na frente dos dentes para corrigir cor, formato e pequenos desalinhamentos, com resultado natural.',
    cta: 'Saber sobre facetas',
    msg: 'Olá! Vim pelo site e quero saber sobre facetas.'
  }
];

export const SPECIALTIES = ['Clínico geral', 'Ortodontia', 'Canal', 'Gengiva', 'Clareamento', 'Extrações e siso', 'Odontopediatria'];

export const STEPS = [
  { title: 'Chame no WhatsApp', text: 'A equipe tira suas dúvidas e marca o melhor horário para você.' },
  { title: 'Avaliação', text: 'O Dr. Maélio examina sua boca, pede os exames necessários e ouve o que você quer.' },
  { title: 'Plano de tratamento', text: 'Você recebe as etapas, o prazo e as formas de pagamento por escrito.' },
  { title: 'Sorriso novo', text: 'Tratamento feito com calma e acompanhamento até o último retorno.' }
];

// Avaliações reais do Google (trechos).
export const REVIEWS = [
  {
    name: 'Keli Falletti',
    text: 'Só tenho a agradecer a essa equipe maravilhosa. A atenção e a empatia com que fui recebida, fez toda diferença para que eu pudesse realizar um sonho. O resultado ficou perfeito. Mais que um sorriso novo, é resgatar a auto estima, a confiança e a qualidade de vida.',
    big: true
  },
  { name: 'Felipe Dantas', text: 'Excelente atendimento! Equipe maravilhosa! Extrai meu dente do siso com o Dr. Maélio, foi bem tranquilo, sem dor.' },
  { name: 'Cesar A.', text: 'Um excelente trabalho da clínica Odonto Forte. Realizei o tratamento de protocolo de implantes!' },
  { name: 'Maya Regis', text: '…meu sorriso ficou perfeito. Doutora Bruna, uma dentista cirurgiã maravilhosa, junto com o João e o doutor Maélio, faz muito acontecer. Amei tudo, muita dedicação e carinho e respeito pelos pacientes.' },
  { name: 'Michelle I.', text: 'Super recomendo, é uma equipe maravilhosa, todos sem exceção. Fiz meu tratamento no melhor lugar.' },
  { name: 'Tábita K.', text: 'Maravilhoso… amo tratar meus dentes neste lugar, as pessoas são hiper simpáticas.' }
];

export const FAQ = [
  {
    q: 'O implante dói?',
    a: 'O procedimento é feito com anestesia local, então você não sente dor durante a cirurgia. Depois, o desconforto costuma ser leve e é controlado com a medicação indicada pelo dentista.'
  },
  {
    q: 'Quem usa dentadura pode fazer implante?',
    a: 'Na maioria dos casos, sim. A prótese protocolo foi feita justamente para quem perdeu todos os dentes. Na avaliação, o Dr. Maélio verifica o osso e a saúde da sua boca para indicar o melhor caminho.'
  },
  {
    q: 'Quanto tempo leva o tratamento?',
    a: 'Depende do caso: da quantidade de dentes, da condição do osso e do tipo de prótese. Você recebe o prazo estimado no plano de tratamento, logo depois da avaliação.'
  },
  {
    q: 'Quais são as formas de pagamento?',
    a: 'As formas de pagamento e as condições de parcelamento são apresentadas na avaliação, junto com o plano de tratamento, depois que o doutor entende o que o seu caso precisa.'
  },
  {
    q: 'Como agendo minha avaliação?',
    a: 'Toque em qualquer botão de agendamento desta página. Você cai direto no WhatsApp da clínica e a equipe marca o melhor horário para você.'
  }
];
