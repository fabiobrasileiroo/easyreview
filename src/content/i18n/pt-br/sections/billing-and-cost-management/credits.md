---
source: 9a224116e58f
title: Créditos da AWS
facts:
  apply-until: Os créditos da AWS são aplicados às cobranças elegíveis da fatura até serem totalmente usados ou expirarem.
  credit-order: Quando uma conta tem vários créditos, o que expira mais cedo é aplicado primeiro, seguido pelo que tem menos serviços elegíveis e, por último, o mais antigo.
  org-order: Com o compartilhamento de créditos ativado no AWS Organizations, os créditos cobrem primeiro a conta proprietária e depois as contas permitidas na ordem definida pelas preferências de compartilhamento, começando pelo maior gasto dentro de cada grupo elegível. Dentro de uma conta vinculada, o grupo com as maiores cobranças vem primeiro.
  largest-charge: Dentro de uma conta, o crédito é aplicado primeiro à maior cobrança de serviço elegível e depois às demais cobranças em ordem decrescente.
  free-tier-plans: Uma nova conta da AWS escolhe um plano de conta gratuito ou pago e recebe USD 100 em créditos do Free Tier, além de até USD 100 adicionais ao concluir atividades.
  free-plan-limits: O plano de conta gratuito não gera cobranças e termina após seis meses ou quando os créditos acabam, o que ocorrer primeiro, e não pode usar alguns serviços que consumiriam os créditos rapidamente; o plano pago continua com a cobrança conforme o uso (pay-as-you-go) após o uso dos créditos.
  always-free: As ofertas Always Free, como solicitações mensais do AWS Lambda, valem para ambos os planos de conta; avaliações de curto prazo estão disponíveis apenas no plano pago.
cards:
  billing-and-cost-management-026:
    q: Uma conta da AWS tem dois créditos que cobrem o Amazon EC2. Um expira no próximo mês e o outro, no próximo ano. Qual crédito a AWS aplica primeiro?
    a: O que expira no próximo mês. A AWS aplica primeiro o crédito que expira mais cedo, depois o que tem menos serviços elegíveis e, por fim, o mais antigo.
  billing-and-cost-management-027:
    q: Em uma organização da AWS com compartilhamento de créditos ativado, onde os créditos de uma conta-membro são aplicados primeiro?
    a: Às cobranças da conta proprietária do crédito. O saldo restante vai para as contas permitidas conforme as preferências de compartilhamento, começando pelo maior gasto dentro de cada grupo elegível.
  billing-and-cost-management-032:
    q: Uma conta da AWS tem um crédito válido tanto para o Amazon EC2 quanto para o Amazon S3, e o EC2 é a sua maior cobrança. Qual cobrança o crédito reduz primeiro?
    a: A cobrança do EC2. O crédito é aplicado primeiro à maior cobrança de serviço elegível e depois às demais.
  billing-and-cost-management-041:
    q: Um estudante cria uma nova conta da AWS no plano de conta gratuito. Quando esse plano termina e ele pode ser cobrado?
    a: Após seis meses ou quando os créditos do Free Tier acabarem, o que ocorrer primeiro. Ele não gera cobranças; continuar depois disso exige o upgrade para o plano pago.
  billing-and-cost-management-042:
    q: Quanto de crédito do AWS Free Tier uma nova conta recebe?
    a: USD 100 na inscrição, além de até USD 100 adicionais ao concluir atividades, tanto no plano de conta gratuito quanto no pago.
  billing-and-cost-management-043:
    q: Quais ofertas do AWS Free Tier um plano de conta gratuito mantém, em comparação com um plano pago?
    a: As ofertas Always Free se aplicam a ambos os planos. As avaliações de curto prazo existem apenas no plano pago.
---
Os créditos da AWS reduzem uma fatura da AWS, como créditos provenientes de uma promoção ou de um programa. Eles são aplicados automaticamente às cobranças elegíveis até acabarem ou expirarem.

### Como funciona

1. A AWS define qual crédito usar: o que expira mais cedo, depois o que tem menos serviços elegíveis e, por fim, o mais antigo.
2. Em uma organização com compartilhamento de créditos, o crédito cobre primeiro a própria conta.
3. O restante vai para as contas permitidas conforme as preferências de compartilhamento, começando pelo maior gasto dentro de cada grupo elegível; dentro de uma conta, o grupo com as maiores cobranças vem primeiro.

### Dicas para a prova

- Se a questão mencionar qual crédito é aplicado primeiro, pense no que expira mais cedo, porque a AWS usa os créditos antes que expirem.
- Se a questão mencionar créditos em uma organização, pense em compartilhamento de créditos, porque ele permite que os créditos de uma conta cubram outras.

### Para lembrar

- Ordem: expira mais cedo, menos serviços elegíveis, mais antigo.
- Créditos compartilhados cobrem primeiro a conta proprietária e depois as contas permitidas conforme as preferências de compartilhamento.
- Dentro de uma conta: maior cobrança de serviço elegível primeiro.

> **Pegadinha:** Com o compartilhamento de créditos, um crédito não vai direto para quem gasta mais na organização. Ele cobre primeiro a conta que o possui; o restante segue para as contas permitidas conforme as preferências de compartilhamento.
