---
source: 836b9073b6a5
title: Object Lock
facts:
  lock-worm: O S3 Object Lock usa proteção write-once-read-many (WORM) contra exclusão ou sobrescrita de versões de objetos.
  lock-versioning: O Object Lock exige o S3 Versioning e protege versões individuais, em vez do nome do objeto.
  lock-writes: Uma versão protegida não impede que novas versões ou marcadores de exclusão sejam adicionados à mesma chave.
  lock-governance: A retenção em modo Governance pode ser contornada com s3:BypassGovernanceRetention e o cabeçalho de requisição x-amz-bypass-governance-retention:true.
  lock-compliance: A retenção em modo Compliance impede que qualquer usuário, incluindo o usuário raiz (root), exclua a versão protegida ou reduza sua retenção.
  lock-extend: Um usuário autorizado pode estender o período de retenção de um objeto.
  lock-legal: Uma retenção legal (legal hold) não tem expiração e permanece até que um chamador com s3:PutObjectLegalHold a remova.
  lock-independent: Retenções legais e períodos de retenção são independentes, e uma versão pode ter ambos.
  lock-default: Uma duração de retenção padrão do bucket pode ser especificada em dias ou anos e se aplica a novas versões de objetos.
  lock-individual: Configurações explícitas de retenção por versão substituem o padrão do bucket para aquela versão.
  lock-enable-existing: O Object Lock pode ser habilitado em um bucket existente.
  lock-permanent-setting: Após habilitar o Object Lock, ele não pode ser desabilitado e o versionamento não pode ser suspenso nesse bucket.
  lock-delete-response: Um DELETE comum de um objeto protegido pode ter sucesso ao adicionar um marcador de exclusão, enquanto a versão protegida permanece bloqueada.
  retain-date: Uma configuração individual de retenção fixa do S3 Object Lock pode especificar uma data de retenção até (retain-until) para uma versão de objeto.
  lock-batch: Um trabalho do S3 Batch Operations pode definir a retenção do Object Lock, em modo Governance ou Compliance, em muitos objetos existentes listados em um manifesto. O versionamento e o Object Lock já devem estar configurados no bucket.
  lock-batch-versions: Um trabalho de retenção do Batch Operations atua na versão mais recente de cada objeto, a menos que o manifesto informe um ID de versão. Para versões em modo Compliance, ele só pode estender a retenção.
  lock-per-version: O S3 Object Lock armazena suas configurações em cada versão de objeto, e uma requisição protege apenas a versão informada, portanto versões de um mesmo objeto podem ter retenções diferentes.
cards:
  s3-019:
    q: O que diferencia os modos de retenção Governance e Compliance do S3 Object Lock?
    a: O modo Governance permite contorno com s3:BypassGovernanceRetention mais o cabeçalho de contorno. O modo Compliance impede até o usuário raiz (root) de excluir a versão protegida ou reduzir a retenção. Ambos protegem versões individuais em um bucket com versionamento habilitado.
  s3-020:
    q: Uma auditoria do S3 não tem data de término conhecida. Qual controle do Object Lock mantém as versões selecionadas protegidas até que uma pessoa autorizada as libere?
    a: Uma retenção legal (legal hold). Ela não tem expiração e exige s3:PutObjectLegalHold para ser removida. É independente de um período de retenção, portanto ambos podem proteger a mesma versão.
  s3-032:
    q: Um backup no S3 precisa resistir à exclusão por um administrador comprometido, incluindo o usuário raiz (root), por um período fixo de retenção. Qual arquitetura se encaixa?
    a: Modo Compliance do Object Lock com versionamento e uma retenção padrão do bucket pelo período exigido. A retenção Compliance não pode ser reduzida pelo usuário raiz.
  s3-055:
    q: Uma versão do S3 protegida pelo Object Lock desaparece de requisições GET comuns após um DELETE bem-sucedido. Os dados bloqueados foram removidos?
    a: Não necessariamente. Um DELETE sem ID de versão pode adicionar um marcador de exclusão mantendo a versão protegida intacta.
  s3-056:
    q: Uma equipe habilitou o Object Lock em um bucket existente do S3 e deseja suspender o versionamento. Isso é compatível?
    a: Não. Depois que o Object Lock é habilitado, ele não pode ser desabilitado e o versionamento não pode ser suspenso.
  s3-276:
    q: Um bucket do S3 precisa de um período de retenção padrão, mas uma versão de objeto precisa de uma data de expiração específica. Quais configurações se encaixam?
    a: Defina um padrão do bucket em dias ou anos e especifique uma data de retenção até (retain-until) na versão individual.
  s3-387:
    q: Um bucket do S3 acabou de habilitar o Object Lock com retenção padrão. Milhões de versões, algumas não atuais, foram armazenadas antes disso. Como todas podem receber retenção Compliance?
    a: |-
      Execute um trabalho de retenção do S3 Batch Operations sobre um manifesto que inclua os IDs de versão.
      O padrão do bucket cobre apenas novas versões e, sem IDs de versão, o trabalho atua apenas na versão mais recente.
  s3-409:
    q: Um período de retenção foi definido na versão atual de um objeto do S3. Suas versões anteriores também estão protegidas?
    a: Não. A configuração se aplica apenas à versão informada na requisição. Cada versão tem sua própria retenção.
