---
source: 3df990948f96
title: Endereços IP e interfaces de rede
facts:
  eip: Um endereço Elastic IP é um endereço IPv4 público estático alocado à sua conta até que você o libere; remapeá-lo para outra instância oculta uma falha de instância.
  eni: Uma interface de rede elástica é uma placa de rede virtual em uma VPC; ela se conecta a instâncias na mesma Zona de Disponibilidade (AZ), e seus atributos a acompanham quando é desanexada e anexada em outro local.
  termination-protection: A proteção contra encerramento (o atributo DisableApiTermination) bloqueia o encerramento de uma instância pela API ou console do EC2, mas não um desligamento feito dentro do sistema operacional quando o comportamento de desligamento está definido para encerrar.
  ena: A rede avançada (enhanced networking) usa SR-IOV para oferecer maior desempenho de rede e menor uso de CPU em comparação com interfaces de rede virtualizadas tradicionais nos tipos de instância compatíveis.
  ebs-optimized: Uma instância otimizada para EBS (EBS-optimized) fornece largura de banda dedicada para E/S do Amazon EBS a fim de minimizar a contenção com outro tráfego da instância.
  eni-termination: Cada interface de rede anexada a uma instância possui uma configuração de exclusão no encerramento que define se a interface será excluída ou mantida quando a instância for encerrada.
  connect-timeout: Um tempo limite de conexão SSH no EC2 pode ocorrer devido a regras bloqueadas em grupo de segurança ou network ACL, ausência de rota para o internet gateway ou instância sobrecarregada; verifique a carga de CPU além do caminho de rede.
  shutdown-behavior: Por padrão, o desligamento pelo sistema operacional de uma instância com suporte a EBS a interrompe; definir InstanceInitiatedShutdownBehavior como terminate faz com que ela seja encerrada.
  stop-protection: A proteção contra interrupção bloqueia interrupções e encerramentos acidentais pelo EC2, mas não um desligamento executado dentro do sistema operacional nem encerramentos do Auto Scaling.
  termination-protection-asg: A proteção contra encerramento do EC2 não impede que o Auto Scaling encerre instâncias não íntegras ou encerre instâncias durante a redução de escala (scale-in).
  intel-82599-families: A rede avançada Intel 82599 VF é usada pelas famílias de instâncias C3, C4, D2, I2, M4 (exceto m4.16xlarge) e R3.
  t3a-nitro: As instâncias EC2 T3a usam o AWS Nitro System.
  nitro-ena: As instâncias EC2 baseadas em Nitro usam o Elastic Network Adapter para rede avançada.
  public-auto-manage: Após a criação, a configuração de atribuição automática de IPv4 público pode ser habilitada ou desabilitada; ela afeta a interface de rede primária.
  public-subnet-default: O atributo de atribuição de IPv4 público começa habilitado em sub-redes padrão e desabilitado em sub-redes não padrão; uma configuração de inicialização pode substituí-lo.
  public-ip-charge: A AWS cobra por endereços IPv4 públicos fornecidos pela Amazon em uso e ociosos, incluindo endereços Elastic IP.
  stop-persistent-addresses: Endereços IPv4 privados e endereços Elastic IP associados persistem quando uma instância EC2 é interrompida.
  interface-capacity: O tipo de instância EC2 limita quantas interfaces de rede podem ser anexadas a uma instância.
  ssh-source-range: Para acesso SSH ao EC2, a AWS recomenda permitir a porta 22 apenas para intervalos de IP confiáveis específicos; uma origem IPv4 0.0.0.0/0 permite tráfego de qualquer endereço IPv4.
  eip-replaces-public: Associar um Elastic IP a uma instância EC2 ou à sua interface primária libera o endereço IPv4 público automático existente de volta para o pool da Amazon.
cards:
  ec2-077:
    q: Uma aplicação licenciada está vinculada a um IP público fixo. Se sua instância EC2 falhar, uma instância em espera deve assumir o mesmo endereço rapidamente. O que atende a isso?
    a: Um **endereço Elastic IP**, remapeado da instância com falha para a instância em espera.
  ec2-078:
    q: Uma licença de software está vinculada a um endereço MAC. Como a licença pode sobreviver à substituição da instância EC2?
    a: Coloque-a em uma **interface de rede elástica** separada e mova essa interface para a nova instância (na mesma AZ).
  ec2-079:
    q: Uma aplicação precisa de um endereço IPv4 público fixo que possa ser movido para uma instância EC2 substituta. O que ela deve usar?
    a: Use um endereço Elastic IP e remapeie-o para a instância substituta.
  ec2-080:
    q: Um banco de dados no EC2 apresenta picos de latência do EBS quando o tráfego de rede da instância está alto. Qual recurso de instância minimiza a contenção?
    a: "**Otimização para EBS (EBS optimization)**, que fornece largura de banda dedicada para E/S do EBS para minimizar a contenção com outro tráfego da instância."
  ec2-081:
    q: Qual recurso do EC2 usa SR-IOV para obter mais pacotes por segundo e menor latência de rede?
    a: Enhanced networking (rede avançada).
  ec2-095:
    q: A conexão SSH para uma nova instância falha com Connection timed out. Onde verificar primeiro?
    a: "No caminho de rede: as regras de grupo de segurança e network ACL para a porta 22 (e portas de retorno da NACL) e a rota da sub-rede para o internet gateway."
  ec2-097:
    q: Uma interface de rede que mantém a identidade de rede de uma instância EC2 precisa ser movida para uma instância substituta. Qual restrição de Zona de Disponibilidade se aplica?
    a: A instância substituta deve estar na mesma Zona de Disponibilidade que a interface de rede.
  ec2-098:
    q: Uma carga de trabalho no EC2 precisa minimizar a contenção entre E/S do EBS e outro tráfego de rede da instância. Qual recurso de computação se encaixa?
    a: Use uma instância EBS-optimized. Sua largura de banda dedicada ao EBS minimiza a contenção com outro tráfego da instância.
  ec2-134:
    q: A proteção contra encerramento do EC2 impede o Auto Scaling de substituir uma instância não íntegra ou encerrá-la durante o scale-in?
    a: Não. A proteção contra encerramento não impede essas ações do Auto Scaling.
  ec2-145:
    q: Qual interface de rede avançada uma instância EC2 T3a utiliza?
    a: Elastic Network Adapter (ENA). A T3a é baseada em Nitro, e instâncias baseadas em Nitro usam ENA.
  ec2-193:
    q: Uma instância Amazon EC2 não consegue anexar outra interface de rede secundária. Qual propriedade da instância o operador deve verificar?
    a: A quantidade de interfaces de rede compatível com o tipo de instância.
  ec2-224:
    q: Um grupo de segurança do Amazon EC2 permite SSH na porta 22 a partir de 0.0.0.0/0. Qual restrição de origem o operador deve aplicar para acesso de administradores?
    a: Limitar a origem a intervalos de IP confiáveis dos administradores.
  ec2-225:
    q: Um operador associa um Elastic IP a uma instância Amazon EC2 que já possui um endereço IPv4 público automático. O que acontece com o endereço antigo?
    a: Ele é liberado para o pool de endereços da Amazon e não pode ser reutilizado por essa instância.
