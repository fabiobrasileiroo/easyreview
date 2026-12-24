---
source: 4e93ae8647e6
title: Flow Logs
facts:
  flow-filter: Os flow logs podem capturar tráfego aceito, tráfego rejeitado ou todo o tráfego.
  flow-action: ACCEPT significa tráfego aceito; REJECT pode indicar rejeição por grupo de segurança ou ACL, ou pacotes que chegam após o encerramento da conexão.
  flow-delayed: O VPC Flow Logs entrega os registros após a captura e o processamento, com entrega de melhor esforço que pode sofrer atrasos. A janela máxima de agregação tem padrão de dez minutos ou pode ser configurada para um minuto; interfaces de instâncias Nitro usam um minuto ou menos.
  flow-no-payload: O VPC Flow Logs não captura o conteúdo dos pacotes.
  flow-reply-reject: Uma solicitação aceita com resposta rejeitada pode revelar uma ACL de sub-rede stateless que permite apenas uma direção.
  contributor-insights: O CloudWatch Contributor Insights analisa dados de log, como flow logs no CloudWatch Logs, para mostrar os principais contribuidores (top-N), por exemplo, os hosts que enviam mais tráfego.
  athena-query: Flow logs publicados no S3 podem ser consultados com SQL no Amazon Athena para investigar padrões de tráfego e ameaças.
  cwl-insights-flow-query: O CloudWatch Logs Insights descobre automaticamente campos de flow log de VPC, como srcAddr, dstAddr, action e bytes, permitindo que consultas filtrem e agreguem por eles.
  flow-delivery-role: Publicar o VPC Flow Logs no CloudWatch Logs exige um perfil do IAM na conta do proprietário do flow log com permissão para publicar no grupo de logs e uma política de confiança que permita ao serviço de flow logs assumi-lo.
  flow-needs-traffic: Um novo flow log de VPC não exibe dados de fluxo até que a interface, sub-rede ou VPC monitorada tenha tráfego ativo.
  flow-fields: O layout padrão de registro do VPC Flow Logs usa os campos da versão 2 em uma ordem fixa, incluindo endereços e portas de origem e destino, protocolo, contagens de tráfego, timestamps, ação e status de registro.
  flow-custom-format: Ao criar um flow log de VPC com um formato de registro personalizado, você escolhe os campos a incluir e sua sequência.
  flow-fixed-config: As configurações de um flow log existente são fixas. Para usar outro perfil do IAM ou outro formato de registro, exclua o flow log e crie um novo.
  flow-original-address: Os campos pkt-srcaddr e pkt-dstaddr fornecem os endereços originais de um pacote, enquanto srcaddr e dstaddr podem mostrar uma interface intermediária, como a de um NAT gateway. Eles não fazem parte do formato padrão; portanto, escolha-os em um formato personalizado.
  ena-allowance-metrics: Pacotes enfileirados ou descartados porque uma instância ultrapassou seus limites de rede aparecem em métricas do driver ENA, como bw_in_allowance_exceeded e conntrack_allowance_exceeded.
cards:
  vpc-021:
    q: Uma equipe deseja inspecionar corpos de requisições HTTP em registros históricos do VPC Flow Logs. Ela consegue fazer isso?
    a: Não. O Flow Logs contém metadados de tráfego e não captura o conteúdo dos pacotes.
  vpc-053:
    q: Quais endereços IP geram mais tráfego rejeitado em uma VPC? O que fornece uma visualização rápida dos top-N a partir dos flow logs?
    a: Envie os flow logs para o CloudWatch Logs e use regras do Contributor Insights neles.
  vpc-064:
    q: Uma equipe de segurança deseja executar consultas SQL ad hoc em meses de VPC Flow Logs sem carregar um banco de dados. Qual arquitetura se encaixa?
    a: Publicar os flow logs no **S3** e consultá-los com o **Amazon Athena**.
  vpc-124:
    q: Como uma equipe pode agregar registros do VPC Flow Logs armazenados no CloudWatch Logs por IP de origem, IP de destino e janela de tempo?
    a: Execute uma consulta do **CloudWatch Logs Insights** no grupo de logs do flow log.
  vpc-151:
    q: O Amazon VPC Flow Logs não consegue publicar em um grupo do CloudWatch Logs. Quais requisitos do perfil do IAM a equipe deve verificar?
    a: Verifique se há um perfil na conta do proprietário do flow log com permissões de publicação de logs e uma política de confiança que permita ao serviço de flow logs assumi-lo.
  vpc-175:
    q: Por que um novo flow log do Amazon VPC pode não apresentar dados de fluxo para uma sub-rede ociosa?
    a: É necessário haver tráfego ativo no recurso monitorado antes que os dados de fluxo apareçam.
  vpc-190:
    q: Uma aplicação pode usar o Amazon VPC Flow Logs como sinal imediato de que uma requisição de rede falhou?
    a: Não. Os registros chegam após a captura e o processamento; a entrega pode sofrer atrasos.
  vpc-271:
    q: Um flow log de VPC foi criado com o perfil do IAM errado. Como atribuir outro perfil a ele?
    a: |-
      Exclua o flow log e crie um novo com o perfil correto.
      Um flow log existente não pode receber outro perfil. Se o perfil em si estiver certo e apenas suas permissões ou política de confiança estiverem erradas, corrija o perfil.
  vpc-272:
    q: Os registros do flow log de VPC para tráfego através de um NAT gateway mostram o endereço do gateway em vez do endereço da instância. O que mostra a origem real?
    a: |-
      Um flow log com formato personalizado que inclua `pkt-srcaddr` e `pkt-dstaddr`.
      Crie um novo flow log, pois o formato de um existente não pode ser alterado.
  vpc-273:
    q: Pacotes são descartados quando uma instância EC2 ultrapassa sua cota de rede. O VPC Flow Logs mostra a causa?
    a: |-
      Não. Os flow logs registram o tráfego IP, não os contadores do driver de rede.
      Consulte as métricas do ENA, como `bw_out_allowance_exceeded` ou `conntrack_allowance_exceeded`.
