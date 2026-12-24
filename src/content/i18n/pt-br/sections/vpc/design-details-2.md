---
source: 0ab1538c1ed8
title: Filtros de rede e acesso compartilhado
facts:
  acl-order: As regras de ACL permitem ou negam tráfego em ordem crescente pelo número da regra; a primeira correspondência vence, e as regras numeradas vão de 1 a 32766.
  sg-allows: Grupos de segurança têm apenas regras de permissão; as regras de vários grupos anexados se combinam em um único conjunto de permissões.
  sg-retirement-dependency: Referenciar o grupo de segurança de um ambiente do Elastic Beanstalk a partir de outro grupo pode impedir a exclusão durante o encerramento do ambiente; um grupo gerenciado separadamente evita vincular o acesso ao ciclo de vida desse ambiente.
  sg-reference: Uma referência a um grupo de segurança permite o protocolo e as portas especificados envolvendo os endereços privados das interfaces no grupo referenciado, incluindo o mesmo grupo. Ela não herda as regras desse grupo nem permite automaticamente todo o tráfego.
  peer-sg-reference: Um grupo de segurança pode referenciar um grupo de segurança em uma VPC em peering na mesma Região, mesmo em outra conta (account-id/sg-id); para um peer em outra Região, use seu bloco CIDR.
  acl-within-subnet: As regras de ACL de rede são avaliadas no limite da sub-rede, quando o tráfego entra ou sai. Elas não são avaliadas para tráfego roteado dentro da mesma sub-rede.
  rdp-trusted: A AWS recomenda limitar o acesso RDP em grupos de segurança a endereços ou intervalos de IP confiáveis específicos.
  acl-subnet-association: Uma ACL de rede controla todas as sub-redes associadas a ela, incluindo todas as sub-redes que compartilham a ACL de rede padrão; cada sub-rede é associada a uma ACL por vez.
  acl-breaks-tracked-connection: Como as ACLs de rede são stateless, bloquear o tráfego em qualquer direção na ACL da sub-rede interrompe imediatamente as conexões existentes, mesmo quando um grupo de segurança stateful ainda as rastreia.
  security-group-sharing: O proprietário de uma VPC pode usar o AWS RAM para compartilhar um grupo de segurança que possui com contas na mesma AWS Organization e Região. Grupos de segurança padrão e grupos em uma VPC padrão não podem ser compartilhados.
  aws-prefix-lists: A AWS mantém listas de prefixos de serviços, incluindo intervalos de endereços do Amazon S3 e voltados para a origem do CloudFront, para uso em controles de rede. Os clientes não podem editar listas de prefixos gerenciadas pela AWS.
  customer-prefix-lists: Listas de prefixos gerenciadas pelo cliente agrupam CIDRs para regras de grupos de segurança e rotas e podem ser compartilhadas entre contas. Os recursos que as referenciam usam a versão mais recente da lista após alterações nas entradas.
  vpc-bpa-modes: "O VPC Block Public Access bloqueia o tráfego de internet gateway para toda uma Região de uma conta: o modo bidirecional bloqueia o tráfego de entrada e saída, e o modo somente entrada (ingress-only) bloqueia o tráfego de entrada da internet enquanto NAT gateways e egress-only internet gateways mantêm as conexões de saída funcionando."
  vpc-bpa-exclusions: Uma exclusão do VPC Block Public Access isenta uma VPC ou sub-rede escolhida da configuração da conta e permite a ela acesso à internet bidirecional ou somente de saída.
