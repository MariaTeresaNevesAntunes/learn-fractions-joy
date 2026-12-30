import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Example, Math, Note, Section } from "@/components/guide/GuideParts";

const theoryPages = [
  { to: "/teoria", title: "Teoria em 8 módulos", text: "Do conceito de fração aos problemas do dia a dia, por ordem." },
  { to: "/guia-fracoes", title: "Guia Completo de Frações", text: "Tipos de frações, simplificação e as quatro operações." },
  { to: "/fracoes-algebricas", title: "Frações Algébricas", text: "Domínio, simplificação por fatorização e operações com polinómios." },
  { to: "/razoes-proporcoes", title: "Razões e Proporções", text: "Propriedade fundamental e regra de três simples." },
  { to: "/percentagens", title: "Percentagens", text: "Conversões, descontos, aumentos e um quiz de 10 perguntas." },
];

const HomeGuide = () => (
  <section className="py-12 md:py-16">
    <div className="container mx-auto px-4">
      <article className="max-w-4xl mx-auto bg-card border rounded-2xl p-6 md:p-10 shadow-sm">
        <Section
          id="guia-pedagogico"
          title="Aprenda Frações do Básico ao Avançado: Guia Pedagógico Completo"
        >
          <p>
            Este guia reúne, num só texto, o essencial sobre frações: o que
            são, que tipos existem, como se fazem as quatro operações, que
            erros evitar e como aplicar tudo isto em situações reais. Pode
            lê-lo de seguida ou saltar para a parte de que precisa. No final
            encontra ligações para as páginas teóricas, onde cada tema é
            desenvolvido com mais pormenor.
          </p>

          <h3>1. O conceito de fração</h3>
          <p>
            Uma fração representa uma ou mais partes de um todo que foi
            dividido em <strong>partes iguais</strong>. Escreve-se com dois
            números separados por um traço: o de baixo, o{" "}
            <strong>denominador</strong>, indica em quantas partes iguais se
            dividiu o todo; o de cima, o <strong>numerador</strong>, indica
            quantas dessas partes se consideram. Em <Math>3/4</Math>, o todo
            foi dividido em 4 partes e tomámos 3.
          </p>
          <p>
            A palavra «iguais» é decisiva. Se cortar uma piza em quatro fatias
            de tamanhos diferentes, nenhuma delas é «um quarto» da piza. É por isso que, nas visualizações interativas deste site, as pizas e as barras estão sempre divididas em partes do mesmo tamanho.
          </p>
          <p>
            Uma fração tem ainda dois outros significados que convém conhecer.
            Pode ser lida como uma <strong>divisão</strong>:{" "}
            <Math>3/4</Math> é o resultado de dividir 3 por 4, ou seja, 0,75.
            E pode funcionar como um <strong>operador</strong>: calcular «3/4
            de 20» é dividir 20 por 4 e multiplicar por 3, o que dá 15. O
            denominador nunca pode ser zero, porque não é possível dividir um
            todo em zero partes.
          </p>

          <p>
            Uma boa forma de consolidar esta ideia é imaginar as frações numa
            reta numérica. Entre o 0 e o 1 cabem todas as frações menores do
            que a unidade: a metade fica exatamente a meio, um quarto fica a
            meio caminho entre o zero e a metade, e três quartos ficam a meio
            caminho entre a metade e a unidade. Ver as frações como pontos de
            uma reta ajuda a perceber que são números como os outros, que se
            podem ordenar, somar e comparar, e não apenas «bocados de piza».
          </p>

          <h3>2. Tipos de frações</h3>
          <p>
            Comparar o numerador com o denominador permite classificar
            qualquer fração.
          </p>
          <ul>
            <li>
              <strong>Frações próprias:</strong> o numerador é menor do que o
              denominador, como <Math>2/5</Math> ou <Math>7/8</Math>.
              Representam sempre uma quantidade inferior à unidade.
            </li>
            <li>
              <strong>Frações impróprias:</strong> o numerador é maior do que
              o denominador, como <Math>7/4</Math> ou <Math>11/6</Math>.
              Representam mais do que uma unidade e podem escrever-se como
              numeral misto: <Math>7/4</Math> é o mesmo que 1 unidade e{" "}
              <Math>3/4</Math>, porque 7 a dividir por 4 dá 1 e sobram 3.
            </li>
            <li>
              <strong>Frações aparentes:</strong> o numerador é múltiplo do
              denominador, como <Math>8/4</Math> ou <Math>15/5</Math>. Parecem
              frações, mas representam números inteiros:{" "}
              <Math>8/4 = 2</Math> e <Math>15/5 = 3</Math>.
            </li>
            <li>
              <strong>Frações equivalentes:</strong> frações escritas com
              números diferentes que representam a mesma quantidade, como{" "}
              <Math>1/2</Math>, <Math>2/4</Math> e <Math>5/10</Math>.
            </li>
          </ul>
          <p>
            Obtêm-se frações equivalentes multiplicando ou dividindo o
            numerador e o denominador pelo mesmo número, diferente de zero.
            Quando se divide, está a <strong>simplificar</strong> a fração.
            Uma fração que já não pode ser simplificada diz-se{" "}
            <strong>irredutível</strong>. Para lá chegar de uma só vez,
            divide-se pelo máximo divisor comum: em <Math>12/18</Math>, o
            máximo divisor comum de 12 e 18 é 6, logo{" "}
            <Math>12/18 = 2/3</Math>.
          </p>

          <p>
            As frações equivalentes são também a chave para{" "}
            <strong>comparar frações</strong>. Se os denominadores forem
            iguais, é maior a que tiver maior numerador:{" "}
            <Math>5/7</Math> é maior do que <Math>3/7</Math>. Se forem
            diferentes, escrevem-se ambas com o mesmo denominador e comparam-se
            os numeradores. Para comparar <Math>2/3</Math> com{" "}
            <Math>3/4</Math>, passamos a <Math>8/12</Math> e{" "}
            <Math>9/12</Math>: a maior é <Math>3/4</Math>.
          </p>
          <p>
            Toda a fração pode ainda ser escrita como número decimal e como
            percentagem, bastando dividir o numerador pelo denominador:{" "}
            <Math>1/2 = 0,5 = 50%</Math>, <Math>1/4 = 0,25 = 25%</Math> e{" "}
            <Math>3/4 = 0,75 = 75%</Math>. Conhecer estas correspondências de
            cor poupa muito tempo no cálculo mental, sobretudo em descontos e
            em problemas com dinheiro.
          </p>

          <h3>3. As quatro operações, passo a passo</h3>
          <p>
            <strong>Adição e subtração com denominadores iguais.</strong> As
            partes têm o mesmo tamanho, por isso basta somar ou subtrair os
            numeradores e manter o denominador:{" "}
            <Math>2/7 + 3/7 = 5/7</Math> e <Math>5/9 − 1/9 = 4/9</Math>.
          </p>
          <p>
            <strong>Adição e subtração com denominadores diferentes.</strong>{" "}
            Não se podem juntar partes de tamanhos diferentes. Primeiro
            escrevem-se as frações com o mesmo denominador, usando o mínimo
            múltiplo comum (m.m.c.) dos denominadores.
          </p>
          <Example title="Calcular 2/3 + 1/4">
            <ol>
              <li>O m.m.c. de 3 e 4 é 12.</li>
              <li>
                <Math>2/3 = 8/12</Math> (multiplicámos os dois termos por 4) e{" "}
                <Math>1/4 = 3/12</Math> (multiplicámos por 3).
              </li>
              <li>
                <Math>8/12 + 3/12 = 11/12</Math>.
              </li>
              <li>A fração 11/12 já é irredutível.</li>
            </ol>
          </Example>
          <p>
            <strong>Multiplicação.</strong> Multiplica-se numerador por
            numerador e denominador por denominador, sem necessidade de
            denominador comum: <Math>3/4 × 2/5 = 6/20 = 3/10</Math>. Sempre
            que possível, simplifique antes de multiplicar, para trabalhar com
            números mais pequenos.
          </p>
          <p>
            <strong>Divisão.</strong> Dividir por uma fração é multiplicar
            pela sua inversa. Mantém-se a primeira fração e inverte-se a
            segunda.
          </p>
          <Example title="Calcular 2/3 ÷ 4/5">
            <ol>
              <li>
                A inversa de <Math>4/5</Math> é <Math>5/4</Math>.
              </li>
              <li>
                <Math>2/3 × 5/4 = 10/12</Math>.
              </li>
              <li>
                Simplificamos, dividindo por 2: <Math>10/12 = 5/6</Math>.
              </li>
            </ol>
          </Example>
          <p>
            Quando aparecem numerais mistos, o caminho mais seguro é
            convertê-los primeiro em frações impróprias: 2 unidades e{" "}
            <Math>1/3</Math> passam a <Math>7/3</Math>, porque{" "}
            <Math>2 × 3 + 1 = 7</Math>.
          </p>

          <p>
            Para fazer o caminho inverso, divide-se o numerador pelo
            denominador: o quociente é a parte inteira e o resto é o novo
            numerador. Assim, dezassete quintos correspondem a três unidades e
            dois quintos, porque dezassete a dividir por cinco dá três e
            sobram dois. Apresentar o resultado como numeral misto torna-o
            mais fácil de interpretar em problemas concretos, como medidas de
            comprimento ou quantidades numa receita.
          </p>

          <h3>4. Dicas para evitar os erros mais comuns</h3>
          <ul>
            <li>
              <strong>Não some os denominadores.</strong>{" "}
              <Math>1/2 + 1/3</Math> não é <Math>2/5</Math>. Basta pensar que
              2/5 é menos do que metade, e não pode ser o resultado de somar
              algo a uma metade. O resultado correto é <Math>5/6</Math>.
            </li>
            <li>
              <strong>Denominador maior não significa fração maior.</strong>{" "}
              Com o mesmo numerador, quanto maior o denominador, menores são as
              partes: <Math>1/8</Math> é menor do que <Math>1/4</Math>.
            </li>
            <li>
              <strong>Na divisão, inverta apenas a segunda fração.</strong>{" "}
              Inverter a primeira, ou as duas, dá um resultado errado.
            </li>
            <li>
              <strong>Multiplique os dois termos.</strong> Ao procurar uma
              fração equivalente, o que se faz ao numerador tem de se fazer ao
              denominador.
            </li>
            <li>
              <strong>Não aplique o m.m.c. na multiplicação.</strong> O
              denominador comum só é necessário para somar e subtrair.
            </li>
            <li>
              <strong>Simplifique o resultado final</strong> e, se for uma
              fração aparente, escreva-o como número inteiro.
            </li>
          </ul>
          <Note>
            <strong>Verifique com uma estimativa.</strong> Antes de aceitar um
            resultado, pergunte se faz sentido: é mais ou menos do que metade?
            Mais ou menos do que uma unidade? Esta verificação simples deteta
            a maior parte dos enganos.
          </Note>

          <p>
            Outro hábito que evita muitos enganos é escrever todos os passos,
            mesmo os que parecem evidentes. Quem salta etapas para ganhar
            tempo acaba, quase sempre, por perder mais tempo à procura do
            erro. Um cálculo bem organizado, com uma igualdade por linha,
            permite rever o raciocínio e encontrar rapidamente o passo em que
            algo correu mal.
          </p>

          <h3>5. Exemplos resolvidos do dia a dia</h3>
          <Example title="Na cozinha — Uma receita leva 3/4 de chávena de farinha. Quanta farinha é precisa para fazer uma receita e meia?">
            <ol>
              <li>
                «Uma receita e meia» é <Math>3/2</Math> da receita.
              </li>
              <li>
                <Math>3/4 × 3/2 = 9/8</Math>.
              </li>
              <li>
                <Math>9/8</Math> é uma fração imprópria: 1 chávena e mais{" "}
                <Math>1/8</Math> de chávena.
              </li>
            </ol>
          </Example>
          <Example title="Nas compras — Um casaco custa 60 € e tem um desconto de 1/4 do preço. Quanto se paga?">
            <ol>
              <li>
                Desconto: <Math>1/4 de 60 = 60 ÷ 4 = 15 €</Math>.
              </li>
              <li>
                Preço final: <Math>60 − 15 = 45 €</Math>.
              </li>
              <li>
                Outra forma: paga-se <Math>3/4</Math> do preço, e{" "}
                <Math>3/4 de 60 = 45 €</Math>.
              </li>
            </ol>
          </Example>
          <Example title="No estudo — A Inês estudou 1/2 hora de Matemática e 1/3 de hora de Português. Quanto tempo estudou no total?">
            <ol>
              <li>O m.m.c. de 2 e 3 é 6.</li>
              <li>
                <Math>1/2 = 3/6</Math> e <Math>1/3 = 2/6</Math>.
              </li>
              <li>
                <Math>3/6 + 2/6 = 5/6</Math> de hora.
              </li>
              <li>
                Em minutos: <Math>5/6 de 60 = 50 minutos</Math>.
              </li>
            </ol>
          </Example>
          <Example title="Em viagem — Num percurso de 150 km já foram percorridos 2/5. Quantos quilómetros faltam?">
            <ol>
              <li>
                Percorrido: <Math>2/5 de 150 = 150 ÷ 5 × 2 = 60 km</Math>.
              </li>
              <li>
                Em falta: <Math>150 − 60 = 90 km</Math>.
              </li>
              <li>
                Confirmação: falta <Math>3/5</Math> do percurso, e{" "}
                <Math>3/5 de 150 = 90 km</Math>.
              </li>
            </ol>
          </Example>
          <p>
            Em todos estes casos o raciocínio é o mesmo: identificar o todo,
            perceber que parte dele está em causa e escolher a operação
            adequada. Com prática, este processo torna-se automático — é para
            isso que servem os exercícios, os quizzes e os flashcards deste
            site.
          </p>

          <h3>6. Como estudar frações com este site</h3>
          <p>
            Aprender matemática não é decorar regras: é compreender porque
            funcionam e depois praticar até se tornarem naturais. Sugerimos um
            percurso em quatro etapas, que pode repetir para cada tema.
          </p>
          <ol>
            <li>
              <strong>Ver.</strong> Comece pelas visualizações interativas.
              Altere o numerador e o denominador e observe o que acontece à
              parte pintada da piza ou da barra. Esta etapa é especialmente
              importante para as crianças, mas é útil em qualquer idade.
            </li>
            <li>
              <strong>Compreender.</strong> Leia o módulo de teoria
              correspondente, com calma, e refaça num caderno os exemplos
              resolvidos sem olhar para a solução.
            </li>
            <li>
              <strong>Praticar.</strong> Resolva os exercícios, começando pelo
              nível fácil. Quando errar, leia a explicação antes de avançar: é
              no erro que mais se aprende.
            </li>
            <li>
              <strong>Verificar.</strong> Faça o quiz do módulo e reveja os
              conceitos com os flashcards alguns dias depois, para garantir
              que a matéria ficou realmente consolidada.
            </li>
          </ol>
          <p>
            Sessões curtas e regulares, de quinze a vinte minutos por dia,
            dão melhores resultados do que uma longa sessão de estudo na
            véspera de um teste. O progresso fica guardado neste dispositivo,
            para que possa retomar onde ficou. Pais e professores podem usar
            os mesmos materiais para acompanhar os alunos, propondo um módulo
            de cada vez e pedindo-lhes que expliquem por palavras suas o que
            aprenderam.
          </p>

          <h3>7. Aprofunde cada tema nas páginas teóricas</h3>
          <p>
            Cada um dos temas deste guia tem uma página própria, com mais
            explicações e mais exemplos resolvidos.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            {theoryPages.map((page) => (
              <Link
                key={page.to}
                to={page.to}
                className="group rounded-2xl border bg-background p-5 card-hover"
              >
                <span className="font-display font-bold flex items-center gap-2 mb-1">
                  {page.title}
                  <ArrowRight className="w-4 h-4 text-primary transition-transform group-hover:translate-x-1" />
                </span>
                <span className="block text-sm text-muted-foreground">
                  {page.text}
                </span>
              </Link>
            ))}
          </div>
        </Section>
      </article>
    </div>
  </section>
);

export default HomeGuide;
