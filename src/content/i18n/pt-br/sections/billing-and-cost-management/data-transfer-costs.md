---
source: 2af0b587f53b
title: Custos de transferência de dados
facts:
  inbound-free: Não há cobrança pela transferência de dados da internet para a AWS.
  outbound-charged: A transferência de dados da AWS para a internet é cobrada sob o tipo de uso DataTransfer-Out-Bytes.
  free-100gb: Clientes da AWS recebem 100 GB gratuitos por mês de transferência de dados para a internet, agregados entre todos os serviços e Regiões da AWS, exceto China e GovCloud.
  inter-region: Na transferência de dados entre Regiões, não há cobrança pelos dados que entram na Região de destino; a cobrança é feita pelos dados que saem da Região de origem.
  cross-az: A transferência de dados entre Zonas de Disponibilidade na mesma Região é cobrada tanto para o tráfego de entrada quanto de saída de cada recurso, embora alguns serviços tenham tráfego na mesma Região sem custo.
  cross-az-ec2: Os dados transferidos de entrada e saída para Amazon EC2, Amazon RDS, Amazon Redshift, DAX, ElastiCache e interfaces de rede entre Zonas de Disponibilidade na mesma Região são cobrados a 0.01 USD/GB em cada direção.
  s3-same-region: A transferência de dados de um bucket do Amazon S3 para qualquer serviço da AWS na mesma Região, como o Amazon EC2, é gratuita.
  ec2-s3-free: A transferência de dados diretamente entre o Amazon S3 e instâncias do EC2 na mesma Região é gratuita em ambas as direções.
  public-ip-in-region: Dentro de uma Região, os dados enviados para ou recebidos de um endereço IPv4 público ou Elastic IP são cobrados em cada direção, enquanto o tráfego do EC2 por IPs privados para um ALB ou Classic Load Balancer na mesma VPC é gratuito.
  public-ipv4-charge: A AWS cobra por cada endereço IPv4 público, incluindo os de instâncias em execução e endereços Elastic IP.
  same-az-private-free: A transferência de dados entre instâncias do EC2, RDS, Redshift e ElastiCache e interfaces de rede na mesma Zona de Disponibilidade por IPs privados é gratuita.
  s3-bucket-transfer: Mover dados de um bucket do Amazon S3 para outro dentro de uma mesma Região da AWS não tem cobrança de transferência de dados.
  s3-request-charges: O Amazon S3 cobra pelas solicitações a buckets e objetos com base no tipo e na quantidade de solicitações.
cards:
  billing-and-cost-management-019:
    q: A AWS cobra pelos dados enviados da internet para dentro da AWS?
    a: Não. A transferência de entrada a partir da internet é gratuita; a saída para a internet é cobrada.
  billing-and-cost-management-020:
    q: Uma aplicação copia dados de us-east-2 para ap-south-1. Qual lado da transferência a AWS cobra?
    a: Os dados que saem da Região de origem (us-east-2). Os dados que entram na Região de destino são gratuitos.
  billing-and-cost-management-021:
    q: Duas instâncias do EC2 em diferentes Zonas de Disponibilidade da mesma Região trocam dados. Essa transferência é gratuita?
    a: Não. A transferência entre AZs é cobrada em cada direção, 0.01 USD/GB para o EC2.
  billing-and-cost-management-022:
    q: Como diferem as cobranças de transferência de dados da AWS para o tráfego que vem da internet e o que vai para a internet?
    a: A transferência de dados da internet para a AWS é gratuita. A transferência da AWS para a internet pode gerar cobranças.
  billing-and-cost-management-028:
    q: Uma aplicação no Amazon EC2 lê objetos de um bucket do Amazon S3 na mesma Região. A transferência de dados do S3 para o EC2 é cobrada?
    a: Não. A transferência de dados do S3 para qualquer serviço da AWS na mesma Região é gratuita.
  billing-and-cost-management-031:
    q: Uma instância do EC2 grava backups em um bucket do Amazon S3 na mesma Região. Essa transferência de dados é cobrada?
    a: Não. A transferência direta entre S3 e EC2 na mesma Região é gratuita em ambas as direções.
  billing-and-cost-management-037:
    q: Como as transferências entre Zonas de Disponibilidade na mesma Região da AWS são geralmente cobradas?
    a: São cobradas em ambas as direções, embora alguns serviços não tenham cobrança para tráfego na mesma Região.
  billing-and-cost-management-039:
    q: Como é cobrada a transferência de dados entre Regiões da AWS?
    a: A AWS cobra pelos dados que saem da Região de origem; os dados que entram na Região de destino são gratuitos.
  billing-and-cost-management-047:
    q: Duas instâncias do EC2 com muita comunicação movem terabytes entre si. Como a transferência pode ser gratuita?
    a: Mantenha-as na mesma Zona de Disponibilidade e use endereços IP privados.
  billing-and-cost-management-052:
    q: Copiar objetos de um bucket do Amazon S3 para outro na mesma Região tem algum custo?
    a: Não há cobrança de transferência de dados pela cópia. Cobranças por solicitações do S3 ainda podem se aplicar.
---
O preço de transferência de dados depende da direção e da distância. Os dados que entram da internet são gratuitos. Os dados que saem da AWS para a internet, cruzam Regiões ou cruzam Zonas de Disponibilidade geralmente são cobrados.

### Como funciona

| Trajeto | Cobrado? |
|---|---|
| Internet para a AWS | Gratuito |
| Da AWS para a internet | Cobrado; os primeiros 100 GB por mês são gratuitos, somando todos os serviços |
| Entre Regiões | Cobrado na saída da Região de origem; gratuito na entrada |
| Entre AZs na mesma Região | Cobrado em cada direção (0.01 USD/GB no EC2, RDS e similares); alguns serviços são gratuitos na Região |

1. Mantenha componentes com comunicação intensa na mesma AZ quando o projeto permitir, ou aceite o custo entre AZs como o preço da alta disponibilidade.
2. Atenda aos usuários por caches de borda, como o Amazon CloudFront, para reduzir transferências repetidas da origem.
3. Verifique a página de preços de cada serviço, pois as regras variam por serviço.

### Dicas para a prova

- Se a questão mencionar copiar objetos entre buckets do S3 na mesma Região, pense em sem cobrança de transferência de dados, pois o S3 não cobra por essa transferência; cobranças por solicitações ainda podem se aplicar.
- Se a questão mencionar custos para enviar dados à AWS, pense em entrada gratuita.
- Se a questão mencionar copiar dados para outra Região, pense em cobrado na saída da Região de origem.
- Se a questão mencionar tráfego entre AZs, pense em uma pequena cobrança em cada direção.
- Se a questão mencionar do S3 para o EC2 na mesma Região, pense em sem cobrança de transferência de dados, pois a transferência na mesma Região do S3 para serviços da AWS é gratuita.

### Para lembrar

- Entrada da internet: gratuita.
- 100 GB por mês gratuitos na saída para a internet, entre todos os serviços e Regiões (exceto China e GovCloud).
- Entre AZs no EC2: 0.01 USD/GB em cada direção.
- Do S3 para um serviço da AWS na mesma Região: gratuito.

> **Pegadinha:** Projetos Multi-AZ não são livres de custos de transferência. A replicação e o tráfego entre AZs são cobrados em muitos serviços.
