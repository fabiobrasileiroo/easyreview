---
source: 599715307d76
title: Grupos de segurança padrão e ACLs personalizadas
facts:
  sg-sources: A origem ou o destino de uma regra de grupo de segurança é um intervalo CIDR IPv4 ou IPv6, um endereço único escrito como /32 ou /128, um ID de lista de prefixos ou outro grupo de segurança; um ID de internet gateway não é uma origem válida.
  acl-subnet: Cada sub-rede da VPC tem uma ACL de rede, e uma ACL pode atender a várias sub-redes. Criar uma ACL personalizada não a anexa a uma sub-rede; associe-a explicitamente para aplicar suas regras.
  default-security-group: Quando uma instância EC2 é iniciada sem um grupo de segurança especificado, o EC2 associa o grupo de segurança padrão da VPC.
  default-sg-inbound: O grupo de segurança padrão permite inicialmente tráfego de entrada proveniente de recursos associados a esse mesmo grupo de segurança.
  acl-cidr-ranges: Uma regra de ACL de rede da VPC identifica origens de entrada e destinos de saída usando intervalos de endereços CIDR.
  default-sg-outbound: O grupo de segurança padrão de uma VPC começa com uma regra de saída que permite todo o tráfego IPv4.
cards:
  vpc-045:
    q: "Qual destas opções não pode ser a origem de uma regra de entrada de grupo de segurança: um bloco CIDR, um único IP, outro grupo de segurança ou um ID de internet gateway?"
    a: Um ID de internet gateway. As origens são intervalos CIDR (incluindo endereços únicos), listas de prefixos e grupos de segurança.
  vpc-102:
    q: Uma equipe cria uma ACL de rede personalizada da Amazon VPC, mas não associa nenhuma sub-rede. Suas regras afetam uma sub-rede existente?
    a: Não. Associe a ACL personalizada à sub-rede para aplicar suas regras; a criação por si só não altera nenhuma associação de sub-rede.
  vpc-108:
    q: Qual grupo de segurança o Amazon EC2 associa a uma instância iniciada sem um grupo de segurança especificado?
    a: O grupo de segurança padrão da VPC.
  vpc-114:
    q: Qual tráfego de entrada um novo grupo de segurança padrão da Amazon VPC permite?
    a: Tráfego proveniente de recursos associados ao mesmo grupo de segurança.
  vpc-162:
    q: Tanto grupos de segurança quanto ACLs de rede na Amazon VPC podem filtrar tráfego usando intervalos de endereços CIDR?
    a: Sim. Ambos aceitam intervalos CIDR para origens de entrada e destinos de saída.
  vpc-278:
    q: Qual tráfego de saída o grupo de segurança padrão de uma VPC permite antes que alguém o edite?
    a: |-
      Todo o tráfego IPv4 de saída.
      Apenas o tráfego de entrada é limitado aos recursos no mesmo grupo de segurança.
---
Toda VPC vem com um grupo de segurança padrão, e cada sub-rede usa uma ACL de rede. Saber como são as origens válidas de regras de grupo de segurança, o que o grupo de segurança padrão permite e como as ACLs de rede personalizadas entram em vigor ajuda a evitar acessos acidentais ou regras que nunca são aplicadas.

### Como funciona

1. Quando você inicia uma instância EC2 sem escolher um grupo de segurança, o EC2 anexa a ela o grupo de segurança padrão da VPC.
2. Por padrão, esse grupo de segurança padrão permite tráfego de entrada proveniente de qualquer recurso associado ao mesmo grupo de segurança padrão.
3. Ao adicionar uma regra a um grupo de segurança, a origem ou o destino pode ser um intervalo CIDR IPv4 ou IPv6, um único endereço IP escrito como `/32` ou `/128`, um ID de lista de prefixos ou outro grupo de segurança.
4. Cada sub-rede da VPC tem uma ACL de rede, e uma ACL de rede pode atender a várias sub-redes. Criar uma ACL de rede personalizada a deixa desassociada até que você a anexe explicitamente a uma ou mais sub-redes.

### Dicas para a prova

- Se a questão mencionar filtrar tráfego por intervalo de endereços CIDR, pense em grupos de segurança e ACLs de rede, porque ambos suportam intervalos de endereços em suas regras.
- Se a questão mencionar que uma instância EC2 foi iniciada sem especificar um grupo de segurança, pense no grupo de segurança padrão da VPC, porque o EC2 o associa automaticamente.
- Se a questão mencionar que recursos no grupo de segurança padrão conseguem se comunicar entre si, pense na regra de entrada padrão que referencia o mesmo grupo de segurança, porque ela permite inicialmente o tráfego dos membros associados.
- Se a questão perguntar qual valor é inválido como origem de regra de grupo de segurança, pense em um ID de internet gateway, porque as origens devem ser intervalos CIDR, endereços únicos `/32` ou `/128`, IDs de lista de prefixos ou grupos de segurança.
- Se a questão mencionar que uma ACL de rede personalizada recém-criada não está bloqueando nem permitindo tráfego da sub-rede, pense em associação de sub-rede ausente, porque criar uma ACL não a anexa a nenhuma sub-rede.

### Para lembrar

- Endereços IP únicos em regras de grupo de segurança usam `/32` (IPv4) ou `/128` (IPv6).
- Origens e destinos válidos em regras de grupo de segurança: intervalos CIDR, endereços únicos `/32` ou `/128`, IDs de lista de prefixos e grupos de segurança.
- Grupo de segurança padrão: anexado quando nenhum grupo de segurança é especificado na inicialização; permite inicialmente tráfego de entrada do mesmo grupo de segurança.
- ACLs de rede: uma ACL por sub-rede; uma ACL pode atender a várias sub-redes.
- Grupo de segurança padrão: entrada vinda de seus próprios membros, saída para qualquer lugar.

> **Pegadinha:** Criar uma ACL de rede personalizada não aplica suas regras a nenhuma sub-rede. Você deve associar explicitamente a ACL personalizada a uma sub-rede para que suas regras entrem em vigor.
