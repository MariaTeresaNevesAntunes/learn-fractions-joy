import {
  Example,
  GuideLayout,
  Math,
  NextSteps,
  Note,
  Section,
} from "@/components/guide/GuideParts";

const toc = [
  { id: "numerador-denominador", label: "Numerador e denominador" },
  { id: "tipos", label: "Tipos de frações" },
  { id: "equivalentes", label: "Frações equivalentes" },
  { id: "simplificacao", label: "Simplificação" },
  { id: "adicao-subtracao", label: "Adição e subtração" },
  { id: "multiplicacao", label: "Multiplicação" },
  { id: "divisao", label: "Divisão" },
  { id: "erros", label: "Erros mais comuns" },
];

const FractionsGuide = () => (
  <GuideLayout
    eyebrow="Guia de estudo"
    title="Guia Completo de Frações"
    intro={
      <>
        <p>
          Este guia reúne, numa só página, tudo o que é preciso saber para
          trabalhar com frações com segurança: o significado de cada termo, os
          vários tipos de frações, a forma de as simplificar e o passo a passo
          das quatro operações, sempre com exemplos numéricos resolvidos.
        </p>
        <p>
          Pode lê-lo do início ao fim ou saltar diretamente para o tema de que
          precisa.
        </p>
      </>
    }
    toc={toc}
  >
    <Section id="numerador-denominador" title="O que significam o numerador e o denominador">
      <p>
        Uma fração representa uma ou mais partes de um todo que foi dividido em
        partes iguais. Escreve-se com dois números separados por um traço: o
        de baixo chama-se <strong>denominador</strong> e o de cima chama-se{" "}
        <strong>numerador</strong>.
      </p>
      <ul>
        <li>
          O <strong>denominador</strong> indica em quantas partes iguais o todo
          foi dividido. É ele que dá o nome à fração: meios, terços, quartos,
          quintos, décimos…
        </li>
        <li>
          O <strong>numerador</strong> indica quantas dessas partes estamos a
          considerar.
        </li>
      </ul>
      <p>
        Se uma piza for cortada em 8 fatias iguais e comermos 3, comemos{" "}
        <Math>3/8</Math> da piza (lê-se «três oitavos»). O 8 diz-nos o tamanho
        de cada fatia; o 3 diz-nos quantas fatias contámos. Repare que, quanto
        maior é o denominador, mais pequena é cada parte: um oitavo de piza é
        menos do que um quarto da mesma piza.
      </p>
      <p>
        O traço de fração também significa divisão. Por isso,{" "}
        <Math>3/4</Math> é o mesmo que 3 a dividir por 4, ou seja, 0,75. É
        também por esta razão que o denominador nunca pode ser zero: não é
        possível dividir por zero.
      </p>
    </Section>

    <Section id="tipos" title="Tipos de frações">
      <h3>Frações próprias</h3>
      <p>
        O numerador é menor do que o denominador, pelo que a fração vale menos
        do que uma unidade. Exemplos: <Math>1/2</Math>, <Math>3/5</Math>,{" "}
        <Math>7/10</Math>.
      </p>
      <h3>Frações impróprias</h3>
      <p>
        O numerador é maior do que o denominador, pelo que a fração vale mais
        do que uma unidade. Exemplos: <Math>5/4</Math>, <Math>9/2</Math>,{" "}
        <Math>11/6</Math>. Em <Math>5/4</Math> temos um inteiro (quatro
        quartos) e ainda sobra um quarto.
      </p>
      <h3>Frações aparentes</h3>
      <p>
        São frações impróprias em que o numerador é múltiplo do denominador.
        Parecem frações, mas representam um número inteiro:{" "}
        <Math>6/3 = 2</Math>, <Math>10/5 = 2</Math>, <Math>4/4 = 1</Math>.
      </p>
      <h3>Numerais mistos</h3>
      <p>
        Um numeral misto junta um número inteiro e uma fração própria, como{" "}
        <Math>2 3/4</Math> (dois inteiros e três quartos). É outra forma de
        escrever uma fração imprópria.
      </p>
      <Example title="Converter 11/4 num numeral misto e voltar atrás">
        <ol>
          <li>Dividimos o numerador pelo denominador: 11 ÷ 4 = 2, com resto 3.</li>
          <li>O quociente (2) é a parte inteira; o resto (3) é o novo numerador.</li>
          <li>O denominador mantém-se: <Math>11/4 = 2 3/4</Math>.</li>
          <li>
            Para voltar atrás, multiplicamos a parte inteira pelo denominador e
            somamos o numerador: 2 × 4 + 3 = 11, logo <Math>2 3/4 = 11/4</Math>.
          </li>
        </ol>
      </Example>
    </Section>

    <Section id="equivalentes" title="Frações equivalentes">
      <p>
        Duas frações são equivalentes quando representam exatamente a mesma
        quantidade, embora se escrevam com números diferentes. Metade de um
        chocolate é a mesma quantidade quer o chocolate esteja dividido em 2,
        em 4 ou em 6 partes: <Math>1/2 = 2/4 = 3/6</Math>.
      </p>
      <p>
        Para obter uma fração equivalente, multiplicamos ou dividimos o
        numerador e o denominador pelo <strong>mesmo número</strong> (diferente
        de zero). O valor da fração não se altera, porque, na prática, estamos
        a multiplicar por 1.
      </p>
      <Example title="Escrever 2/3 com denominador 12">
        <ol>
          <li>Perguntamos: por quanto multiplicar 3 para obter 12? Por 4.</li>
          <li>Multiplicamos os dois termos por 4: 2 × 4 = 8 e 3 × 4 = 12.</li>
          <li>Resultado: <Math>2/3 = 8/12</Math>.</li>
        </ol>
      </Example>
      <p>
        Um modo rápido de verificar se duas frações são equivalentes é
        multiplicar em cruz: em <Math>2/3</Math> e <Math>8/12</Math>, 2 × 12 =
        24 e 3 × 8 = 24. Como os produtos são iguais, as frações são
        equivalentes.
      </p>
    </Section>

    <Section id="simplificacao" title="Simplificação de frações">
      <p>
        Simplificar uma fração é encontrar uma fração equivalente com termos
        mais pequenos. Para isso, dividimos o numerador e o denominador por um
        divisor comum. Quando já não existe nenhum divisor comum além do 1, a
        fração diz-se <strong>irredutível</strong>.
      </p>
      <p>
        O caminho mais rápido é dividir logo pelo máximo divisor comum (m.d.c.)
        dos dois termos. Também se pode simplificar por etapas, dividindo
        sucessivamente por 2, por 3, por 5, e assim por diante.
      </p>
      <Example title="Simplificar 18/24">
        <ol>
          <li>Divisores de 18: 1, 2, 3, 6, 9, 18. Divisores de 24: 1, 2, 3, 4, 6, 8, 12, 24.</li>
          <li>O maior divisor comum é 6.</li>
          <li>18 ÷ 6 = 3 e 24 ÷ 6 = 4.</li>
          <li>Resultado: <Math>18/24 = 3/4</Math>, que é irredutível.</li>
        </ol>
      </Example>
      <Note>
        <strong>Bom hábito:</strong> no fim de qualquer operação com frações,
        verifique sempre se o resultado pode ser simplificado.
      </Note>
    </Section>

    <Section id="adicao-subtracao" title="Adição e subtração de frações">
      <h3>Com denominadores iguais</h3>
      <p>
        Quando as frações têm o mesmo denominador, as partes são todas do mesmo
        tamanho. Basta somar (ou subtrair) os numeradores e manter o
        denominador.
      </p>
      <Example title="Calcular 2/7 + 3/7 e 7/9 − 4/9">
        <ol>
          <li><Math>2/7 + 3/7 = (2 + 3)/7 = 5/7</Math>.</li>
          <li><Math>7/9 − 4/9 = (7 − 4)/9 = 3/9</Math>.</li>
          <li>Simplificamos, dividindo por 3: <Math>3/9 = 1/3</Math>.</li>
        </ol>
      </Example>

      <h3>Com denominadores diferentes</h3>
      <p>
        Não podemos somar terços com quartos diretamente, porque as partes têm
        tamanhos diferentes. Primeiro é preciso reduzir as frações ao mesmo
        denominador:
      </p>
      <ol>
        <li>Calcular o mínimo múltiplo comum (m.m.c.) dos denominadores.</li>
        <li>Escrever cada fração como uma fração equivalente com esse denominador.</li>
        <li>Somar ou subtrair os numeradores, mantendo o denominador comum.</li>
        <li>Simplificar o resultado, se for possível.</li>
      </ol>
      <Example title="Calcular 1/4 + 2/3">
        <ol>
          <li>m.m.c.(4, 3) = 12.</li>
          <li><Math>1/4 = 3/12</Math> (multiplicámos os termos por 3).</li>
          <li><Math>2/3 = 8/12</Math> (multiplicámos os termos por 4).</li>
          <li><Math>3/12 + 8/12 = 11/12</Math>, que já é irredutível.</li>
        </ol>
      </Example>
      <Example title="Calcular 5/6 − 1/4">
        <ol>
          <li>m.m.c.(6, 4) = 12.</li>
          <li><Math>5/6 = 10/12</Math> e <Math>1/4 = 3/12</Math>.</li>
          <li><Math>10/12 − 3/12 = 7/12</Math>.</li>
        </ol>
      </Example>
    </Section>

    <Section id="multiplicacao" title="Multiplicação de frações">
      <p>
        A multiplicação é a operação mais direta: multiplica-se numerador por
        numerador e denominador por denominador. Não é necessário reduzir ao
        mesmo denominador.
      </p>
      <Example title="Calcular 2/3 × 4/5 e 3/4 × 2/9">
        <ol>
          <li><Math>2/3 × 4/5 = (2 × 4)/(3 × 5) = 8/15</Math>.</li>
          <li><Math>3/4 × 2/9 = (3 × 2)/(4 × 9) = 6/36</Math>.</li>
          <li>Simplificamos, dividindo por 6: <Math>6/36 = 1/6</Math>.</li>
        </ol>
      </Example>
      <p>
        Para multiplicar uma fração por um número inteiro, escrevemos o inteiro
        com denominador 1: <Math>3 × 2/5 = 3/1 × 2/5 = 6/5</Math>. Multiplicar
        por uma fração é o mesmo que calcular «uma fração de» uma quantidade:{" "}
        <Math>3/4</Math> de 20 é <Math>3/4 × 20 = 60/4 = 15</Math>.
      </p>
    </Section>

    <Section id="divisao" title="Divisão de frações">
      <p>
        Para dividir duas frações, mantemos a primeira e multiplicamos pelo{" "}
        <strong>inverso</strong> da segunda. O inverso de uma fração obtém-se
        trocando o numerador com o denominador: o inverso de{" "}
        <Math>2/5</Math> é <Math>5/2</Math>.
      </p>
      <Example title="Calcular 3/4 ÷ 2/5">
        <ol>
          <li>Mantemos a primeira fração: <Math>3/4</Math>.</li>
          <li>Trocamos a divisão por multiplicação e invertemos a segunda: <Math>3/4 × 5/2</Math>.</li>
          <li>Multiplicamos: <Math>(3 × 5)/(4 × 2) = 15/8</Math>.</li>
          <li>Em numeral misto: 15 ÷ 8 = 1, resto 7, logo <Math>15/8 = 1 7/8</Math>.</li>
        </ol>
      </Example>
      <p>
        Faz sentido que o resultado seja maior do que 1: estamos a perguntar
        quantas vezes <Math>2/5</Math> cabe em <Math>3/4</Math>, e cabe quase
        duas vezes.
      </p>
    </Section>

    <Section id="erros" title="Erros mais comuns (e como evitá-los)">
      <ul>
        <li>
          <strong>Somar numeradores e denominadores:</strong>{" "}
          <Math>1/2 + 1/3</Math> não é <Math>2/5</Math>. O resultado correto é{" "}
          <Math>3/6 + 2/6 = 5/6</Math>.
        </li>
        <li>
          <strong>Inverter a fração errada na divisão:</strong> inverte-se
          sempre a segunda fração, nunca a primeira.
        </li>
        <li>
          <strong>Esquecer a simplificação:</strong> <Math>4/8</Math> está
          certo, mas a resposta completa é <Math>1/2</Math>.
        </li>
        <li>
          <strong>Operar com numerais mistos sem converter:</strong> antes de
          multiplicar ou dividir, transforme-os em frações impróprias.
        </li>
      </ul>
    </Section>

    <NextSteps
      links={[
        { to: "/exercicios", title: "Exercícios", text: "Pratique as quatro operações com correção imediata." },
        { to: "/visualizacoes", title: "Visualizações", text: "Veja as frações em pizas e barras interativas." },
        { to: "/razoes-proporcoes", title: "Razões e Proporções", text: "Use as frações para comparar quantidades." },
        { to: "/percentagens", title: "Percentagens", text: "Converta frações em decimais e percentagens." },
      ]}
    />
  </GuideLayout>
);

export default FractionsGuide;
