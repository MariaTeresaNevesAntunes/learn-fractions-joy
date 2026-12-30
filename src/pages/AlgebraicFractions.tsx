import {
  Eq,
  Example,
  Frac,
  GuideLayout,
  Math,
  NextSteps,
  Note,
  Section,
} from "@/components/guide/GuideParts";

const toc = [
  { id: "definicao", label: "Definição formal" },
  { id: "exemplos", label: "Exemplos e não-exemplos" },
  { id: "dominio", label: "Condição de existência (domínio)" },
  { id: "simplificacao", label: "Simplificação por fatorização" },
  { id: "operacoes", label: "Operações com frações algébricas" },
  { id: "resolvidos", label: "Quatro exemplos resolvidos" },
  { id: "erros", label: "Erros mais comuns" },
  { id: "perguntas", label: "Perguntas frequentes" },
];

const rows = [
  {
    expr: <Frac n="x + 1" d="x − 3" />,
    ok: true,
    why: "O numerador e o denominador são polinómios e o denominador não é o polinómio nulo.",
  },
  {
    expr: <Frac n="5" d="x² + 1" />,
    ok: true,
    why: "O número 5 é um polinómio de grau zero; o denominador é um polinómio do 2.º grau.",
  },
  {
    expr: <Frac n="x² − 4" d="2x" />,
    ok: true,
    why: "Quociente de dois polinómios. Só não está definida para x = 0.",
  },
  {
    expr: <Frac n="3x + 2" d="7" />,
    ok: true,
    why: "Cumpre a definição, mas como o denominador é uma constante trata-se simplesmente de um polinómio com coeficientes fracionários.",
  },
  {
    expr: <Frac n="√x" d="x + 1" />,
    ok: false,
    why: "A raiz quadrada de x não é um polinómio: a variável não pode estar dentro de um radical.",
  },
  {
    expr: <Frac n="2ˣ" d="x − 1" />,
    ok: false,
    why: "A variável está no expoente; 2ˣ é uma expressão exponencial, não um polinómio.",
  },
  {
    expr: <Frac n="|x|" d="x + 2" />,
    ok: false,
    why: "O módulo de x não é um polinómio.",
  },
  {
    expr: <Frac n="x + 1" d="0" />,
    ok: false,
    why: "O denominador é o polinómio nulo. A divisão por zero não tem significado.",
  },
];

