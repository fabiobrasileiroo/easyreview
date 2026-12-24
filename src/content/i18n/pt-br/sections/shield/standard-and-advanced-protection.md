---
source: ecaca57dce20
title: Proteção Standard e Advanced
facts:
  ddos: Um ataque DDoS inunda um alvo com tráfego de múltiplos sistemas comprometidos, podendo negar o acesso a usuários legítimos.
  standard: O Shield Standard protege automaticamente os clientes da AWS contra ataques DDoS comuns nas camadas de rede e transporte sem custo adicional.
  layers: O AWS Shield distingue ataques volumétricos de rede na camada 3, ataques de protocolo na camada 4 e ataques de aplicação na camada 7, onde inundações de requisições normalmente válidas negam o serviço aos usuários.
  enrollment: O Shield Advanced exige uma assinatura e a proteção explícita dos recursos, diretamente ou por meio de uma política do Firewall Manager para Shield Advanced.
  edge-resources: O Shield Advanced oferece suporte a distribuições do CloudFront, zonas hospedadas do Route 53 e aceleradores padrão do Global Accelerator.
  regional-resources: O Shield Advanced oferece suporte a Application Load Balancers e Classic Load Balancers, além de endereços Elastic IP e das instâncias EC2 ou Network Load Balancers associados a eles.
  waf-integration: O Shield Advanced usa web ACLs, regras e grupos de regras do AWS WAF para proteção na camada de aplicação.
  automatic-mitigation: A mitigação automática na camada de aplicação do Shield Advanced pode contar ou bloquear requisições de ataque e gerenciar proteções personalizadas do WAF.
  visibility: O Shield Advanced expõe métricas e relatórios de ataque por meio de seu console, API e CloudWatch.
  protection-groups: Os grupos de proteção do Shield Advanced combinam recursos já protegidos para detecção e mitigação em nível de grupo; os critérios de associação podem incluir automaticamente novos recursos protegidos correspondentes, e um recurso pode pertencer a vários grupos.
  cost-eligibility: A proteção de custos do Shield Advanced é um processo de crédito de serviço para cobranças elegíveis relacionadas a ataques; os recursos devem estar protegidos antes do ataque.
  cost-web-prerequisite: Para recursos aplicáveis do CloudFront e ALB, a proteção de custos exige uma web ACL do WAF com uma regra baseada em taxa em modo Block antes do ataque.
  cost-application: As solicitações de crédito devem ser enviadas em até 15 dias após o mês de faturamento do ataque; os créditos concedidos se aplicam apenas ao uso do Shield Advanced.
  advanced-billing: O Shield Advanced tem uma taxa de assinatura mensal cobrada uma vez por família de conta pagadora elegível quando a conta pagadora é proprietária das contas vinculadas e de seus recursos, além das cobranças de uso aplicáveis.
  ddos-detected-metric: O Shield Advanced reporta uma métrica DDoSDetected do CloudWatch para cada recurso protegido. A AWS sugere um alarme quando ela for diferente de zero, o que exige uma análise mais detalhada, mas não comprova um ataque.
  api-cloudfront-headers: A AWS recomenda colocar um endpoint Regional do API Gateway atrás de uma distribuição do CloudFront gerenciada pelo cliente e encaminhar todos os cabeçalhos quando as respostas da API forem dinâmicas e não deverem ser armazenadas em cache.
  dns-reflection: Em um ataque de reflexão DNS, um endereço de origem UDP falsificado direciona as respostas DNS para a vítima; respostas maiores que as requisições amplificam o tráfego que chega à vítima.
  syn-flood: Um TCP SYN flood consome recursos de conexão deixando muitas tentativas de conexão semiabertas.
  included-waf-fees: O Shield Advanced inclui taxas padrão de web ACL, regras e requisições do AWS WAF para recursos protegidos até 50 bilhões de requisições por mês com a franquia padrão de 1.500 WCU; recursos extras do WAF e uso excedente são cobrados separadamente.
  standard-accelerators: O Shield Standard oferece aos aceleradores padrão do Global Accelerator, distribuições do CloudFront e zonas hospedadas do Route 53 proteção completa de disponibilidade contra ataques conhecidos nas camadas de rede e transporte.
