import { useState } from "react";
import { CheckCircle, RotateCcw, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { percentQuiz } from "@/data/percentQuizData";

const PercentQuiz = () => {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = percentQuiz.length;
  const current = percentQuiz[index];
  const answered = selected !== null;

  const choose = (option: number) => {
    if (answered) return;
    setSelected(option);
    if (option === current.correct) setScore((value) => value + 1);
  };

  const next = () => {
    if (index + 1 === total) {
      setFinished(true);
      return;
    }
    setIndex(index + 1);
    setSelected(null);
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const message =
      score === total
        ? "Excelente! Acertou em todas as perguntas."
        : score >= 7
          ? "Muito bom! Já domina o essencial das percentagens."
          : "Bom esforço! Releia as explicações acima e tente novamente.";
    return (
      <div
        className="rounded-2xl border bg-card p-6 md:p-8 text-center"
        data-testid="percent-quiz-result"
      >
        <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-2">
          Resultado
        </p>
        <p className="font-display text-4xl font-bold mb-2">
          {score} / {total}
        </p>
        <p className="text-muted-foreground mb-6">{message}</p>
        <Button onClick={restart} className="gap-2">
          <RotateCcw className="w-4 h-4" /> Repetir o quiz
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border bg-card p-6 md:p-8">
      <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
        <span>
          Pergunta {index + 1} de {total}
        </span>
        <span>Certas: {score}</span>
      </div>
      <Progress value={(index / total) * 100} className="h-2 mb-6" />

      <h3 className="font-display text-xl font-bold mb-5">
        {current.question}
      </h3>

      <div className="grid sm:grid-cols-2 gap-3">
        {current.options.map((option, optionIndex) => {
          const isCorrect = optionIndex === current.correct;
          const isSelected = optionIndex === selected;
          let state = "border-border hover:border-primary hover:bg-primary/5";
          if (answered && isCorrect)
            state = "border-secondary bg-secondary/10 text-foreground";
          else if (answered && isSelected)
            state = "border-destructive bg-destructive/10 text-foreground";
          else if (answered) state = "border-border opacity-60";
          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => choose(optionIndex)}
              className={`flex items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 text-left font-medium transition-colors ${state}`}
            >
              <span>{option}</span>
              {answered && isCorrect && (
                <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
              )}
              {answered && isSelected && !isCorrect && (
                <XCircle className="w-5 h-5 text-destructive shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="mt-6" role="status">
          <p className="font-semibold mb-1">
            {selected === current.correct
              ? "Resposta certa!"
              : "Resposta errada."}
          </p>
          <p className="text-muted-foreground mb-4">{current.explanation}</p>
          <Button onClick={next}>
            {index + 1 === total ? "Ver resultado" : "Pergunta seguinte"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default PercentQuiz;
