import { config } from '../config';

export const pqSim = [
  'Advogados recém-formados ou com até 3 anos de OAB prontos para deslanchar',
  'Quem quer conquistar os primeiros clientes sem depender de sorte ou indicação',
  'Quem quer construir um escritório lucrativo em Trabalhista, Cível ou Previdenciário',
  'Quem está disposto a aplicar — e não apenas assistir',
];

export const pqNao = [
  'Quem procura fórmula mágica de dinheiro rápido na advocacia',
  'Quem quer só modelos prontos, sem entender a estratégia por trás',
  'Quem não vai reservar tempo para colocar em prática',
];

export const pilares = [
  { n: '01', t: 'Conquistar clientes', d: 'Estratégias práticas para atrair, abordar e conquistar seus primeiros clientes — mesmo começando do zero.' },
  { n: '02', t: 'Posicionamento e autoridade', d: 'Como se posicionar no mercado e transmitir confiança e autoridade desde o primeiro contato.' },
  { n: '03', t: 'Atendimento que fecha contratos', d: 'Como conduzir a consulta, apresentar honorários e fechar contratos com segurança e valor.' },
  { n: '04', t: 'Gestão do escritório', d: 'Organização, rotina, finanças e processos para escalar a sua advocacia com previsibilidade.' },
];

export const bonus = ['Modelos de documentos', 'Checklists práticos', 'Materiais exclusivos', 'Grupo de apoio durante a mentoria', 'Gravações disponíveis por tempo limitado'];

export const mentoriaDepoimentos = [
  { txt: 'Saí da faculdade sabendo teoria e travando no primeiro atendimento. Na mentoria aprendi a conduzir a conversa, precificar e fechar com contrato. Atendi meus três primeiros clientes ainda durante o programa.', nome: 'Camila R.', caso: 'Mentorada · turma anterior' },
  { txt: 'O que mais me ajudou foi ver casos reais sendo destrinchados: da entrevista com o cliente à audiência. É o tipo de coisa que nenhuma aula da faculdade dá.', nome: 'Felipe M.', caso: 'Mentorado · turma anterior' },
];

export const mentoriaFaq = [
  { q: 'Para quem é a mentoria?', a: 'Para advogados recém-formados e com até 3 anos de OAB que querem deslanchar, conquistar clientes e construir um escritório lucrativo. Se você está começando agora, é exatamente para você.' },
  { q: 'Como funcionam os encontros?', a: 'São 4 encontros online e ao vivo, com espaço para perguntas. Todos ficam gravados e disponíveis por tempo limitado para você revisar.' },
  { q: 'Vou receber materiais além das aulas?', a: 'Sim: modelos de documentos, checklists práticos e materiais exclusivos, além do grupo de apoio durante toda a mentoria.' },
  { q: 'E se eu perceber que não é para mim?', a: `Você tem ${config.garantiaDias} dias de garantia incondicional: basta pedir o reembolso dentro do prazo e devolvo o investimento, sem burocracia.` },
  { q: 'Posso parcelar?', a: 'Sim — no cartão, em até 12x. As condições completas são enviadas no WhatsApp antes da inscrição.' },
];
