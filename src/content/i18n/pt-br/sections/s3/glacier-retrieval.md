---
source: 9d56b05c8d5e
title: Recuperação do Glacier
facts:
  glacier-instant: Objetos no Glacier Instant Retrieval podem ser lidos imediatamente com GET.
  glacier-restore: Objetos no Glacier Flexible Retrieval e no Deep Archive exigem RestoreObject antes da leitura.
  glacier-expedited: O nível Expedited do Flexible Retrieval normalmente disponibiliza objetos menores que 250 MB em 1 a 5 minutos.
  glacier-standard: Recuperações Standard no Flexible Retrieval normalmente levam de 3 a 5 horas.
  glacier-bulk: Recuperações Bulk no Flexible Retrieval normalmente levam de 5 a 12 horas.
  deep-standard: Recuperações Standard no Deep Archive normalmente são concluídas em até 12 horas.
  deep-bulk: Recuperações Bulk no Deep Archive normalmente são concluídas em até 48 horas.
  deep-no-expedited: O Deep Archive não possui opção de recuperação Expedited.
  glacier-default-tier: Standard é o nível de recuperação padrão quando nenhum é especificado.
  glacier-capacity: Cada unidade de capacidade provisionada suporta pelo menos três recuperações Expedited a cada 5 minutos.
  glacier-capacity-throughput: Cada unidade de capacidade provisionada suporta até 300 MB/s de taxa de transferência de recuperação.
  glacier-capacity-demand: Sem capacidade provisionada, solicitações Expedited podem ser rejeitadas durante picos de demanda.
  glacier-temporary: Restaurar do Flexible Retrieval ou do Deep Archive cria uma cópia temporária legível pelo número de dias solicitado e mantém o arquivo em sua classe.
  glacier-copy: Para manter um arquivo restaurado em outra classe de armazenamento, copie-o especificando a classe de destino.
  glacier-minimum: O Glacier Instant Retrieval cobra armazenamento por no mínimo 90 dias.
  glacier-minimum-flexible: O Glacier Flexible Retrieval cobra armazenamento por no mínimo 90 dias.
  glacier-minimum-deep: O Glacier Deep Archive cobra armazenamento por no mínimo 180 dias.
  glacier-intelligent: Restaurar um objeto do Intelligent-Tiering Archive Access ou Deep Archive Access move-o para Frequent Access sem um valor de Days.
  glacier-large: Grandes conjuntos de dados arquivados podem levar mais tempo para restaurar do que os prazos típicos de recuperação.
  bulk-cheapest: O S3 Glacier oferece Bulk como sua opção de recuperação mais barata; o Glacier Flexible Retrieval não cobra nada por recuperações Bulk.
  archive-metadata: "Cada objeto no Glacier Flexible Retrieval ou no Glacier Deep Archive adiciona 40 KB de metadados: 32 KB cobrados pela tarifa da classe de arquivamento e 8 KB pela tarifa do S3 Standard."
  gir-min-size: O Glacier Instant Retrieval cobra cada objeto como tendo no mínimo 128 KB.
  archive-retrieval-pricing: As cobranças para restaurar objetos do S3 Glacier Flexible Retrieval e do Deep Archive variam conforme o nível de recuperação selecionado.
  vault-service-availability: O serviço independente de cofres do Amazon Glacier não aceita mais novos clientes.
cards:
  s3-301:
    q: Um operador precisa ler um objeto no Amazon S3 Glacier Flexible Retrieval. O que deve acontecer antes da leitura?
    a: Restaurar o objeto primeiro. O Glacier Flexible Retrieval exige RestoreObject antes da leitura.
  s3-022:
    q: Quais são as opções normais de recuperação do S3 Glacier e seus tempos?
    a: "Instant Retrieval: GET imediato. Flexible Retrieval: Expedited normalmente de 1 a 5 minutos abaixo de 250 MB, Standard de 3 a 5 horas, Bulk de 5 a 12 horas. Deep Archive: Standard em até 12 horas ou Bulk em até 48 horas; sem Expedited. Esses são os tempos típicos."
  s3-023:
    q: Como uma equipe de S3 pode reservar capacidade de recuperação Expedited para o Glacier Flexible Retrieval?
    a: Adquirindo capacidade provisionada. Cada unidade suporta pelo menos três recuperações Expedited a cada 5 minutos e até 300 MB/s. Sem ela, picos de demanda podem causar rejeição.
  s3-052:
    q: Um arquivo no S3 precisa ser lido em milissegundos sempre que solicitado. Qual classe do Glacier a equipe deve escolher?
    a: Glacier Instant Retrieval. Flexible Retrieval e Deep Archive exigem restauração antes da leitura.
  s3-053:
    q: Uma equipe de S3 precisa ler dados no Deep Archive em poucos minutos. A capacidade provisionada Expedited pode atender a esse requisito?
    a: Não. O Deep Archive não tem opção Expedited. O nível Standard normalmente termina em até 12 horas; escolha uma classe de armazenamento de acesso mais rápido antes que esse requisito surja.
  s3-054:
    q: Uma equipe de S3 restaura um objeto do Deep Archive e precisa mantê-lo no Standard permanentemente. O que vem após a restauração?
    a: Copiar o objeto restaurado definindo S3 Standard como sua classe de armazenamento. A restauração por si só cria uma cópia temporária legível e mantém o arquivo inalterado.
  s3-203:
    q: Um arquivo no Amazon S3 Glacier Flexible Retrieval pode aguardar a recuperação Bulk. Qual cobrança de recuperação se aplica a essa opção?
    a: A recuperação Bulk é gratuita no S3 Glacier Flexible Retrieval.
  s3-204:
    q: Um projeto de arquivamento no Amazon S3 compara opções de recuperação para Glacier Flexible Retrieval e Deep Archive. O nível de restauração selecionado afeta as cobranças?
    a: Sim. As cobranças de recuperação dependem do nível selecionado; inclua a velocidade de restauração necessária ao estimar custos.
