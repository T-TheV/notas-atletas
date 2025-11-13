// Dados dos atletas
let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];

function calcularMediaValida(notas) {
    let notasOrdenadas = notas.map(nota => nota).sort((a, b) => a - b);    
    let notasComputadas = notasOrdenadas.slice(1, 4);
    
    let soma = 0;
    notasComputadas.forEach(function(nota) {
        soma += nota;
    });
    
    return soma / notasComputadas.length;
}

function processarNotasAtletas(Atletas) {

    for (let i = 0; i < Atletas.length; i++) {
        let atleta = Atletas[i];
        

        let mediaValida = calcularMediaValida(atleta.notas);
        console.log(`Atleta: ${atleta.nome}`);
        console.log(`Notas Obtidas: ${atleta.notas.join(',')}`);
        console.log(`Média Válida: ${mediaValida}`);
        if (i < Atletas.length - 1) {
            console.log('');
        }
    }
}

// Executa a função principal
processarNotasAtletas(atletas);