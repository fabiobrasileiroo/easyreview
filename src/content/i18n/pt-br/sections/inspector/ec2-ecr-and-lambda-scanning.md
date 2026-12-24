---
source: e70e363ee3bd
title: Verificação de EC2, ECR e Lambda
facts:
  purpose: O Amazon Inspector identifica vulnerabilidades de software e exposição de rede não intencional em cargas de trabalho compatíveis.
  ecr-enhanced: A verificação aprimorada do ECR usa o Inspector para identificar vulnerabilidades em pacotes de sistema operacional e de linguagens de programação em imagens de registros privados.
  ecr-rescans: A verificação aprimorada do ECR oferece suporte à verificação por envio (scan on push) e à verificação contínua; a verificação contínua verifica novamente imagens elegíveis quando surgem novos CVEs relevantes.
  lambda-types: A verificação padrão do Lambda analisa dependências em funções e camadas; a verificação de código opcional do Lambda analisa código personalizado e exige a verificação padrão.
  network-reachability: As descobertas de acessibilidade de rede do Amazon Inspector identificam instâncias EC2 com portas TCP ou UDP expostas a partir das bordas da VPC, realizando verificações a cada 12 horas.
  cis-scans: As verificações CIS do Amazon Inspector avaliam a configuração do sistema operacional do EC2 em relação aos benchmarks do Center for Internet Security; as instâncias de destino devem ser gerenciadas pelo Systems Manager, e uma configuração de verificação seleciona instâncias com tags e um agendamento único ou recorrente.
cards:
  inspector-001:
    q: Qual serviço da AWS encontra pacotes vulneráveis em instâncias EC2, imagens privadas do ECR e funções Lambda?
    a: Amazon Inspector. Selecione o tipo de verificação para cada carga de trabalho; as descobertas identificam vulnerabilidades de software e exposição de rede não intencional.
  inspector-006:
    q: Uma equipe deseja que imagens privadas do ECR sejam reavaliadas quando novos CVEs relevantes surgirem após o envio da imagem. Qual configuração do Inspector é adequada?
    a: Verificação contínua aprimorada do ECR. Ela verifica novamente imagens que permanecem elegíveis quando surgem novos CVEs relevantes.
  inspector-007:
    q: Uma equipe habilitou a verificação padrão do Lambda no Amazon Inspector e deseja detectar falhas no próprio código da função. O que ela deve adicionar?
    a: Verificação de código do Lambda. A verificação padrão analisa dependências; a verificação de código analisa o código personalizado da aplicação.
  inspector-013:
    q: Uma equipe de segurança deseja detectar instâncias EC2 com portas TCP ou UDP expostas acidentalmente a partir das bordas da VPC. Qual recurso do Amazon Inspector identifica isso?
    a: |-
      Descobertas de acessibilidade de rede do Amazon Inspector.
      Elas identificam instâncias EC2 com portas TCP ou UDP expostas a partir das bordas da VPC.
  inspector-014:
    q: Uma equipe precisa que o Amazon Inspector avalie o hardening do sistema operacional do EC2 em relação aos benchmarks CIS. O que ela deve configurar?
    a: Uma configuração de verificação CIS direcionada a instâncias gerenciadas pelo Systems Manager com tags. Escolha uma verificação única ou recorrente para avaliar a configuração do sistema operacional em relação aos benchmarks.
---
O Amazon Inspector identifica softwares vulneráveis e exposição de rede não intencional. Uma descoberta é um relatório de um problema detectado. Um CVE, ou entrada de Common Vulnerabilities and Exposures, identifica uma vulnerabilidade conhecida publicamente.

### Como funciona

1. Para instâncias EC2, as verificações de acessibilidade de rede são executadas a cada 12 horas e relatam portas TCP ou UDP acessíveis a partir das bordas da VPC.
2. Para hardening do sistema operacional, configure verificações CIS em relação aos benchmarks do Center for Internet Security. Direcione instâncias gerenciadas pelo Systems Manager com tags usando uma configuração de verificação única ou recorrente.
3. Para imagens privadas do ECR, use a verificação aprimorada e escolha entre verificação por envio ou verificação contínua. As verificações contínuas respondem a novos CVEs relevantes enquanto as imagens permanecem elegíveis.
4. Para o Lambda, verifique dependências em funções e camadas. Adicione a verificação de código para inspecionar o código personalizado da aplicação.

| Carga de trabalho | Método de verificação | Dica de seleção |
|---|---|---|
| Instância EC2 | Acessibilidade de rede | Caminhos TCP ou UDP expostos da VPC |
| Imagem privada do ECR | Verificação aprimorada | Pacotes de sistema operacional e de linguagens |
| Função Lambda | Verificação padrão mais verificação de código opcional | Dependências mais código personalizado |

### Dicas para a prova

- Se a questão mencionar identificar instâncias EC2 com portas TCP ou UDP expostas a partir das bordas da VPC, pense nas descobertas de acessibilidade de rede do Inspector, pois elas verificam os caminhos de rede a cada 12 horas.

- Se a questão mencionar que imagens de contêiner precisam de nova verificação para novos CVEs, pense na verificação contínua aprimorada do ECR, pois ela reavalia imagens elegíveis.
- Se a questão mencionar que as dependências do Lambda estão cobertas, mas o código personalizado não, pense na verificação de código do Lambda, pois a verificação padrão cobre apenas dependências.

### Para lembrar

- Verificações CIS exigem instâncias gerenciadas pelo Systems Manager.
- Verificações de acessibilidade de rede do EC2 ocorrem a cada 12 horas.
- A verificação aprimorada do ECR oferece verificação por envio e verificação contínua.
- A verificação de código do Lambda exige a verificação padrão.

> **Pegadinha:** A verificação padrão do Lambda analisa dependências, não o código personalizado da aplicação. Adicione a verificação de código do Lambda para inspecionar código personalizado.