cards:
  vpc-003:
    q: Uma equipe precisa bloquear um intervalo de IP abusivo de alcançar uma sub-rede da VPC. Qual controle de rede se aplica?
    a: Uma regra de negação (deny) da ACL posicionada antes de qualquer regra de permissão correspondente. Grupos de segurança não possuem regras de negação.
  vpc-025:
    q: Um ambiente antigo do Elastic Beanstalk não pode ser encerrado porque o grupo de segurança de um banco de dados referencia o grupo de segurança dele. Como a equipe deve remover a dependência sem interromper o acesso da substituição?
    a: Permitir a aplicação substituta por meio de um grupo de segurança independente adequado e, em seguida, remover a referência ao grupo do ambiente que será desativado. Referências a um grupo gerenciado pelo ambiente podem bloquear sua exclusão.
  vpc-052:
    q: Uma regra de entrada pode referenciar um grupo de segurança em uma VPC em peering em outra Região?
    a: Não. Referências entre contas funcionam dentro da mesma Região; para um peer entre Regiões, use o bloco CIDR da VPC em peer.
  vpc-061:
    q: Duas instâncias na mesma sub-rede não conseguem se comunicar. A ACL de rede da sub-rede pode ser a causa?
    a: Não. As ACLs de rede filtram apenas o tráfego que entra ou sai da sub-rede; verifique os grupos de segurança e os hosts.
  vpc-113:
    q: Qual origem um grupo de segurança do Amazon EC2 deve permitir para administração via RDP?
    a: O endereço ou intervalo de IP confiável do administrador.
  vpc-129:
    q: Um engenheiro edita a ACL de rede da VPC padrão para bloquear um IP em uma sub-rede, e uma segunda sub-rede também para de receber tráfego desse IP. Por quê?
    a: Uma ACL de rede se aplica a todas as sub-redes associadas a ela, incluindo todas as sub-redes que compartilham a ACL de rede padrão.
  vpc-131:
    q: Um administrador remove uma regra de permissão de um grupo de segurança, mas uma conexão TCP ativa continua até atingir o tempo limite. Como a conexão pode ser encerrada imediatamente?
    a: Bloqueando o tráfego em qualquer direção com a ACL de rede stateless da sub-rede, o que interrompe conexões existentes rastreadas.
  vpc-147:
    q: O proprietário de uma Amazon VPC quer que contas em sua AWS Organization usem um grupo de segurança gerenciado centralmente em sub-redes compartilhadas. Qual mecanismo de compartilhamento se aplica?
    a: Compartilhar o grupo de segurança por meio do AWS RAM na mesma AWS Organization e Região. O proprietário deve possuir tanto a VPC quanto o grupo; grupos padrão e grupos em uma VPC padrão não são elegíveis.
  vpc-148:
    q: Como um grupo de segurança da Amazon VPC pode permitir endereços voltados para a origem do CloudFront sem que a equipe precise manter os CIDRs do serviço?
    a: Referenciando a lista de prefixos gerenciada pela AWS voltada para a origem do CloudFront. A AWS mantém suas entradas; os clientes não podem editá-las.
  vpc-149:
    q: Como uma equipe pode reutilizar um conjunto aprovado de CIDRs em regras de grupos de segurança e rotas da Amazon VPC em várias contas?
    a: Criando e compartilhando uma lista de prefixos gerenciada pelo cliente. Os recursos que a referenciam usam a versão mais recente quando suas entradas CIDR mudam.
  vpc-164:
    q: Uma VPC tem um internet gateway e NAT gateways. Um engenheiro de CloudOps precisa bloquear todo o tráfego de entrada da internet enquanto as instâncias mantêm o acesso de saída, com o menor esforço. O que o engenheiro deve ativar?
    a: O VPC Block Public Access no modo somente entrada (ingress-only). Ele bloqueia o tráfego de entrada da internet, enquanto NAT gateways e egress-only internet gateways continuam permitindo conexões de saída.
  vpc-165:
    q: O VPC Block Public Access está ativado para uma conta, mas uma sub-rede pública precisa continuar acessível a partir da internet. O que permite isso?
    a: Uma exclusão para essa sub-rede (ou sua VPC), que a isenta da configuração da conta.
---
Grupos de segurança e ACLs de rede filtram o tráfego da VPC de maneiras diferentes. Listas de prefixos e o VPC Block Public Access oferecem opções adicionais para controles de rede reutilizáveis e acesso à internet.

### Como funciona

