---
source: a874fb72606b
title: Endpoints de firewall e roteamento
facts:
  firewall-purpose: O Network Firewall filtra pacotes com regras stateless e inspeciona fluxos de tráfego com regras stateful capazes de realizar inspeção profunda dos payloads dos pacotes.
  firewall-subnets: Para firewalls de VPC, forneça uma sub-rede em cada Zona de Disponibilidade selecionada; reserve as sub-redes de endpoint exclusivamente para o Network Firewall.
  own-subnet: Um endpoint de firewall não consegue filtrar o tráfego que entra ou sai da sub-rede onde o endpoint reside.
  endpoint-associations: Associações de endpoints de VPC permitem múltiplos endpoints em uma Zona de Disponibilidade e endpoints em VPCs adicionais, limitados às zonas suportadas pelos endpoints de VPC do firewall primário.
  routing: Após criar um firewall, atualize as tabelas de rotas da VPC para inserir seus endpoints no caminho do tráfego, incluindo ambas as direções para filtrar o tráfego de entrada e de saída.
  internet-path: Na topologia documentada de internet gateway, as rotas da sub-rede do cliente direcionam o tráfego de internet para o endpoint de firewall, as rotas do gateway direcionam o tráfego de retorno para ele e as rotas da sub-rede do firewall direcionam o tráfego de internet para o gateway.
  symmetric-flow: A inspeção stateful exige que o tráfego de solicitação e resposta de um fluxo passe pelo mesmo endpoint de firewall.
  logging-destinations: O Network Firewall pode enviar logs de fluxo, de alerta e de TLS do mecanismo stateful para o S3, CloudWatch Logs ou um fluxo de entrega do Firehose.
  manager-models: O Firewall Manager oferece suporte a implantações distribuídas do Network Firewall, a um firewall centralizado em uma única VPC e à importação de firewalls existentes para gerenciamento de políticas.
  tgw-attached: Um Network Firewall pode ser anexado diretamente a um transit gateway como um anexo de firewall, oferecendo inspeção centralizada sem provisionar endpoints de firewall em uma VPC de inspeção.
  tls-inspection: Uma configuração de inspeção TLS permite que o Network Firewall descriptografe tráfego TLS de entrada e de saída, inspecione-o com regras stateful e o criptografe novamente antes do encaminhamento.
  tls-inspection-certificates: A inspeção TLS do AWS Network Firewall usa certificados de servidor de domínio no AWS Certificate Manager para tráfego de entrada e um certificado de autoridade certificadora importado no ACM para tráfego de saída.
  alert-log-actions: Os logs de alerta do Network Firewall registram o tráfego que corresponde a regras stateful com a ação drop, alert ou reject; para o mecanismo de firewall de uma política Next Generation, regras drop e reject só são registradas se incluírem a palavra-chave alert.
cards:
  network-firewall-001:
    q: O que o AWS Network Firewall inspeciona e onde seus endpoints de VPC são posicionados?
    a: Regras stateless de pacotes e inspeção stateful de fluxos, incluindo inspeção do payload dos pacotes. Posicione os endpoints em sub-redes dedicadas de firewall nas Zonas de Disponibilidade selecionadas.
  network-firewall-002:
    q: Uma equipe cria um AWS Network Firewall, mas o tráfego da aplicação não é inspecionado. O que ela deve verificar?
    a: Verifique as tabelas de rotas da VPC. Insira os endpoints de firewall no caminho de tráfego necessário e roteie ambas as direções pelo mesmo endpoint para a inspeção stateful.
  network-firewall-004:
    q: Uma aplicação compartilha a sub-rede de endpoint do AWS Network Firewall e seu tráfego ignora a inspeção. Por quê?
    a: Um endpoint de firewall não consegue inspecionar o tráfego que entra ou sai da sub-rede onde ele reside. Mova a aplicação para uma sub-rede separada e roteie seu tráfego pelo endpoint.
  network-firewall-005:
    q: Como uma equipe deve rotear o tráfego para inspeção stateful pelo AWS Network Firewall?
    a: Roteie ambas as direções de cada fluxo de tráfego pelo mesmo endpoint de firewall.
  network-firewall-006:
    q: Quais modelos de gerenciamento do Firewall Manager estão disponíveis para o AWS Network Firewall em uma organização?
    a: Implantação distribuída, implantação centralizada em uma única VPC e importação de firewalls existentes.
  network-firewall-012:
    q: Uma empresa roteia o tráfego de VPC pelo AWS Transit Gateway e deseja inspeção centralizada com o AWS Network Firewall sem criar uma VPC de inspeção. O que atende ao requisito?
    a: Um firewall anexado ao transit gateway.
  network-firewall-013:
    q: As regras stateful do AWS Network Firewall precisam inspecionar payloads HTTPS. O que é necessário?
    a: Uma configuração de inspeção TLS, que descriptografa, inspeciona e criptografa novamente o tráfego.
  network-firewall-021:
    q: Uma implantação do AWS Network Firewall precisa inspecionar tráfego TLS de entrada e de saída. Quais certificados sua configuração de inspeção TLS deve usar?
    a: Certificados de servidor no ACM para os domínios de entrada e um certificado de CA importado no ACM para inspeção de saída.
  network-firewall-034:
    q: Os logs de alerta do AWS Network Firewall são enviados para o Amazon S3. O tráfego que corresponde a uma regra stateful pass aparece neles?
    a: |-
      Não. Os logs de alerta cobrem regras com a ação drop, alert ou reject.
      Os logs de fluxo registram os fluxos de tráfego.
