import alunoNotas from "./alunoDados.js";

const notas = alunoNotas()

let alunoMedia = () => {

    const mediaAluno = ((nota.nota1 + notas.nota2 + notas.nota3)/3).toFixed(2)

    switch (alunoMedia > 0){

        case (mediaAluno >= 9):
            console.log(`Aluno ${notas.nomeAluno} com média ${mediaAluno} - conceito A`)
            break;  
        
        case (mediaAluno >= 8 && mediaAluno < 9):
            console.log(`Aluno ${notas.nomeAluno} com média ${mediaAluno} - conceito B`)
            break;

        case (mediaAluno >= 7 && mediaAluno < 8):
            console.log(`Aluno ${notas.nomeAluno} com média ${mediaAluno} - conceito C`)
            break

        default:
            console.log(`Aluno ${notas.nomeAluno} com média ${mediaAluno} - conceito D`)
            break


    }
}

export default alunoMedia