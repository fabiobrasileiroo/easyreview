---
source: 00d0fa7fae10
title: Noções básicas do Control Tower
facts:
  landing-zone: O AWS Control Tower configura e governa um ambiente AWS multiconta seguindo práticas recomendadas prescritivas, orquestrando outros serviços AWS.
  controls: O AWS Control Tower aplica controles (guardrails), que são regras preventivas, de detecção ou proativas, às contas da sua landing zone.
  account-factory: O Account Factory do AWS Control Tower provisiona contas-membro na landing zone.
  dashboard: O painel do AWS Control Tower exibe contas provisionadas, controles habilitados e recursos em não conformidade.
cards:
  control-tower-035:
    q: Uma empresa quer uma configuração multiconta pronta, baseada em práticas recomendadas, com governança desde o primeiro dia. Qual serviço se encaixa?
    a: AWS Control Tower.
  control-tower-034:
    q: Qual serviço AWS configura uma landing zone multiconta e aplica guardrails preventivos e de detecção às suas contas?
    a: AWS Control Tower.
  control-tower-036:
    q: Qual recurso do AWS Control Tower provisiona contas-membro em uma landing zone?
    a: Account Factory.
  control-tower-037:
    q: Onde um administrador pode ver contas do AWS Control Tower, controles e recursos em não conformidade?
    a: No painel do AWS Control Tower.
---
O AWS Control Tower cria e governa um ambiente multiconta usando as práticas recomendadas da AWS.

### Como funciona

1. Configure uma landing zone.
2. O Control Tower configura contas e serviços como o Organizations.
3. Os controles mantêm as contas dentro das regras.

### Dicas para a prova

- Se a questão mencionar revisar contas da landing zone e recursos em não conformidade, pense no painel do AWS Control Tower, pois ele mostra as contas e o status dos controles.
- Se a questão mencionar provisionar contas em uma landing zone do AWS Control Tower, pense no Account Factory, pois ele cria contas-membro nela.
- Se a questão mencionar configurar rapidamente um ambiente multiconta governado, pense no Control Tower.

### Para lembrar

- Configuração multiconta prescritiva.

> **Pegadinha:** O Control Tower é baseado no AWS Organizations; ele não o substitui.
