---
source: c369b639760d
title: Servidores virtuais simples
facts:
  purpose: O Amazon Lightsail é a maneira mais fácil de começar na AWS para quem precisa criar sites ou aplicações web.
  bundle: O Lightsail inclui instâncias (servidores privados virtuais), serviços de contêiner, bancos de dados gerenciados, distribuições de CDN, balanceadores de carga, armazenamento em bloco SSD, endereços IP estáticos, gerenciamento de DNS e snapshots, por um preço mensal baixo e previsível.
  wordpress-blueprint: Um blueprint do WordPress no Lightsail fornece um sistema operacional pré-empacotado e a aplicação WordPress para uma nova instância.
  instance-updates: A AWS não atualiza nem aplica patches no sistema operacional ou nas aplicações de uma instância do Lightsail após ela ser criada; o cliente mantém softwares como o WordPress atualizados.
cards:
  lightsail-004:
    q: Como um usuário pode iniciar uma instância pré-configurada do WordPress no Amazon Lightsail?
    a: Selecionando um blueprint do WordPress ao criar a instância.
  lightsail-001:
    q: Uma pequena empresa quer lançar um site em WordPress na AWS rapidamente, por um preço mensal fixo e previsível. Qual serviço da AWS é adequado?
    a: Amazon Lightsail, que empacota um servidor virtual, armazenamento e rede por um preço mensal baixo.
  lightsail-002:
    q: O que o Amazon Lightsail inclui além de servidores privados virtuais?
    a: Serviços de contêiner, bancos de dados gerenciados, distribuições de CDN, balanceadores de carga, armazenamento em bloco, IPs estáticos, gerenciamento de DNS e snapshots.
  lightsail-003:
    q: O Amazon Lightsail é a melhor opção para uma grande aplicação que precisa de controle granular sobre tipos de instância e rede?
    a: Não. O Lightsail é a forma simples e de preço fixo para começar; o Amazon EC2 e a Amazon VPC oferecem controle total.
  lightsail-005:
    q: Quem atualiza o sistema operacional e o WordPress em uma instância do Amazon Lightsail?
    a: O cliente. A AWS não aplica patches no sistema operacional nem nas aplicações após a criação da instância.
---
O Amazon Lightsail empacota um servidor virtual com armazenamento, rede e bancos de dados opcionais em planos simples com preço mensal fixo. Ele é ideal para sites simples, blogs e pequenas aplicações.

### Como funciona

1. Escolha um plano e uma imagem, como um sistema operacional ou uma aplicação como o WordPress.
2. O Lightsail inicia o servidor com armazenamento, um IP estático e opções de DNS.
3. Adicione bancos de dados gerenciados, balanceadores de carga ou uma CDN conforme o projeto cresce.

### Dicas para a prova

- Se a questão mencionar iniciar uma instância pré-configurada do WordPress, pense em um blueprint do WordPress no Lightsail, pois ele empacota a aplicação com um sistema operacional.
- Se a questão mencionar site simples, preço mensal baixo e previsível e pouca experiência com a AWS, pense no Amazon Lightsail.

### Para lembrar

- Preço mensal fixo; tudo empacotado.
- Você aplica patches no sistema operacional e nas aplicações das suas instâncias do Lightsail.

> **Pegadinha:** O Lightsail troca flexibilidade por simplicidade. Arquiteturas complexas usam EC2, VPC e os demais serviços diretamente.
