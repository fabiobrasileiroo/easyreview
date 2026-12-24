---
source: 3af13bc02a02
title: Integridade e proteção de logs
facts:
  integrity-purpose: A validação da integridade de arquivos de log do CloudTrail detecta modificações ou exclusões após a entrega.
  digest-location: Os arquivos digest chegam no mesmo bucket S3 que os logs, mas em uma pasta separada.
  validation-separate: Habilitar a validação de integridade cria arquivos digest, mas não valida automaticamente os arquivos entregues.
  cli-validation: O comando validate-logs da CLI verifica arquivos digest e arquivos de log referenciados quanto a modificação ou exclusão.
  object-lock: O S3 Object Lock usa armazenamento write-once-read-many para proteger versões de objetos contra exclusão ou sobrescrita por um período de retenção ou retenção legal.
  mfa-delete: A AWS recomenda o S3 MFA Delete como medida adicional de segurança para os arquivos digest do CloudTrail armazenados.
cards:
  cloudtrail-016:
    q: Habilitar a validação de integridade do CloudTrail impede a exclusão dos logs de auditoria?
    a: Não. Ela fornece evidências para detectar alterações ou exclusões. Proteja as versões armazenadas separadamente com retenção ou retenção legal do S3 Object Lock.
  cloudtrail-022:
    q: Um arquivo de auditoria precisa de detecção de adulteração e proteção contra exclusão permanente de versões armazenadas do CloudTrail. Quais controles atendem às duas necessidades?
    a: Use a validação de integridade com validate-logs para detecção e a retenção ou retenção legal do S3 Object Lock para proteção de versões.
  cloudtrail-035:
    q: Uma equipe habilita a validação de integridade do CloudTrail, mas nunca executa um validador. O CloudTrail já validou seu arquivo de logs?
    a: Não. Habilitar o recurso apenas entrega arquivos digest. Valide os arquivos separadamente com a CLI ou um validador personalizado.
---
A validação da integridade de arquivos de log do CloudTrail ajuda auditores a detectar alterações ou exclusões após a entrega. O S3 Object Lock protege versões de objetos armazenadas contra exclusão ou sobrescrita.

### Como funciona

1. Habilite a validação de integridade. O CloudTrail entrega arquivos digest no mesmo bucket S3 dos logs, em uma pasta separada.
2. Valide separadamente. O comando `validate-logs` verifica os digests e os arquivos de log referenciados quanto a modificação ou exclusão.
3. Aplique também proteção de armazenamento. O S3 Object Lock usa armazenamento write-once-read-many para proteger versões de objetos contra exclusão ou sobrescrita durante um período de retenção ou retenção legal.

### Dicas para a prova

- Se a questão pedir para verificar arquivos de auditoria quanto a alterações, pense em validação de integridade seguida de `validate-logs`, pois o comando verifica arquivos digest e logs referenciados.
- Se a questão pedir para impedir a exclusão permanente de versões retidas, pense em S3 Object Lock, pois o digest fornece evidência de detecção, não um bloqueio de armazenamento.
- Se a questão mencionar que a validação foi habilitada, mas nenhum validador foi executado, pense em validação separada, pois a entrega de digests por si só não valida os arquivos.

### Para lembrar

- Habilitar a entrega de digests e executar a validação são ações separadas.

> **Pegadinha:** A validação de integridade detecta alterações ou exclusões; ela não impede a exclusão. Use também proteção de armazenamento.
