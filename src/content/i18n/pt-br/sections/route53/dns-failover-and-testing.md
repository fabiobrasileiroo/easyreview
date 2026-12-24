---
source: 51d26a434a73
title: Failover de DNS e testes
facts:
  primary: Com verificações de integridade em ambos os registros de failover, o Route 53 retorna o primário enquanto ele está íntegro.
  secondary: Quando o primário verificado não está íntegro e o secundário verificado está íntegro, o Route 53 retorna o secundário.
  unchecked-secondary: Um secundário sem verificação de integridade é retornado sempre que o primário não está íntegro, mesmo que o recurso secundário tenha falhado.
  cache: Resolvedores podem continuar retornando uma resposta em cache até que seu TTL expire.
  ttl-advice: Para registros associados a verificações de integridade, a AWS recomenda um TTL de 60 segundos ou menos.
  async: Consultas DNS usam o status de integridade existente em vez de iniciar uma sondagem.
  active-passive: "O failover ativo-passivo usa a política de roteamento de failover: o Route 53 responde com os recursos primários íntegros e só alterna para os recursos secundários quando todos os primários não estão íntegros."
  control-data-plane: Para DNS público e privado do Route 53 e verificações de integridade, o plano de controle, que lida com alterações de registros e verificações de integridade, fica em us-east-1, enquanto os planos de dados que respondem a consultas e executam verificações de integridade são distribuídos globalmente.
cards:
  route53-003:
    q: A alteração na integridade do failover do Route 53 muda imediatamente a resposta DNS de todos os clientes?
    a: Não. Os resolvedores podem continuar retornando uma resposta anterior em cache até que seu TTL expire.
  route53-043:
    q: Um primário do Route 53 falha, e o secundário não tem verificação de integridade. O Route 53 verifica se o secundário funciona antes de retorná-lo?
    a: Não. Ele retorna o secundário sem verificação mesmo que o recurso não esteja íntegro.
  route53-067:
    q: Os usuários devem ver uma página de erro estática do S3 somente quando o ALB que atende o site não estiver íntegro. Qual configuração do Route 53 atende?
    a: "Failover ativo-passivo: um registro de failover primário para o ALB com uma verificação de integridade e um registro secundário (um alias para o endpoint de site do S3) que o Route 53 retorna somente quando o primário não está íntegro."
  route53-082:
    q: Um design de failover do Route 53 precisa funcionar durante uma interrupção Regional. Por que depender de verificações de integridade em vez de editar registros DNS durante o evento?
    a: |-
      Verificações de integridade e respostas DNS são executadas no plano de dados distribuído globalmente.
      Alterações de registros usam o plano de controle em us-east-1, que uma interrupção pode prejudicar.
diagrams:
  route53-dns-failover:
    title: Failover de DNS entre endpoints regionais
    nodes:
      client:
        label: Cliente
        sub: usa DNS em cache
        info: Um resolvedor pode reutilizar uma resposta DNS em cache até que seu TTL expire.
      dns:
        sub: registros de failover
        info: Com ambos os registros verificados, retorna o primário íntegro ou, caso contrário, o secundário íntegro. Se ambos falharem, retorna o primário.
      primary:
        label: Endpoint primário
        sub: Região A
        info: Registro de failover primário usando uma verificação de integridade ou integridade de destino do alias aplicável.
      secondary:
        label: Secundário
        sub: Região B
        info: Registro de failover secundário. Um secundário sem verificação é tratado como íntegro.
    edges:
      client>dns: Consulta DNS
      dns>primary: íntegro
      dns>secondary: primário não íntegro
    steps:
      - O resolvedor consulta o Route 53 quando sua resposta em cache expira.
      - Enquanto o primário estiver íntegro, o Route 53 responde com o registro primário.
      - Se o primário não estiver íntegro e o secundário estiver íntegro, retorna o secundário. Se ambos os registros verificados não estiverem íntegros, retorna o primário.
---
O roteamento de failover do Route 53 altera a resposta DNS de um recurso primário para um em espera. Ele usa o status de integridade registrado, enquanto os caches dos resolvedores recursivos controlam quando um cliente recebe uma resposta atualizada.

### Como funciona

1. Configure registros de failover primário e secundário para o nome da aplicação, com verificações de integridade ou integridade de destino do alias aplicável.
2. Com verificações em ambos os registros, o Route 53 retorna o primário enquanto ele estiver íntegro. Quando o primário não estiver íntegro, ele retorna o secundário se esse registro estiver íntegro.
3. Um secundário sem verificação é retornado sempre que o primário falha, independentemente da condição real do recurso secundário.
4. Um resolvedor pode continuar retornando uma resposta anterior até que seu TTL expire. TTL significa o tempo que uma resposta pode permanecer em cache.

### Dicas para a prova

- Se a questão mencionar que o secundário deve responder apenas após uma falha do primário, pense em registros de failover, pois a política de roteamento implementa seleção ativo-passivo.
- Se a questão mencionar que os resolvedores ainda retornam o primário após a falha na verificação, pense em TTL, pois uma resposta em cache evita outra consulta ao Route 53.
- Se a questão mencionar exibir uma página de erro do S3 após a falha do ALB primário, pense em um alias primário para o ALB e um alias secundário para o S3, pois o roteamento de failover seleciona o recurso em espera depois que o primário fica não íntegro.

### Para lembrar

- A AWS recomenda um TTL de 60 segundos ou menos para registros com verificação de integridade.
- As sondagens são executadas separadamente das consultas DNS.
- Plano de controle (alterações de registros e verificações de integridade): us-east-1. Plano de dados (respostas, verificações de integridade): global.

> **Pegadinha:** Um secundário sem verificação é tratado como íntegro mesmo que seu recurso esteja indisponível.
