---
source: 9c231ba7f081
title: Streaming de aplicações
facts:
  rename: O Amazon AppStream 2.0 agora se chama Amazon WorkSpaces Applications.
  purpose: O Amazon WorkSpaces Applications é um serviço totalmente gerenciado de streaming de aplicações que oferece aos usuários acesso instantâneo aos suas aplicações de desktop de qualquer lugar, com escalonamento automático.
  browser: Os usuários fazem streaming das aplicações por meio de um cliente ou navegador web compatível com HTML5, e os administradores mantêm uma única versão de cada aplicação.
cards:
  appstream-001:
    q: Uma universidade quer que os alunos usem um software de engenharia em qualquer navegador sem instalá-lo. Qual serviço da AWS atende a esse cenário?
    a: Amazon AppStream 2.0, agora chamado Amazon WorkSpaces Applications, que faz streaming de aplicações de desktop.
  appstream-002:
    q: Qual é a diferença entre o Amazon WorkSpaces e o Amazon AppStream 2.0?
    a: O WorkSpaces fornece desktops virtuais completos; o AppStream 2.0 (WorkSpaces Applications) faz streaming de aplicações individuais.
  appstream-003:
    q: Cada usuário precisa instalar cada aplicação localmente para usá-lo com o Amazon AppStream 2.0?
    a: Não. As aplicações são executados na AWS e transmitidos via streaming para o navegador ou cliente do usuário; uma única versão é mantida centralmente.
---
O Amazon WorkSpaces Applications, anteriormente AppStream 2.0, executa aplicações de desktop na AWS e os transmite via streaming para os navegadores ou clientes dos usuários. Os usuários obtêm a aplicação sem instalá-lo, e a TI mantém apenas uma versão atualizada.

### Como funciona

1. Instale as aplicações uma única vez em uma imagem.
2. O serviço os executa na AWS e escala a capacidade automaticamente.
3. Os usuários os abrem em um navegador ou cliente, de qualquer dispositivo.

### Dicas para a prova

- Se a questão mencionar streaming de aplicações de desktop individuais para usuários, pense em AppStream 2.0 (WorkSpaces Applications).

### Para lembrar

- Renomeado para Amazon WorkSpaces Applications.

> **Pegadinha:** Fazer streaming de uma aplicação é AppStream 2.0; um desktop persistente completo é Amazon WorkSpaces.
