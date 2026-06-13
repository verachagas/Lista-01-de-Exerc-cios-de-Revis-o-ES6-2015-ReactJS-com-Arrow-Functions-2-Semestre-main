const resultado =
  document.getElementById("resultado");

const exibir = (titulo, conteudo) => {
  resultado.innerHTML += `
    <div class="card">
      <h2>${titulo}</h2>
      <p>${conteudo}</p>
    </div>
  `;
};

const dobro = n => n * 2;

exibir(
  "Exercício 1 - Dobro",
  dobro(5)
);

const saudacao = () => "Olá, Estudantes!";

exibir(
  "Exercício 2 - Saudação",
  saudacao()
);

const soma = (a, b) => a + b;

exibir(
  "Exercício 3 - Soma",
  soma(10, 5)
);

const verificarPar =
  numero => numero % 2 === 0;

exibir(
  "Exercício 4 - Par",
  verificarPar(8)
);

const quadrado =
  numero => numero ** 2;

exibir(
  "Exercício 5 - Quadrado",
  quadrado(7)
);


const maioridade =
  idade =>
    idade >= 18
      ? "Maior de idade"
      : "Menor de idade";

exibir(
  "Exercício 6 - Maioridade",
  maioridade(27)
);

const converterParaReal =
  dolar => dolar * 5;

exibir(
  "Exercício 7 - Conversão",
  `R$ ${converterParaReal(100)}`
);

const apresentar =
  (nome, idade) =>
    `Olá, meu nome é ${nome} e tenho ${idade} anos`;

exibir(
  "Exercício 8 - Template String",
  apresentar("Vera", 47)
);

const multiplicarPor10 =
  valor => valor * 10;

exibir(
  "Exercício 9 - Multiplicar por 10",
  multiplicarPor10(15)
);

const comprimentoString =
  texto => texto.length;

exibir(
  "Exercício 10 - Comprimento",
  comprimentoString("JavaScript")
);