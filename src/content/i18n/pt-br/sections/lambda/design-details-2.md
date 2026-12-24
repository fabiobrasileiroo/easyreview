---
source: 7341f30890e6
title: Execuções duráveis e opções de execução
facts:
  durable-execution: As execuções duráveis do Lambda podem rodar por até um ano, usando checkpoints e reexecução para recuperar o progresso.
  durable-replay: Na reexecução, operações concluídas com checkpoint usam os resultados armazenados em vez de executar novamente; esperas suspendem a execução sem cobranças de computação.
  managed-instances: O Lambda Managed Instances executa funções do Lambda em instâncias EC2 definidas por um provedor de capacidade com configuração de VPC, usa opções de preço do EC2 como Savings Plans e Reserved Instances e permite que um ambiente de execução processe várias invocações ao mesmo tempo.
  function-url-public-network: As URLs de função do Lambda exigem um caminho de acesso público à internet e não oferecem suporte ao AWS PrivateLink.
cards:
  lambda-054:
    q: Um fluxo de trabalho do Lambda precisa aguardar aprovação humana por dias e recuperar o progresso após interrupções. Qual recurso do Lambda se encaixa?
    a: Use uma função durável com etapas com checkpoint e esperas. Uma execução durável pode durar até um ano; a reexecução usa os resultados armazenados para os checkpoints concluídos.
  lambda-074:
    q: Uma carga de trabalho estável e de alto volume no AWS Lambda deve usar EC2 Savings Plans e tipos de instância especializados sem gerenciar servidores. Qual opção do Lambda se encaixa e como sua concorrência difere?
    a: Lambda Managed Instances. As funções executam em instâncias EC2 de um provedor de capacidade, e um ambiente de execução pode processar várias invocações ao mesmo tempo.
  lambda-093:
    q: Uma aplicação deve chamar o AWS Lambda por meio de um endpoint de rede privada sem caminho público de internet. Ela pode usar uma URL de função do Lambda?
    a: Não. URLs de função são endpoints públicos de internet e não oferecem suporte ao AWS PrivateLink.
---
As execuções duráveis do Lambda salvam o progresso para reexecução, enquanto o Lambda Managed Instances executa funções em capacidade EC2. As URLs de função têm um caminho de rede pública, portanto não fornecem conectividade privada por meio do AWS PrivateLink.

### Como funciona

1. Uma execução durável pode rodar por até um ano e usa checkpoints para salvar o progresso.
2. Durante a reexecução, operações concluídas com checkpoint usam seus resultados armazenados em vez de executar novamente. Esperas suspendem a execução sem cobranças de computação.
3. O Lambda Managed Instances executa funções em instâncias EC2 definidas por um provedor de capacidade com configuração de VPC. Um ambiente de execução pode processar várias invocações ao mesmo tempo.
4. O Managed Instances usa opções de preço do EC2, como Savings Plans e Reserved Instances.
5. Uma URL de função do Lambda exige um caminho de acesso público à internet e não oferece suporte ao AWS PrivateLink.

### Dicas para a prova

- Se uma execução do Lambda precisar recuperar o progresso, pense em execução durável, pois ela usa checkpoints e reexecução.
- Se uma reexecução atingir uma operação concluída com checkpoint, pense em resultado armazenado, pois o Lambda não executa essa operação novamente.
- Se uma carga de trabalho do Lambda precisar de opções de preço do EC2 e várias invocações por ambiente de execução, pense em Lambda Managed Instances, pois ele executa em instâncias EC2 de um provedor de capacidade.
- Se um endpoint do Lambda precisar ser acessível apenas por uma rede privada, não escolha uma URL de função, pois ela exige um caminho de acesso público à internet e não oferece suporte ao AWS PrivateLink.

### Para lembrar

- Execuções duráveis podem rodar por até um ano.
- Operações concluídas com checkpoint reutilizam resultados armazenados na reexecução; esperas suspendem a execução sem cobranças de computação.
- O Managed Instances usa instâncias EC2 de um provedor de capacidade, oferece suporte a opções de preço do EC2 e permite várias invocações em um único ambiente de execução.
- URLs de função exigem um caminho de acesso público à internet e não oferecem suporte ao AWS PrivateLink.

> **Pegadinha:** Uma URL de função do Lambda não é um endpoint de rede privada. Ela exige um caminho de acesso público à internet e não oferece suporte ao AWS PrivateLink.
