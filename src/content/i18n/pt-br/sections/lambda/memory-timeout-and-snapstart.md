---
source: 93264ab0bfd6
title: Memória, tempo limite e SnapStart
facts:
  memory-range: A memória de uma função Lambda pode ser configurada de 128 MB (padrão) a 10.240 MB, em incrementos de 1 MB.
  memory-cpu: O Lambda aloca poder de CPU proporcionalmente à memória configurada, portanto a memória é a principal alavanca para o desempenho da função.
  timeout: O tempo limite de uma Lambda Event Function sob demanda tem padrão de 3 segundos e pode ser configurado em incrementos de 1 segundo até 1.800 segundos (30 minutos).
  timeout-change: Em novembro de 2026, a AWS aumentou o tempo limite de uma Lambda Event Function sob demanda de 900 segundos (15 minutos) para 1.800 segundos (30 minutos).
  snapstart: O Lambda SnapStart pode reduzir a latência de inicialização a frio para menos de um segundo, inicializando a função quando você publica uma versão e retomando invocações posteriores a partir de um snapshot em cache.
  snapstart-runtimes: O SnapStart oferece suporte aos runtimes gerenciados Java 11 e posteriores, Python 3.12 e posteriores e .NET 8 e posteriores.
  ephemeral-storage: Cada ambiente de execução do Lambda possui seu próprio armazenamento efêmero /tmp criptografado em repouso, configurável entre 512 MB e 10.240 MB.
  cold-start: Uma inicialização a frio prepara um novo ambiente de execução do Lambda e executa o código de inicialização. O Lambda pode reutilizar um ambiente e seus arquivos em /tmp para invocações posteriores, mas as aplicações não devem depender dessa reutilização.
  init-outside-handler: A AWS recomenda criar clientes de SDK e conexões de banco de dados fora do handler da função para que invocações posteriores no mesmo ambiente de execução os reutilizem.
  no-user-state: Como os ambientes de execução são reutilizados, a AWS desaconselha manter dados de usuários ou outras informações confidenciais neles entre invocações.
  timeout-load-test: A AWS recomenda realizar testes de carga em uma função Lambda para encontrar o melhor valor de tempo limite e analisar a duração da execução para detectar dependências lentas.
  package-cold-start: O tamanho do pacote de uma função Lambda, incluindo bibliotecas importadas, dependências e camadas, afeta o tempo de inicialização.
  power-tuning-method: A ferramenta AWS Lambda Power Tuning usa o Step Functions para executar uma função com diferentes configurações de memória na sua conta e medir seu desempenho.
