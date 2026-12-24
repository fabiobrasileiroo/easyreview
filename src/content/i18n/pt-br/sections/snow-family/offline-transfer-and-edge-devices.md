---
source: 4f0d2c86bb07
title: Transferência offline e dispositivos de borda
facts:
  options: O Snowball Edge está disponível nas opções Storage Optimized 210 TB ou Compute Optimized.
  import-export: O Snowball Edge importa ou exporta dados entre o seu site e o Amazon S3 sem usar a internet, com adaptadores de rede de até 100 Gbit/s no dispositivo.
  encryption: O Snowball Edge impõe criptografia dos dados em repouso e em trânsito físico.
  edge-compute: O Snowball Edge oferece endpoints compatíveis com S3 e EC2, executa instâncias compatíveis com EC2 a partir de AMIs, oferece suporte ao Amazon EKS Anywhere e pode formar clusters de 3 a 16 dispositivos para durabilidade local.
  dtt: O AWS Data Transfer Terminal é uma instalação física da AWS que você reserva e visita com seus próprios dispositivos de armazenamento para fazer upload de dados rapidamente para a AWS; está disponível para clientes do Enterprise Support.
  import-to-s3: Um trabalho de importação do Snowball Edge copia dados para buckets do Amazon S3, com cada arquivo se tornando um objeto do S3; para arquivá-los de forma econômica, uma regra de ciclo de vida move os objetos para uma classe de armazenamento Glacier.
  terminal-equipment: Clientes do AWS Data Transfer Terminal devem levar equipamentos compatíveis para a reserva agendada.
  parallel-writes: Para o Snowball Edge, a AWS indica a execução de várias operações de gravação simultâneas como a mudança que mais aumenta a velocidade de cópia, por exemplo, a partir de várias janelas de terminal.
  batch-small-files: A criptografia adiciona sobrecarga a cada cópia para um dispositivo Snowball Edge, portanto arquivos de 1 MB ou menos devem ser agrupados em um pacote (archive); lotes de até 100 GB podem ser extraídos automaticamente na importação para o Amazon S3.
  support-end: O suporte ao Snowball Edge nas Regiões comerciais termina em 31 de dezembro de 2026.
  job-price: Um trabalho do Snowball Edge cobra uma taxa de serviço, uma taxa por cada dia além dos dias incluídos e o frete de retorno.
  transfer-choice: Para transferências grandes e contínuas, a AWS recomenda o Direct Connect pela largura de banda, custo e consistência; a Site-to-Site VPN é para uma necessidade imediata com largura de banda modesta.
cards:
  snow-family-001:
    q: Qual velocidade de adaptador de rede um dispositivo Snowball Edge pode usar para transferências de dados offline?
    a: Até 100 Gbit/s.
  snow-family-002:
    q: Quais duas opções de dispositivo Snowball Edge existem?
    a: Storage Optimized 210 TB e Compute Optimized.
  snow-family-003:
    q: Um navio sem conectividade confiável precisa executar instâncias compatíveis com EC2 e Kubernetes a bordo e depois levar os dados de volta para a AWS. Qual família de dispositivos atende, para um cliente existente?
    a: Snowball Edge, que executa instâncias compatíveis com EC2 e EKS Anywhere localmente e envia os dados de volta para o S3.
  snow-family-004:
    q: Um novo cliente da AWS quer levar discos rígidos fisicamente até a AWS para um upload rápido. Qual serviço atende?
    a: "AWS Data Transfer Terminal: reserve um horário em uma instalação da AWS e faça o upload com seus próprios dispositivos (clientes do Enterprise Support)."
  snow-family-005:
    q: Os dados em um dispositivo AWS Snowball Edge ficam criptografados durante o transporte?
    a: Sim. A criptografia é imposta em repouso e em trânsito físico.
  snow-family-006:
    q: Backups enviados em um dispositivo Snowball devem terminar na camada de arquivamento mais barata. Onde o trabalho de importação deve gravar?
    a: Em um bucket do S3, com uma regra de ciclo de vida que mova os objetos para o Glacier Deep Archive no mesmo dia. Trabalhos de importação gravam dados em buckets do S3, e não diretamente em um cofre do Glacier.
  snow-family-008:
    q: Quais clientes de suporte da AWS podem usar o AWS Data Transfer Terminal?
    a: Clientes do Enterprise Support.
  snow-family-011:
    q: Um trabalho existente do AWS Snowball Edge copia milhões de arquivos muito pequenos, e a cópia para o dispositivo está lenta embora a rede esteja ociosa. Quais duas mudanças mais ajudam?
    a: |-
      Execute vários comandos de cópia em paralelo e agrupe os arquivos pequenos em pacotes (archives) que o Amazon S3 extrai na importação.
      Cada cópia individual tem sobrecarga de criptografia, portanto muitas cópias minúsculas ficam lentas.
  snow-family-012:
    q: Como decidir entre uma transferência pela rede para a AWS e o envio físico de dispositivos?
    a: |-
      Divida o volume de dados pela largura de banda utilizável para obter o tempo de transferência e depois compare tempo e custo total.
      Um trabalho do Snowball Edge cobra taxa de serviço, dias extras e frete, e apenas clientes existentes podem solicitar um.
  snow-family-013:
    q: Dados precisam fluir de um data center para a AWS em grandes volumes todos os dias. Isso pede dispositivos offline ou um link de rede?
    a: |-
      Um link de rede. Para transferências grandes e contínuas, a AWS recomenda o Direct Connect.
      Ele oferece largura de banda alta e consistente a um custo menor.
---
O Snowball Edge também oferece suporte a cargas de trabalho locais e clusters de dispositivos em locais desconectados. Seu suporte termina em 31 de dezembro de 2026 nas Regiões comerciais.

### Como funciona

1. Crie um trabalho de importação ou exportação no console do AWS Snow Family.
2. Conecte e desbloqueie o dispositivo, depois copie os dados ou execute instâncias compatíveis com EC2 nele.
3. Os dados do dispositivo são criptografados em repouso e durante o envio. Isso adiciona sobrecarga a cada cópia, então copie em paralelo e agrupe arquivos pequenos em pacotes (archives).

| Situação | Opção |
|---|---|
| Grande migração pontual, rede lenta | Snowball Edge Storage Optimized até 31 de dezembro de 2026; AWS Data Transfer Terminal para novos clientes |
| Computação em local desconectado | Snowball Edge Compute Optimized, ou AWS Outposts para novos clientes |

### Dicas para a prova

- Se a questão mencionar upload em um AWS Data Transfer Terminal, pense em uma reserva e em equipamentos compatíveis do cliente, pois o cliente visita a instalação com seus dispositivos.
- Se a questão mencionar centenas de terabytes e um link que levaria semanas ou meses, pense em Snowball Edge e, em seguida, regras de ciclo de vida do S3 para classes mais baratas.
- Se a questão mencionar local desconectado ou de borda robusto que precisa de computação local, pense em Snowball Edge Compute Optimized.

### Para lembrar

- Storage Optimized 210 TB ou Compute Optimized; adaptadores de até 100 Gbit/s; criptografia imposta.
- Clusters de 3 a 16 dispositivos; instâncias compatíveis com EC2 e EKS Anywhere no dispositivo.

> **Pegadinha:** Importações do Snowball Edge chegam em buckets do S3. Use uma regra de ciclo de vida para mover os objetos para uma classe de armazenamento Glacier.
