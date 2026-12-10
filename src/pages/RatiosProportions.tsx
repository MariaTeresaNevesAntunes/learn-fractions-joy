import {
  Example,
  GuideLayout,
  Math,
  NextSteps,
  Note,
  Section,
} from "@/components/guide/GuideParts";

const toc = [
  { id: "razao", label: "O que é uma razão" },
  { id: "ler-simplificar", label: "Ler e simplificar razões" },
  { id: "proporcao", label: "Proporções e propriedade fundamental" },
  { id: "regra-de-tres", label: "Regra de três simples" },
  { id: "receitas", label: "Receitas" },
  { id: "escalas", label: "Escalas e mapas" },
  { id: "cuidados", label: "Quando se pode usar" },
];

const RatiosProportions = () => (
  <GuideLayout
    eyebrow="Guia de estudo"
    title="Razões e Proporções"
    intro={
      <>
        <p>
          As razões e as proporções são a aplicação mais prática das frações.
          Usamo-las para adaptar uma receita, ler um mapa, comparar preços ou
          misturar tintas — muitas vezes sem darmos por isso.
        </p>
        <p>
          Nesta página explicamos o que é uma razão, como se lê e simplifica, a
          propriedade fundamental das proporções e a regra de três simples, com
          exemplos resolvidos passo a passo.
        </p>
      </>
    }
    toc={toc}
  >
    <Section id="razao" title="O que é uma razão">
      <p>
        Uma razão é uma comparação entre duas quantidades feita através de uma
        divisão. Se numa turma há 12 rapazes e 18 raparigas, a razão entre o
        número de rapazes e o número de raparigas é de 12 para 18. Pode
        escrever-se de duas formas: <Math>12 : 18</Math> ou, como fração,{" "}
        <Math>12/18</Math>.
      </p>
      <p>
        O primeiro termo de uma razão chama-se <strong>antecedente</strong> e o
        segundo chama-se <strong>consequente</strong>. A ordem é importante: a
        razão entre raparigas e rapazes já seria <Math>18 : 12</Math>, que é
        uma comparação diferente.
      </p>
      <p>
        Uma razão pode comparar uma parte com outra parte (rapazes para
        raparigas) ou uma parte com o todo (rapazes para o total de alunos:{" "}
        <Math>12 : 30</Math>). Vale a pena ler sempre com atenção o que está a
        ser comparado.
      </p>
    </Section>

    <Section id="ler-simplificar" title="Como ler e simplificar razões">
      <p>
        A razão <Math>2 : 3</Math> lê-se «dois para três» ou «dois está para
        três». Significa que, por cada 2 unidades da primeira quantidade, há 3
        unidades da segunda.
      </p>
      <p>
        Tal como as frações, as razões simplificam-se dividindo os dois termos
        pelo mesmo número. O ideal é dividir pelo máximo divisor comum, para
        obter os termos mais pequenos possíveis.
      </p>
      <Example title="Simplificar a razão 12 : 18">
        <ol>
          <li>O máximo divisor comum de 12 e 18 é 6.</li>
          <li>12 ÷ 6 = 2 e 18 ÷ 6 = 3.</li>
          <li>
            <Math>12 : 18 = 2 : 3</Math>. Por cada 2 rapazes, há 3 raparigas.
          </li>
        </ol>
      </Example>
      <p>
        Antes de comparar duas medidas, é preciso que estejam na{" "}
        <strong>mesma unidade</strong>.
      </p>
      <Example title="Razão entre 50 cm e 2 m">
        <ol>
          <li>Convertemos 2 m em centímetros: 2 m = 200 cm.</li>
          <li>Escrevemos a razão: <Math>50 : 200</Math>.</li>
          <li>Dividimos ambos os termos por 50: <Math>1 : 4</Math>.</li>
        </ol>
      </Example>
    </Section>

    <Section id="proporcao" title="Proporções e a propriedade fundamental">
      <p>
        Uma proporção é uma igualdade entre duas razões. Por exemplo,{" "}
        <Math>2/3 = 8/12</Math> é uma proporção, que também se escreve{" "}
        <Math>2 : 3 = 8 : 12</Math> e se lê «2 está para 3 assim como 8 está
        para 12».
      </p>
      <p>
        Numa proporção <Math>a : b = c : d</Math>, o primeiro e o último termos
        (<em>a</em> e <em>d</em>) chamam-se <strong>extremos</strong>; os dois
        do meio (<em>b</em> e <em>c</em>) chamam-se <strong>meios</strong>.
      </p>
      <Note>
        <strong>Propriedade fundamental das proporções:</strong> em qualquer
        proporção, o produto dos meios é igual ao produto dos extremos. Se{" "}
        <Math>a/b = c/d</Math>, então <Math>b × c = a × d</Math>.
      </Note>
      <p>
        Em <Math>2 : 3 = 8 : 12</Math>, os extremos são 2 e 12 e os meios são 3
        e 8. Verificamos: 2 × 12 = 24 e 3 × 8 = 24. Os produtos são iguais,
        logo a proporção é verdadeira. Esta propriedade serve para duas
        coisas: confirmar se duas razões formam uma proporção e descobrir um
        termo desconhecido.
      </p>
      <Example title="Descobrir x em 3/5 = x/20">
        <ol>
          <li>Extremos: 3 e 20. Meios: 5 e <em>x</em>.</li>
          <li>Produto dos meios = produto dos extremos: <Math>5 × x = 3 × 20</Math>.</li>
          <li><Math>5 × x = 60</Math>.</li>
          <li><Math>x = 60 ÷ 5 = 12</Math>.</li>
          <li>Verificação: <Math>3/5 = 12/20</Math>, pois ambas valem 0,6.</li>
        </ol>
      </Example>
    </Section>

    <Section id="regra-de-tres" title="Regra de três simples">
      <p>
        A regra de três simples é um método para resolver problemas em que
        conhecemos três valores de uma proporção e queremos descobrir o
        quarto. Aplica-se quando duas grandezas são{" "}
        <strong>diretamente proporcionais</strong>, isto é, quando uma duplica,
        a outra também duplica; quando uma passa para metade, a outra também.
      </p>
      <ol>
        <li>Identificar as duas grandezas e organizar os valores em duas linhas, com as mesmas grandezas na mesma coluna.</li>
        <li>Representar o valor desconhecido por <em>x</em>.</li>
        <li>Escrever a proporção e aplicar a propriedade fundamental (multiplicar em cruz).</li>
        <li>Dividir para isolar <em>x</em> e verificar se o resultado faz sentido.</li>
      </ol>
      <Example title="Se 3 kg de maçãs custam 4,50 €, quanto custam 5 kg?">
        <ol>
          <li>3 kg — 4,50 €</li>
          <li>5 kg — <em>x</em> €</li>
          <li>Proporção: <Math>3/5 = 4,50/x</Math>, logo <Math>3 × x = 5 × 4,50</Math>.</li>
          <li><Math>3 × x = 22,50</Math>, portanto <Math>x = 22,50 ÷ 3 = 7,50</Math>.</li>
          <li>5 kg de maçãs custam 7,50 €. Faz sentido: mais quilos, preço mais alto.</li>
        </ol>
      </Example>
    </Section>

    <Section id="receitas" title="Aplicação: adaptar uma receita">
      <p>
        As receitas são o exemplo clássico de proporcionalidade direta: para
        mais pessoas, precisamos de mais de cada ingrediente, mantendo sempre
        a mesma razão entre eles.
      </p>
      <Example title="Uma receita para 4 pessoas leva 300 g de farinha. Quanta farinha é precisa para 10 pessoas?">
        <ol>
          <li>4 pessoas — 300 g</li>
          <li>10 pessoas — <em>x</em> g</li>
          <li>Multiplicamos em cruz: <Math>4 × x = 10 × 300</Math>.</li>
          <li><Math>4 × x = 3000</Math>, portanto <Math>x = 3000 ÷ 4 = 750</Math>.</li>
          <li>São precisos 750 g de farinha.</li>
        </ol>
      </Example>
      <p>
        Outra forma de pensar: 10 pessoas são 2,5 vezes 4 pessoas. Basta
        multiplicar todos os ingredientes por 2,5. Se a receita levar 2 ovos,
        passam a ser 5; se levar 120 g de açúcar, passam a ser 300 g.
      </p>
    </Section>

    <Section id="escalas" title="Aplicação: escalas e mapas">
      <p>
        A escala de um mapa ou de uma planta é uma razão entre a distância no
        desenho e a distância real, ambas na mesma unidade. Uma escala de{" "}
        <Math>1 : 50 000</Math> significa que 1 cm no mapa corresponde a
        50 000 cm na realidade, ou seja, 500 m.
      </p>
      <Example title="Num mapa à escala 1 : 50 000, duas aldeias distam 3 cm. Qual é a distância real?">
        <ol>
          <li>1 cm no mapa — 50 000 cm reais</li>
          <li>3 cm no mapa — <em>x</em> cm reais</li>
          <li><Math>x = 3 × 50 000 = 150 000 cm</Math>.</li>
          <li>Convertemos: 150 000 cm = 1500 m = 1,5 km.</li>
        </ol>
      </Example>
      <Example title="Numa planta à escala 1 : 100, com quantos centímetros se desenha uma parede de 4,5 m?">
        <ol>
          <li>Convertemos a medida real: 4,5 m = 450 cm.</li>
          <li>1 cm na planta — 100 cm reais; <em>x</em> cm na planta — 450 cm reais.</li>
          <li><Math>100 × x = 450</Math>, portanto <Math>x = 4,5</Math>.</li>
          <li>A parede desenha-se com 4,5 cm.</li>
        </ol>
      </Example>
    </Section>

    <Section id="cuidados" title="Quando se pode usar a regra de três simples">
      <p>
        A regra de três simples só funciona quando as grandezas variam na
        mesma proporção. O preço e a quantidade comprada, a distância no mapa
        e a distância real, ou os ingredientes e o número de doses são bons
        exemplos.
      </p>
      <p>
        Há situações em que isso não acontece. Se 2 pintores demoram 6 dias a
        pintar uma casa, 4 pintores não demoram 12 dias — demoram menos. Aqui,
        quando uma grandeza aumenta, a outra diminui: são grandezas{" "}
        <strong>inversamente proporcionais</strong> e o raciocínio é outro.
        Antes de aplicar o método, pergunte sempre: «se uma quantidade
        duplicar, a outra também duplica?»
      </p>
    </Section>

    <NextSteps
      links={[
        { to: "/percentagens", title: "Percentagens", text: "Uma percentagem é uma razão com consequente 100." },
        { to: "/guia-fracoes", title: "Guia Completo de Frações", text: "Reveja equivalência e simplificação de frações." },
        { to: "/exercicios", title: "Exercícios", text: "Pratique com problemas de vários níveis." },
        { to: "/quiz", title: "Quiz", text: "Teste os seus conhecimentos sobre frações." },
      ]}
    />
  </GuideLayout>
);

export default RatiosProportions;
