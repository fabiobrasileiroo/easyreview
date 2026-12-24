---
source: 099cd6cc3255
title: Noções básicas do Snow Family
facts:
  what: "O Snowball Edge é um dispositivo enviável com armazenamento e computação próprios: ele processa dados e executa cargas de trabalho na borda localmente, e uma transportadora o leva, com os dados, para a AWS ou da AWS até você."
  closed: Apenas clientes existentes podem usar o AWS Snowball Edge desde 7 de novembro de 2025. Para novos clientes, a AWS sugere o AWS DataSync para mover dados pela rede, o AWS Data Transfer Terminal para transferências físicas e o AWS Outposts para computação na borda.
  support-end: A AWS encerra o suporte a dispositivos Snowball Edge em todas as Regiões comerciais em 31 de dezembro de 2026; após essa data, o console do Snow e os recursos do Snowball nessas Regiões não estarão mais acessíveis.
cards:
  snow-family-007:
    q: Um novo cliente da AWS solicita o Snowball Edge para mover dados. O que a AWS sugere atualmente?
    a: "Não usar o Snowball Edge: ele está fechado para novos clientes e seu suporte termina em 31 de dezembro de 2026 nas Regiões comerciais. Use o AWS DataSync online, o AWS Data Transfer Terminal para transferência física ou o AWS Outposts para computação na borda."
---
Os dispositivos AWS Snowball Edge movem dados fisicamente e executam cargas de trabalho na borda; o serviço está fechado para novos clientes e seu suporte termina em 31 de dezembro de 2026 nas Regiões comerciais.

### Como funciona

1. Clientes existentes solicitam um dispositivo e copiam os dados para ele.
2. Eles enviam o dispositivo de volta para a AWS.
3. A AWS carrega os dados no S3.

### Dicas para a prova

- Se a questão mencionar mover dados fisicamente quando a rede é lenta demais, pense no Snow Family em materiais antigos e no AWS Data Transfer Terminal hoje.

### Para lembrar

- Fechado para novos clientes desde 7 de novembro de 2025.
- O suporte nas Regiões comerciais termina em 31 de dezembro de 2026.

> **Pegadinha:** A transferência física serve para quando a rede é lenta demais; a AWS agora indica o Data Transfer Terminal em vez do Snowball Edge.