const AlgebraicFractions = () => (
  <GuideLayout
    eyebrow="Guia de estudo"
    title="Frações Algébricas"
    intro={
      <>
        <p>
          As frações algébricas são o passo seguinte depois de dominar as
          frações numéricas: em vez de números, o numerador e o denominador
          passam a ser expressões com letras. As regras são as mesmas que já
          conhece, com um cuidado adicional — saber para que valores da
          variável a fração existe.
        </p>
        <p>
          Nesta página encontra a definição formal, uma tabela de exemplos e
          não-exemplos, a condição de existência, a simplificação por
          fatorização, as quatro operações, quatro exemplos resolvidos passo a
          passo e as respostas às dúvidas mais frequentes.
        </p>
      </>
    }
    toc={toc}
  >
    <Section id="definicao" title="Definição formal">
      <p>
        Chama-se <strong>fração algébrica</strong> (ou fração racional) a toda
        a expressão que se pode escrever como quociente de dois polinómios:
      </p>
      <Eq>
        <Frac n="P(x)" d="Q(x)" />
        <span>, com Q(x) ≠ 0</span>
      </Eq>
      <p>
        <Math>P(x)</Math> é o <strong>numerador</strong> e <Math>Q(x)</Math> é
        o <strong>denominador</strong>. Ambos são polinómios na variável{" "}
        <em>x</em>, isto é, somas de termos em que a variável aparece apenas
        com expoentes inteiros não negativos, como <Math>3x² − 5x + 2</Math>.
        Um número isolado, como 7, também é um polinómio (de grau zero).
      </p>
      <p>
        A condição <Math>Q(x) ≠ 0</Math> tem dois significados que convém
        distinguir. Primeiro, o denominador não pode ser o polinómio nulo: a
        expressão com denominador 0 não é uma fração algébrica. Segundo, mesmo
        quando o denominador é um polinómio válido, a fração só tem valor
        numérico para os valores de <em>x</em> que não anulam esse
        denominador. É esta segunda ideia que dá origem à condição de
        existência, explicada mais abaixo.
      </p>
      <p>
        Uma fração numérica como 3/4 é um caso particular de fração algébrica,
        em que os dois polinómios são constantes. Por isso, tudo o que aprendeu
        sobre equivalência, simplificação e operações continua a ser válido.
      </p>
    </Section>

    <Section id="exemplos" title="Tabela comparativa: exemplos e não-exemplos">
      <p>
        Para reconhecer uma fração algébrica, faça duas perguntas: o numerador
        e o denominador são polinómios? O denominador é diferente do polinómio
        nulo? Se a resposta a ambas for «sim», é uma fração algébrica.
      </p>
      <div className="overflow-x-auto rounded-2xl border bg-card">
        <table className="w-full text-left text-base">
          <caption className="sr-only">
            Expressões que são e que não são frações algébricas
          </caption>
          <thead className="bg-muted/60 text-sm">
            <tr>
              <th scope="col" className="p-3 md:p-4 font-semibold">Expressão</th>
              <th scope="col" className="p-3 md:p-4 font-semibold whitespace-nowrap">É fração algébrica?</th>
              <th scope="col" className="p-3 md:p-4 font-semibold">Porquê</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-t align-middle">
                <td className="p-3 md:p-4 text-center">{row.expr}</td>
                <td className="p-3 md:p-4">
                  <span
                    className={
                      row.ok
                        ? "inline-block rounded-full bg-secondary/15 text-secondary px-3 py-1 text-sm font-semibold"
                        : "inline-block rounded-full bg-destructive/10 text-destructive px-3 py-1 text-sm font-semibold"
                    }
                  >
                    {row.ok ? "Sim" : "Não"}
                  </span>
                </td>
                <td className="p-3 md:p-4 text-sm md:text-base min-w-[14rem]">{row.why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>

    <Section id="dominio" title="Condição de existência (domínio)">
      <p>
        Como não é possível dividir por zero, uma fração algébrica só está
        definida para os valores da variável que <strong>não anulam o
        denominador</strong>. Ao conjunto desses valores chama-se{" "}
        <strong>domínio</strong> da fração, e à restrição que o descreve
        chama-se <strong>condição de existência</strong>.
      </p>
      <p>Para a determinar, siga sempre os mesmos três passos:</p>
      <ol>
        <li>Iguale o denominador a zero.</li>
        <li>Resolva a equação obtida.</li>
        <li>Exclua do conjunto dos números reais as soluções encontradas.</li>
      </ol>
      <p>
        Na fração <Frac n="x + 1" d="x − 3" />, o denominador anula-se quando{" "}
        <Math>x − 3 = 0</Math>, ou seja, quando <Math>x = 3</Math>. A condição
        de existência é <Math>x ≠ 3</Math> e o domínio escreve-se{" "}
        <Math>{"D = ℝ \\ {3}"}</Math>, que se lê «todos os números reais exceto
        o 3».
      </p>
      <p>
        Quando o denominador é do 2.º grau, pode haver dois valores a excluir.
        Em <Frac n="2x" d="x² − 5x + 6" />, a equação{" "}
        <Math>x² − 5x + 6 = 0</Math> tem as soluções 2 e 3, porque{" "}
        <Math>x² − 5x + 6 = (x − 2)(x − 3)</Math>. Logo,{" "}
        <Math>{"D = ℝ \\ {2, 3}"}</Math>.
      </p>
      <p>
        Também pode não haver nada a excluir. Em <Frac n="5" d="x² + 1" />, o
        denominador é sempre igual ou superior a 1, porque um quadrado nunca é
        negativo. Nunca se anula, e por isso o domínio é o conjunto de todos os
        números reais.
      </p>
      <Note>
        <strong>Regra de ouro:</strong> o domínio determina-se sempre na fração
        original, <em>antes</em> de simplificar. Um fator que desaparece na
        simplificação continua a impor a sua restrição.
      </Note>
    </Section>

    <Section id="simplificacao" title="Simplificação por fatorização">
      <p>
        Simplificar uma fração algébrica é dividir o numerador e o denominador
        pelo mesmo fator, exatamente como se faz com 6/9 ao dividir ambos por
        3. A diferença é que, com polinómios, os fatores comuns raramente estão
        à vista: é preciso <strong>fatorizar</strong> primeiro, isto é,
        escrever cada polinómio como um produto.
      </p>
      <h3>Pôr em evidência o fator comum</h3>
      <p>
        Quando todos os termos partilham um fator, este pode ser colocado em
        evidência. Em <Math>6x² + 9x</Math>, ambos os termos são divisíveis por{" "}
        <Math>3x</Math>, logo <Math>6x² + 9x = 3x(2x + 3)</Math>. Assim:
      </p>
      <Eq>
        <Frac n="6x² + 9x" d="3x" />
        <span>=</span>
        <Frac n="3x(2x + 3)" d="3x" />
        <span>= 2x + 3, com x ≠ 0</span>
      </Eq>
      <h3>Casos notáveis (produtos notáveis)</h3>
      <p>
        Três igualdades aparecem constantemente e vale a pena sabê-las de cor,
        nos dois sentidos:
      </p>
      <ul>
        <li>
          Diferença de quadrados: <Math>a² − b² = (a − b)(a + b)</Math>
        </li>
        <li>
          Quadrado da soma: <Math>a² + 2ab + b² = (a + b)²</Math>
        </li>
        <li>
          Quadrado da diferença: <Math>a² − 2ab + b² = (a − b)²</Math>
        </li>
      </ul>
      <p>
        Por exemplo, <Math>x² − 25 = (x − 5)(x + 5)</Math> e{" "}
        <Math>x² + 6x + 9 = (x + 3)²</Math>. Quando o polinómio do 2.º grau não
        é um caso notável, pode fatorizar-se a partir das suas raízes: se as
        soluções de <Math>x² − 5x + 6 = 0</Math> são 2 e 3, então o polinómio é
        igual a <Math>(x − 2)(x − 3)</Math>.
      </p>
      <h3>Procedimento</h3>
      <ol>
        <li>Fatorize completamente o numerador e o denominador.</li>
        <li>Escreva a condição de existência a partir do denominador original.</li>
        <li>Divida o numerador e o denominador pelos fatores comuns.</li>
        <li>Apresente o resultado acompanhado da condição de existência.</li>
      </ol>
      <Note>
        <strong>Só se simplificam fatores, nunca parcelas.</strong> Em{" "}
        <Frac n="x + 3" d="3" /> não se pode «cortar» o 3, porque no numerador
        o 3 está a somar e não a multiplicar. Basta experimentar com{" "}
        <Math>x = 3</Math>: a fração vale 2, e não 3.
      </Note>
    </Section>

    <Section id="operacoes" title="Operações com frações algébricas">
      <h3>Adição e subtração</h3>
      <p>
        Se os denominadores forem iguais, somam-se ou subtraem-se os
        numeradores e mantém-se o denominador. Na subtração, o sinal «menos»
        afeta todo o numerador da segunda fração, pelo que convém usar
        parênteses:
      </p>
      <Eq>
        <Frac n="3" d="x" />
        <span>−</span>
        <Frac n="x − 1" d="x" />
        <span>=</span>
        <Frac n="3 − (x − 1)" d="x" />
        <span>=</span>
        <Frac n="4 − x" d="x" />
      </Eq>
      <p>
        Se os denominadores forem diferentes, é necessário reduzir as frações
        ao mesmo denominador. O denominador comum mais simples é o mínimo
        múltiplo comum dos denominadores, que se obtém fatorizando-os e
        multiplicando todos os fatores diferentes, cada um com o maior
        expoente com que aparece. Para somar <Frac n="2" d="x − 1" /> com{" "}
        <Frac n="3" d="x + 1" />, o denominador comum é{" "}
        <Math>(x − 1)(x + 1)</Math>:
      </p>
      <Eq>
        <Frac n="2(x + 1) + 3(x − 1)" d="(x − 1)(x + 1)" />
        <span>=</span>
        <Frac n="2x + 2 + 3x − 3" d="x² − 1" />
        <span>=</span>
        <Frac n="5x − 1" d="x² − 1" />
      </Eq>
      <p>
        O resultado é válido para <Math>x ≠ 1</Math> e <Math>x ≠ −1</Math>.
      </p>
      <h3>Multiplicação</h3>
      <p>
        Multiplica-se numerador por numerador e denominador por denominador.
        Na prática, é muito mais rápido fatorizar tudo e simplificar{" "}
        <em>antes</em> de efetuar os produtos, para não criar polinómios de
        grau elevado que depois teriam de ser novamente fatorizados.
      </p>
      <h3>Divisão</h3>
      <p>
        Dividir por uma fração é multiplicar pela sua inversa: mantém-se a
        primeira fração e troca-se o numerador com o denominador da segunda.
        Atenção à condição de existência, que aqui tem três origens: os dois
        denominadores iniciais e ainda o <strong>numerador do divisor</strong>
        , que passa para denominador e, portanto, também não se pode anular.
      </p>
    </Section>

    <Section id="resolvidos" title="Quatro exemplos resolvidos passo a passo">
      <Example title="Exemplo 1 — Simplificar (x² − 9) / (x² + 6x + 9)">
        <ol>
          <li>
            Numerador: diferença de quadrados,{" "}
            <Math>x² − 9 = (x − 3)(x + 3)</Math>.
          </li>
          <li>
            Denominador: quadrado da soma, <Math>x² + 6x + 9 = (x + 3)²</Math>.
          </li>
          <li>
            Condição de existência: <Math>(x + 3)² ≠ 0</Math>, logo{" "}
            <Math>x ≠ −3</Math>.
          </li>
          <li>
            Dividimos o numerador e o denominador pelo fator comum{" "}
            <Math>(x + 3)</Math>.
          </li>
          <li>
            Resultado: <Frac n="x − 3" d="x + 3" />, com <Math>x ≠ −3</Math>.
          </li>
        </ol>
      </Example>

      <Example title="Exemplo 2 — Calcular x / (x − 2) − 4 / (x² − 2x)">
        <ol>
          <li>
            Fatorizamos o segundo denominador pondo <em>x</em> em evidência:{" "}
            <Math>x² − 2x = x(x − 2)</Math>.
          </li>
          <li>
            Condição de existência: <Math>x ≠ 0</Math> e <Math>x ≠ 2</Math>.
          </li>
          <li>
            O denominador comum é <Math>x(x − 2)</Math>. Multiplicamos os dois
            termos da primeira fração por <em>x</em>:{" "}
            <Frac n="x²" d="x(x − 2)" /> − <Frac n="4" d="x(x − 2)" />.
          </li>
          <li>
            Subtraímos os numeradores: <Frac n="x² − 4" d="x(x − 2)" />.
          </li>
          <li>
            O numerador é uma diferença de quadrados:{" "}
            <Math>x² − 4 = (x − 2)(x + 2)</Math>. Simplificamos o fator{" "}
            <Math>(x − 2)</Math>.
          </li>
          <li>
            Resultado: <Frac n="x + 2" d="x" />, com <Math>x ≠ 0</Math> e{" "}
            <Math>x ≠ 2</Math>.
          </li>
        </ol>
      </Example>

      <Example title="Exemplo 3 — Multiplicar (x² − 4) / (x + 1) por (x + 1) / (x − 2)">
        <ol>
          <li>
            Condição de existência: <Math>x ≠ −1</Math> e <Math>x ≠ 2</Math>.
          </li>
          <li>
            Fatorizamos: <Math>x² − 4 = (x − 2)(x + 2)</Math>.
          </li>
          <li>
            Escrevemos o produto sem o efetuar:{" "}
            <Frac n="(x − 2)(x + 2)(x + 1)" d="(x + 1)(x − 2)" />.
          </li>
          <li>
            Simplificamos os fatores comuns <Math>(x − 2)</Math> e{" "}
            <Math>(x + 1)</Math>.
          </li>
          <li>
            Resultado: <Math>x + 2</Math>, com <Math>x ≠ −1</Math> e{" "}
            <Math>x ≠ 2</Math>.
          </li>
        </ol>
      </Example>

      <Example title="Exemplo 4 — Dividir (x² − 1) / (x² + 2x) por (x − 1) / x">
        <ol>
          <li>
            Fatorizamos: <Math>x² − 1 = (x − 1)(x + 1)</Math> e{" "}
            <Math>x² + 2x = x(x + 2)</Math>.
          </li>
          <li>
            Condição de existência: <Math>x ≠ 0</Math> e <Math>x ≠ −2</Math>{" "}
            (denominadores) e ainda <Math>x ≠ 1</Math> (numerador do divisor).
          </li>
          <li>
            Multiplicamos pela inversa do divisor:{" "}
            <Frac n="(x − 1)(x + 1)" d="x(x + 2)" /> ×{" "}
            <Frac n="x" d="x − 1" />.
          </li>
          <li>
            Simplificamos os fatores comuns <em>x</em> e <Math>(x − 1)</Math>.
          </li>
          <li>
            Resultado: <Frac n="x + 1" d="x + 2" />, com <Math>x ≠ 0</Math>,{" "}
            <Math>x ≠ −2</Math> e <Math>x ≠ 1</Math>.
          </li>
        </ol>
      </Example>
      <p>
        Uma boa forma de confirmar qualquer um destes resultados é substituir{" "}
        <em>x</em> por um número do domínio na expressão inicial e na final:
        os dois valores têm de coincidir. No Exemplo 1, com{" "}
        <Math>x = 1</Math>, a expressão inicial vale −8/16 = −1/2 e a final
        vale −2/4 = −1/2.
      </p>
    </Section>

    <Section id="erros" title="Erros mais comuns">
      <ul>
        <li>
          <strong>Cortar parcelas em vez de fatores.</strong> Só se pode
          simplificar o que está a multiplicar todo o numerador e todo o
          denominador.
        </li>
        <li>
          <strong>Esquecer a condição de existência</strong> ou calculá-la
          depois de simplificar, perdendo restrições.
        </li>
        <li>
          <strong>Errar os sinais na subtração.</strong> O sinal «menos»
          aplica-se a todos os termos do numerador que se subtrai.
        </li>
        <li>
          <strong>Somar numeradores e denominadores.</strong> Tal como nas
          frações numéricas, não se somam os denominadores: reduz-se primeiro
          ao mesmo denominador.
        </li>
        <li>
          <strong>Confundir (a + b)² com a² + b².</strong> Falta o termo do
          meio: <Math>(a + b)² = a² + 2ab + b²</Math>.
        </li>
        <li>
          <strong>Inverter a fração errada na divisão.</strong> Inverte-se
          sempre a segunda fração, o divisor.
        </li>
      </ul>
    </Section>

    <Section id="perguntas" title="Perguntas frequentes">
      <h3>Qual é a diferença entre uma fração numérica e uma fração algébrica?</h3>
      <p>
        Numa fração numérica, o numerador e o denominador são números, e o
        valor é sempre o mesmo. Numa fração algébrica são polinómios, pelo que
        o valor depende do número que se atribui à variável — e pode nem
        existir para alguns números.
      </p>
      <h3>Porque é que o denominador não pode ser zero?</h3>
      <p>
        Porque dividir é procurar o número que, multiplicado pelo divisor, dá
        o dividendo. Nenhum número multiplicado por zero dá, por exemplo, 5.
        A divisão por zero não tem resultado, e a fração deixa de ter
        significado.
      </p>
      <h3>Depois de simplificar, o domínio muda?</h3>
      <p>
        Não. A fração <Frac n="x² − 4" d="x − 2" /> simplifica-se para{" "}
        <Math>x + 2</Math>, mas as duas expressões só são iguais para{" "}
        <Math>x ≠ 2</Math>. Para <Math>x = 2</Math> a fração original não
        existe, ainda que <Math>x + 2</Math> valha 4. Por isso a resposta
        correta é «<Math>x + 2</Math>, com <Math>x ≠ 2</Math>».
      </p>
      <h3>Um polinómio é uma fração algébrica?</h3>
      <p>
        Sim. Qualquer polinómio pode escrever-se com denominador 1, tal como
        qualquer número inteiro se pode escrever como fração de denominador 1.
      </p>
      <h3>O que preciso de saber antes de estudar frações algébricas?</h3>
      <p>
        Três coisas: operar com frações numéricas (em especial reduzir ao mesmo
        denominador), fatorizar polinómios com a evidência e os casos notáveis,
        e resolver equações do 1.º e do 2.º grau, necessárias para encontrar os
        valores que anulam o denominador.
      </p>
      <h3>Para que servem as frações algébricas?</h3>
      <p>
        Aparecem sempre que uma grandeza se obtém dividindo outras duas que
        variam. A velocidade média é a distância a dividir pelo tempo; o preço
        por pessoa de um aluguer é o custo total a dividir pelo número de
        pessoas. São também a base das equações fracionárias e do estudo das
        funções racionais.
      </p>
    </Section>

    <NextSteps
      links={[
        { to: "/guia-fracoes", title: "Guia Completo de Frações", text: "Reveja a simplificação e as operações com frações numéricas." },
        { to: "/razoes-proporcoes", title: "Razões e Proporções", text: "A propriedade fundamental e a regra de três simples." },
        { to: "/exercicios", title: "Exercícios", text: "Pratique com problemas de vários níveis." },
        { to: "/quiz", title: "Quiz", text: "Teste os seus conhecimentos sobre frações." },
      ]}
    />
  </GuideLayout>
);

export default AlgebraicFractions;
