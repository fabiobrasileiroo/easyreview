---
source: 9d5e05b3d0b5
title: Aplicações de borda e conectividade
facts:
  edge-runtime: O AWS IoT Greengrass fornece um runtime de borda para aplicações IoT em dispositivos.
  local-code: O AWS IoT Greengrass pode executar software em dispositivos.
  inference: Aplicações do AWS IoT Greengrass podem executar previsões usando modelos de machine learning em dispositivos.
  messaging: Componentes do Greengrass podem trocar mensagens por meio de publicação e assinatura locais.
  offline: Componentes do AWS IoT Greengrass podem coletar e processar dados enquanto os dispositivos estão offline.
  forwarding: Aplicações de borda podem armazenar dados durante uma desconexão e enviá-los para a nuvem depois que o dispositivo se reconectar.
  core: Dispositivos Greengrass se comunicam com o AWS IoT Core e podem enviar seus dados de IoT para a Nuvem AWS.
  core-role: O AWS IoT Core conecta dispositivos à nuvem e processa mensagens entre eles.
  component-types: Componentes do Greengrass podem ser criados a partir de funções Lambda, contêineres Docker, processos nativos do sistema operacional ou runtimes personalizados, e são executados em um dispositivo principal do Greengrass.
  client-devices: Dispositivos clientes próximos se conectam a um dispositivo principal do Greengrass via MQTT, e o dispositivo principal pode retransmitir as mensagens entre eles, para componentes locais e para o AWS IoT Core.
  local-shadows: O gerenciador de shadows do Greengrass mantém device shadows localmente no dispositivo principal e os sincroniza com os shadows na nuvem.
cards:
  iot-greengrass-001:
    q: O que o AWS IoT Greengrass executa em dispositivos de borda?
    a: Software de aplicação IoT. Ele pode processar dados do dispositivo e executar previsões de machine learning localmente.
  iot-greengrass-002:
    q: Um dispositivo de fábrica precisa processar dados enquanto sua conexão com a nuvem está fora do ar. Qual serviço do AWS IoT se encaixa?
    a: AWS IoT Greengrass. Seus componentes podem coletar e processar dados offline.
  iot-greengrass-003:
    q: Uma empresa quer executar previsões de machine learning diretamente em dispositivos de fábrica em vez de enviar cada leitura para a nuvem. Qual serviço da AWS oferece suporte a isso?
    a: AWS IoT Greengrass. Ele fornece um runtime de borda que pode executar previsões de machine learning localmente em dispositivos.
  iot-greengrass-004:
    q: Você deve usar o AWS IoT Core para executar software de aplicação localmente em um dispositivo de borda enquanto ele está offline?
    a: Não. O AWS IoT Core conecta dispositivos à nuvem. Use o AWS IoT Greengrass para executar software e processar dados em dispositivos offline.
  iot-greengrass-005:
    q: Como o AWS IoT Greengrass e o AWS IoT Core trabalham juntos para dados de dispositivos?
    a: O Greengrass executa software localmente. Seus dispositivos podem se comunicar com o AWS IoT Core, que conecta os dispositivos e a nuvem.
  iot-greengrass-006:
    q: Vários sensores em um edifício precisam trocar mensagens MQTT entre si e com código local, mesmo com uma conexão de internet ruim. A que eles devem se conectar?
    a: |-
      A um **dispositivo principal do AWS IoT Greengrass**. Ele retransmite mensagens MQTT entre dispositivos clientes, componentes locais e o AWS IoT Core.
      O código local pode ser uma função Lambda, um contêiner ou um processo nativo.
---
O AWS IoT Greengrass executa software de IoT em dispositivos de borda, perto de onde os dados são produzidos. A borda é o lado do dispositivo de um sistema, longe da nuvem.

### Como funciona

1. Execute software de aplicação em um dispositivo. Ele pode processar dados locais e fazer previsões usando um modelo de machine learning.
2. Componentes de software podem trocar mensagens localmente. Componentes são módulos de uma aplicação.
   Um componente pode ser uma função Lambda, um contêiner Docker ou um processo nativo. Dispositivos clientes próximos se conectam ao dispositivo principal via MQTT.
3. Os componentes podem continuar coletando e processando dados quando o dispositivo está offline. Projete a aplicação para armazenar os dados necessários e enviá-los após a reconexão.
4. Um dispositivo Greengrass pode se comunicar com o AWS IoT Core, que conecta dispositivos à nuvem.

### Dicas para a prova

- Se a questão mencionar que um dispositivo precisa processar dados sem conexão com a nuvem, pense no AWS IoT Greengrass, porque seus componentes podem funcionar offline.
- Se a questão mencionar que um dispositivo precisa fazer previsões localmente, pense no AWS IoT Greengrass, porque ele pode executar modelos de machine learning no dispositivo.
- Se a questão mencionar que dispositivos precisam de mensageria na nuvem, pense no AWS IoT Core, porque ele conecta os dispositivos e a nuvem.

### Para lembrar

- O Greengrass executa software localmente e pode se comunicar com o AWS IoT Core.
- O encaminhamento de dados offline requer design da aplicação e armazenamento no dispositivo.
- Um dispositivo principal pode manter device shadows localmente e sincronizá-los com o AWS IoT.

> **Pegadinha:** O processamento offline não garante que toda aplicação enviará os dados armazenados após a reconexão. Projete a aplicação para armazená-los e encaminhá-los.
