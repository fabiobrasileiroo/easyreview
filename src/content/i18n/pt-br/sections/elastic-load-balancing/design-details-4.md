---
source: b6c38bfd8bc9
title: Padrões de integração de Load Balancer
facts:
  nlb-alb-target: Um NLB pode encaminhar para um ALB por grupo de destino para IP estático ou PrivateLink com roteamento HTTP; ambos os balanceadores de carga devem compartilhar a mesma conta e VPC, e a porta TCP do grupo de destino deve corresponder a um listener do ALB.
  gwlb-endpoint: Um endpoint do Gateway Load Balancer conecta VPCs consumidoras e de appliances; as tabelas de rotas consumidoras direcionam o tráfego para o endpoint, que deve estar em uma sub-rede diferente dos servidores de aplicação.
  nlb-primary-ip: Quando destinos de um NLB são registrados por ID da instância, o tráfego vai para o endereço IP privado primário da interface de rede primária da instância.
  ip-targets-onprem: Um grupo de destino do tipo ip pode registrar servidores on-premises alcançados via Direct Connect ou Site-to-Site VPN, permitindo que um único ALB fique à frente de destinos AWS e on-premises.
  clb-no-sni: Classic Load Balancers não oferecem suporte a Server Name Indication (SNI); para atender vários sites HTTPS, use um certificado com um Subject Alternative Name para cada site.
cards:
  elastic-load-balancing-046:
    q: Um serviço precisa de AWS PrivateLink e endereços IP estáticos além de roteamento de caminho HTTP. Como NLB e ALB podem ser combinados?
    a: Registre o ALB em um grupo de destino do NLB do tipo `alb`. Ambos devem compartilhar conta e VPC; use TCP e corresponda à porta do listener do ALB.
  elastic-load-balancing-052:
    q: Como um Gateway Load Balancer pode inspecionar o tráfego de uma VPC de aplicação usando appliances em outra VPC?
    a: Crie um endpoint do Gateway Load Balancer em uma sub-rede separada dos servidores de aplicação e roteie o tráfego da aplicação para esse endpoint.
  elastic-load-balancing-065:
    q: Um grupo de destino do NLB registra instâncias EC2 por ID da instância. Qual endereço IP recebe o tráfego?
    a: O endereço IP privado primário da interface de rede primária de cada instância, e não um IP público ou Elastic IP.
  elastic-load-balancing-069:
    q: Uma aplicação híbrida deve enviar parte do tráfego através de um ALB para servidores em um data center conectado por Direct Connect. Qual tipo de destino permite isso?
    a: O tipo de destino ip, que aceita endereços IP privados de servidores on-premises alcançáveis via Direct Connect ou Site-to-Site VPN.
  elastic-load-balancing-071:
    q: Um Classic Load Balancer deve atender HTTPS para app.example.com e shop.example.org. Ele pode escolher um certificado por hostname com SNI?
    a: Não. **Classic Load Balancers não oferecem suporte a SNI.** Use um certificado com um Subject Alternative Name por site ou migre para um ALB ou NLB, que oferecem suporte a SNI.
---
Arquiteturas de balanceador de carga podem combinar balanceadores de carga, métodos de registro de destinos e caminhos de rede para atender a diferentes necessidades de roteamento e conectividade.

### Como funciona

1. Para combinar endereços IP estáticos ou AWS PrivateLink com roteamento HTTP, coloque um Application Load Balancer (ALB) em um grupo de destino de um Network Load Balancer (NLB) do tipo `alb`. Os balanceadores de carga devem compartilhar a mesma conta e VPC, e a porta TCP do grupo de destino deve corresponder a um listener do ALB.
2. Para conectar VPCs consumidoras e de appliances para inspeção de tráfego, use um endpoint do Gateway Load Balancer. As tabelas de rotas na VPC consumidora direcionam o tráfego para o endpoint, que deve estar em uma sub-rede diferente dos servidores de aplicação.
3. Quando um destino de NLB é registrado por ID da instância, o NLB envia o tráfego para o endereço IP privado primário da instância em sua interface de rede primária.
4. Um grupo de destino do ALB do tipo `ip` pode incluir servidores on-premises alcançáveis via Direct Connect ou Site-to-Site VPN, junto com destinos da AWS.
5. Classic Load Balancers não oferecem suporte a Server Name Indication (SNI). Para atender múltiplos sites HTTPS, use um certificado com um Subject Alternative Name (SAN) para cada site.

### Dicas para a prova

- Se uma arquitetura precisar de endereços IP estáticos ou AWS PrivateLink junto com roteamento HTTP, pense em NLB encaminhando para um ALB, pois o grupo de destino do NLB pode usar um destino ALB.
- Se o tráfego de uma VPC consumidora precisar alcançar appliances em outra VPC, pense em endpoint do Gateway Load Balancer e tabelas de rotas consumidoras, pois as rotas direcionam o tráfego para esse endpoint.
- Se um destino de NLB for registrado por ID da instância, pense no IP privado primário da interface de rede primária, pois é para lá que o NLB envia o tráfego.
- Se um ALB precisar alcançar servidores on-premises via Direct Connect ou Site-to-Site VPN, pense no tipo de destino `ip`, pois ele pode registrar esses servidores.
- Se um Classic Load Balancer precisar atender múltiplos sites HTTPS, pense em um certificado com um SAN para cada site, pois o SNI não está disponível nesse tipo de balanceador de carga.

### Para lembrar

- Um NLB e um destino ALB devem compartilhar a mesma conta e VPC; a porta TCP do grupo de destino do NLB deve corresponder ao listener do ALB.
- Um endpoint do Gateway Load Balancer deve estar em uma sub-rede diferente dos servidores de aplicação.
- Destinos de NLB por ID da instância recebem tráfego no IP privado primário da interface de rede primária.
- Destinos `ip` do ALB podem incluir servidores on-premises alcançáveis via Direct Connect ou Site-to-Site VPN.
- Classic Load Balancers não oferecem suporte a SNI.

> **Pegadinha:** Não espere que um Classic Load Balancer selecione um certificado por hostname usando SNI. Use um certificado com um SAN para cada site HTTPS.
