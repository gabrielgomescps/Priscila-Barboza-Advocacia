import { config } from '../config';

export const passos = [
  { n: '01', t: 'Primeiro contato', d: 'Você me chama no WhatsApp e conta, do seu jeito, o que aconteceu. Sem formulários frios, sem compromisso.' },
  { n: '02', t: 'Análise do caso', d: 'Estudo sua situação e seus documentos com calma e atenção aos detalhes que mudam o rumo de um processo.' },
  { n: '03', t: 'Estratégia', d: 'Apresento os caminhos possíveis, prazos e custos — com honestidade sobre riscos e chances, sem promessas vazias.' },
  { n: '04', t: 'Acompanhamento', d: 'Você recebe atualizações a cada etapa, em linguagem clara, sem precisar ficar cobrando retorno.' },
];

export const depoimentos = [
  { txt: 'Fui demitido depois de nove anos e não recebi quase nada. Ela explicou cada verba que eu tinha direito, com paciência, e conduziu tudo até o acordo na Justiça. Pela primeira vez me senti respeitado.', nome: 'Roberto S.', caso: 'Caso trabalhista · verbas rescisórias' },
  { txt: 'Meu auxílio-doença foi negado duas vezes e eu já não sabia mais o que fazer. Ela refez todo o processo, me preparou para a perícia e me manteve informada em cada etapa. Me senti cuidada de verdade.', nome: 'Maria de Fátima L.', caso: 'Caso previdenciário · benefício por incapacidade' },
  { txt: 'Comprei um carro com defeito e a loja simplesmente sumiu. Ela resolveu por notificação, sem nem precisar de processo. Rápido, claro e sem juridiquês.', nome: 'André P.', caso: 'Caso cível · direito do consumidor' },
];

export const homeFaq = [
  { q: 'Quanto custa uma consulta?', a: 'O valor é informado com transparência no primeiro contato, antes de qualquer compromisso. Em muitos casos trabalhistas e previdenciários, os honorários podem ser combinados no êxito — conversamos abertamente sobre isso na análise do caso.' },
  { q: 'Tenho direitos mesmo sem carteira assinada?', a: 'Sim. A lei protege quem trabalhou de fato, mesmo sem registro. É possível pedir o reconhecimento do vínculo e receber os direitos de todo o período trabalhado.' },
  { q: 'Meu benefício foi negado pelo INSS. E agora?', a: 'Respire: a negativa não é definitiva. Existem prazos para recurso administrativo e para ação judicial — e muitos benefícios negados acabam concedidos depois de uma análise bem feita.' },
  { q: 'Quanto tempo demora um processo?', a: 'Depende da área, da complexidade e da cidade. O que garanto é transparência: você saberá o prazo estimado do seu caso desde o início e será informado a cada movimentação.' },
  { q: 'O atendimento é só presencial?', a: `Não. Atendo presencialmente em ${config.cidade} e online — por WhatsApp e videochamada — para todo o Brasil, com a mesma atenção.` },
  { q: 'Quais documentos preciso ter?', a: 'Cada caso pede documentos diferentes, e você não precisa ter tudo pronto para o primeiro contato. Depois da nossa conversa, envio uma lista simples e objetiva do que reunir.' },
];
