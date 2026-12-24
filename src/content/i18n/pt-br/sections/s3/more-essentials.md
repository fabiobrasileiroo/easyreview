---
source: 1fb6fa2005ca
title: Custos, transferências e MFA Delete no S3
facts:
  request-pricing: As cobranças por requisições no S3 dependem do tipo de requisição e da classe de armazenamento, incluindo requisições GET e COPY.
  mfa-delete: O S3 MFA Delete exige autenticação adicional para excluir permanentemente uma versão de objeto ou alterar o estado de versionamento do bucket.
  internet-transfer: A transferência de dados da internet para o S3 é gratuita; a transferência de saída para a internet está sujeita a cobrança e às franquias aplicáveis.
  acceleration-download: O S3 Transfer Acceleration oferece suporte a requisições GET e PUT de objetos por meio de seu endpoint de aceleração.
  event-notification-cost: As S3 Event Notifications não têm cobrança adicional de notificação pelo S3; os serviços de destino podem gerar cobranças.
cards:
  s3-213:
    q: Uma empresa estima os custos do Amazon S3. Ela deve orçar requisições além do armazenamento?
    a: Sim. O Amazon S3 cobra por requisições, com preços que dependem do tipo de requisição e da classe de armazenamento.
  s3-215:
    q: Quais operações do Amazon S3 exigem MFA quando o MFA Delete está habilitado?
    a: Exclusão permanente de versão e alterações no estado de versionamento do bucket.
  s3-221:
    q: Como o Amazon S3 precifica a transferência de dados pela internet em cada direção?
    a: A transferência de entrada pela internet é gratuita; a transferência de saída está sujeita a cobrança e às franquias aplicáveis.
  s3-234:
    q: Uma aplicação transfere objetos de e para o Amazon S3. Qual recurso fornece um endpoint de aceleração para essas transferências?
    a: Amazon S3 Transfer Acceleration. Seu endpoint oferece suporte a uploads e downloads de objetos.
  s3-235:
    q: Uma empresa estima o custo de um fluxo de trabalho orientado a eventos do Amazon S3. Quais serviços podem adicionar cobranças quando o S3 envia Event Notifications?
    a: Os serviços de destino podem adicionar cobranças. As S3 Event Notifications não têm cobrança adicional de notificação pelo S3.
---
O Amazon S3 oferece opções para transferir objetos e adicionar autenticação a operações sensíveis de versionamento. Entender as cobranças de requisição, transferência e notificação ajuda a estimar custos.

### Como funciona

1. As cobranças de requisições GET e COPY dependem do tipo de requisição e da classe de armazenamento.
2. A transferência de dados da internet para o S3 é gratuita. A transferência de saída está sujeita a cobrança e às franquias aplicáveis.
3. O S3 Transfer Acceleration oferece suporte a requisições GET e PUT por meio de seu endpoint de aceleração.
4. Quando o MFA Delete está habilitado, excluir permanentemente uma versão de objeto ou alterar o estado de versionamento do bucket exige autenticação adicional.
5. As S3 Event Notifications não têm cobrança adicional de notificação pelo S3, mas os serviços de destino podem cobrar.

### Dicas para a prova

- Se a questão mencionar estimar custos de requisições GET ou COPY, pense no tipo de requisição e na classe de armazenamento, porque ambos afetam as cobranças.
- Se a questão mencionar transferir dados pela internet, pense em entrada gratuita e saída cobrada, porque a transferência de saída está sujeita a cobrança e às franquias aplicáveis.
- Se a questão mencionar fazer download ou upload com Transfer Acceleration, pense em GET ou PUT pelo endpoint de aceleração, porque ele oferece suporte a ambas as requisições.
- Se a questão mencionar adicionar autenticação para exclusão permanente de versão ou alterações no estado de versionamento, pense em MFA Delete, porque ele exige autenticação adicional para essas operações.
- Se a questão mencionar estimar custos de Event Notification, pense em cobranças do serviço de destino, porque o S3 não adiciona cobrança de notificação.

### Para lembrar

- A transferência pela internet para o S3 é gratuita; a transferência de saída está sujeita a cobrança e às franquias aplicáveis.
- O MFA Delete cobre exclusão permanente de versão e alterações no estado de versionamento do bucket.
- As Event Notifications não têm cobrança adicional de notificação pelo S3; cobranças de destino podem ser aplicadas.

> **Pegadinha:** O Transfer Acceleration oferece suporte tanto a downloads quanto a uploads. Use seu endpoint de aceleração para requisições GET e PUT.
