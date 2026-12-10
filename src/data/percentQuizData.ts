export interface PercentQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const percentQuiz: PercentQuestion[] = [
  {
    question: "Que percentagem corresponde à fração 1/2?",
    options: ["20%", "25%", "50%", "75%"],
    correct: 2,
    explanation: "1 ÷ 2 = 0,5 e 0,5 × 100 = 50%.",
  },
  {
    question: "Qual é a fração irredutível equivalente a 25%?",
    options: ["1/4", "1/5", "2/5", "1/25"],
    correct: 0,
    explanation: "25% = 25/100. Dividindo ambos os termos por 25, obtemos 1/4.",
  },
  {
    question: "O número decimal 0,75 corresponde a que percentagem?",
    options: ["0,75%", "7,5%", "75%", "750%"],
    correct: 2,
    explanation: "Multiplicamos por 100: 0,75 × 100 = 75%.",
  },
  {
    question: "Quanto é 10% de 250?",
    options: ["2,5", "25", "125", "240"],
    correct: 1,
    explanation: "Para calcular 10%, dividimos por 10: 250 ÷ 10 = 25.",
  },
  {
    question: "Quanto é 20% de 60?",
    options: ["6", "10", "12", "20"],
    correct: 2,
    explanation: "10% de 60 é 6; 20% é o dobro, ou seja, 12.",
  },
  {
    question: "Que percentagem corresponde à fração 1/5?",
    options: ["5%", "15%", "20%", "50%"],
    correct: 2,
    explanation: "1 ÷ 5 = 0,2 e 0,2 × 100 = 20%.",
  },
  {
    question:
      "Um casaco custa 80 € e tem um desconto de 25%. Qual é o preço final?",
    options: ["55 €", "60 €", "65 €", "75 €"],
    correct: 1,
    explanation: "25% de 80 € é 20 €. Preço final: 80 € − 20 € = 60 €.",
  },
  {
    question:
      "Um bilhete custava 40 € e o preço aumentou 10%. Quanto custa agora?",
    options: ["41 €", "44 €", "48 €", "50 €"],
    correct: 1,
    explanation: "10% de 40 € é 4 €. Novo preço: 40 € + 4 € = 44 €.",
  },
  {
    question:
      "Numa turma de 60 alunos, 15 praticam natação. Que percentagem representa?",
    options: ["15%", "20%", "25%", "40%"],
    correct: 2,
    explanation: "15/60 = 1/4 = 0,25, ou seja, 25%.",
  },
  {
    question: "Quanto é 75% de 200?",
    options: ["75", "125", "150", "175"],
    correct: 2,
    explanation: "75% = 3/4. Um quarto de 200 é 50; três quartos são 150.",
  },
];
