# Sistema de Avaliação de Atletas - Ginástica Artística

Uma aplicação JavaScript para calcular e exibir as médias das notas de atletas em competições de ginástica artística.

## 📋 Descrição

Este sistema processa as avaliações de atletas em uma competição de ginástica artística, onde cada atleta recebe 5 notas de jurados diferentes. O cálculo da média é feito desconsiderando a maior e menor nota, utilizando apenas as 3 notas intermediárias.

## 🏆 Critérios de Avaliação

Os jurados avaliam os seguintes critérios:
- Tempo de duração da apresentação
- Originalidade da coreografia
- Postura do atleta
- Dificuldade das acrobacias
- Sincronismo

## 📊 Regras de Pontuação

- Cada jurado atribui uma nota de 1 a 10
- A média é calculada com base nas 3 notas do meio
- A maior e menor nota são desconsideradas

## 🚀 Como Executar

1. Certifique-se de ter o Node.js instalado
2. Execute o arquivo principal:
   ```bash
   node notas-atletas.js
   ```

## 📈 Exemplo de Saída

```
Atleta: Cesar Abascal
Notas Obtidas: 10,9.34,8.42,10,7.88
Média Válida: 9.253333333333334

Atleta: Fernando Puntel
Notas Obtidas: 8,10,10,7,9.33
Média Válida: 9.11

Atleta: Daiane Jelinsky
Notas Obtidas: 7,10,9.5,9.5,8
Média Válida: 9

Atleta: Bruno Castro
Notas Obtidas: 10,10,10,9,9.5
Média Válida: 9.833333333333334
```

## 🔧 Funcionalidades

- **calcularMediaValida()**: Calcula a média desconsiderando maior e menor nota
- **processarNotasAtletas()**: Processa e exibe os resultados de todos os atletas

## 📝 Estrutura do Código

O projeto utiliza:
- Array de objetos para armazenar dados dos atletas
- Métodos JavaScript como `map()`, `sort()`, `slice()` e `for()`
- Laços `for` para iteração
- Template literals para formatação de saída

## 🏅 Atletas de Exemplo

O sistema vem com dados pré-configurados de 4 atletas:
- Cesar Abascal
- Fernando Puntel
- Daiane Jelinsky
- Bruno Castro