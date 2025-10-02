
export type Question = {
  id: number;
  key: string;
  text: string;
  type: 'radio' | 'text' | 'number';
  options?: {
    text: string;
    value: string;
  }[];
};

export const quizQuestions: Question[] = [
  {
    id: 1,
    key: 'motherName',
    text: 'Primeiro, qual é o seu nome?',
    type: 'text',
  },
  {
    id: 2,
    key: 'babyName',
    text: 'E o nome do seu bebê?',
    type: 'text',
  },
  {
    id: 3,
    key: 'timeToSleep',
    text: 'Seu bebê demora quanto tempo, em média, para adormecer à noite?',
    type: 'radio',
    options: [
      { text: 'Menos de 10 minutos', value: 'Menos de 10 minutos' },
      { text: '30 minutos ou mais', value: '30 minutos ou mais' },
      { text: 'Mais de 1 hora (um verdadeiro desafio)', value: 'Mais de 1 hora (um verdadeiro desafio)' },
    ],
  },
  {
    id: 4,
    key: 'nightWakings',
    text: 'Durante a madrugada, quantas vezes seu bebê acorda chorando?',
    type: 'radio',
    options: [
      { text: 'Raramente', value: 'Raramente' },
      { text: '2 a 3 vezes', value: '2 a 3 vezes' },
      { text: 'Quase a noite inteira', value: 'Quase a noite inteira' },
    ],
  },
  {
    id: 5,
    key: 'tirednessImpact',
    text: 'O cansaço das noites mal dormidas está afetando sua rotina diária?',
    type: 'radio',
    options: [
      { text: 'Não muito', value: 'Não muito' },
      { text: 'Sim, sinto cansaço constante', value: 'Sim, sinto cansaço constante' },
      { text: 'Sim, está prejudicando até meu relacionamento e minha saúde', value: 'Sim, está prejudicando até meu relacionamento e minha saúde' },
    ],
  },
  {
    id: 6,
    key: 'methodsTried',
    text: 'Você já tentou algum método para melhorar o sono do seu bebê?',
    type: 'radio',
    options: [
      { text: 'Sim, mas não funcionou', value: 'Sim, mas não funcionou' },
      { text: 'Não, ainda não sei por onde começar', value: 'Não, ainda não sei por onde começar' },
      { text: 'Já tentei vários, mas desisti', value: 'Já tentei vários, mas desisti' },
    ],
  },
  {
    id: 7,
    key: 'bedtimeFeeling',
    text: 'Hoje, como você se sente quando pensa na hora de colocar seu bebê para dormir?',
    type: 'radio',
    options: [
      { text: 'Tranquila', value: 'Tranquila' },
      { text: 'Ansiosa', value: 'Ansiosa' },
      { text: 'Desesperada', value: 'Desesperada' },
    ],
  },
  {
    id: 8,
    key: 'lifeChangingSleep',
    text: 'Se você pudesse ter noites inteiras de sono restaurador novamente, isso mudaria sua vida?',
    type: 'radio',
    options: [
      { text: 'Um pouco', value: 'Um pouco' },
      { text: 'Muito', value: 'Muito' },
      { text: 'Seria transformador', value: 'Seria transformador' },
    ],
  },
  {
    id: 9,
    key: 'methodInterest',
    text: 'Você gostaria de aprender um método testado, que já ajudou centenas de mães a fazerem seus bebês dormirem rápido e sem choro?',
    type: 'radio',
    options: [
      { text: 'Sim, quero agora', value: 'Sim, quero agora' },
      { text: 'Talvez, se for simples', value: 'Talvez, se for simples' },
      { text: 'Não acredito mais em soluções', value: 'Não acredito mais em soluções' },
    ],
  },
];
