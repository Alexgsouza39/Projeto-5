# Desafio Mega-Sena

Exercício em JavaScript que gera combinações aleatórias para a Mega-Sena. A quantidade solicitada deve estar entre 6 e 9; os números gerados ficam entre 1 e 60 e não se repetem dentro da combinação.

> Este projeto é um exercício de programação. Os números são aleatórios e não aumentam as chances de ganhar.

## Requisitos

- Um navegador moderno, ou Node.js para executar o script pelo terminal.
- Não é necessário instalar dependências.

## Como executar

### No navegador

Abra `index.html` em um navegador e consulte o console do desenvolvedor para ver as combinações geradas.

### Com Node.js

Na pasta do projeto, execute:

```bash
node script.js
```

O arquivo contém exemplos que imprimem combinações com 6 e 9 números e um caso inválido no console.

## Funções disponíveis

O arquivo `script.js` contém duas versões do gerador:

- `gerarNumerosMegaSena(numero)`: usa um `Set` para evitar números repetidos.
- `gerarNumerosMega(qtdnumeros)`: verifica se cada número aleatório já está no array antes de adicioná-lo.

As duas funções retornam um array de números entre 1 e 60. Para quantidades fora do intervalo de 6 a 9, exibem uma mensagem no console e retornam um array vazio.

Exemplo:

```javascript
const combinacao = gerarNumerosMega(6);
console.log(combinacao);
```

## Estrutura

- `index.html`: página mínima que carrega o script.
- `script.js`: implementações e exemplos de uso no console.

## Testes

Não há testes automatizados configurados. Os exemplos no final de `script.js` demonstram chamadas válidas e inválidas.