---
Interfaces de rede e endereços Elastic IP preservam a identidade de rede de uma carga de trabalho no EC2 quando as instâncias mudam. Uma interface de rede só pode ser movida dentro da mesma Zona de Disponibilidade, enquanto um endereço Elastic IP pode ser remapeado para outra instância.

### Como funciona

1. Cada instância tem uma interface de rede primária, e o tipo de instância limita quantas interfaces de rede podem ser anexadas.
2. Uma interface de rede secundária pode ser anexada a uma instância na mesma Zona de Disponibilidade e movida para outra instância nessa zona levando seus atributos.
3. Um endereço Elastic IP é um endereço IPv4 público estático alocado à sua conta até que você o libere. Remapeá-lo para outra instância pode ocultar uma falha de instância.
4. A rede avançada (enhanced networking) usa SR-IOV para maior desempenho de rede e menor uso de CPU nos tipos de instância compatíveis. Uma instância EBS-optimized fornece largura de banda dedicada para E/S do EBS para minimizar a contenção com outro tráfego da instância.
5. A proteção contra encerramento bloqueia o encerramento pela API ou console do EC2, mas um desligamento pelo sistema operacional ainda pode encerrar a instância quando o comportamento de desligamento está definido para encerrar.
6. Para acesso SSH, restrinja a porta 22 a intervalos de IP confiáveis; `0.0.0.0/0` permite tráfego de qualquer endereço IPv4.

| Necessidade | Recurso |
|---|---|
| IPv4 público fixo que pode ser movido para outra instância | Endereço Elastic IP |
| Identidade de rede (IP, MAC) que sobrevive à troca de instância | Interface de rede secundária |
| Evitar encerramento acidental pelo console ou pela API | Proteção contra encerramento |
| Muitos pacotes por segundo, baixa latência | Enhanced networking |
| Minimizar a contenção entre a E/S do EBS e outros tráfegos | Instância EBS-optimized |

Verifique o limite de interfaces de rede do tipo de instância antes de adicionar interfaces secundárias.

Restrinja o tráfego de entrada SSH na porta 22 aos intervalos de endereços confiáveis dos administradores. Uma origem `0.0.0.0/0` permite tráfego de qualquer endereço IPv4.

Associar um Elastic IP a uma instância ou à sua interface primária libera o endereço IPv4 público automático de volta para o pool da Amazon.

### Dicas para a prova

- Se a questão mencionar custo de IPv4 público, pense em endereços fornecidos pela Amazon em uso e ociosos, pois ambos podem ser cobrados.
- Se a questão mencionar atribuição de IPv4 público no EC2, pense nos padrões da sub-rede e nas configurações de inicialização, pois a configuração de inicialização pode substituir a sub-rede.
- Se a questão mencionar parar e iniciar uma instância EC2, pense nos endereços privados e Elastic IP mantidos, pois eles persistem com suas interfaces de rede.
- Se a questão mencionar enhanced networking em uma instância T3a, pense em ENA, pois a T3a usa o Nitro System.
- Se a questão mencionar mover uma interface de rede EC2 para uma instância substituta, pense em uma interface secundária na mesma Zona de Disponibilidade, pois seus atributos vão junto com ela.
- Se a questão mencionar manter o mesmo IP público na substituição de instância, pense em Elastic IP.
- Se a questão mencionar licença vinculada a MAC ou rede de gerenciamento, pense em uma interface de rede secundária.
- Se a questão mencionar evitar encerramento acidental, pense em proteção contra encerramento (e verifique o comportamento de desligamento).

### Para lembrar

- O enhanced networking Intel 82599 VF se aplica a famílias de instâncias mais antigas, incluindo C3, C4, D2, I2, a maioria das M4 e R3.
- Interfaces de rede permanecem dentro de uma única AZ.
- A proteção contra encerramento não impede um encerramento iniciado pelo sistema operacional.
- O enhanced networking usa SR-IOV para maior desempenho de rede e menor uso de CPU nos tipos de instância compatíveis.

> **Pegadinha:** Uma interface de rede não pode ser movida para uma instância em outra Zona de Disponibilidade, portanto não é uma ferramenta de failover entre AZs.
