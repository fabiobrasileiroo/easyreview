---
source: 9e8b46c68179
title: Políticas de controle de recursos
facts:
  organizations-rcp-ceiling: Uma RCP limita as permissões disponíveis em recursos compatíveis nas contas-membro da organização sem conceder acesso.
  organizations-rcp-external: Uma RCP em um recurso de conta-membro se aplica mesmo quando o solicitante pertence a uma conta externa.
  organizations-rcp-scp: As SCPs restringem entidades principais de contas-membro, portanto uma SCP do proprietário do recurso não restringe um solicitante de conta externa.
  organizations-rcp-features: As RCPs exigem o modo de todos os recursos e o tipo de política RCP habilitados.
  organizations-rcp-scope: Os serviços compatíveis com RCP incluem S3, KMS, STS, SQS, Secrets Manager, DynamoDB, Amazon ECR e CloudWatch Logs; a cobertura é específica por serviço, portanto consulte a lista de cada serviço.
  organizations-rcp-location: As RCPs podem ser anexadas à raiz, OU ou conta e seguem a hierarquia da conta proprietária do recurso.
  organizations-rcp-management: Recursos na conta de gerenciamento são isentos de RCPs; recursos em contas-membro de administrador delegado não são.
  organizations-rcp-linked: As RCPs não restringem chamadas feitas usando perfis vinculados a serviço.
  organizations-rcp-baseline-access: RCPFullAWSAccess permite solicitações na avaliação de RCP sem conceder acesso ao recurso.
  organizations-rcp-deny: Um Deny em qualquer RCP aplicável no caminho da conta do recurso substitui um Allow na política de recurso.
  organizations-rcp-principal: O elemento Principal de uma RCP aceita apenas o curinga *; NotPrincipal não é aceito.
  organizations-rcp-test: A AWS recomenda testar restrições de RCP em contas individuais antes de aplicá-las de forma mais ampla.
cards:
  organizations-007:
    q: Um bucket do S3 em uma conta-membro do AWS Organizations concede acesso a uma conta externa. A SCP do proprietário do bucket restringe esse solicitante?
    a: Não. Ela limita entidades principais de contas-membro. Use uma RCP aplicável ou uma política de bucket restritiva para controlar o acesso externo a esse bucket.
  organizations-008:
    q: Qual é a diferença entre RCPs e SCPs no AWS Organizations?
    a: As RCPs limitam recursos compatíveis de contas-membro, incluindo o acesso por solicitantes externos. As SCPs limitam entidades principais de contas-membro. Nenhuma das duas concede acesso; recursos da conta de gerenciamento e chamadas de perfis vinculados a serviço ficam fora das restrições de RCP.
  organizations-012:
    q: Uma equipe do AWS Organizations precisa bloquear centralmente entidades principais externas dos recursos de contas-membro. Ela pode depender apenas de uma SCP?
    a: Não. Use restrições de RCP para recursos compatíveis, junto com as políticas que concedem acesso. Uma SCP não limita uma entidade principal externa apenas porque o recurso está na sua organização.
  organizations-026:
    q: Uma RCP do AWS Organizations nega leituras no S3, mas a política de bucket as concede. Qual política prevalece?
    a: O Deny da RCP aplicável prevalece. O acesso concedido pela política de recurso deve caber dentro do teto da RCP.
diagrams:
  organizations-external-rcp:
    title: Solicitações externas ainda encontram limites de recurso
    nodes:
      caller:
        label: Chamador externo
        sub: fora da organização
      rcp:
        label: Avaliação de RCP
        sub: Deny aplicável prevalece
      bucket:
        label: Bucket do S3
        sub: permissões do recurso
    groups:
      - Conta-membro
    steps:
      - O solicitante está fora da organização, mas o recurso está em uma conta-membro.
      - O acesso precisa passar pelo teto da RCP aplicável e pelas políticas que concedem acesso; um Deny de RCP o bloqueia.
---
Uma política de controle de recursos (RCP) limita o acesso a recursos compatíveis em contas-membro, incluindo solicitações de fora da organização. Pense nela como um teto anexado à hierarquia da conta proprietária do recurso.

### Como funciona

1. Habilite todos os recursos e as RCPs. Confirme se o serviço do recurso oferece suporte a RCPs; exemplos documentados incluem S3, KMS, STS, SQS, Secrets Manager, DynamoDB e Amazon ECR.
2. `RCPFullAWSAccess` permite solicitações na avaliação de RCP, mas não concede acesso ao recurso.
3. Anexe RCPs onde as restrições se aplicam. Um `Deny` em qualquer ponto do caminho da conta do recurso prevalece sobre um Allow da política de recurso.
4. Avalie o acesso efetivo com as políticas do IAM e de recurso relevantes. Uma política de recurso é anexada a um recurso. Um bucket do S3 é um exemplo. Ela só pode conceder acesso dentro dos limites aplicáveis da organização.
5. Teste em um escopo pequeno antes do uso amplo. Recursos da conta de gerenciamento e chamadas feitas por meio de perfis vinculados a serviço são isentos; recursos de contas-membro de administrador delegado continuam cobertos.

| Controle | O que limita | Concede acesso? |
| --- | --- | --- |
| SCP | Entidades principais de contas-membro | Não |
| RCP | Recursos compatíveis de contas-membro, incluindo acesso externo | Não |
| Política de recurso | Acesso ao recurso ao qual está anexada | Pode conceder acesso dentro dos limites aplicáveis |

### Dicas para a prova

- Se a questão mencionar que entidades principais externas precisam ser bloqueadas de dados do S3 em contas-membro, pense em RCP ou política de bucket, porque a SCP do proprietário do bucket não restringe essas identidades externas.
- Se a questão mencionar que um Allow na política de bucket entra em conflito com um Deny de RCP, pense em acesso negado, porque a concessão no recurso não pode sobrepor o teto.

### Para lembrar

- `RCPFullAWSAccess` não concede acesso a recursos.
- `Principal` aceita apenas `*`, e `NotPrincipal` não é aceito.
- A cobertura de RCP é específica por serviço; habilitar RCPs não restringe todo tipo de recurso da AWS.

> **Pegadinha:** Uma solicitação aprovada por uma RCP não recebe acesso por isso. As permissões necessárias de IAM ou de política de recurso ainda precisam existir.
