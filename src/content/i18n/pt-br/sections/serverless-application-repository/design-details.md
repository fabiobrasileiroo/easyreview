---
source: 9d409a4db260
title: Acesso a aplicações e Regiões
facts:
  sharing: As aplicações são privadas por padrão e podem ser compartilhadas com contas específicas, uma organização da AWS ou com todos.
  regions: Aplicações privadas e compartilhadas de forma privada ficam disponíveis apenas na Região de criação; aplicações públicas ficam disponíveis em todas as Regiões da AWS.
cards:
  serverless-application-repository-002:
    q: Uma equipe publica uma aplicação no AWS Serverless Application Repository, mas não configurou o compartilhamento. Quem pode implantá-la?
    a: A conta publicadora. As aplicações são privadas por padrão.
  serverless-application-repository-003:
    q: Uma empresa deseja compartilhar uma aplicação do AWS Serverless Application Repository apenas com sua organização. O que o publicador deve configurar?
    a: Compartilhar a aplicação de forma privada com a organização da AWS.
  serverless-application-repository-004:
    q: Uma aplicação do AWS Serverless Application Repository compartilhada de forma privada pode ser implantada em uma Região diferente da Região de criação?
    a: Não. Aplicações privadas e compartilhadas de forma privada ficam disponíveis apenas na Região de criação.
---
O AWS Serverless Application Repository controla quem pode implantar uma aplicação e onde ela fica disponível. Verifique o acesso e a Região separadamente: o compartilhamento determina quem pode usar uma aplicação, enquanto o tipo de compartilhamento determina sua disponibilidade regional.

### Como funciona

1. As aplicações são privadas por padrão, portanto apenas a conta publicadora pode implantar uma aplicação que não foi compartilhada.
2. Um publicador pode compartilhar uma aplicação de forma privada com contas específicas da AWS ou com uma organização da AWS, ou torná-la pública para todos.
3. Aplicações privadas e compartilhadas de forma privada ficam disponíveis apenas na Região em que foram criadas. Aplicações públicas ficam disponíveis em todas as Regiões da AWS.

### Dicas para a prova

- Se a questão mencionar que uma aplicação foi publicada sem compartilhamento, pense na conta publicadora, pois as aplicações são privadas por padrão.
- Se a questão mencionar que apenas membros de uma organização da AWS devem implantar uma aplicação, pense em compartilhamento privado com essa organização.
- Se a questão mencionar que uma aplicação compartilhada de forma privada precisa ser implantada em outra Região, pense em não, pois aplicações privadas e compartilhadas de forma privada ficam limitadas à Região de criação.

### Para lembrar

- As aplicações são privadas por padrão.
- Aplicações privadas e compartilhadas de forma privada permanecem na Região de criação.

> **Pegadinha:** O compartilhamento privado não torna uma aplicação disponível em outras Regiões.