cards:
  shield-001:
    q: Qual é a diferença entre o AWS Shield Standard e o Shield Advanced?
    a: O Standard oferece proteção automática contra ataques DDoS comuns de rede e transporte sem custo adicional. O Advanced exige assinatura e proteção explícita dos recursos suportados.
  shield-002:
    q: Quais recursos o AWS Shield Advanced pode proteger?
    a: Distribuições do CloudFront, zonas hospedadas do Route 53, aceleradores padrão do Global Accelerator, Application Load Balancers, Classic Load Balancers e Elastic IPs. Proteja instâncias EC2 e Network Load Balancers por meio de seus Elastic IPs.
  shield-004:
    q: Uma empresa assina o AWS Shield Advanced, mas nunca seleciona seu ALB. A assinatura protege esse ALB automaticamente?
    a: Não. Proteja o ALB explicitamente ou use uma política do Firewall Manager para Shield Advanced.
  shield-005:
    q: Uma aplicação web protegida precisa que o AWS Shield Advanced crie proteções do WAF durante uma inundação de requisições. Qual recurso se encaixa?
    a: Mitigação automática de DDoS na camada de aplicação. Configure-a para contar ou bloquear requisições de ataque por meio do WAF.
  shield-006:
    q: Quais ações a mitigação automática na camada de aplicação do AWS Shield Advanced pode tomar sobre requisições de ataque?
    a: Ela pode contar ou bloquear requisições de ataque e gerenciar proteções personalizadas do AWS WAF.
  shield-008:
    q: O que fazem os grupos de proteção do AWS Shield Advanced?
    a: Agrupam recursos já protegidos para detecção e mitigação. Os critérios de associação podem incluir automaticamente novos recursos protegidos correspondentes; o grupo não inscreve recursos desprotegidos. Um recurso pode pertencer a vários grupos.
  shield-014:
    q: Onde uma equipe pode examinar métricas e relatórios de ataque do AWS Shield Advanced?
    a: Use o console do Shield Advanced, a API ou o Amazon CloudWatch.
  shield-017:
    q: Uma organização assina o AWS Shield Advanced para dez de suas contas AWS. Ela paga dez taxas de assinatura?
    a: Não. Uma única taxa de assinatura cobre as contas assinantes em sua família de faturamento consolidado, cobrada da conta pagadora. Cada conta ainda precisa assinar o serviço.
  shield-018:
    q: Qual métrica do Amazon CloudWatch o AWS Shield Advanced publica para sinalizar um evento DDoS detectado em um recurso protegido?
    a: |-
      `DDoSDetected`.
      Crie um alarme do CloudWatch para cada recurso protegido que dispare quando a métrica for diferente de zero e, em seguida, verifique o recurso.
  shield-019:
    q: Como uma equipe deve proteger um endpoint Regional dinâmico do API Gateway com o CloudFront para resiliência a DDoS sem armazenar em cache as respostas da API?
    a: Coloque o endpoint Regional da API atrás de uma distribuição do CloudFront gerenciada pelo cliente e encaminhe todos os cabeçalhos para que o CloudFront ignore o cache.
  shield-021:
    q: Uma aplicação protegida pelo AWS Shield recebe respostas DNS grandes mesmo sem ter enviado requisições DNS. Qual mecanismo DDoS explica isso?
    a: Reflexão DNS com amplificação. O atacante coloca o endereço da vítima em requisições UDP para que servidores DNS enviem respostas maiores à vítima.
  shield-022:
    q: Uma aplicação web protegida pelo AWS Shield é sobrecarregada por requisições que são individualmente válidas para a aplicação. Qual camada de ataque precisa de proteção?
    a: Camada de aplicação, camada 7. Uma inundação de consultas web válidas pode negar o serviço; use controles na camada de aplicação, como a integração do Shield Advanced com o WAF.
  shield-023:
    q: Um serviço protegido pelo AWS Shield perde capacidade de conexão enquanto muitas tentativas de conexão TCP permanecem semiabertas. Qual ataque DDoS é esse?
    a: Um TCP SYN flood. Handshakes incompletos ocupam recursos de conexão.
  shield-024:
    q: Por que bloquear uma única origem pode falhar em parar uma inundação DDoS contra uma aplicação protegida pelo AWS Shield?
    a: O tráfego vem de múltiplos sistemas comprometidos. Bloquear um remetente pode deixar outras origens continuarem enviando a inundação.
  shield-025:
    q: Uma empresa precisa que o AWS Shield Advanced mitigue automaticamente ataques DDoS na camada de aplicação. Qual serviço da AWS o Shield Advanced usa para essa proteção?
    a: AWS WAF. O Shield Advanced pode gerenciar proteções do WAF para contar ou bloquear requisições de ataque.
  shield-028:
    q: Uma aplicação TCP usa o AWS Global Accelerator e não o CloudFront. Ela recebe proteção do AWS Shield?
    a: |-
      Sim. O Shield Standard protege aceleradores padrão contra ataques conhecidos nas camadas de rede e transporte.
      O Shield Advanced também pode proteger o acelerador.
