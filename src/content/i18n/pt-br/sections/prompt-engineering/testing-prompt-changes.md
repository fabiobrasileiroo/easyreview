---
source: e62bec94f6ab
title: Testando alterações de prompt
facts:
  one-change: Em um experimento de IA generativa, o conjunto de dados de avaliação, o modelo, as configurações e a versão do prompt são controlados; alterar qualquer um deles inicia um novo experimento.
  sensitivity: Pequenas alterações no prompt podem afetar fortemente a qualidade e a consistência da saída.
  repeat-runs: As respostas de um LLM variam entre execuções; portanto, são necessárias várias execuções para estabelecer uma linha de base significativa.
  representative-set: Um conjunto de dados de avaliação deve ser diverso e representar como a aplicação é realmente usada.
  versions: Os prompts devem ser versionados, com cada versão vinculada aos seus resultados de avaliação, para que as alterações possam ser rastreadas e revertidas.
  baseline: Ao comparar prompts, mantenha a linha de base inalterada e execute ambas as variantes na mesma entrada, para que qualquer diferença na saída venha da alteração.
  hold-out: Um conjunto hold-out de prompts, usado apenas para verificar a versão final, mostra se as alterações de prompt também funcionam em entradas nunca vistas.
cards:
  prompt-engineering-016:
    q: Uma equipe reescreve as instruções, adiciona exemplos e troca o modelo ao mesmo tempo, e os resultados melhoram. O que ela pode concluir?
    a: Apenas que a combinação ajudou. Para saber o que causou o ganho, altere um elemento por teste e mantenha o restante fixo.
  prompt-engineering-017:
    q: Duas versões de um prompt foram testadas em perguntas diferentes de clientes. A comparação é justa?
    a: Não. Execute ambas as versões no mesmo conjunto de testes e avalie-as com os mesmos critérios.
  prompt-engineering-018:
    q: Um novo prompt dá uma resposta melhor em um teste rápido. Isso é evidência suficiente para liberá-lo?
    a: Não. As respostas variam entre execuções. Teste várias vezes em um conjunto de entradas que represente o uso real.
  prompt-engineering-019:
    q: Um prompt foi alterado para soar mais amigável e pode ter perdido um aviso obrigatório. O que o teste deveria ter verificado?
    a: Todos os comportamentos obrigatórios, não apenas o tom. Uma pequena alteração de prompt pode afetar o restante da saída.
  prompt-engineering-020:
    q: Uma nova versão de prompt tem desempenho pior em produção do que a anterior. O que torna possível um retorno rápido?
    a: Versões de prompt armazenadas, cada uma vinculada aos seus resultados de avaliação. A equipe pode reverter para uma versão que sabe que funciona.
  prompt-engineering-021:
    q: Por que guardar alguns prompts de teste separados enquanto se aprimora um prompt?
    a: Eles mostram se a versão final também funciona em entradas para as quais não foi ajustada.
---
Uma alteração de prompt é um experimento. Sem uma comparação justa, ninguém consegue dizer se a nova versão é melhor nem por quê. Uma linha de base é a versão atual com a qual toda alteração é comparada.

### Como funciona

1. Crie um pequeno conjunto de testes que represente o uso real, com entradas comuns e difíceis.
2. Defina os critérios, como precisão, formato, tom e declarações obrigatórias.
3. Execute o prompt atual para obter a linha de base.
4. Altere um elemento, como a tarefa, o contexto ou os exemplos.
5. Execute a nova versão no mesmo conjunto de testes, várias vezes, e compare cada critério.
6. Armazene a versão com seus resultados e então decida se a mantém ou volta atrás.

| Manter igual | Alterar |
|---|---|
| Entradas de teste | Um elemento do prompt por teste |
| Modelo e configurações | |
| Critérios de pontuação | |

### Dicas para a prova

- Se a questão mencionar que várias alterações foram feitas juntas, pense em uma alteração por vez, pois o efeito não pode ser atribuído a uma causa.
- Se a questão mencionar que versões foram testadas em entradas diferentes, pense em um conjunto de testes fixo, pois as entradas podem explicar a diferença.
- Se a questão mencionar que um prompt melhorou no tom, pense em verificar todos os comportamentos obrigatórios, pois um ganho pode esconder uma perda.

### Para lembrar

- Mesmas entradas, mesmos critérios, uma alteração.
- Teste com exemplos que representem o uso real.
- Guarde as versões com seus resultados.

> **Pegadinha:** Uma resposta impressionante não é prova. A saída de IA generativa varia; portanto, avalie um prompt em todo um conjunto de testes.
