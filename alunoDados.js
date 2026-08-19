import readline, { question } from "readline-sync"

function alunoNotas(){

    let nomeAluno = readline.question("Digite os nomes: ")

    let nota1= readline.questionFloat("Digite a primeira nota: ")
    let nota2= readline.questionFloat("Digite a segunda nota: ")
    let nota3= readline.questionFloat("Digite a terceira nota: ")

    return {nomeAluno, nota1, nota2, nota3}

}

export default alunoNotas