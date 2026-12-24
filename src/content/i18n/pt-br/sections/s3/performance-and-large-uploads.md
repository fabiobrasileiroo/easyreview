---
source: db5c20c5087e
title: Desempenho e uploads grandes
facts:
  prefix-rate: O Amazon S3 suporta pelo menos 3.500 solicitações PUT/COPY/POST/DELETE ou 11.000 GET/HEAD por segundo por prefixo particionado e escala gradualmente para taxas maiores conforme o tráfego cresce, retornando erros temporários 503 Slow Down enquanto escala.
  prefix-parallel: Um prefixo são os caracteres iniciais da chave de um objeto, e a barra não tem significado especial, portanto caminhos semelhantes a pastas por si só não aumentam a taxa de solicitações; para distribuir a carga, adicione entropia, como um caractere de hash no início dos nomes das chaves.
  rate-change: Em novembro de 2026, a documentação do Amazon S3 elevou a linha de base de GET/HEAD por prefixo de 5.500 para 11.000 solicitações por segundo; a linha de base de gravação permanece em 3.500.
  slow-down: Respostas HTTP 503 Slow Down indicam quais prefixos, chaves ou buckets estão sofrendo limitação de taxa, e os AWS SDKs fazem novas tentativas automaticamente.
  single-put: Um único PUT faz upload de um objeto de até 5 GB; o upload multipart lida com objetos de 5 MB até 50 TB.
  multipart: O upload multipart envia partes independentes em qualquer ordem ou em paralelo e permite que os clientes tentem enviar novamente apenas as partes interrompidas, em vez de reiniciar o upload.
  part-numbers: Um upload multipart tem três etapas (iniciar, enviar partes, concluir), os números das partes vão de 1 a 10.000, e um upload não concluído nunca expira até que você o conclua ou interrompa.
  byte-range: Um GET com o cabeçalho Range busca apenas parte de um objeto, e solicitações de intervalo simultâneas em um mesmo objeto aumentam a taxa de transferência agregada.
  ta-what: O S3 Transfer Acceleration roteia transferências de longa distância pelos locais de borda do CloudFront e depois envia os dados para o bucket do S3 por um caminho de rede otimizado.
  ta-when: O Transfer Acceleration é indicado para clientes que fazem upload para um bucket central a partir do mundo todo, transferências intercontinentais regulares de gigabytes a terabytes e uploads que não conseguem utilizar toda a largura de banda de internet disponível.
  ta-cost: O Transfer Acceleration pode adicionar cobranças de transferência de dados além do preço padrão do S3.
  same-region: Manter as instâncias EC2 que utilizam um bucket na mesma Região que o bucket reduz a latência e os custos de transferência de dados.
  ta-not-accelerated: Quando o Transfer Acceleration não aceleraria uma transferência, a AWS não cobra a taxa de aceleração por ela.
  cli-sync: O comando aws s3 sync da AWS CLI copia recursivamente arquivos novos e atualizados entre um diretório local e um prefixo do S3, ou entre dois prefixos do S3, incluindo buckets em Regiões diferentes.
  select-closed: O S3 Select não está mais disponível para novos clientes; clientes existentes podem continuar usando.
  multipart-guidance: A AWS sugere upload multipart quando um objeto atinge cerca de 100 MB; um upload pode ter até 10.000 partes, cada uma de 5 MiB a 5 GiB, exceto a última parte, que não tem tamanho mínimo.
  same-region-free: A transferência de dados do S3 para uma instância EC2 na mesma Região da AWS não tem cobrança de transferência de dados do S3.
  single-range: Uma única solicitação GET do S3 não pode recuperar múltiplos intervalos de bytes.
  batch-lambda: O S3 Batch Operations pode invocar uma função Lambda para executar ações personalizadas em objetos de um manifesto de trabalho.
  retry-backoff: Os AWS SDKs repetem solicitações em erros 503 do S3 com backoff exponencial; aplicações sem um SDK devem implementar novas tentativas com backoff.
  select-query: O S3 Select recupera dados selecionados de um objeto individual; ele não está disponível para novos clientes.
  missing-object-status: Para um objeto ausente no S3 em um bucket de uso geral, o GetObject retorna 404 quando o chamador possui s3:ListBucket e 403 quando não possui essa permissão.
  acceleration-name: O nome de um bucket com S3 Transfer Acceleration deve estar em conformidade com DNS e não conter pontos.
  cli-auto-multipart: Os comandos de alto nível aws s3 usam automaticamente o upload multipart para objetos grandes.
  integrity-algorithms: O Amazon S3 suporta algoritmos de checksum, incluindo variantes MD5, SHA e CRC, para validar dados de objetos transferidos; um checksum armazenado também pode ser solicitado para verificar um download.