diagrams:
  s3-archive-restore-copy:
    title: Tornando um arquivo legível permanentemente
    nodes:
      archive:
        label: Objeto arquivado
      restore:
        label: Cópia temporária
      copy:
        label: Cópia Standard
    steps:
      - RestoreObject cria uma cópia temporária legível de um objeto no Flexible Retrieval ou no Deep Archive.
      - Copie os dados restaurados com S3 Standard como classe de armazenamento para mantê-los legíveis permanentemente.
---
As classes de armazenamento S3 Glacier trocam velocidade de acesso por menor custo de arquivamento. O Instant Retrieval permanece diretamente legível; o Flexible Retrieval e o Deep Archive exigem uma tarefa de restauração antes que uma aplicação possa ler os dados.

### Como funciona

1. Verifique a classe de armazenamento. Use um `GET` normal para Instant Retrieval; use `RestoreObject` para Flexible Retrieval ou Deep Archive.
2. Selecione um nível de recuperação considerando sua velocidade e cobranças. Standard é o padrão se a solicitação não especificar um. O Deep Archive não oferece Expedited. A recuperação Bulk do Flexible Retrieval é gratuita.
3. Para solicitações Expedited do Flexible Retrieval que precisem de capacidade reservada, adquira capacidade provisionada. Sem ela, picos de demanda podem causar rejeição.
4. Leia a cópia temporária restaurada pelo número de dias solicitado. Copie-a com outra classe de armazenamento se ela precisar permanecer legível permanentemente.

| Classe de armazenamento | Expedited | Standard | Bulk |
|---|---|---|---|
| Glacier Instant Retrieval | Sem restauração; use GET | Sem restauração | Sem restauração |
| Glacier Flexible Retrieval | Normalmente de 1 a 5 minutos abaixo de 250 MB | Normalmente de 3 a 5 horas | Normalmente de 5 a 12 horas |
| Glacier Deep Archive | Indisponível | Normalmente em até 12 horas | Normalmente em até 48 horas |

### Dicas para a prova

- Se a questão mencionar que um novo cliente precisa de cofres independentes do Glacier, pense em indisponível, porque o serviço de cofres não aceita mais novos clientes.
- Se a questão mencionar que um arquivo do S3 deve ser legível imediatamente, pense em Glacier Instant Retrieval, porque ele não precisa de restauração.
- Se a questão mencionar que o S3 Flexible Retrieval precisa de capacidade reservada para recuperação urgente, pense em capacidade provisionada, porque solicitações Expedited sob demanda podem ser rejeitadas.
- Se a questão mencionar que uma restauração do S3 deve se tornar um objeto Standard permanente, pense em restaurar e depois copiar, porque a restauração sozinha é temporária.

### Para lembrar

- As cobranças de recuperação variam por nível; a recuperação Bulk no Flexible Retrieval é gratuita.
- O nível Expedited do Flexible Retrieval leva normalmente de 1 a 5 minutos para objetos menores que 250 MB. Grandes conjuntos de dados podem levar mais tempo.
- Cada unidade provisionada suporta pelo menos três solicitações Expedited a cada 5 minutos e até 300 MB/s.
- O armazenamento mínimo cobrado é de 90 dias para Instant e Flexible, e de 180 dias para Deep Archive.
- Restaurações de arquivamento no Intelligent-Tiering movem os dados para Frequent Access e não aceitam um valor `Days`.

> **Pegadinha:** A capacidade provisionada não adiciona recuperação Expedited ao Deep Archive.
