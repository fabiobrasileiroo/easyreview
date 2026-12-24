---
source: bd213f290261
title: Desktops virtuais e Secure Browser
facts:
  workspaces: O Amazon WorkSpaces provisiona desktops virtuais na nuvem com Microsoft Windows, Ubuntu Linux, Rocky Linux ou Red Hat Enterprise Linux, sem necessidade de adquirir hardware.
  access: Os usuários acessam seus desktops virtuais do WorkSpaces a partir de vários dispositivos ou navegadores web, e é possível adicionar ou remover usuários rapidamente.
  personal-pools: O WorkSpaces Personal oferece desktops persistentes para cada usuário, enquanto o WorkSpaces Pools fornece desktops não persistentes e selecionados em infraestrutura efêmera.
  secure-browser: O Amazon WorkSpaces Secure Browser, anteriormente Amazon WorkSpaces Web, é um navegador hospedado totalmente gerenciado para acessar com segurança sites privados e aplicações SaaS a partir de um contêiner descartável, sem VPN nem software cliente.
  secure-browser-closed: O Amazon WorkSpaces Secure Browser foi encerrado para novos clientes a partir de 29 de outubro de 2026.
cards:
  workspaces-001:
    q: Uma empresa quer fornecer aos funcionários remotos desktops Windows completos executados na AWS, acessíveis de qualquer dispositivo. Qual serviço da AWS atende a essa necessidade?
    a: Amazon WorkSpaces, que provisiona desktops virtuais na nuvem.
  workspaces-002:
    q: O Amazon WorkSpaces pode fornecer desktops Linux para funcionários remotos?
    a: Sim. O Amazon WorkSpaces oferece suporte a desktops Linux, além de desktops Windows.
  workspaces-003:
    q: Qual é a diferença entre o WorkSpaces Personal e o WorkSpaces Pools?
    a: O Personal oferece a cada usuário um desktop persistente; o Pools fornece desktops não persistentes e selecionados em infraestrutura efêmera.
  workspaces-004:
    q: Uma empresa precisa comprar hardware de desktop para cada usuário usar o Amazon WorkSpaces?
    a: Não. Os desktops são executados na AWS; os usuários se conectam a partir dos dispositivos que já possuem.
---
O Amazon WorkSpaces coloca os desktops dos usuários na nuvem. Os usuários se conectam de laptops, thin clients ou navegadores a um desktop Windows ou Linux executado na AWS. O Amazon WorkSpaces Secure Browser atende a necessidades mais leves: acesso seguro apenas a aplicações web.

### Como funciona

1. Escolha WorkSpaces Personal (desktop persistente por usuário) ou WorkSpaces Pools (não persistente).
2. Os usuários se conectam a partir de seus dispositivos ou de um navegador.
3. Para acesso somente via web, o WorkSpaces Secure Browser transmite uma sessão de navegador descartável.

| Necessidade | Serviço |
|---|---|
| Desktop virtual completo | Amazon WorkSpaces |
| Uma aplicação transmitida aos usuários | Amazon WorkSpaces Applications (AppStream 2.0) |
| Acesso seguro a aplicações web internas | Amazon WorkSpaces Secure Browser (fechado para novos clientes desde 29 de outubro de 2026) |

### Dicas para a prova

- Se a questão mencionar desktops virtuais ou desktop como serviço, pense em Amazon WorkSpaces.
- Se a questão mencionar acesso somente por navegador a aplicações web internas sem VPN, pense em WorkSpaces Secure Browser.

### Para lembrar

- Desktops Windows e Linux; nenhum hardware para comprar.
- O Secure Browser era anteriormente chamado de WorkSpaces Web.

> **Pegadinha:** O WorkSpaces oferece um desktop completo; para uma única aplicação transmitida, a resposta é AppStream 2.0.
