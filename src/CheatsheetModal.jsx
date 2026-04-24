import React from 'react';
import { X, BookOpen } from 'lucide-react';
import './CheatsheetModal.css';

export function CheatsheetModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BookOpen size={20} color="var(--accent-primary)" />
            <h2>Guia Rápido de JavaScript</h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Fechar">
            <X size={20} />
          </button>
        </div>
        
        <div className="modal-body">
          <section className="cheatsheet-section">
            <h3>Estruturas de Repetição (Loop)</h3>
            <p>Use o <code>for</code> para repetir uma ação várias vezes.</p>
            <pre><code>{`for (let i = 0; i < 5; i++) {
  // Isso vai rodar 5 vezes, com i indo de 0 a 4
  console.log(i);
}`}</code></pre>
          </section>

          <section className="cheatsheet-section">
            <h3>Tamanho de um Array</h3>
            <p>Para saber quantos itens existem em uma lista (array), use a propriedade <code>length</code>.</p>
            <pre><code>{`let numeros = [10, 20, 30];
let tamanho = numeros.length; // tamanho será 3`}</code></pre>
          </section>

          <section className="cheatsheet-section">
            <h3>Tamanho e Partes de uma String</h3>
            <p>Você pode pegar o tamanho de uma string ou um pedaço dela usando <code>length</code> e <code>substring</code> ou <code>slice</code>.</p>
            <pre><code>{`let texto = "JavaScript";
let tamanho = texto.length; // 10

// slice(inicio, fim)
let parte = texto.slice(0, 4); // "Java"`}</code></pre>
          </section>
          
          <section className="cheatsheet-section">
            <h3>Retornando Múltiplos Valores</h3>
            <p>Uma função só pode retornar uma coisa de cada vez. Mas essa "coisa" pode ser um Array (lista) com vários valores!</p>
            <pre><code>{`function calcular(a, b) {
  let soma = a + b;
  let subtracao = a - b;
  return [soma, subtracao]; // Retorna uma lista com os dois valores
}

// Como usar:
let resultados = calcular(10, 5);
// resultados[0] é 15, resultados[1] é 5`}</code></pre>
          </section>

          <section className="cheatsheet-section">
            <h3>Métodos Úteis de Array</h3>
            <p>Para adicionar elementos no final de um array use <code>push()</code>.</p>
            <pre><code>{`let lista = [1, 2];
lista.push(3); // A lista agora é [1, 2, 3]`}</code></pre>
          </section>

          <section className="cheatsheet-section">
            <h3>Condicionais (If / Else)</h3>
            <p>Use o <code>if</code> para executar código apenas se uma condição for verdadeira.</p>
            <pre><code>{`let idade = 18;
if (idade >= 18) {
  return "Maior de idade";
} else {
  return "Menor de idade";
}`}</code></pre>
          </section>
        </div>
      </div>
    </div>
  );
}
