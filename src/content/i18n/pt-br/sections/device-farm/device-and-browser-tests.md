---
source: 4af2c8f66b2f
title: Testes em dispositivos e navegadores
facts:
  purpose: O AWS Device Farm testa aplicações Android, iOS e web em celulares e tablets físicos reais hospedados pela AWS.
  region: O Device Farm está disponível na Região US West (Oregon), us-west-2.
  remote: O acesso remoto permite o uso interativo de um dispositivo no navegador ou testes locais com Appium por meio de um endpoint gerenciado.
  automated: O Device Farm executa testes de aplicações enviados em vários dispositivos em paralelo em um ambiente de testes gerenciado.
  results: Os relatórios de testes automatizados incluem resultados, logs, capturas de tela e artefatos de teste.
  run: Uma execução combina um build específico da aplicação, um conjunto de testes e um conjunto de dispositivos, e contém um ou mais jobs.
  job: Um job testa uma aplicação em um dispositivo.
  device-pool: Um pool de dispositivos é uma coleção de dispositivos que normalmente compartilham características como plataforma, fabricante ou modelo.
  browser: O teste em navegadores de desktop do Device Farm executa testes Selenium em paralelo em navegadores de desktop hospedados pela AWS e gera vídeos e logs do Selenium.
  fuzz: O Device Farm oferece um teste fuzz integrado para Android e iOS que não exige que o usuário escreva scripts de teste.
  fuzz-events: O teste fuzz integrado do Device Farm envia eventos aleatórios de interface de usuário aos dispositivos e relata os resultados.
  selenium: O Selenium é um framework de testes que usa scripts para controlar um navegador web e simular a interação do usuário.
  frameworks: O Device Farm oferece suporte a Appium e Android Instrumentation para testes Android, e a Appium, XCTest e XCTest UI para testes iOS.
  appium: O Appium é uma ferramenta de código aberto para automatizar aplicações nativos e web móveis.
  retention: O Device Farm armazena aplicações e arquivos enviados por 30 dias, e resultados de execuções, logs e capturas de tela por 400 dias.
  job-timeout: O console do Device Farm define por padrão o tempo limite do job por dispositivo como 150 minutos.
  recording: O console do Device Farm oferece uma opção para habilitar a gravação de vídeo durante uma execução de teste.
  pipeline: A execução do lado do serviço pode ser usada para executar testes do Device Farm a partir de um pipeline de CI/CD.
  device-state: Uma execução do Device Farm pode instalar aplicações adicionais, adicionar arquivos de dados extras e predefinir a localização do dispositivo. Para testes nativos Android, também pode definir os estados de rádio (Wi-Fi, Bluetooth, GPS, NFC) e a localidade do dispositivo.
cards:
  device-farm-001:
    q: O que o AWS Device Farm oferece para testes de aplicações móveis?
    a: Testes em celulares e tablets físicos hospedados pela AWS, incluindo testes automatizados e acesso remoto interativo.
  device-farm-002:
    q: Uma equipe precisa executar testes Selenium em vários navegadores de desktop em paralelo. Qual recurso do AWS Device Farm é adequado?
    a: O teste em navegadores de desktop do Device Farm. Ele também gera vídeos e logs do Selenium.
  device-farm-003:
    q: Um pipeline de lançamento precisa de testes automatizados para uma aplicação em vários dispositivos móveis físicos. Como o AWS Device Farm pode ajudar?
    a: Execute testes do Device Farm a partir do pipeline usando execução do lado do serviço. Os testes podem rodar em paralelo em dispositivos gerenciados.
  device-farm-004:
    q: Como o AWS Device Farm pode ajudar uma equipe a inspecionar o resultado de testes automatizados de aplicações móveis?
    a: Ele fornece relatórios de teste com resultados, logs, capturas de tela e artefatos.
  device-farm-005:
    q: O AWS Device Farm consegue testar uma aplicação Android ou iOS sem um script de teste escrito pelo usuário?
    a: Sim. O teste fuzz integrado não exige script.
  device-farm-006:
    q: Uma equipe quer testar uma aplicação Android em vários dispositivos físicos ao mesmo tempo sem gerenciar os dispositivos. Qual serviço da AWS é adequado?
    a: O AWS Device Farm executa testes enviados em paralelo em dispositivos físicos gerenciados.
  device-farm-007:
    q: Uma equipe precisa de testes Selenium automatizados em navegadores de desktop hospedados. Qual serviço da AWS oferece suporte a isso?
    a: O AWS Device Farm executa testes Selenium em paralelo em navegadores de desktop hospedados.
  device-farm-008:
    q: Uma equipe quer testar uma aplicação iOS sem escrever scripts de teste. Qual teste do AWS Device Farm ela pode usar?
    a: Use o teste fuzz integrado. Ele envia eventos aleatórios de interface de usuário e relata os resultados.
  device-farm-009:
    q: Uma aplicação Android precisa ser testado em celulares reais com o Wi-Fi desligado, em outro idioma e em uma localização específica. O AWS Device Farm consegue preparar os dispositivos dessa forma?
    a: |-
      Sim. Uma execução pode predefinir a localização do dispositivo e, para testes nativos Android, também os estados de rádio e a localidade.
      Ela também pode instalar outras aplicações de que o teste precise.