cards:
  s3-132:
    q: Uma aplicação grava 20.000 objetos por segundo em um único prefixo do S3 e recebe erros HTTP 503 Slow Down. Qual mudança de design corrige isso?
    a: |-
      Distribua as chaves em mais prefixos, por exemplo com um caractere de hash no início do nome de cada chave.
      Cada prefixo suporta pelo menos 3.500 gravações e 11.000 leituras por segundo, e o S3 escala por prefixo.
  s3-133:
    q: Usuários em vários continentes fazem upload de arquivos de vários gigabytes para um bucket do S3 em us-east-1 e reclamam de uploads lentos. Quais dois recursos do S3 mais ajudam?
    a: |-
      - **S3 Transfer Acceleration** (locais de borda encurtam o trajeto de longa distância).
      - **Upload multipart** (partes em paralelo, repetindo apenas as partes com falha).
  s3-134:
    q: Qual é o maior objeto que você pode enviar para o Amazon S3 com um único PUT e com upload multipart?
    a: 5 GB com um único PUT; até 50 TB com upload multipart.
  s3-135:
    q: Um trabalho de análise precisa apenas dos primeiros 250 bytes (um cabeçalho) de milhões de objetos grandes do S3. Como ele deve lê-los?
    a: Use GETs por intervalo de bytes (o cabeçalho `Range`) para buscar apenas esses bytes.
  s3-137:
    q: O S3 Transfer Acceleration pode aumentar a fatura além do preço padrão do Amazon S3?
    a: Sim. Ele pode adicionar cobranças de transferência de dados além do preço padrão do S3.
  s3-138:
    q: Um upload multipart do S3 incompleto expira por conta própria?
    a: Não. Suas partes permanecem até que você conclua ou interrompa o upload; uma regra de ciclo de vida (AbortIncompleteMultipartUpload) pode limpá-las.
  s3-149:
    q: Um upload com S3 Transfer Acceleration não é mais rápido que um upload padrão. Qual taxa de aceleração se aplica?
    a: Nenhuma pela transferência. Dados recebidos da internet não têm cobrança de transferência do S3, e a taxa de aceleração não é cobrada quando a transferência não foi acelerada.
  s3-150:
    q: Qual é uma forma simples e pontual de copiar todos os objetos de um bucket para um bucket em outra Região?
    a: Execute aws s3 sync entre os prefixos dos dois buckets. O S3 Batch Replication também funciona quando há uma regra de replicação configurada.
  s3-164:
    q: A partir de qual tamanho de objeto a AWS sugere o upload multipart e quantas partes um upload pode ter?
    a: Cerca de 100 MB, com até 10.000 partes.
  s3-224:
    q: A transferência de dados do Amazon S3 para uma instância EC2 na mesma Região é cobrada pelo S3?
    a: Não há cobrança de transferência de dados do S3.
  s3-230:
    q: Como o Amazon S3 Batch Operations pode executar código personalizado para objetos em um manifesto?
    a: Use a operação de invocação do Lambda.
  s3-284:
    q: Como um cliente do S3 deve responder a erros HTTP 503 transitórios?
    a: Tente novamente com backoff exponencial. Os AWS SDKs implementam esse comportamento de nova tentativa.
  s3-283:
    q: Um cliente do S3 recebe 403 para um objeto ausente em um bucket de uso geral. Por que ele pode não receber 404?
    a: Um objeto ausente retorna 403 quando o chamador não tem s3:ListBucket; com essa permissão, retorna 404.
  s3-324:
    q: Qual restrição de nomenclatura de bucket se aplica ao S3 Transfer Acceleration?
    a: O nome do bucket deve estar em conformidade com DNS e não conter pontos.
  s3-325:
    q: Como os comandos de alto nível aws s3 da AWS CLI fazem upload de objetos grandes?
    a: Eles usam upload multipart automaticamente.
  s3-350:
    q: Um cliente do Amazon S3 deve detectar alterações nos dados de objetos durante a transferência. Qual mecanismo de integridade deve usar para uploads e downloads?
    a: Checksums de objeto, usando um algoritmo suportado como MD5, SHA ou CRC. Solicite o checksum armazenado ao validar um download.
  s3-351:
    q: Quais tamanhos de parte um upload multipart do Amazon S3 pode usar e qual parte tem um mínimo diferente?
    a: De 5 MiB a 5 GiB por parte. A parte final não tem tamanho mínimo.
  s3-352:
    q: Um upload do Amazon S3 é interrompido por um erro de rede. Como o escopo de nova tentativa difere entre um único PUT e o upload multipart?
    a: Tente enviar o objeto inteiro novamente em um único PUT. Com upload multipart, tente novamente apenas as partes interrompidas.
  s3-353:
    q: Como o Amazon S3 Transfer Acceleration roteia os dados após chegarem a um local de borda do CloudFront?
    a: Por um caminho de rede otimizado até o bucket do S3.