cards:
  lambda-060:
    q: Uma função Lambda limitada por CPU com 512 MB executa lentamente e seu uso de memória é baixo. Qual configuração acelera a execução?
    a: "Aumentar a **memória** da função: o Lambda fornece CPU proporcionalmente à memória (128 MB a 10.240 MB)."
  lambda-061:
    q: Um job em lote leva cerca de 45 minutos por execução. Ele pode ser executado como uma única invocação sob demanda de uma AWS Lambda Event Function?
    a: Não. Uma invocação sob demanda de Lambda Event Function tem limite de 1.800 segundos (30 minutos), portanto não pode executar um job de 45 minutos.
  lambda-062:
    q: Uma função Lambda em Java atrás do API Gateway sofre inicializações a frio de vários segundos. Qual recurso do Lambda reduz esse tempo sem pagar por capacidade ociosa?
    a: "**Lambda SnapStart**, que retoma a execução a partir de um snapshot criado quando a versão é publicada (provisioned concurrency também funciona, mas tem custo)."
  lambda-063:
    q: Quais são o tempo limite padrão e o máximo para uma AWS Lambda Event Function sob demanda?
    a: Padrão de 3 segundos; máximo de 1.800 segundos (30 minutos), aumentado de 900 segundos em novembro de 2026.
  lambda-066:
    q: Uma função Lambda em contêiner precisa de 5 GB de espaço temporário durante cada execução. Ela precisa do EFS?
    a: Não. Configure o armazenamento efêmero (/tmp) da função para pelo menos 5 GB; ele vai até 10.240 MB. O EFS é para dados que precisam persistir ou ser compartilhados.
  lambda-075:
    q: Uma função AWS Lambda armazena dados em cache em uma variável global. Toda invocação pode confiar nesse cache?
    a: Não. A reutilização pode preservar um cache local, incluindo arquivos em /tmp, mas uma invocação posterior pode usar um novo ambiente de execução.
  lambda-123:
    q: Onde o código da função Lambda deve criar conexões de banco de dados e clientes de SDK para que invocações posteriores possam reutilizá-los?
    a: No código da função fora do handler, para que invocações posteriores no mesmo ambiente de execução os reutilizem.
  lambda-124:
    q: Uma função deve armazenar dados de um usuário em cache em variáveis globais para a próxima invocação?
    a: Não. Os ambientes são reutilizados entre invocações, portanto a AWS desaconselha manter dados de usuários ou estado confidencial neles.
  lambda-155:
    q: Uma função AWS Lambda pode passar estado obrigatório da aplicação para uma invocação posterior deixando um arquivo em /tmp?
    a: Não. Arquivos podem permanecer em um ambiente reutilizado, mas não há garantia de que invocações posteriores o usem. Passe os dados obrigatórios explicitamente ou persista-os fora do ambiente de execução.
  lambda-201:
    q: Uma função AWS Lambda normalmente termina em 4 segundos, e seu tempo limite está definido no máximo por segurança. Como o tempo limite deve ser escolhido?
    a: |-
      A partir de testes de carga que mostrem quanto tempo a função realmente leva para executar, e não pelo valor máximo.
      Medir a duração também revela problemas com uma dependência lenta.
  lambda-202:
    q: Uma função AWS Lambda importa muitas bibliotecas que não utiliza e tem inicializações a frio lentas. O que deve mudar primeiro?
    a: |-
      Remover bibliotecas e camadas não utilizadas.
      O tamanho das bibliotecas importadas, dependências e camadas afeta o tempo de inicialização.
  lambda-235:
    q: Qual ferramenta encontra a configuração ideal de memória para uma função AWS Lambda por meio de medição, sem testar valores manualmente?
    a: AWS Lambda Power Tuning. Ela executa a função em várias configurações de memória e mede cada uma.
---
O dimensionamento do Lambda tem um controle principal: a memória, que também define a CPU. O tempo limite limita a duração máxima de uma execução, e o SnapStart reduz inicializações a frio nos runtimes compatíveis.

### Como funciona

1. Defina a memória entre 128 MB e 10.240 MB; a CPU cresce com ela.
2. Defina o tempo limite de uma Event Function sob demanda em até 30 minutos.
   Escolha o valor com base em testes de carga, não no máximo. Mantenha o pacote e as camadas pequenos, pois o tamanho deles afeta as inicializações a frio.
3. Para Java, Python ou .NET, habilite o SnapStart nas versões publicadas: o Lambda inicializa uma vez e retoma inicializações a frio posteriores a partir de um snapshot.

Trate `/tmp` como um cache local: um ambiente reutilizado pode reter seus arquivos. Passe dados obrigatórios para invocações posteriores explicitamente ou persista-os fora do ambiente de execução, pois a reutilização não é garantida.

### Dicas para a prova

- Se a questão mencionar que uma invocação posterior do Lambda precisa de estado deixado em /tmp, pense em persistência externa ou entrada explícita, pois a próxima invocação pode usar outro ambiente.
- Se a questão mencionar que uma função Lambda está lenta ou limitada por CPU, pense em mais memória.
- Se a questão mencionar inicializações a frio em funções Java, pense em SnapStart (ou provisioned concurrency).
- Se a questão mencionar que uma dependência trava e a função executa até um tempo limite muito longo, pense em um tempo limite baseado em testes de carga.

### Para lembrar

- Arquivos em `/tmp` podem sobreviver à reutilização do ambiente; sua presença em uma invocação posterior não é garantida.
- Memória de 128 MB a 10.240 MB; CPU proporcional.
- Tempo limite padrão de Event Function sob demanda: 3 segundos; máximo: 1.800 segundos (era 900 segundos até novembro de 2026).
- SnapStart: Java 11+, Python 3.12+, .NET 8+.
- Inicialização a frio: novo ambiente, download do código, inicialização. A reutilização do ambiente é possível, nunca garantida.
- O AWS Lambda Power Tuning compara configurações de memória executando a função em cada uma delas.

> **Pegadinha:** O Lambda não tem uma configuração separada de CPU. Para obter mais CPU, aumente a memória.