---
O VPC Flow Logs registra informações sobre o tráfego IP em interfaces de rede. Ele ajuda a investigar conexões permitidas e rejeitadas sem coletar o conteúdo dos pacotes. Uma interface de rede é o anexo de rede virtual pelo qual um recurso envia e recebe tráfego.

### Como funciona

1. Escolha o escopo de VPC, sub-rede ou interface de rede. Escolha tráfego aceito, tráfego rejeitado ou todo o tráfego.
2. Selecione CloudWatch Logs, S3 ou Data Firehose como destino. A coleta ocorre fora do caminho do tráfego.
3. Use o formato padrão fixo da versão 2 para endereços, portas, protocolo, contagens, horários, ação e status de registro. Escolha um formato personalizado na criação para selecionar os campos e sua ordem. Os metadados descrevem uma conexão; eles não contêm os dados da aplicação dentro dos pacotes.
4. Compare os registros de solicitação e resposta. Uma solicitação aceita seguida de uma resposta rejeitada pode indicar uma ACL de sub-rede sem regra de retorno. Use o CloudWatch Logs Insights para consultar e agregar flow logs por origem, destino e horário.

| Valor do campo | Significado |
|---|---|
| `ACCEPT` | O tráfego foi aceito |
| `REJECT` | Tráfego rejeitado, inclusive por grupo ou ACL, ou após encerramento da conexão |

Para entrega ao CloudWatch Logs, forneça um perfil do IAM na conta do proprietário do flow log com permissões de publicação e uma política de confiança que permita ao serviço de flow logs assumi-lo. A falta de permissões de entrega pode impedir a publicação.

### Dicas para a prova

- Se a questão mencionar que um novo flow log está vazio para uma sub-rede ociosa, pense em gerar tráfego, pois dados de fluxo exigem tráfego ativo no recurso monitorado.
- Se a questão mencionar diagnosticar conexões de rede aceitas versus rejeitadas, pense em Flow Logs, pois eles registram metadados de fluxo e ações.
- Se a questão mencionar ler um corpo HTTP, pense que o conteúdo dos pacotes não está disponível no Flow Logs, pois os registros contêm apenas metadados.
- Se a questão mencionar consultar e agrupar flow logs do CloudWatch por origem, destino e horário, pense no CloudWatch Logs Insights, pois ele agrega campos de flow log.

### Para lembrar

- A janela máxima de captura tem padrão de dez minutos; um minuto é opcional. Interfaces de instâncias Nitro usam um minuto ou menos. O processamento e a entrega ocorrem após a captura.
- O formato de registro padrão tem ordem fixa de campos; um formato personalizado escolhe tanto os campos quanto a ordem.
- A coleta e a publicação podem levar vários minutos; não se trata de um fluxo em tempo real.
- O perfil e o formato de registro de um flow log são fixos após a criação: exclua e crie novamente.

> **Pegadinha:** `REJECT` isoladamente não identifica uma regra de segurança específica nem prova que uma ACL causou a rejeição. Examine ambas as direções e os controles aplicáveis.
