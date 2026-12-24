---
source: 597b3027d52b
title: Escopo da web ACL e ações de regra
facts:
  acl: Uma lista de controle de acesso à web (web ACL) do WAF, também chamada de protection pack, associa regras de inspeção de requisições a recursos protegidos.
  association: Cada recurso protegido pode ter apenas uma web ACL; uma web ACL pode proteger vários recursos compatíveis.
  priority: O WAF avalia as regras da menor para a maior prioridade numérica, parando em uma ação terminal ou no fim das regras.
  allow-block: Allow e Block encerram a avaliação da web ACL; Block impede que o recurso protegido receba a requisição.
  count: Count registra a requisição correspondente e continua avaliando regras posteriores.
  token: CAPTCHA e Challenge continuam a avaliação quando há um token válido; caso contrário, encerram a avaliação e solicitam um desafio visual ou em segundo plano.
  default: Se nenhuma regra produzir uma ação terminal, o WAF aplica a ação padrão da web ACL.
  testing: A AWS recomenda testar e ajustar o WAF em staging e, em seguida, usar Count no tráfego de produção antes de ativar o bloqueio.
  ip-set: Uma instrução de correspondência de IP set verifica o IP da requisição contra uma lista de intervalos CIDR; uma regra Allow sobre ela com ação padrão Block restringe o acesso a esses intervalos.
  size-constraint: Uma instrução de restrição de tamanho (size constraint) do AWS WAF compara o tamanho em bytes de um componente da requisição, como query string ou corpo, com um número definido, sem inspecionar seu conteúdo.
  wcu: Uma web ACL (protection pack) pode usar até 5.000 WAF capacity units (WCUs), e um grupo de regras pode ter no máximo 5.000 WCUs. A capacidade de um grupo de regras é fixa na criação.
  wcu-pricing: Pela precificação do AWS WAF até 31 de janeiro de 2027, o preço por requisição de uma web ACL inclui 1.500 WCUs e cada 500 WCUs adicionais gera uma cobrança por requisição. A partir de 1º de fevereiro de 2027, a proteção básica inclui até 2.500 WCUs por web ACL (mais mediante aumento no Service Quotas) e o preço por requisição não depende mais das WCUs usadas.
  request-components: Instruções de regra do AWS WAF podem inspecionar componentes da requisição, como método HTTP, um único cabeçalho ou todos os cabeçalhos, cookies, caminho da URI, query string e corpo.
  logical-statements: Instruções lógicas de regra combinam ou negam instruções aninhadas com AND, OR e NOT.
  body-inspection-limits: A inspeção do corpo no AWS WAF cobre os primeiros 8 KB para Application Load Balancer e AppSync. CloudFront, API Gateway, Cognito, App Runner, Verified Access e Bedrock AgentCore Gateway têm padrão de 16 KB e suportam um limite configurado maior.
  string-match-modes: Instruções de correspondência de string do AWS WAF podem comparar um componente inteiro da requisição, seu início ou fim, uma string contida ou uma palavra contida.
  later-rule-labels: Uma regra correspondente do AWS WAF pode anexar rótulos (labels) que regras posteriores na mesma avaliação da web ACL inspecionam; esses rótulos ficam disponíveis apenas se a avaliação continuar e não persistem após o término da avaliação.
  web-acl-default-action: Toda web ACL do AWS WAF tem uma ação padrão, Allow ou Block, aplicada às requisições que nenhuma regra encerrou.
cards:
  waf-004:
    q: Como o AWS WAF avalia as regras de uma web ACL e escolhe a ação final?
    a: Menor prioridade numérica primeiro. Allow e Block encerram; Count continua. CAPTCHA e Challenge continuam com token válido e encerram caso contrário. Se nada encerrar, aplica-se a ação padrão.
  waf-005:
    q: Como uma equipe deve testar uma nova regra do AWS WAF antes de bloquear requisições em produção?
    a: Testar e ajustar em staging e depois usar Count com tráfego de produção antes de aplicar a restrição. Count permite que a avaliação continue para regras posteriores.
  waf-007:
    q: Quantas web ACLs do AWS WAF podem proteger um recurso, e uma ACL pode proteger vários recursos?
    a: Um recurso pode ter uma web ACL. Uma ACL pode proteger vários recursos compatíveis.
  waf-008:
    q: Uma regra Allow do WAF executa antes de uma regra Count e ambas corresponderiam à requisição. A regra Count a registra?
    a: Não. Allow encerra a avaliação. Coloque Count primeiro se ela precisar observar as requisições aceitas pela regra Allow.
  waf-023:
    q: Em uma web ACL do AWS WAF que protege o CloudFront, como devem ser tratadas as requisições de endereços IP fora do conjunto CIDR aprovado?
    a: Bloquear por padrão as requisições fora dos intervalos CIDR aprovados, usando um IP set e uma regra Allow para os intervalos correspondentes.
  waf-024:
    q: Uma aplicação web deve rejeitar requisições cuja query string tenha mais de 100 bytes. Qual instrução de regra do AWS WAF se adequa?
    a: Uma instrução de restrição de tamanho (size constraint) na query string com comparação maior que (greater-than).
  waf-027:
    q: Uma regra do AWS WAF deve bloquear requisições que tenham um valor específico de cabeçalho E venham de fora de um país. Como isso é construído?
    a: Aninhar uma instrução de correspondência de cabeçalho e uma instrução de correspondência geográfica negada dentro de uma instrução lógica AND.
  waf-036:
    q: Uma equipe de aplicação quer testar uma regra do AWS WAF contra tráfego de produção antes de bloquear requisições. Qual ação de regra deve usar?
    a: Usar Count. Ela registra as requisições correspondentes e continua avaliando regras posteriores.
  waf-037:
    q: Uma regra do AWS WAF deve corresponder a um caminho de URI que começa com uma string específica. Qual instrução e comparação se adequam?
    a: Uma instrução de correspondência de string usando Starts with string. Outras comparações incluem exact, ends with, contains string e contains word.
  waf-039:
    q: Uma empresa quer restringir uma aplicação protegida pelo AWS WAF a uma lista de intervalos IP confiáveis. Como configurar a web ACL?
    a: Usar um IP set com uma regra Allow e definir a ação padrão da web ACL como Block.
  waf-043:
    q: Uma web ACL do AWS WAF deve aceitar apenas requisições de uma pequena lista de intervalos IP de parceiros. Como definir a ação padrão e as regras?
    a: Definir a ação padrão como Block e adicionar uma regra que permita o IP set dos parceiros. A ação padrão se aplica às requisições que nenhuma regra encerrou.
