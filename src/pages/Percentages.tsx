import {
  Example,
  GuideLayout,
  Math,
  NextSteps,
  Note,
  Section,
} from "@/components/guide/GuideParts";
import PercentQuiz from "@/components/PercentQuiz";

const toc = [
  { id: "conceito", label: "O que é uma percentagem" },
  { id: "conversao", label: "Fração → decimal → percentagem" },
  { id: "tabela", label: "Tabela de referências rápidas" },
  { id: "calculo-mental", label: "Cálculo mental" },
  { id: "aumentos-descontos", label: "Aumentos e descontos" },
  { id: "quiz", label: "Quiz prático" },
];

const references = [
  ["1/2", "0,5", "50%"],
  ["1/4", "0,25", "25%"],
  ["3/4", "0,75", "75%"],
  ["1/5", "0,2", "20%"],
  ["2/5", "0,4", "40%"],
  ["1/10", "0,1", "10%"],
  ["1/3", "0,333…", "≈ 33,3%"],
  ["1/8", "0,125", "12,5%"],
  ["1/20", "0,05", "5%"],
  ["1/100", "0,01", "1%"],
];

const Percentages = () => (
  <GuideLayout
    eyebrow="Guia de estudo"
    title="Percentagens"
    intro={
      <>
        <p>
          As percentagens estão em todo o lado: nos saldos, nas notícias, nas
          classificações dos testes e na bateria do telemóvel. São apenas uma
          forma especial de escrever frações — e, por isso, quem domina as
          frações aprende percentagens com facilidade.
        </p>
        <p>
          Nesta página encontra o conceito, as conversões, truques de cálculo
          mental, aumentos e descontos e, no final, um quiz de 10 perguntas.
        </p>
      </>
    }
    toc={toc}
  >
    <Section id="conceito" title="O que é uma percentagem">
      <p>
        A palavra «percentagem» vem de «por cento», isto é, «por cada cem». Uma
        percentagem é uma fração cujo denominador é 100. O símbolo % substitui
        a expressão «sobre 100»: <Math>25% = 25/100</Math>.
      </p>
      <p>
        Dizer que 25% dos alunos de uma escola vão a pé para as aulas
        significa que, em cada 100 alunos, 25 vão a pé. Simplificando a
        fração, <Math>25/100 = 1/4</Math>: um em cada quatro alunos.
      </p>
      <p>
        A grande vantagem das percentagens é permitirem comparar facilmente
        quantidades com totais diferentes. É difícil perceber de imediato se
        18 em 24 é melhor do que 21 em 30; em percentagem, vemos logo que 75%
        é mais do que 70%. O todo corresponde sempre a 100%.
      </p>
      <p>
        Uma percentagem também pode ser superior a 100%. Se uma loja vendeu
        este mês 150% do que vendeu no mês passado, vendeu uma vez e meia a
        quantidade anterior: os 100% habituais e mais metade. Da mesma forma,
        200% de um valor é o seu dobro.
      </p>
    </Section>

    <Section id="conversao" title="Conversão: fração → número decimal → percentagem">
      <p>
        Frações, números decimais e percentagens são três formas de escrever o
        mesmo valor. Passar de uma para outra faz-se em dois passos simples:
      </p>
      <ol>
        <li>
          <strong>Fração → decimal:</strong> dividir o numerador pelo
          denominador.
        </li>
        <li>
          <strong>Decimal → percentagem:</strong> multiplicar por 100 (deslocar
          a vírgula duas casas para a direita) e acrescentar o símbolo %.
        </li>
      </ol>
      <Example title="Converter 3/8 em percentagem">
        <ol>
          <li>Fração → decimal: 3 ÷ 8 = 0,375.</li>
          <li>Decimal → percentagem: 0,375 × 100 = 37,5.</li>
          <li>Resultado: <Math>3/8 = 0,375 = 37,5%</Math>.</li>
        </ol>
      </Example>
      <p>O caminho inverso é igualmente simples:</p>
      <ol>
        <li>
          <strong>Percentagem → decimal:</strong> dividir por 100 (deslocar a
          vírgula duas casas para a esquerda).
        </li>
        <li>
          <strong>Percentagem → fração:</strong> escrever sobre 100 e
          simplificar.
        </li>
      </ol>
      <Example title="Converter 60% em decimal e em fração">
        <ol>
          <li>Decimal: 60 ÷ 100 = 0,6.</li>
          <li>Fração: <Math>60/100</Math>.</li>
          <li>Simplificamos, dividindo por 20: <Math>60/100 = 3/5</Math>.</li>
        </ol>
      </Example>
      <p>
        Quando o denominador é um divisor de 100, há um atalho: encontrar a
        fração equivalente com denominador 100. Por exemplo,{" "}
        <Math>7/20 = 35/100 = 35%</Math> (multiplicámos os dois termos por 5).
      </p>
    </Section>

    <Section id="tabela" title="Tabela de referências rápidas">
      <p>
        Vale a pena saber de cor estas equivalências. São as que aparecem com
        mais frequência e servem de base ao cálculo mental.
      </p>
      <div className="overflow-x-auto rounded-2xl border">
        <table className="w-full text-center text-base">
          <caption className="sr-only">
            Equivalências entre frações, números decimais e percentagens
          </caption>
          <thead className="bg-primary/10 font-display">
            <tr>
              <th scope="col" className="px-4 py-3">Fração</th>
              <th scope="col" className="px-4 py-3">Número decimal</th>
              <th scope="col" className="px-4 py-3">Percentagem</th>
            </tr>
          </thead>
          <tbody>
            {references.map(([fraction, decimal, percent]) => (
              <tr key={fraction} className="border-t even:bg-muted/40">
                <th scope="row" className="px-4 py-2.5 font-semibold">{fraction}</th>
                <td className="px-4 py-2.5">{decimal}</td>
                <td className="px-4 py-2.5 font-semibold text-primary">{percent}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>

    <Section id="calculo-mental" title="Cálculo mental de percentagens">
      <p>
        Calcular uma percentagem de um valor é multiplicar esse valor pela
        fração correspondente. Com alguns pontos de referência, a maior parte
        das contas faz-se de cabeça:
      </p>
      <ul>
        <li><strong>50%</strong> é metade: dividir por 2.</li>
        <li><strong>25%</strong> é um quarto: dividir por 4 (ou metade da metade).</li>
        <li><strong>10%</strong> é um décimo: dividir por 10.</li>
        <li><strong>5%</strong> é metade de 10%.</li>
        <li><strong>1%</strong> é um centésimo: dividir por 100.</li>
        <li><strong>20%</strong> é o dobro de 10% (ou dividir por 5).</li>
      </ul>
      <p>
        As restantes percentagens obtêm-se combinando estas. Para 15%, soma-se
        10% com 5%; para 30%, multiplica-se 10% por 3; para 75%, soma-se 50%
        com 25%.
      </p>
      <Example title="Calcular 15% de 80">
        <ol>
          <li>10% de 80 = 8.</li>
          <li>5% de 80 = metade de 8 = 4.</li>
          <li>15% de 80 = 8 + 4 = 12.</li>
        </ol>
      </Example>
      <Note>
        <strong>Truque útil:</strong> <em>x</em>% de <em>y</em> é igual a{" "}
        <em>y</em>% de <em>x</em>. Assim, 8% de 50 é o mesmo que 50% de 8, ou
        seja, 4.
      </Note>
      <p>
        Para saber que percentagem uma quantidade representa de outra, divide-se
        a parte pelo todo e multiplica-se por 100. Se acertámos 12 perguntas em
        60: <Math>12 ÷ 60 = 0,2</Math>, ou seja, 20%.
      </p>
    </Section>

    <Section id="aumentos-descontos" title="Aumentos e descontos">
      <p>
        Num <strong>desconto</strong>, calculamos a percentagem do preço e
        subtraímos. Num <strong>aumento</strong>, calculamos a percentagem e
        somamos.
      </p>
      <Example title="Umas sapatilhas custam 45 € e têm 20% de desconto. Qual é o preço final?">
        <ol>
          <li>10% de 45 € = 4,50 €, logo 20% = 9 €.</li>
          <li>Preço final: 45 € − 9 € = 36 €.</li>
          <li>
            Num só passo: pagar com 20% de desconto é pagar 80% do preço, isto
            é, <Math>45 × 0,80 = 36 €</Math>.
          </li>
        </ol>
      </Example>
      <Example title="Uma mensalidade de 50 € aumenta 6%. Qual é o novo valor?">
        <ol>
          <li>1% de 50 € = 0,50 €, logo 6% = 3 €.</li>
          <li>Novo valor: 50 € + 3 € = 53 €.</li>
          <li>
            Num só passo: um aumento de 6% corresponde a 106% do valor inicial,
            isto é, <Math>50 × 1,06 = 53 €</Math>.
          </li>
        </ol>
      </Example>
      <p>
        Atenção a uma armadilha frequente: um aumento de 10% seguido de um
        desconto de 10% não devolve o valor inicial. Partindo de 100 €, o
        aumento leva-nos a 110 €; o desconto de 10% incide agora sobre 110 €
        (11 €), e ficamos com 99 €. Cada percentagem é sempre calculada sobre o
        valor a que se aplica.
      </p>
      <Example title="Depois de um desconto de 20%, um livro custa 16 €. Qual era o preço original?">
        <ol>
          <li>Com 20% de desconto, pagamos 80% do preço original.</li>
          <li>Logo, 80% do preço original são 16 €.</li>
          <li>Dividimos pelo decimal correspondente: <Math>16 ÷ 0,80 = 20</Math>.</li>
          <li>O livro custava 20 €. Verificação: 20% de 20 € são 4 € e 20 € − 4 € = 16 €.</li>
        </ol>
      </Example>
    </Section>

    <Section id="quiz" title="Quiz prático: 10 perguntas sobre percentagens">
      <p>
        Escolha a resposta certa em cada pergunta. A correção é imediata e, no
        final, fica a saber a sua pontuação.
      </p>
      <PercentQuiz />
    </Section>

    <NextSteps
      links={[
        { to: "/razoes-proporcoes", title: "Razões e Proporções", text: "Resolva problemas com a regra de três simples." },
        { to: "/guia-fracoes", title: "Guia Completo de Frações", text: "Reveja as bases: equivalência e operações." },
        { to: "/quiz", title: "Quiz de Frações", text: "Teste os seus conhecimentos por módulo." },
        { to: "/flashcards", title: "Flashcards", text: "Memorize as equivalências mais importantes." },
      ]}
    />
  </GuideLayout>
);

export default Percentages;
