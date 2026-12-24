---
source: 21775d7423fd
title: Custos de entrega e validação de digest
facts:
  s3-redelivery: O CloudTrail tenta entregar novamente para um destino S3 mal configurado por 30 dias, e as tentativas de entrega estão sujeitas às cobranças padrão do CloudTrail.
  delivery-errors: GetTrailStatus informa erros do S3 em LatestDeliveryError e erros do CloudWatch Logs em LatestCloudWatchLogsDeliveryError; o campo do S3 não informa tempos limite de solicitação.
  free-copy: Uma cópia de eventos de gerenciamento contínuos entregue ao S3 por uma trilha é gratuita; cópias adicionais de eventos de gerenciamento, eventos de dados e eventos de atividade de rede são cobradas, e o armazenamento do S3 é faturado separadamente.
  integrity-purpose: A validação de integridade de arquivos de log do CloudTrail detecta modificação ou exclusão após a entrega.
  hash-algorithm: A validação de integridade do CloudTrail usa hashes SHA-256 para arquivos de log.
  digest-delivery: O CloudTrail entrega um arquivo digest a cada hora contendo referências e hashes dos arquivos de log entregues.
  digest-signature: O CloudTrail assina os digests usando SHA-256 com RSA e uma chave privada diferente para cada Região; a chave pública correspondente verifica a assinatura. Cada digest inclui a assinatura do digest anterior quando existe uma.
  cli-validation: O comando da CLI validate-logs verifica arquivos digest e arquivos de log referenciados quanto à modificação ou exclusão.
cards:
  cloudtrail-047:
    q: Uma trilha do AWS CloudTrail não consegue entregar a um destino S3 mal configurado. O que a equipe deve considerar enquanto corrige a entrega?
    a: O CloudTrail tenta realizar a entrega novamente, e as tentativas podem gerar cobranças padrão do CloudTrail. Restaure um destino S3 funcional para retomar a entrega.
  cloudtrail-052:
    q: Um design do AWS CloudTrail adiciona trilhas que duplicam eventos de gerenciamento já entregues ao S3. Qual relação de custo a equipe deve considerar?
    a: Cópias adicionais de eventos de gerenciamento geram cobranças. Uma cópia contínua entregue ao S3 é gratuita, e o armazenamento do S3 é faturado separadamente.
  cloudtrail-015:
    q: Auditores precisam detectar modificação ou exclusão de arquivos de log do AWS CloudTrail após a entrega. Qual recurso da trilha o design deve incluir?
    a: Habilite a validação de integridade de arquivos de log do CloudTrail. Ela detecta modificação ou exclusão de arquivos de log entregues.
---
A entrega de trilhas do CloudTrail envolve custos e comportamentos de falha a considerar. A validação de integridade de arquivos de log também ajuda auditores a detectar alterações ou exclusão após a entrega.

### Como funciona

1. Se um destino S3 estiver mal configurado, o CloudTrail tenta entregar novamente por 30 dias. As tentativas de entrega estão sujeitas às cobranças padrão do CloudTrail.
2. Verifique `GetTrailStatus` para erros de entrega. `LatestDeliveryError` informa erros do S3, exceto tempos limite de solicitação; `LatestCloudWatchLogsDeliveryError` informa erros do CloudWatch Logs.
3. Habilite a validação de integridade. O CloudTrail usa hashes SHA-256 para arquivos de log e entrega um digest a cada hora com referências e hashes dos logs entregues. Um hash é uma impressão digital de um arquivo.
4. O CloudTrail assina cada digest com SHA-256 e RSA usando uma chave privada específica da Região. A chave pública correspondente verifica a assinatura, e cada digest inclui a assinatura do digest anterior quando existe uma. Execute `validate-logs` para verificar arquivos digest e arquivos de log referenciados quanto à modificação ou exclusão.

### Dicas para a prova

- Se a questão mencionar que uma política de bucket impede a entrega, pense em 30 dias de novas tentativas, porque o CloudTrail tenta reentregar para um destino S3 mal configurado.
- Se a questão mencionar que trilhas de conta duplicam os eventos de gerenciamento de uma trilha da organização, pense em cobranças adicionais, porque apenas uma cópia de eventos de gerenciamento contínuos entregue ao S3 por uma trilha é gratuita.
- Se a questão mencionar detectar alterações em arquivos de log entregues, pense em validação de integridade e `validate-logs`, porque os digests assinados contêm referências e hashes dos logs.

### Para lembrar

- Cópias adicionais de eventos de gerenciamento, eventos de dados e eventos de atividade de rede são cobradas. O armazenamento do S3 é faturado separadamente.
- A entrega de digests ocorre a cada hora. Os hashes dos logs usam SHA-256; as assinaturas dos digests usam SHA-256 com RSA.

> **Pegadinha:** Uma cópia gratuita de eventos de gerenciamento não torna gratuita toda cópia de trilha. Cópias adicionais são cobradas, e o armazenamento do S3 é faturado separadamente.
