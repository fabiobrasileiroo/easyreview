---
source: 6130a5842d64
title: Inspeção de tráfego e portas FTP
facts:
  mirror-non-vpc-filter: Um filtro do Traffic Mirroring pode isolar o tráfego externo à VPC rejeitando pacotes de saída destinados ao CIDR da VPC local e pacotes de entrada originados nela, e aceitando o tráfego restante.
  gateway-ingress-inspection: Uma tabela de rotas de gateway, associada a um gateway da internet ou gateway privado virtual, pode direcionar o tráfego de entrada de uma sub-rede da VPC para a interface de rede de um appliance de segurança.
  local-route-replacement: Uma rota local da VPC pode apontar para a interface de rede de um appliance em vez do roteamento local; seu destino pode ser restaurado para local posteriormente.
  ftp-transfer-ports: Para um servidor FTP do AWS Transfer Family em uma VPC, configure a porta TCP 21 para controle e as portas 8192 a 8200 para dados.
  appliance-src-dst: Uma instância EC2 que atua como appliance intermediário em uma VPC, encaminhando tráfego de outros hosts, deve ter a verificação de origem/destino desativada.
cards:
  vpc-125:
    q: Uma equipe de segurança deseja inspecionar o tráfego que entra ou sai de uma Amazon VPC, excluindo o tráfego interno da VPC. O que ela pode usar?
    a: Usar um filtro do Traffic Mirroring da VPC que exclua o tráfego dentro da VPC local e aceite o tráfego restante.
  vpc-139:
    q: Como uma Amazon VPC pode inspecionar o tráfego que chega pelo seu gateway da internet antes que ele alcance uma sub-rede de aplicação?
    a: Associar uma tabela de rotas de gateway ao gateway da internet e rotear o tráfego de entrada da sub-rede de aplicação para a interface de rede do appliance de inspeção.
  vpc-140:
    q: Uma Amazon VPC precisa enviar o tráfego coberto por sua rota local através de um appliance. A equipe pode substituir o destino da rota local e restaurar o roteamento normal depois?
    a: Sim. Substitua o destino pela interface de rede do appliance e, depois, restaure o destino para `local` quando necessário.
  vpc-115:
    q: Quais portas TCP um grupo de segurança deve liberar para os canais de controle e dados de um servidor FTP do AWS Transfer Family?
    a: Porta 21 para controle e portas 8192 a 8200 para dados.
  vpc-267:
    q: Uma tabela de rotas da VPC envia tráfego para a interface de rede de um appliance de firewall EC2, mas o appliance não encaminha nada. Qual configuração do EC2 a equipe deve verificar?
    a: Verificação de origem/destino. Ela deve estar **desativada** em um appliance que encaminha tráfego para outros hosts.
---
A inspeção de tráfego na VPC pode usar filtros do Traffic Mirroring e rotas para appliances de segurança. Um servidor FTP do AWS Transfer Family em uma VPC também precisa de portas separadas para controle e dados.

### Como funciona

1. Para espelhar o tráfego externo à VPC local, rejeite a saída destinada ao CIDR da VPC local e a entrada originada nela em regras de filtro com numeração mais baixa. Aceite o tráfego restante.
2. Para direcionar o tráfego de entrada de uma sub-rede para um appliance de segurança, associe uma tabela de rotas ao gateway da internet ou gateway privado virtual e aponte para a interface de rede do appliance.
3. Para enviar o tráfego coberto por uma rota local através de um appliance, substitua o destino da rota local pela interface de rede do appliance. Restaure o destino para `local` quando necessário.
4. Para um servidor FTP do AWS Transfer Family em uma VPC, configure a porta TCP 21 para controle e as portas 8192 a 8200 para dados.

### Dicas para a prova

- Se a questão mencionar espelhar apenas o tráfego externo à VPC local, pense em rejeitar primeiro o tráfego do CIDR local, pois o tráfego restante poderá então ser aceito.
- Se a questão mencionar inspecionar o tráfego de entrada antes que ele alcance uma sub-rede, pense em uma tabela de rotas de gateway apontando para a interface de rede do appliance, pois ela pode direcionar o tráfego de entrada da sub-rede para o appliance.
- Se a questão mencionar enviar temporariamente o tráfego da rota local através de um appliance, pense em substituir o destino da rota local, pois ele pode ser restaurado para `local` posteriormente.
- Se a questão mencionar configurar FTP no AWS Transfer Family, pense em portas separadas para controle e dados, pois os canais usam portas TCP diferentes.

### Para lembrar

- O Traffic Mirroring rejeita destinos do CIDR da VPC local na saída e origens do CIDR da VPC local na entrada antes de aceitar o tráfego restante.
- O FTP do AWS Transfer Family usa a porta TCP 21 para controle e as portas 8192 a 8200 para dados.
- Desative a verificação de origem/destino em qualquer appliance EC2 que encaminhe tráfego.

> **Pegadinha:** Controle e dados FTP usam portas diferentes. Liberar apenas a porta TCP 21 não cobre as portas do canal de dados.
