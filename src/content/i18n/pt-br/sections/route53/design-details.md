---
source: 104f7eb37731
title: Casos extremos de roteamento e DNS
facts:
  accelerator-alias: Um alias do Route 53 pode rotear um nome de host da aplicação para um Global Accelerator.
  accelerator-network: Um Global Accelerator padrão roteia por meio de endereços IP fixos de ponto de entrada para endpoints regionais íntegros usando configurações de localização, integridade e roteamento.
  dnssec: O DNSSEC signing do Route 53 assina cada resposta de uma zona hospedada com criptografia de chave pública, para que resolvedores DNS possam verificar se as respostas vieram do Route 53 e não foram adulteradas.
  ptr: Um registro PTR do Route 53 mapeia um endereço IP para um nome de domínio para DNS reverso.
  geo-default: Um registro padrão de geolocalização cobre endereços não mapeados e locais sem registro correspondente; sem ele, essas consultas não recebem resposta.
  zero-weight-fallback: Com verificações de integridade em registros ponderados, o Route 53 considera primeiro apenas registros com peso diferente de zero e usa registros com peso zero somente quando todos os registros com peso diferente de zero não estão íntegros.
  all-unhealthy: Quando nenhum registro em um grupo está íntegro, o Route 53 trata todos como íntegros e continua respondendo de acordo com a política de roteamento.
  weighted-healthy: Para roteamento ponderado ativo-ativo com verificações de integridade, o Route 53 pode excluir registros não íntegros enquanto houver registros íntegros.
cards:
  route53-040:
    q: Uma equipe precisa de um nome de host personalizado e IPs de entrada de rede fixos para endpoints íntegros da aplicação entre Regiões. Qual combinação da AWS atende ao requisito?
    a: Um alias do Route 53 para um Global Accelerator padrão. O acelerador roteia o tráfego pelos seus pontos de entrada de IP fixos até endpoints regionais íntegros.
  route53-066:
    q: Um banco precisa proteger seu domínio público contra DNS spoofing para que os resolvedores possam verificar as respostas do Route 53. Qual recurso do Route 53 atende?
    a: "**DNSSEC signing** na zona hospedada pública."
  route53-098:
    q: Qual registro do Amazon Route 53 mapeia um endereço IP de volta para um nome de domínio?
    a: Um registro PTR fornece o mapeamento de DNS reverso.
  route53-017:
    q: Por que o roteamento por geolocalização do Route 53 deve incluir um registro padrão?
    a: Ele cobre endereços IP não mapeados e locais sem um registro específico. Sem um padrão, essas consultas não recebem resposta.
  route53-078:
    q: Registros ponderados do Amazon Route 53 possuem verificações de integridade, e um registro com peso zero aponta para uma página de manutenção. Quando o Route 53 retorna o registro com peso zero?
    a: Somente quando todos os registros com peso diferente de zero não estão íntegros.
  route53-079:
    q: Todos os registros de um grupo ponderado do Amazon Route 53 falham na verificação de integridade. O Route 53 para de responder às consultas DNS para esse nome?
    a: Não. Ele trata todos os registros como íntegros e responde conforme a política de roteamento.
  route53-100:
    q: Como o Amazon Route 53 lida com um registro não íntegro em um grupo ponderado ativo-ativo com verificação de integridade?
    a: Ele pode excluir o registro não íntegro e responder usando os registros íntegros.
---
O Route 53 pode direcionar respostas DNS por localização, aplicar comportamento de integridade a registros ponderados, assinar respostas de zonas públicas, mapear endereços IP de volta para nomes e apontar aliases para o Global Accelerator.

### Como funciona

1. Use o roteamento por geolocalização para selecionar pela localização do usuário. Um registro padrão cobre locais e endereços sem correspondência.
2. Com verificações de integridade em registros ponderados, o Route 53 considera primeiro os registros com peso diferente de zero e usa registros com peso zero somente quando todos os registros com peso diferente de zero não estão íntegros. Quando nenhum registro passa na verificação de integridade, o Route 53 responde como se todos estivessem íntegros, ainda seguindo a política.
3. Para roteamento ponderado ativo-ativo com verificações de integridade, o Route 53 pode excluir registros não íntegros enquanto houver registros íntegros.
4. Um alias do Route 53 pode apontar um nome de host da aplicação para um Global Accelerator padrão. O acelerador roteia por meio de endereços IP fixos de ponto de entrada para endpoints regionais íntegros usando configurações de localização, integridade e roteamento.
5. O DNSSEC signing usa criptografia de chave pública para assinar cada resposta de uma zona hospedada pública, para que resolvedores possam verificar que as respostas vieram do Route 53 e não foram alteradas.
6. Um registro PTR mapeia um endereço IP para um nome de domínio para DNS reverso.

### Dicas para a prova

- Se a questão mencionar que alguns locais não têm registro de geolocalização correspondente, pense em um registro padrão, pois sem ele essas consultas não recebem resposta.
- Se a questão mencionar que um registro com peso zero deve ser usado apenas depois que os destinos ponderados falharem nas verificações de integridade, pense em fallback de peso zero, pois o Route 53 só o considera quando todos os registros com peso diferente de zero não estão íntegros.
- Se a questão mencionar que todos os registros em um grupo ponderado não estão íntegros, pense que o Route 53 ainda responde de acordo com a política, pois trata todos os registros como íntegros nesse caso.
- Se a questão mencionar que um nome de host personalizado precisa de IPs de entrada de rede fixos e endpoints regionais íntegros, pense em um alias do Route 53 para um Global Accelerator padrão.
- Se a questão mencionar que os resolvedores devem verificar respostas DNS públicas contra spoofing ou adulteração, pense em DNSSEC signing.
- Se a questão mencionar mapear um endereço IP de volta para um nome de domínio, pense em PTR.

### Para lembrar

- Um registro padrão de geolocalização cobre locais e endereços IP sem correspondência.
- Registros com peso zero são considerados apenas quando todos os registros com peso diferente de zero não estão íntegros.
- Se nenhum registro em um grupo estiver íntegro, o Route 53 trata todos como íntegros e ainda responde.
- O Global Accelerator padrão usa endereços IP fixos de ponto de entrada.

> **Pegadinha:** Um registro com peso zero não é usado apenas por existir; o Route 53 só o considera quando todos os registros com peso diferente de zero não estão íntegros.