diagrams:
  waf-rule-evaluation:
    title: Avaliação quando nenhuma regra encerra
    nodes:
      count:
        label: Correspondência Count
      next:
        label: Regras posteriores
      default:
        label: Ação padrão
    steps:
      - Continuar avaliação
      - Nenhuma correspondência terminal
---
O AWS WAF filtra requisições web usando uma lista de controle de acesso à web (web ACL), também chamada de protection pack. Uma web ACL contém regras associadas a um endpoint de aplicação compatível e permite escolher quais requisições correspondentes serão permitidas, bloqueadas, contadas ou desafiadas.

### Como funciona

1. Associe a web ACL a um recurso compatível. Cada recurso pode ter uma web ACL; uma ACL pode proteger vários recursos compatíveis.
2. O WAF avalia as regras em ordem crescente de prioridade numérica. Uma ação terminal encerra a avaliação imediatamente.
3. Se nenhuma regra encerrar a avaliação, o WAF aplica a ação padrão configurada. Uma regra correspondente pode adicionar rótulos (labels) para regras posteriores na mesma avaliação; esses rótulos ficam disponíveis apenas se a avaliação continuar e não persistem depois.
4. Teste em staging e use Count com tráfego de produção antes de ativar o bloqueio.

| Ação | Efeito na avaliação |
|---|---|
| Allow | Aceita e encerra |
| Block | Rejeita e encerra antes de o recurso protegido receber a requisição |
| Count | Registra a correspondência e continua |
| CAPTCHA ou Challenge | Continua com um token de verificação válido; caso contrário, encerra e solicita que o cliente resolva um desafio visual ou em segundo plano |

Instruções de correspondência de string comparam um componente inteiro da requisição, seu início ou fim, uma string contida ou uma palavra contida. Para o corpo da requisição, a inspeção no ALB e no AppSync cobre os primeiros 8 KB. CloudFront, API Gateway, Cognito, App Runner, Verified Access e Bedrock AgentCore Gateway têm padrão de 16 KB e aceitam um limite configurado maior.

Rótulos (labels) permanecem apenas durante a avaliação da web ACL e não persistem após o encerramento.

### Dicas para a prova

- Se a questão mencionar que as métricas de Count não registram requisições aceitas por uma regra Allow anterior, pense na ordem de prioridade, pois Allow encerra a avaliação antes que Count possa ser executada.
- Se a questão mencionar reutilizar a classificação de uma regra anterior, pense em rótulos (labels) e em uma regra posterior de correspondência de rótulo, pois os rótulos ficam disponíveis apenas quando a avaliação continua.
- Se a questão mencionar permitir apenas poucas origens, pense em ação padrão Block com uma regra Allow, pois a ação padrão cobre as requisições que nenhuma regra encerrou.

### Para lembrar

- A menor prioridade numérica é executada primeiro.
- Cada recurso tem no máximo uma web ACL.
- Allow e Block encerram a avaliação. Count continua.
- CAPTCHA e Challenge dependem da validade do token.
- Inspeção do corpo: 8 KB para ALB e AppSync; 16 KB por padrão para os serviços configuráveis listados.
- Rótulos valem apenas para a avaliação atual da web ACL.
- Exemplos de partes inspecionáveis: método, cabeçalhos, cookies, caminho da URI, query string e corpo. AND, OR e NOT combinam instruções.

> **Pegadinha:** Count não garante que a requisição chegue à aplicação. Uma regra posterior ou a ação padrão ainda pode bloqueá-la.
