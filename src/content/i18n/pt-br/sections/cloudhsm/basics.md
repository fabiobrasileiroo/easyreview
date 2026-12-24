---
source: b4a1dc130f7d
title: Conceitos básicos do CloudHSM
facts:
  dedicated-hsm: O AWS CloudHSM fornece módulos de segurança de hardware (HSMs), dispositivos que executam operações criptográficas e armazenam chaves, sob controle total do cliente.
  single-tenant-hardware: O AWS CloudHSM usa hardware de HSM reservado para um único cliente, em vez de compartilhar esse hardware entre clientes.
cards:
  cloudhsm-013:
    q: Qual serviço da AWS fornece a um cliente módulos de segurança de hardware dedicados e de locatário único (single-tenant) sob controle exclusivo do cliente?
    a: AWS CloudHSM.
  cloudhsm-014:
    q: Quem controla as chaves no AWS CloudHSM?
    a: O cliente, que tem controle total do HSM e de suas chaves.
  cloudhsm-020:
    q: Qual serviço da AWS fornece hardware de HSM dedicado para uma empresa que exige locação única (single tenancy)?
    a: AWS CloudHSM. Seus módulos de segurança de hardware são de locatário único.
---
O AWS CloudHSM oferece seus próprios módulos de segurança de hardware na AWS para armazenar chaves e executar operações criptográficas.

### Como funciona

1. Crie um cluster do CloudHSM composto por HSMs.
2. Suas aplicações usam os HSMs para criar e usar chaves.
3. Você gerencia as chaves e os usuários nos HSMs.

### Dicas para a prova

- Se a questão mencionar que o hardware de HSM deve ser dedicado a um único cliente, pense em AWS CloudHSM, porque seus HSMs são de locatário único (single-tenant).
- Se a questão mencionar módulo de segurança de hardware dedicado sob o próprio controle do cliente, pense em CloudHSM.

### Para lembrar

- Módulos de segurança de hardware controlados pelo cliente.

> **Pegadinha:** Para a maioria das necessidades de criptografia, o AWS KMS é mais simples; o CloudHSM é indicado para casos que exigem HSMs dedicados sob seu controle.
