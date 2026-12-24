---
source: 7cb884d8d0e7
title: Renovação, importações e exportações
facts:
  renewal: O ACM oferece renovação gerenciada para certificados públicos e privados elegíveis que emite.
  associated: Um certificado emitido pelo ACM associado a um serviço integrado da AWS é elegível para renovação gerenciada.
  exported: Um certificado emitido pelo ACM exportado desde a emissão ou desde sua última renovação é elegível para renovação gerenciada.
  private-eligible: Certificados privados solicitados pelo ACM exigem exportação ou associação a um serviço para elegibilidade à renovação gerenciada.
  ineligible-import: Certificados importados não são elegíveis para renovação gerenciada do ACM.
  ineligible-direct: Certificados privados emitidos diretamente com AWS Private CA IssueCertificate não são elegíveis para renovação gerenciada do ACM.
  ineligible-expired: Certificados expirados não são elegíveis para renovação gerenciada.
  regional-renewal: Certificados do ACM são recursos Regionais e cada cópia em uma Região é renovada de forma independente.
  renewal-arn: Um certificado do ACM mantém seu ARN após a renovação gerenciada.
  dns-conditions: A renovação por DNS para um certificado usado por um serviço da AWS exige que todos os registros CNAME de validação necessários permaneçam acessíveis no DNS público.
  email-action: A renovação validada por e-mail exige ação do proprietário do domínio no e-mail de renovação.
  reimport: Reimportar um certificado renovado preserva o ARN existente e as associações com serviços da AWS.
  import-format: A importação de certificado exige materiais do certificado codificados em PEM e uma chave privada não criptografada.
  valid-import: Um certificado deve estar dentro de seu período de validade ao ser importado.
  public-export: Certificados públicos exportáveis do ACM podem ser implantados no EC2, em contêineres ou em hosts on-premises.
  export-deployment: Os clientes devem gerenciar a implantação de certificados públicos exportados, incluindo certificados renovados.
  private-deployment: Certificados privados renovados atualizam serviços integrados automaticamente; fora deles, os clientes devem exportar e instalar as substituições.
  available-event: Eventos ACM Certificate Available notificam quando um certificado fica disponível após emissão, renovação ou importação.
  expiration-event: Eventos ACM Certificate Approaching Expiration abrangem certificados públicos, privados e importados ativos.
  certificate-chain: Uma cadeia de certificados lista os certificados emissores em ordem para que cada um certifique o certificado anterior.
  direct-lifecycle: A emissão direta do Private CA exige que o cliente emita substituições e instale os certificados.
  export-automation: O exemplo da AWS de renovação de certificado privado usa o EventBridge e o Lambda para exportar um certificado renovado, seguido pela instalação em seu destino.
  expiration-event-timing: Por padrão, o ACM envia o evento Approaching Expiration diariamente, começando 45 dias antes da expiração para certificados importados e privados e 30 dias antes para certificados públicos; PutAccountConfiguration altera a antecedência do aviso.
  iam-server-store: O IAM pode armazenar certificados de servidor obtidos de um provedor externo; a AWS recomenda o ACM nas Regiões em que há suporte.
  cloudfront-external-store: O CloudFront usa certificados de visualizador de terceiros armazenados no ACM ou no repositório de certificados do IAM.
  other-account: Para usar o mesmo domínio em outra conta ou Região, solicite outro certificado público lá ou solicite um certificado exportável, exporte-o e importe-o lá.
  scheduled-digest: Uma função Lambda agendada pode listar todos os certificados do ACM próximos da expiração de uma Região em uma única notificação; um relatório para várias Regiões precisa reunir seus resultados, por exemplo, no Security Hub.
cards:
  acm-029:
    q: Onde um certificado de visualizador de terceiros para o CloudFront pode ser armazenado?
    a: Importe-o no ACM ou faça upload para o repositório de certificados do IAM. A AWS recomenda o ACM nas Regiões com suporte.
  acm-002:
    q: Um certificado do ACM em um ALB não foi renovado. Quais condições de validação e emissão a equipe deve inspecionar?
    a: Verifique se todos os registros CNAME de DNS permanecem acessíveis publicamente ou se a renovação por e-mail ainda precisa de aprovação. Certificados importados e certificados privados emitidos diretamente por `IssueCertificate` do Private CA não usam renovação gerenciada do ACM.
  acm-011:
    q: Um certificado de terceiros importado no ACM está expirando em um ALB. Como a equipe deve substituí-lo sem alterar seu ARN ou associações de serviço?
    a: Renove-o com seu emissor e reimporte-o no ARN do certificado existente no ACM. O ACM não renova certificados importados. Importe materiais em PEM e uma chave privada não criptografada.
  acm-012:
    q: Uma equipe chama AWS Private CA IssueCertificate diretamente e espera que o ACM renove o resultado. O que ela deve alterar para ter renovação gerenciada do ACM?
    a: Solicite o certificado privado pelo ACM e associe-o a um serviço integrado ou exporte-o. Certificados de `IssueCertificate` direto não são elegíveis para renovação gerenciada do ACM.
  acm-013:
    q: Uma equipe exportou um certificado público do ACM para um servidor on-premises. O ACM o renovou, mas o servidor ainda entrega o certificado antigo. O que está faltando?
    a: Exportar e implantar o certificado renovado no servidor. O ACM gerencia a renovação, mas o cliente gerencia a implantação de certificados públicos exportados.
  acm-017:
    q: O que acontece com o ARN de um certificado do ACM após a renovação gerenciada e como são tratadas as cópias em múltiplas Regiões?
    a: O ARN permanece o mesmo. Cada certificado Regional é renovado de forma independente.
  acm-020:
    q: Uma equipe precisa de um sinal do EventBridge quando um certificado do ACM é renovado e está pronto para implantação. Qual evento ela deve corresponder?
    a: "`ACM Certificate Available`. O ACM também envia `ACM Certificate Approaching Expiration` para certificados públicos, privados e importados ativos."
  acm-022:
    q: Administradores devem receber um e-mail com bastante antecedência antes que qualquer certificado do ACM em seus balanceadores de carga expire, com o mínimo de código personalizado. O que devem construir?
    a: Uma regra do EventBridge correspondendo a eventos ACM Certificate Approaching Expiration, que o ACM envia diariamente a partir de 30 ou 45 dias antes da expiração, com um tópico SNS como destino.
  acm-026:
    q: Um certificado importado do AWS Certificate Manager protege um balanceador de carga. Qual evento do EventBridge avisa antes da expiração e seu período de aviso pode ser alterado?
    a: Use `ACM Certificate Approaching Expiration`. Ele chega diariamente a partir de 45 dias antes de um certificado importado expirar por padrão; altere a antecedência com `PutAccountConfiguration`.
  acm-041:
    q: Um balanceador de carga na conta B precisa de um certificado para um domínio que já possui um certificado do ACM não exportável na conta A. O que você faz?
    a: |-
      Solicite um novo certificado do ACM na conta B, na Região do balanceador de carga, e valide o domínio.
      Somente um certificado exportável pode ser exportado da conta A e importado.
  acm-042:
    q: O ACM envia um evento para cada certificado próximo da expiração, mas uma equipe quer um e-mail semanal único com todos eles. Como fazer?
    a: |-
      Uma função Lambda agendada que lista os certificados próximos da expiração e envia uma única mensagem SNS.
      Ela cobre uma Região, portanto combine os resultados de várias Regiões.
