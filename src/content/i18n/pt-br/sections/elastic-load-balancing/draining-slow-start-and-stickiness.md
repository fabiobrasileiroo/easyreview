---
source: 4b2a06dde887
title: Drenagem, início lento e aderência
facts:
  drain: O ALB interrompe novas solicitações para um destino em cancelamento de registro e dá tempo para o trabalho em andamento terminar durante o atraso de cancelamento de registro; encerrar uma conexão antes que esse atraso expire pode retornar um erro de nível 500 ao cliente.
  drain-time: O atraso de cancelamento de registro do ALB tem padrão de 300 segundos e aceita de 0 a 3600 segundos.
  drain-state: Um destino do ALB em cancelamento de registro entra no estado draining e depois em unused; uma conexão fechada pelo destino antes do fim do atraso pode gerar uma resposta de nível 500 ao cliente.
  slow: O início lento do ALB aumenta linearmente a parcela de solicitações enviada a um destino recém-saudável.
  slow-time: O início lento do ALB tem padrão de 0 segundos, o que significa desativado; o intervalo de duração quando ativado é de 30 a 900 segundos.
  slow-baseline: Um destino recém-registrado do ALB só entra em início lento quando há outro destino saudável fora do início lento.
  algorithm-limits: O início lento do ALB não pode usar menos solicitações pendentes nem aleatório ponderado; o algoritmo aleatório ponderado também não pode usar sessões aderentes.
  sticky: A aderência do ALB vincula uma sessão de cliente a um destino por meio de cookies, é ativada por grupo de destino e vem desativada por padrão.
  cookie: A aderência baseada em duração do ALB usa o cookie AWSALB; a aderência baseada em aplicação exige o cookie configurado da aplicação e um cookie gerado pelo balanceador de carga.
  sticky-failure: Se o cookie baseado em duração do ALB apontar para um destino não íntegro ou com registro cancelado, o balanceador de carga seleciona um novo destino e atualiza o cookie.
  shared-session: Um armazenamento de sessão compartilhado, como o DynamoDB ou o ElastiCache, mantém os dados de sessão independentes da instância da aplicação e os preserva quando essa instância falha.
  session-state: O estado de sessão consiste nos dados do usuário mantidos entre solicitações durante o uso de uma aplicação.
  tg-stickiness: Grupos de destino ponderados não respeitam sessões aderentes por padrão. Com a aderência de grupo de destino ativada na regra, um cookie AWSALBTG mantém o cliente no grupo de destino alcançado primeiro pela duração configurada.
  nlb-source-ip-stickiness: As sessões aderentes do Network Load Balancer seguem o endereço IP de origem do cliente, portanto todos os clientes atrás de um único dispositivo NAT chegam ao mesmo destino.
  stickiness-imbalance: As sessões aderentes do Network Load Balancer podem distribuir conexões de forma desigual entre os destinos.
  cookie-duration: A duração da aderência de um grupo de destino do ALB pode ser definida de 1 segundo a 7 dias, sendo 1 dia o padrão.
cards:
  elastic-load-balancing-006:
    q: Como um destino do ALB pode concluir solicitações ativas antes de ser removido durante a redução de escala?
    a: Use o atraso de cancelamento de registro do grupo de destino, cujo padrão é 300 segundos. Novas solicitações param enquanto o trabalho ativo é drenado; fechar conexões antes da hora pode causar erros de nível 500.
  elastic-load-balancing-007:
    q: Novos destinos do ALB ficam sobrecarregados assim que passam nas verificações de integridade. Qual configuração pode aumentar gradualmente o tráfego deles?
    a: O início lento. Ele aumenta linearmente a parcela de solicitações ao longo de 30 a 900 segundos e exige um destino saudável fora do início lento. Não pode usar menos solicitações pendentes nem aleatório ponderado.
  elastic-load-balancing-008:
    q: A aderência do ALB faz com que sessões locais na instância sobrevivam à falha de um destino?
    a: Não. O ALB escolhe outro destino quando o original fica não íntegro ou tem seu registro cancelado. Mantenha o estado de sessão em um armazenamento compartilhado, como o DynamoDB ou o ElastiCache, para que ele seja independente da instância com falha.
  elastic-load-balancing-027:
    q: Quais padrões de grupo de destino do ALB controlam drenagem, aquecimento e afinidade de sessão?
    a: O atraso de cancelamento de registro é de 300 segundos. O início lento vem desativado com valor 0. As sessões aderentes vêm desativadas.
  elastic-load-balancing-057:
    q: Uma regra do ALB envia 10 por cento das solicitações para um novo grupo de destino em um teste curto, e a aderência de grupo de destino está ativada com longa duração. O que acontece com os clientes roteados primeiro ao novo grupo?
    a: Eles continuam retornando a ele pela duração da aderência porque o cookie AWSALBTG os fixa, fazendo o teste receber mais tráfego ao longo do tempo do que o peso sugere.
  elastic-load-balancing-078:
    q: Um Network Load Balancer usa sessões aderentes e muitos usuários estão atrás de um único dispositivo NAT corporativo. Por que um único destino recebe a maior parte do tráfego?
    a: A aderência do NLB segue o endereço IP de origem, e todos esses usuários compartilham o endereço do NAT. A aderência do ALB usa cookies em vez disso.
  elastic-load-balancing-121:
    q: Por que as sessões aderentes do Network Load Balancer podem levar a tráfego desigual entre destinos?
    a: A aderência envia repetidamente as conexões de um endereço IP de origem do cliente para o mesmo destino.