---
O Amazon S3 escala por prefixo, portanto problemas de desempenho geralmente são problemas de design: um prefixo sobrecarregado, uploads em fluxo único ou transferências de longa distância.

### Como funciona

1. Cada prefixo particionado recebe sua própria capacidade de solicitações; distribuir as chaves por mais prefixos permite que o S3 particione mais deles em paralelo. A `/` não é especial, então adicione entropia (um caractere de hash) no início dos nomes das chaves.
2. Objetos grandes sobem com upload multipart: iniciar, enviar partes em paralelo, concluir. Tente enviar partes interrompidas de forma independente; uma falha em um único PUT exige tentar enviar o objeto inteiro novamente.
3. Leituras grandes usam GETs simultâneos por intervalo de bytes.
4. Clientes distantes usam Transfer Acceleration pelos locais de borda do CloudFront, seguido por um caminho de rede otimizado até o bucket.
5. Use checksums de objeto para detectar alterações durante as transferências. O S3 suporta algoritmos como MD5, SHA e CRC; solicite o checksum armazenado ao verificar um download.

| Problema | Solução |
|---|---|
| 503 Slow Down em um prefixo | Distribuir chaves em mais prefixos |
| Objeto grande, upload lento ou instável | Upload multipart |
| Precisa de parte do objeto ou leituras mais rápidas | GETs por intervalo de bytes |
| Clientes longe da Região do bucket | S3 Transfer Acceleration |
| Leituras repetidas de muitos usuários | Amazon CloudFront na frente do S3 |

### Dicas para a prova

- Se a questão mencionar que repetir um upload grande desperdiça largura de banda, pense em upload multipart, porque apenas as partes interrompidas precisam ser reenviadas.
- Se a questão mencionar detectar dados de objeto alterados durante a transferência, pense em checksums, porque o S3 suporta validação de integridade no upload e no download.
- Se a questão mencionar que o Transfer Acceleration falha para um nome de bucket com pontos, pense em um nome sem pontos, porque buckets acelerados não podem contê-los.
- Se a questão mencionar que um upload de alto nível da AWS CLI é grande, pense em upload multipart automático, porque a CLI o seleciona para objetos grandes.
- Se a questão mencionar que um GET do S3 para uma chave ausente retorna 403, pense em `s3:ListBucket` ausente, porque essa permissão afeta a resposta.
- Se a questão mencionar que o S3 retorna 503, pense em backoff exponencial, porque as novas tentativas dão tempo para erros transitórios se resolverem.
- Se a questão mencionar consultar dados selecionados dentro de um único objeto do S3, pense no S3 Select para um cliente existente, porque ele não lista o bucket.
- Se a questão mencionar executar processamento personalizado para muitos objetos do S3, pense no S3 Batch Operations invocando Lambda, porque ele invoca a função para os objetos de um manifesto.
- Se a questão mencionar buscar vários intervalos de bytes de um objeto do S3, pense em solicitações GET separadas, porque um GET não pode retornar múltiplos intervalos.
- Se a questão mencionar transferir dados do S3 para EC2 na mesma Região, pense em sem cobrança de transferência de dados do S3, porque essa transferência é gratuita.
- Se a questão mencionar alta taxa de solicitações e erros 503, pense em mais prefixos. Questões escritas antes de novembro de 2026 usam 5.500 leituras por segundo por prefixo.
- Se a questão mencionar arquivos grandes vindos do mundo todo, pense em Transfer Acceleration mais upload multipart.
- Se a questão mencionar ler apenas parte de cada objeto, pense em buscas por intervalo de bytes.

### Para lembrar

- Pelo menos 3.500 gravações e 11.000 leituras por segundo por prefixo (5.500 leituras até novembro de 2026).
- PUT único até 5 GB; multipart até 50 TB, partes de 1 a 10.000.
- Tamanhos de parte multipart: 5 MiB a 5 GiB; a última parte não tem mínimo.
- Checksums armazenados podem ser solicitados para validar downloads.
- O Transfer Acceleration pode adicionar cobranças de transferência de dados.

> **Pegadinha:** Uploads multipart abandonados mantêm suas partes até serem concluídos ou interrompidos. Adicione uma regra de ciclo de vida que aborte uploads multipart incompletos.