diagrams:
  acm-private-export-renewal:
    title: Exportação e instalação de certificado privado renovado
    nodes:
      acm:
        label: Renovação do ACM
      export:
        label: Automação de exportação
      host:
        label: Host de destino
    steps:
      - O fluxo de trabalho de renovação emite um evento.
      - O exemplo de renovação privada invoca o Lambda para exportar a substituição.
      - Instale o certificado renovado e a chave no destino; a exportação sozinha não realiza a instalação.
---
A renovação gerenciada do ACM substitui certificados elegíveis antes da expiração. Renovação e instalação são etapas separadas: serviços integrados podem receber substituições automaticamente, enquanto certificados exportados precisam ser implantados em seus hosts de destino.

### Como funciona

1. Verifique a elegibilidade para renovação. Um certificado emitido pelo ACM é elegível quando associado a um serviço integrado ou exportado desde a emissão ou desde sua última renovação. Certificados privados devem ser solicitados pelo ACM para esse ciclo de vida.
2. Preserve a prova de controle do domínio para renovação pública. Para um certificado usado por um serviço da AWS, os registros CNAME de DNS necessários devem permanecer acessíveis publicamente. A renovação por e-mail exige aprovação do proprietário enquanto esse método continuar com suporte.
3. Deixe o ACM renovar certificados elegíveis. O ARN, o identificador de recurso da AWS, permanece o mesmo; cópias em Regiões diferentes são renovadas de forma independente.
4. Substitua um certificado importado renovando-o com seu emissor e reimportando-o no ARN existente. Forneça PEM, uma codificação de texto para material de certificado, e uma chave privada não criptografada. O certificado deve estar dentro de seu período de validade.
5. Para um certificado exportado, exporte o certificado renovado e instale-o no host. `ACM Certificate Available` pode sinalizar que uma substituição está pronta.

| Caminho do certificado | Responsável pela renovação | Implantação |
|---|---|---|
| Certificado elegível emitido pelo ACM | ACM. | Serviços integrados recebem substituições automaticamente. |
| Certificado exportado emitido pelo ACM | ACM, enquanto elegível. | O cliente exporta e instala a substituição. |
| Certificado importado | Cliente e emissor original. | Reimporte para preservar ARN e associações de serviço. |
| `IssueCertificate` direto do Private CA | Cliente. | O cliente instala o certificado. |

### Dicas para a prova

- Se a questão mencionar que o CloudFront precisa de um certificado de visualizador de terceiros, pense em importação no ACM ou armazenamento de certificados do IAM, pois o CloudFront pode usar qualquer um dos repositórios.
- Se a questão mencionar que um certificado importado está expirando, pense em renovar com o emissor e reimportar, pois importações ficam fora da renovação gerenciada do ACM.
- Se a questão mencionar que uma exportação renovada ainda entrega um certificado antigo, pense em exportar e instalar a substituição, pois a renovação sozinha não atualiza o host.
- Se a questão mencionar que uma emissão direta do Private CA deve ser renovada pelo ACM, pense em solicitar pelo ACM e depois exportar ou associar, pois `IssueCertificate` direto não é elegível.
- Se a questão mencionar evitar alterar referências de certificado, pense em renovação gerenciada ou reimportação no ARN existente, pois ambos preservam esse identificador.

### Para lembrar

- Certificados importados, expirados e emitidos diretamente pelo Private CA não são elegíveis para renovação gerenciada do ACM.
- `ACM Certificate Approaching Expiration` abrange certificados públicos, privados e importados ativos.
- Avisos diários começam 45 dias antes de certificados importados ou privados expirarem, ou 30 dias antes de certificados públicos expirarem, por padrão. Configure a antecedência com `PutAccountConfiguration`.

> **Pegadinha:** Certificados importados não são elegíveis para renovação gerenciada do ACM. Renove com o emissor e reimporte a substituição.

> **Pegadinha:** Um certificado exportável não é implantado automaticamente em um servidor externo após a renovação. Seu processo de implantação deve recuperar e instalar a substituição.