diagrams:
  network-firewall-internet-path:
    title: Exemplo de caminho de saída; o tráfego de retorno usa o mesmo endpoint
    nodes:
      n0:
        label: Carga de trabalho EC2
      n1:
        label: Endpoint de firewall
    steps:
      - A rota da sub-rede do cliente envia o tráfego destinado à internet para o endpoint de firewall.
      - A rota da sub-rede do firewall envia o tráfego inspecionado destinado à internet para o internet gateway; o roteamento de retorno insere o mesmo endpoint.
---
O AWS Network Firewall filtra o tráfego da VPC roteado por seus endpoints de firewall. Regras stateless filtram pacotes individuais, enquanto regras stateful inspecionam fluxos e podem examinar payloads de pacotes. Um endpoint é o ponto de inserção para inspeção. Criar o firewall e direcionar pacotes por ele são etapas distintas da configuração.

### Como funciona

1. Reserve sub-redes dedicadas de firewall nas Zonas de Disponibilidade selecionadas. Mantenha os recursos da aplicação em outras sub-redes.
2. Crie os endpoints com a política de firewall. Uma política seleciona as regras stateless de pacotes e as regras stateful de inspeção de fluxo.
3. Atualize as tabelas de rotas, que escolhem o próximo destino dos pacotes, para inserir o endpoint no caminho necessário. No exemplo do internet gateway, a sub-rede do cliente envia o tráfego de internet para o endpoint e a sub-rede do firewall o envia para o gateway.
4. Roteie a resposta pelo mesmo endpoint. A inspeção stateful precisa das duas direções do fluxo, ou seja, dos pacotes relacionados de solicitação e resposta.
5. Configure o registro de logs do mecanismo stateful quando necessário. Use o Firewall Manager para implantações gerenciadas centralmente em toda uma organização.

| Modelo do Firewall Manager | Implantação |
|---|---|
| Distribuído | Firewalls e endpoints em contas e VPCs dentro do escopo |
| Centralizado | Um firewall em uma única VPC |
| Importar firewalls existentes | Firewalls existentes governados por uma política do Firewall Manager |

### Dicas para a prova

- Se a questão mencionar que existe um firewall, mas o tráfego passa sem inspeção, pense em tabelas de rotas, pois o endpoint inspeciona o tráfego roteado por ele.
- Se a questão mencionar que solicitações e respostas seguem caminhos de firewall diferentes, pense em roteamento simétrico, pois a inspeção stateful precisa do mesmo endpoint nas duas direções.
- Se a questão mencionar enviar logs de fluxo do firewall para um stream, pense em um destino de log do Firehose, pois o Network Firewall oferece suporte direto a ele.
- Se a questão mencionar ausência de entrada no log de alerta para tráfego descartado em uma política Next Generation, pense na falta da palavra-chave `alert`, pois as regras drop do mecanismo de firewall não geram alerta por si sós.

### Para lembrar

- Reserve sub-redes de endpoint exclusivamente para o Network Firewall.
- Um endpoint não consegue inspecionar o tráfego que entra ou sai da sub-rede onde ele reside.
- Associações de endpoint dão suporte a endpoints e VPCs adicionais dentro das restrições de zona documentadas.
- Os destinos de log stateful são S3, CloudWatch Logs e Firehose; os tipos de log incluem fluxo, alerta e TLS.
- Um firewall pode ser anexado diretamente a um transit gateway.
- A inspeção TLS descriptografa, inspeciona e criptografa novamente o tráfego. A inspeção de entrada usa certificados de servidor de domínio no AWS Certificate Manager (ACM); a inspeção de saída usa um certificado de autoridade certificadora (CA) importado no ACM.

> **Pegadinha:** Adicionar um firewall sem alterar as rotas necessárias não coloca o tráfego da aplicação no caminho de inspeção.