---
O AWS Device Farm testa aplicações móveis e web em celulares e tablets físicos hospedados pela AWS. Ele também executa testes Selenium em navegadores de desktop hospedados. O Selenium é um framework para scripts que controlam um navegador e simulam ações do usuário.

### Como funciona

1. Para testes móveis automatizados, envie a aplicação e os testes. Selecione um pool de dispositivos, uma coleção de dispositivos com características compartilhadas.
2. Uma execução combina um build específico da aplicação, testes e dispositivos. Ela contém jobs, cada um testando uma aplicação em um dispositivo.
3. O Device Farm executa os testes em paralelo nos dispositivos disponíveis e gera um relatório com resultados, logs, capturas de tela e artefatos de teste. A gravação de vídeo pode ser habilitada para uma execução.
4. Para depuração interativa, use o acesso remoto a um dispositivo físico em um navegador. Como alternativa, execute testes Appium locais em um endpoint gerenciado. O Appium é uma ferramenta para automatizar aplicações nativos e web móveis.

### Dicas para a prova

- Se a questão mencionar testar uma aplicação em dispositivos móveis físicos em paralelo, pense nos testes automatizados do Device Farm, pois ele executa testes enviados em dispositivos gerenciados.
- Se a questão mencionar reproduzir um problema móvel manualmente em um dispositivo específico, pense no acesso remoto do Device Farm, pois ele fornece acesso interativo.
- Se a questão mencionar executar testes Selenium em navegadores de desktop, pense no teste em navegadores de desktop do Device Farm, pois ele hospeda instâncias de navegador e grava vídeos e logs.
- Se a questão mencionar testar Android ou iOS sem escrever scripts, pense no teste fuzz integrado do Device Farm, pois ele envia eventos aleatórios de interface de usuário e relata os resultados.
- Se a questão mencionar testar com um rádio desligado ou com uma localização predefinida, pense nas configurações de estado do dispositivo de uma execução do Device Farm.

### Para lembrar

- O Device Farm está disponível em US West (Oregon), `us-west-2`.
- Aplicações e arquivos enviados são retidos por 30 dias; resultados de execuções, logs e capturas de tela são retidos por 400 dias.
- O tempo limite padrão do job por dispositivo no console é de 150 minutos.
- A execução de testes do lado do serviço pode ser usada a partir de um pipeline automatizado de lançamento de software.
- Os frameworks móveis suportados incluem Appium e Android Instrumentation para Android, e Appium, XCTest e XCTest UI para iOS.
- Os estados de rádio e a localidade podem ser definidos apenas para testes nativos Android.

> **Pegadinha:** Um job do Device Farm testa uma aplicação em um dispositivo. Uma execução pode conter vários jobs e dispositivos.