---
Os atributos de grupo de destino do ALB controlam como os destinos entram em serviço, saem de serviço e mantêm agrupadas as solicitações de um cliente. Drenagem significa concluir o trabalho ativo após a interrupção de novas solicitações. O início lento distribui o aquecimento de um novo destino ao longo do tempo. A aderência, também chamada de afinidade de sessão, usa cookies para manter uma sessão em um único destino.

### Como funciona

1. Ative o início lento para elevar linearmente a parcela de solicitações de um destino recém-saudável ao longo de uma duração configurada. Um destino recém-registrado precisa de outro destino saudável fora do início lento.
2. Selecione um algoritmo de roteamento.

   O início lento não pode ser combinado com menos solicitações pendentes nem com aleatório ponderado. O algoritmo aleatório ponderado também não pode ser combinado com sessões aderentes.

3. Ative a aderência por grupo de destino se uma sessão de cliente precisar de um único destino. A aderência baseada em duração usa `AWSALB`. A aderência baseada em aplicação usa o cookie configurado da aplicação mais um cookie do balanceador de carga. Um cookie é um valor que o cliente retorna nas solicitações seguintes.
4. Cancele o registro de um destino que está saindo. Ele entra em `draining`, para de receber novas solicitações e permite que o trabalho ativo seja concluído. O atraso padrão é de 300 segundos antes de passar para `unused`. Mantenha a aplicação em execução enquanto o trabalho ativo é drenado; fechar uma conexão antes de o atraso expirar pode gerar uma resposta de nível 500 ao cliente.
5. Se um cookie baseado em duração apontar para um destino não íntegro ou com registro cancelado, o ALB escolhe um novo destino e atualiza o cookie.

O estado de sessão são os dados da aplicação mantidos entre as solicitações de um usuário. Um armazenamento compartilhado, como o DynamoDB ou o ElastiCache, mantém esses dados independentes de uma instância da aplicação, permitindo que sobrevivam à falha dessa instância.

### Dicas para a prova

- Se a questão mencionar que sessões aderentes do Network Load Balancer sobrecarregam um destino, pense em distribuição desigual, porque os clientes que compartilham um IP de origem permanecem vinculados a um único destino.
- Se a questão mencionar que solicitações ativas falham durante a remoção, pense no atraso de cancelamento de registro e no comportamento de desligamento do destino, porque fechar conexões antes do fim da drenagem pode causar erros de nível 500.
- Se a questão mencionar que um novo destino precisa de aquecimento, pense em início lento com um algoritmo compatível, porque ele aumenta a parcela do destino gradualmente.
- Se a questão mencionar que cada solicitação em uma sessão deve usar um único destino, pense em aderência, porque os cookies identificam o destino selecionado.
- Se a questão mencionar que as sessões devem sobreviver a um destino com falha, pense em um armazenamento de sessão compartilhado, porque a afinidade de roteamento não preserva dados locais da instância.
- Se a questão mencionar para manter pequeno um teste ponderado do ALB, pense em deixar a aderência de grupo de destino desativada, porque o cookie AWSALBTG mantém os clientes no grupo alcançado primeiro.

### Para lembrar

- Atraso de cancelamento de registro: 300 segundos por padrão, configurável de 0 a 3600 segundos.
- Início lento: desativado por padrão com valor 0; intervalo quando ativado de 30 a 900 segundos.
- Aderência: desativada por padrão, ativada por grupo de destino.
- Cookie baseado em duração: `AWSALB`, de 1 segundo a 7 dias, 1 dia por padrão.
- A aderência do NLB segue o IP de origem do cliente; clientes atrás de um único NAT chegam a um único destino.

> **Pegadinha:** A aderência não mantém um destino com falha disponível. O ALB seleciona outro destino quando o cookie baseado em duração aponta para um destino não íntegro ou com registro cancelado.