---
O AWS Shield ajuda a manter as aplicações disponíveis durante um ataque de negação de serviço distribuída (DDoS), no qual muitos sistemas inundam um alvo com tráfego. A proteção Standard é automática. A proteção Advanced adiciona proteção configurada explicitamente para recursos suportados.

### Como funciona

1. O Shield Standard protege contra ataques comuns de rede e transporte. Eles têm como alvo a capacidade de rede ou as conexões nas camadas 3 e 4. Inundações de requisições web têm como alvo a aplicação na camada 7.
2. Assine o Advanced e selecione os recursos para proteger, ou aplique uma política do Firewall Manager. A assinatura por si só não inscreve recursos.
3. Para proteção de aplicação, use uma lista de controle de acesso da web (web ACL) do WAF, que é uma coleção de regras de filtragem de requisições. A mitigação automática na camada de aplicação pode contar ou bloquear requisições de ataque.
4. Use os relatórios do Advanced e métricas do CloudWatch, como `DDoSDetected`, para examinar eventos e disparar alarmes. Os grupos de proteção permitem que o Shield considere vários recursos protegidos em conjunto. Para arquiteturas resilientes a DDoS, coloque endpoints Regionais da API atrás de uma distribuição do CloudFront gerenciada pelo cliente encaminhando todos os cabeçalhos para conteúdo dinâmico.

| Recurso | Alvo da proteção Advanced |
|---|---|
| CloudFront, Route 53, Global Accelerator | Distribuição, zona hospedada, acelerador padrão |
| Application ou Classic Load Balancer | Load balancer |
| Instância EC2 ou Network Load Balancer | Elastic IP associado, um endereço IP público alocado à sua conta |

A reflexão DNS usa endereços de origem UDP falsificados para enviar respostas amplificadas a uma vítima. SYN floods mantêm tentativas de conexão semiabertas. Inundações na camada de aplicação enviam requisições aparentemente válidas em uma taxa que nega o serviço. Múltiplos remetentes comprometidos significam que bloquear um endereço pode deixar a inundação continuar.

Os critérios de grupo de proteção podem incluir automaticamente novos recursos protegidos correspondentes; a proteção do recurso já deve estar configurada.

O Shield Advanced inclui cobranças padrão do WAF em recursos protegidos dentro da franquia coberta de 50 bilhões de requisições por mês e limites padrão de 1.500 WCU. Recursos adicionais e uso excedente são cobrados separadamente.

### Dicas para a prova

- Se a questão mencionar alterações automáticas no WAF durante uma inundação de requisições web, pense em mitigação automática na camada de aplicação do Advanced, pois ela gerencia proteções do WAF específicas para o ataque.
- Se a questão mencionar cobranças de escalonamento relacionadas a DDoS, pense na elegibilidade à proteção de custos do Advanced, pois os créditos dependem de a proteção e os controles necessários estarem ativos antes do ataque.
- Se a questão mencionar alarme quando o Shield Advanced detectar um ataque, pense na métrica `DDoSDetected` do CloudWatch, pois ela fica diferente de zero quando o Shield detecta um possível evento DDoS.
- Se a questão mencionar proteger uma API Regional dinâmica atrás do CloudFront, pense em encaminhar todos os cabeçalhos em uma distribuição do CloudFront gerenciada pelo cliente, pois isso ignora o cache mantendo a proteção DDoS na borda.

### Para lembrar

- As camadas 3 e 4 cobrem ataques de rede e transporte; a camada 7 cobre requisições de aplicação.
- O Advanced protege recursos selecionados, incluindo recursos EC2 e NLB por meio de Elastic IPs.
- Para proteção de custos aplicável a ALB e CloudFront, configure uma regra baseada em taxa do WAF em modo Block antes de um ataque.
- Envie solicitações de crédito elegíveis em até 15 dias após o mês de faturamento do ataque. Os créditos se aplicam apenas ao uso do Shield Advanced.
- Shield Advanced: cada conta assina; uma única taxa cobre uma família de faturamento consolidado, cobrada da conta pagadora.
- `DDoSDetected`: alarme por recurso protegido quando diferente de zero; diferente de zero significa investigar melhor, não um ataque confirmado.
- O Global Accelerator conta com o Shield Standard e pode adicionar o Shield Advanced.

> **Pegadinha:** Assinar durante um ataque não torna elegíveis à proteção de custos os recursos que estavam previamente desprotegidos.
