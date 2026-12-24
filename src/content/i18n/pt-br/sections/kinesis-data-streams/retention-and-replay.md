---
source: e8b83b62712b
title: Retenção e replay
facts:
  replay-retention: A retenção do Kinesis Data Streams tem padrão e mínimo de 24 horas e pode ser aumentada até 8760 horas ou 365 dias.
  replay-cost: A retenção no Kinesis além de 24 horas gera cobranças adicionais.
  replay-immutable: Após um registro ser gravado no Kinesis Data Streams, seu conteúdo e sua ordem no stream não podem ser modificados.
  replay-independent: Múltiplas aplicações podem consumir o mesmo stream do Kinesis de forma independente e simultânea.
  replay-trim: TRIM_HORIZON começa no registro mais antigo ainda retido no shard.
  replay-latest: LATEST começa logo após o registro mais recente do shard e lê os registros recém-chegados.
  replay-time: AT_TIMESTAMP começa a partir de um timestamp especificado; um timestamp anterior aos dados retidos começa no registro retido mais antigo.
  replay-decrease: Reduzir a retenção torna os registros mais antigos que o novo período de retenção inacessíveis quase imediatamente.
  replay-recover: A retenção deve dar tempo para que os consumidores se recuperem de bugs de processamento ou indisponibilidades downstream antes que os registros expirem.
cards:
  kinesis-data-streams-004:
    q: Quais são os períodos de retenção padrão, mínimo e máximo do Kinesis Data Streams?
    a: "Padrão e mínimo: 24 horas. Máximo: 8760 horas, ou 365 dias. A retenção além de 24 horas gera cobranças adicionais."
  kinesis-data-streams-013:
    q: Uma equipe corrige um bug em um consumidor do Kinesis e precisa reprocessar todos os registros ainda retidos. Qual tipo de iterador ela deve solicitar?
    a: TRIM_HORIZON. Ele começa no registro mais antigo ainda retido em cada shard. LATEST lê novas chegadas em vez do histórico retido.
  kinesis-data-streams-014:
    q: Um consumidor do Kinesis deve ignorar o histórico retido e processar apenas registros recém-chegados. Qual tipo de iterador se adequa?
    a: LATEST. Ele começa logo após o registro mais recente. Use AT_TIMESTAMP ou TRIM_HORIZON quando o histórico retido precisar ser lido.
  kinesis-data-streams-015:
    q: Uma equipe reduz a retenção do Kinesis enquanto um consumidor está muito atrasado. O que acontece com os registros mais antigos que a nova janela?
    a: Eles se tornam inacessíveis quase imediatamente. Dimensione a retenção para a recuperação antes de reduzi-la.
  kinesis-data-streams-016:
    q: Um consumidor do Kinesis Data Streams pode editar um registro armazenado para corrigir um payload antes de fazer o replay?
    a: Não. O conteúdo e a ordem dos registros gravados são imutáveis. O replay relê os registros retidos; o consumidor deve tratar os dados originais.
---
Retenção é o tempo que o Kinesis mantém um registro disponível após a gravação. Replay significa ler registros retidos novamente a partir de uma posição anterior. Aplicações consumidoras separadas podem ler o mesmo stream de forma independente sem alterar os registros armazenados.

### Como funciona

1. Escolha uma retenção longa o suficiente para que um consumidor se recupere de bugs ou de uma indisponibilidade downstream. O padrão e o mínimo são 24 horas; o máximo é 365 dias.
2. Tenha em mente que um registro armazenado é imutável: seus bytes e sua ordem não podem ser alterados após a gravação.
3. Selecione uma posição inicial para cada shard com um tipo de iterador.
4. Faça o replay enquanto os dados necessários estiverem retidos. Reduzir a retenção pode tornar registros mais antigos inacessíveis quase imediatamente.

| Tipo de iterador | Ponto inicial |
|---|---|
| `TRIM_HORIZON` | Registro retido mais antigo |
| `LATEST` | Logo após o registro mais recente |
| `AT_TIMESTAMP` | Horário especificado, limitado aos dados retidos |

### Dicas para a prova

- Se a questão mencionar para reprocessar tudo o que ainda está disponível após a correção de um bug, pense em `TRIM_HORIZON`, porque ele começa no registro retido mais antigo.
- Se a questão mencionar para processar apenas eventos que chegarem após o início do leitor, pense em `LATEST`, porque ele pula o histórico retido.
- Se a questão mencionar para se recuperar de uma indisponibilidade maior que a janela padrão, pense em uma retenção maior antes que os registros expirem, porque os consumidores só conseguem se recuperar enquanto os dados permanecem acessíveis.

### Para lembrar

- Retenção do Kinesis: 24 horas por padrão e no mínimo; 8760 horas ou 365 dias no máximo.
- Retenção além de 24 horas tem custo extra.
- `AT_TIMESTAMP` anterior ao limite de retenção começa no registro retido mais antigo.

> **Pegadinha:** Reduzir a retenção pode remover o acesso aos dados imediatamente. Uma posição de replay posterior não consegue recuperar registros que já estão fora da janela de retenção.
