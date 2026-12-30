//Projeto Megasena

//Crie uma função que espere um argumento e esse numero precisa ser de 6 a 9, caso seja menor que 6 ou maior que 9, retorne array vazio e aviso no console não é possivel utilzar esse numero.

//Dentro da função pegue o numero recebido como argumento e gere um array com numeros aleatórios de 01 - 60, sem repetir nenhum numero, e retorne esse array.

//Retorna um array com os números gerados.


//primeiro crie função que recebe um argumento e verifica se é válido

function gerarNumerosMegaSena(numero) {
    // função gerarNumerosMegaSena (numero) = argumento numero recebido
    //verifica se o número é menor que 6 ou maior que 9
    if (numero < 6 || numero > 9) {
        //se for menor que 6 ou maior que 9, retorna array vazio e aviso no console
        console.log("Não é possível utilizar esse número. O número precisa ser entre 6 e 9.");
        //mostra no console o aviso e retorna array vazio
        return [];
    }
    //se o número for válido, gera os números aleatórios
    else if (numero >= 6 && numero <= 9) {
        const numeros = [];//array vazio para armazenar os números gerados
        const numerosSet = new Set(numeros); //set para armazenar os números gerados sem repetição

        //gera números aleatórios de 1 a 60 até que o set tenha o tamanho do número recebido como argumento
        while (numerosSet.size < numero) {
            const numeroAleatorio = Math.floor(Math.random() * 60) + 1;
            numerosSet.add(numeroAleatorio);
        }
        //retorna o set convertido em array
        return Array.from(numerosSet);
    }

}

//testes
console.log(gerarNumerosMegaSena(6)); // Teste com número válido
console.log("============================");

console.log(gerarNumerosMegaSena(9)); // Teste com número válido
console.log("============================");

console.log(gerarNumerosMegaSena(5)); // Teste com número inválido
console.log("============================");



//Correção conforme sugestão do professor

function gerarNumerosMega(qtdnumeros) {
    //criar função gerarNumerosMega que recebe um argumento (qtdnumeros)
    if (qtdnumeros < 6 || qtdnumeros > 9){
        //verifica se o número é menor que 6 ou maior que 9
        console.log("Apenas numeros de 6 a 9)");
        return [];
        //se for menor que 6 ou maior que 9, retorna array vazio e aviso no console
    }

    const numeros = [];
    //cria array vazio para armazenar os números gerados

    while(numeros.length < qtdnumeros){
        //enquanto o tamanho do array for menor que o número recebido como argumento, gera números aleatórios de 1 a 60
        const numeroAleatorio = Math.floor(Math.random() * 60) + 1;

        if (!numeros.includes(numeroAleatorio)){
            //verifica se o número gerado já está no array, se não estiver, adiciona ao array
           numeros.push(numeroAleatorio);
           //adiciona o número gerado ao array
        }
    }

    return numeros;
    //retorna o array com os números gerados
}

const numeroSorteado = gerarNumerosMega(6);
//chama a função gerarNumerosMega com o argumento 6 e armazena o resultado na constante numeroSorteado
console.log(numeroSorteado);
//mostra no console o array com os números gerados