---
source: 4e5c576b80de
title: Landing zone e contas compartilhadas
facts:
  landing-zone-scope: Uma landing zone contém as unidades organizacionais, contas, identidades e recursos sujeitos à governança.
  ou: Uma unidade organizacional agrupa contas na hierarquia da organização.
  management: A conta de gerenciamento inicia e administra o Control Tower.
  release-date: A landing zone 4.0 foi lançada em novembro de 2025.
  optional-integrations: A landing zone 4.0 permite integrações opcionais com Config, CloudTrail, SecurityRoles e Backup e não exige mais uma Security OU.
  integration-ou: Contas configuradas para integrações de serviço devem compartilhar a mesma OU pai; a conta de gerenciamento é isenta dessa regra de posicionamento.
  home-region: A Região inicial não pode ser alterada após a configuração da landing zone.
  default-names: Os nomes padrão das contas compartilhadas mudaram na versão 4.0 de Log Archive e Audit para CloudTrail Administrator e Aggregator account; os nomes podem ser personalizados.
  baseline-definition: Uma baseline é um grupo de recursos e configurações aplicado a um destino.
  sandbox-ou: A configuração no console também pode criar uma Sandbox OU opcional, uma OU registrada para as contas nas quais os usuários executam suas cargas de trabalho.
cards:
  control-tower-014:
    q: Uma equipe quer os controles da landing zone 4.0 do AWS Control Tower mantendo sua própria estrutura organizacional e de registro de logs. Ela precisa usar todas as integrações de serviço e uma Security OU obrigatória?
    a: Não. A versão 4.0 torna as integrações de serviço opcionais e permite que os clientes definam sua estrutura organizacional.
  control-tower-016:
    q: Um administrador do AWS Control Tower pode alterar a Região inicial após a configuração da landing zone?
    a: Não. A Região inicial é fixa após a configuração.
diagrams:
  control-tower-integration-accounts:
    title: Contas de integração opcionais da landing zone 4.0
    nodes:
      ct:
        label: Gerenciamento
      logs:
        label: Conta de logs
        sub: Logs do CloudTrail
      config:
        label: Conta do Config
        sub: Dados do Config + agregador
    groups:
      - OU de integração
    edges:
      ct>logs: CloudTrail habilitado
      ct>config: Config habilitado
---
Uma landing zone contém as unidades organizacionais, contas, identidades e recursos sujeitos à governança. Uma unidade organizacional (OU) agrupa contas na hierarquia da organização.

### Como funciona

1. Use a conta de gerenciamento para iniciar e administrar o Control Tower.
2. Escolha as integrações de serviço opcionais. Contas configuradas para integrações de serviço devem compartilhar uma OU pai, exceto a conta de gerenciamento.
3. Uma Sandbox OU opcional pode conter contas de carga de trabalho.

### Dicas para a prova

- Se a questão mencionar administrar o Control Tower, pense na conta de gerenciamento, pois ela inicia e administra o serviço.
- Se a questão mencionar manter uma estrutura organizacional existente e escolher integrações, pense na landing zone 4.0, pois as integrações são opcionais e uma Security OU não é mais obrigatória.
- Se a questão mencionar alterar a Região inicial após a configuração, pense em escolhê-la durante a configuração, pois ela não pode ser alterada depois.

### Para lembrar

| Nome padrão anterior | Nome padrão na versão 4.0 |
|---|---|
| Log Archive | CloudTrail Administrator |
| Audit | Aggregator account |

- A landing zone 4.0 foi lançada em novembro de 2025. Ela torna as integrações de serviço opcionais e remove a estrutura obrigatória de Security OU.
- Os nomes das contas podem ser personalizados. A Região inicial não pode mudar após a configuração.

> **Pegadinha:** As integrações de serviço são opcionais na landing zone 4.0, portanto não presuma que todas estejam habilitadas.
