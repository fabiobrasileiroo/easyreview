---
source: 1c3c8d0840b4
title: Conectividade de dispositivos
facts:
  purpose: O AWS IoT fornece os serviços em nuvem que conectam dispositivos IoT a outros dispositivos e a serviços em nuvem da AWS, além de software para dispositivos para integrá-los.
  protocols: O AWS IoT Core oferece suporte aos protocolos MQTT, MQTT over WSS, HTTPS e LoRaWAN para gerenciar dispositivos em campo.
cards:
  iot-core-001:
    q: Uma empresa tem milhares de sensores que precisam enviar dados com segurança para a AWS e receber comandos. Qual serviço da AWS os conecta?
    a: AWS IoT Core.
  iot-core-002:
    q: Qual serviço da AWS ajuda a gerenciar dispositivos IoT em campo?
    a: O AWS IoT Core oferece suporte à conectividade para gerenciar dispositivos em campo.
  iot-core-003:
    q: O Amazon SQS é o serviço para gerenciar e conectar dispositivos IoT?
    a: Não. Conectar e gerenciar dispositivos IoT é função do AWS IoT Core; o SQS enfileira mensagens entre componentes de aplicação.
---
O AWS IoT Core é o ponto de entrada para dispositivos IoT na AWS. Os dispositivos se conectam a ele por protocolos de IoT como MQTT, trocam mensagens e alcançam outros serviços da AWS.

### Como funciona

1. Registre os dispositivos e forneça credenciais a eles.
2. Os dispositivos se conectam com MQTT, HTTPS ou LoRaWAN e publicam mensagens.
3. O IoT Core roteia as mensagens para outros dispositivos ou serviços da AWS.

### Dicas para a prova

- Se a questão mencionar conectar ou gerenciar dispositivos IoT, pense no AWS IoT Core.

### Para lembrar

- Protocolos: MQTT, MQTT over WSS, HTTPS, LoRaWAN.

> **Pegadinha:** O IoT Core é o serviço voltado para os dispositivos; o armazenamento e a análise dos dados dos dispositivos são feitos por outros serviços downstream.