1. Regras de grupos de segurança permitem tráfego apenas, e as regras de grupos anexados se combinam. Uma referência a um grupo permite o protocolo e as portas especificados envolvendo endereços privados das interfaces no grupo referenciado, incluindo o mesmo grupo. Ela não copia as regras desse grupo nem permite todo o tráfego.
2. Um grupo de segurança pode referenciar um grupo em uma VPC em peering na mesma Região, incluindo outra conta. Para um peer em outra Região, use seu bloco CIDR.
3. Uma ACL de rede avalia regras numeradas em ordem crescente e aplica a primeira correspondência. Ela filtra o tráfego que entra ou sai de uma sub-rede, não o tráfego roteado dentro dessa mesma sub-rede. Cada sub-rede é associada a uma ACL por vez, e uma ACL se aplica a todas as sub-redes associadas a ela.
4. Como as ACLs de rede são stateless, uma negação em qualquer direção pode interromper uma conexão ativa, mesmo quando um grupo de segurança stateful a rastreia.
5. O proprietário de uma VPC pode compartilhar um grupo de segurança elegível por meio do AWS RAM com contas na mesma AWS Organization e Região. Grupos de segurança padrão e grupos em uma VPC padrão não podem ser compartilhados.
6. Listas de prefixos gerenciadas pela AWS contêm intervalos de serviços da AWS, como endereços voltados para a origem do CloudFront, e os clientes não podem editá-las. Listas de prefixos gerenciadas pelo cliente agrupam CIDRs para regras de grupos de segurança e rotas, podem ser compartilhadas entre contas e atualizam os recursos que as referenciam para a versão mais recente quando as entradas mudam.
7. O VPC Block Public Access pode bloquear o tráfego de internet gateway para uma conta em toda uma Região. O modo bidirecional bloqueia o tráfego de entrada e saída; o modo somente entrada (ingress-only) bloqueia o tráfego de entrada da internet enquanto NAT gateways e egress-only internet gateways mantêm as conexões de saída funcionando. Uma exclusão isenta uma VPC ou sub-rede escolhida e permite acesso à internet bidirecional ou somente de saída.

### Dicas para a prova

- Se a questão mencionar bloquear um intervalo de IP abusivo de alcançar uma sub-rede, pense em uma negação de ACL antes de qualquer permissão correspondente, porque grupos de segurança têm apenas regras de permissão.
- Se um ambiente não puder ser excluído porque outro grupo de segurança referencia seu grupo gerenciado pelo ambiente, pense em mover o acesso para um grupo gerenciado separadamente, porque isso evita vincular a regra de acesso ao ciclo de vida do ambiente.
- Se a questão mencionar referenciar um grupo de segurança em uma VPC em peering em outra Região, pense em usar o CIDR da VPC em peer, porque referências a grupos de segurança funcionam via peering apenas na mesma Região.
- Se instâncias em uma mesma sub-rede não conseguirem se comunicar, não culpe a ACL da sub-rede, porque as ACLs não avaliam tráfego roteado dentro dessa sub-rede.
- Se a questão mencionar permitir administração via RDP, pense em endereços ou intervalos de IP confiáveis específicos, porque a AWS recomenda limitar o acesso RDP a eles.
- Se alterar uma ACL padrão afetar uma segunda sub-rede, pense que ambas as sub-redes compartilham essa ACL, porque ela se aplica a todas as sub-redes associadas.
- Se uma conexão ativa precisar parar apesar de um grupo de segurança stateful, pense em bloquear seu tráfego com a ACL da sub-rede, porque uma negação de ACL em qualquer direção interrompe a conexão.
- Se contas na mesma AWS Organization precisarem usar um grupo de segurança gerenciado centralmente, pense em compartilhá-lo pelo AWS RAM na mesma Região, porque grupos padrão e grupos em uma VPC padrão não podem ser compartilhados.
- Se um grupo de segurança precisar de intervalos voltados para a origem do CloudFront sem atualizações manuais, pense em usar a lista de prefixos gerenciada pela AWS, porque a AWS mantém suas entradas.
- Se várias contas precisarem dos mesmos CIDRs aprovados em regras de grupos de segurança e rotas, pense em uma lista de prefixos gerenciada pelo cliente compartilhada, porque os recursos que a referenciam usam sua versão mais recente.
- Se o tráfego de entrada da internet precisar ser bloqueado enquanto conexões NAT de saída continuam, pense no VPC Block Public Access no modo somente entrada (ingress-only), porque ele preserva essas conexões de saída.
- Se uma sub-rede precisar de acesso à internet apesar do VPC Block Public Access no nível da conta, pense em adicionar uma exclusão de VPC ou sub-rede, porque exclusões isentam o recurso escolhido.

### Para lembrar

- As regras numeradas de ACL vão de 1 a 32766; a primeira regra correspondente vence.
- Uma sub-rede tem uma associação de ACL de rede por vez, mas uma ACL pode controlar todas as sub-redes associadas a ela.
- Listas de prefixos gerenciadas pela AWS não podem ser editadas pelos clientes; listas de prefixos gerenciadas pelo cliente podem ser compartilhadas.
- Exclusões do VPC Block Public Access permitem acesso à internet bidirecional ou somente de saída.

> **Pegadinha:** Uma referência a um grupo de segurança não herda as regras do grupo referenciado nem permite todo o tráfego. Uma referência a um grupo de VPC em peering não está disponível entre Regiões; use o bloco CIDR do peer.
