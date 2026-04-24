export const challenges = [
  {
    id: 1,
    title: "Soma de Dois Números",
    description: `Escreva uma função chamada <code>soma</code> que receba dois números como parâmetros e retorne a soma deles.
    
    Exemplo:
    soma(2, 3) deve retornar 5`,
    initialCode: `function soma(a, b) {\n  // Escreva seu código aqui\n  \n}`,
    tests: [
      { input: "soma(2, 3)", expected: 5 },
      { input: "soma(-1, 5)", expected: 4 },
      { input: "soma(0, 0)", expected: 0 },
    ],
  },
  {
    id: 2,
    title: "Inverter String",
    description: `Escreva uma função chamada <code>inverter</code> que receba uma string e retorne a mesma string invertida.
    
    Exemplo:
    inverter("codigo") deve retornar "ogidoc"`,
    initialCode: `function inverter(str) {\n  // Escreva seu código aqui\n  \n}`,
    tests: [
      { input: "inverter('codigo')", expected: "ogidoc" },
      { input: "inverter('a')", expected: "a" },
      { input: "inverter('')", expected: "" },
      { input: "inverter('ola mundo')", expected: "odnum alo" }
    ],
  },
  {
    id: 3,
    title: "Fatorial",
    description: `Escreva uma função chamada <code>fatorial</code> que receba um número inteiro não negativo e retorne o fatorial desse número.
    
    Exemplo:
    fatorial(5) deve retornar 120 (5 * 4 * 3 * 2 * 1)`,
    initialCode: `function fatorial(n) {\n  // Escreva seu código aqui\n  \n}`,
    tests: [
      { input: "fatorial(5)", expected: 120 },
      { input: "fatorial(0)", expected: 1 },
      { input: "fatorial(1)", expected: 1 },
      { input: "fatorial(4)", expected: 24 }
    ],
  },
  {
    id: 4,
    title: "Palíndromo",
    description: `Escreva uma função chamada <code>isPalindromo</code> que verifique se uma string fornecida é um palíndromo (lê-se igual de trás para frente, ignorando espaços e diferenças entre maiúsculas e minúsculas). Retorne <code>true</code> ou <code>false</code>.
    
    Exemplo:
    isPalindromo("Ovo") deve retornar true.`,
    initialCode: `function isPalindromo(str) {\n  // Escreva seu código aqui\n  \n}`,
    tests: [
      { input: "isPalindromo('Ovo')", expected: true },
      { input: "isPalindromo('radar')", expected: true },
      { input: "isPalindromo('javascript')", expected: false },
      { input: "isPalindromo('A cara rajada da jararaca')", expected: true } // Bonus if they handle spaces and cases!
    ],
  },
  {
    id: 5,
    title: "Fibonacci",
    description: `Escreva uma função chamada <code>fibonacci</code> que receba um número <code>n</code> e retorne o n-ésimo número da sequência de Fibonacci. A sequência começa com 0 e 1.
    
    Exemplo:
    fibonacci(0) = 0
    fibonacci(1) = 1
    fibonacci(5) = 5 (0, 1, 1, 2, 3, 5)`,
    initialCode: `function fibonacci(n) {\n  // Escreva seu código aqui\n  \n}`,
    tests: [
      { input: "fibonacci(0)", expected: 0 },
      { input: "fibonacci(1)", expected: 1 },
      { input: "fibonacci(5)", expected: 5 },
      { input: "fibonacci(10)", expected: 55 }
    ]
  },
  {
    id: 6,
    title: "Encontrar Pares (Two Sum)",
    description: `Escreva uma função chamada <code>twoSum</code> que receba um array de números e um valor alvo. A função deve retornar um array contendo os <strong>índices</strong> dos dois números que somados resultam no valor alvo.
    
    Exemplo:
    twoSum([2, 7, 11, 15], 9) deve retornar [0, 1]`,
    initialCode: `function twoSum(numeros, alvo) {\n  // Escreva seu código aqui\n  \n}`,
    tests: [
      { input: "twoSum([2, 7, 11, 15], 9)", expected: "0,1" },
      { input: "twoSum([3, 2, 4], 6)", expected: "1,2" },
      { input: "twoSum([3, 3], 6)", expected: "0,1" }
    ]
  },
  {
    id: 7,
    title: "Corrija o Bug: Multiplicação",
    description: `Um desenvolvedor júnior tentou criar uma função que multiplica três números, mas algo deu errado. O código está retornando resultados incorretos ou erro.
    
    <strong>Sua missão:</strong> Corrija o código para que a função retorne o produto de <code>a * b * c</code>.`,
    initialCode: `function multiplicar(a, b, c) {\n  // O que está errado aqui?\n  let resultado = a + b * c;\n  return resultado;\n}`,
    tests: [
      { input: "multiplicar(2, 3, 4)", expected: 24 },
      { input: "multiplicar(1, 1, 1)", expected: 1 },
      { input: "multiplicar(0, 5, 10)", expected: 0 },
      { input: "multiplicar(5, 5, 2)", expected: 50 }
    ]
  },
  {
    id: 8,
    title: "Corrija o Bug: Filtro de Pares",
    description: `A função abaixo deveria receber um array de números e retornar apenas os números pares. No entanto, ela está removendo os pares e deixando os ímpares!
    
    <strong>Sua missão:</strong> Altere a lógica para que apenas os números pares sejam retornados.`,
    initialCode: `function filtrarPares(numeros) {\n  return numeros.filter(num => num % 2 !== 0);\n}`,
    tests: [
      { input: "filtrarPares([1, 2, 3, 4, 5, 6])", expected: "2,4,6" },
      { input: "filtrarPares([10, 15, 20])", expected: "10,20" },
      { input: "filtrarPares([1, 3, 5])", expected: "" }
    ]
  },
  {
    id: 9,
    title: "Validar Parênteses",
    description: `Dada uma string contendo apenas os caracteres <code>'('</code>, <code>')'</code>, <code>'{'</code>, <code>'}'</code>, <code>'['</code> e <code>']'</code>, determine se a string de entrada é válida.
    
    A string é válida se:
    1. Os colchetes/parênteses abertos devem ser fechados pelo mesmo tipo.
    2. Devem ser fechados na ordem correta.
    
    Exemplo:
    isValid("()") retorna true
    isValid("()[]{}") retorna true
    isValid("(]") retorna false`,
    initialCode: `function isValid(s) {\n  // Escreva seu código aqui\n  \n}`,
    tests: [
      { input: "isValid('()')", expected: true },
      { input: "isValid('()[]{}')", expected: true },
      { input: "isValid('(]')", expected: false },
      { input: "isValid('([)]')", expected: false },
      { input: "isValid('{[]}')", expected: true }
    ]
  }
];