---
O S3 Object Lock impede que versões protegidas de objetos sejam sobrescritas ou excluídas. Seu modelo write-once-read-many (WORM) significa que os dados podem ser lidos repetidamente enquanto a versão salva permanece protegida.

### Como funciona

1. Habilite o Object Lock e o versionamento. Você pode habilitar o Object Lock em um bucket existente, mas não pode desabilitá-lo depois nem suspender o versionamento.
2. Escolha um modo de retenção. O modo Governance permite contorno explícito autorizado; o modo Compliance protege a versão até mesmo do usuário raiz (root).
3. Aplique um padrão do bucket em dias ou anos, ou retenção explícita a versões individuais. Configurações individuais substituem o padrão para aquela versão.
4. Use uma retenção legal (legal hold) quando a data de liberação for desconhecida. Remover uma retenção legal não remove um período de retenção independente.
5. Para dados armazenados antes de definir o padrão, execute um trabalho de retenção do S3 Batch Operations sobre um manifesto. Adicione IDs de versão para alcançar versões não atuais.
6. Guarde o ID de versão para recuperação. Uma nova gravação ou exclusão comum pode alterar o que uma leitura comum enxerga, mantendo a versão bloqueada protegida.

| Controle | Condição de liberação |
|---|---|
| Retenção Governance | Expiração ou contorno explícito autorizado |
| Retenção Compliance | Expiração da retenção; sem contorno por usuário |
| Retenção legal | Remoção explícita por chamador autorizado |

### Dicas para a prova

- Se a questão mencionar que uma versão precisa de uma expiração de retenção específica, pense em uma data individual de retenção até (retain-until), porque padrões do bucket usam uma duração.
- Se a questão mencionar que nem mesmo o usuário raiz (root) da conta do S3 deve excluir uma versão de backup durante a retenção, pense em modo Compliance, porque ele não tem contorno como o modo Governance.
- Se a questão mencionar que dados de auditoria do S3 devem permanecer bloqueados até que um investigador os libere, pense em retenção legal (legal hold), porque ela não tem expiração.
- Se a questão mencionar que muitos objetos existentes precisam de retenção, pense em um trabalho de retenção do S3 Batch Operations, porque um padrão do bucket cobre apenas novas versões.
- Se a questão mencionar que uma exclusão bem-sucedida no S3 parece burlar o Object Lock, pense em marcador de exclusão, porque ocultar uma chave não exclui sua versão protegida.

### Para lembrar

- O contorno no modo Governance precisa tanto de `s3:BypassGovernanceRetention` quanto do cabeçalho explícito de contorno.
- A retenção pode ser estendida; a retenção Compliance não pode ser reduzida.
- A remoção de retenção legal exige `s3:PutObjectLegalHold`.
- A retenção pertence a uma versão de objeto, não à chave.

> **Pegadinha:** O Object Lock protege versões, portanto não impede que outra versão ou marcador de exclusão se torne atual.
