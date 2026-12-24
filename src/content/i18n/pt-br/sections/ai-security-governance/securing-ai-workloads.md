---
source: 597f9190e96f
title: Escopo e proteção de cargas de trabalho de IA
facts:
  scope1-data: Para aplicativos de consumidor de escopo 1, use dados públicos e não proprietários, pois o provedor pode usar os dados enviados para aprimorar seus modelos.
  least-privilege: Conceda acesso de privilégio mínimo aos endpoints de modelos de base e use comunicação de rede privada entre os modelos e as aplicações.
  encryption: Conjuntos de dados de treinamento, conjuntos de dados de ajuste fino e bancos de dados vetoriais devem ser criptografados em repouso com controles de acesso granulares, e prompts, saídas e contexto recuperado devem ser protegidos em trânsito com TLS.
  data-policy: Políticas de governança de dados devem classificar os dados e restringir o que pode ser usado para treinamento e inferência, por exemplo, excluindo PII dos prompts, a menos que estejam anonimizados.
  treat-public: A AWS recomenda tratar prompts e conteúdo gerado em aplicativos de IA para o consumidor como públicos, pois a organização não pode controlar o que acontece com os dados inseridos.
  proxy-access: A governança de acesso deve impedir que pessoas usem um agente de IA para acessar informações que elas mesmas não têm permissão para ver.
  monitoring-data: O acesso aos dados de monitoramento de IA deve ser limitado por função de trabalho, com uma trilha de auditoria de quem os abriu.
  invocation-logs: O registro de invocações de modelo do Amazon Bedrock pode manter prompts e respostas e vem desativado por padrão.
  bedrock-encryption: O Amazon Bedrock protege dados em trânsito com TLS e criptografa modelos personalizados em repouso; os clientes podem gerenciar as chaves de criptografia com o AWS KMS.
  bedrock-shared: Com o Amazon Bedrock, a AWS protege a infraestrutura, enquanto o cliente mantém o controle de seu conteúdo e é responsável pela configuração de segurança.
  bedrock-training: A AWS e os provedores de modelos de terceiros não usam entradas ou saídas do Amazon Bedrock para treinar modelos da Amazon ou de terceiros.
  training-data-s3: Para personalização de modelos, o Amazon Bedrock precisa de uma função com permissão para ler os dados de treinamento do Amazon S3.
cards:
  ai-security-governance-002:
    q: Como uma equipe pode proteger dados de treinamento e prompts em uma carga de trabalho de IA?
    a: Criptografe conjuntos de dados e bancos de dados vetoriais em repouso e proteja prompts e saídas em trânsito com TLS.
  ai-security-governance-003:
    q: Como a governança de dados pode reduzir riscos de privacidade no treinamento e na inferência de IA?
    a: Classifique os dados e restrinja seu uso, como excluir informações pessoais de prompts, a menos que sejam anonimizadas.
  ai-security-governance-005:
    q: Quais controles protegem o banco de dados vetorial e os prompts de uma aplicação RAG?
    a: Criptografia em repouso com controle de acesso granular para os repositórios de dados, TLS em trânsito para prompts e contexto recuperado e IAM com privilégio mínimo.
  ai-security-governance-006:
    q: No modelo de responsabilidade compartilhada, quem protege os dados, os prompts e as políticas de acesso de um aplicativo criado no Amazon Bedrock?
    a: O cliente. A AWS protege a infraestrutura que executa o serviço.
  ai-security-governance-086:
    q: Um funcionário cola material confidencial em um chatbot de IA público e depois pede para ele esquecer o texto. O problema foi resolvido?
    a: Não. A exposição ocorreu quando o texto foi enviado, e a empresa não controla o que o provedor faz com ele. Relate o ocorrido e evite que se repita.
  ai-security-governance-087:
    q: Um assistente de IA interno pode ler documentos de vários departamentos. Como ele deve decidir o que usar em uma resposta?
    a: Pelas próprias permissões do usuário solicitante. O próprio assistente também precisa de privilégio mínimo para que ninguém possa usá-lo para acessar dados que não tem permissão para ver.
  ai-security-governance-088:
    q: Prompts, respostas e registros de revisão armazenados de IA devem atender aos auditores sem expor amplamente dados pessoais. Qual controle se aplica?
    a: Acesso baseado em função com privilégio mínimo por função de trabalho, com o próprio acesso registrado em log. Excluir tudo protegeria a privacidade, mas destruiria a evidência de auditoria.
  ai-security-governance-089:
    q: Uma empresa presume que o Amazon Bedrock mantém um registro de cada prompt e resposta para seus auditores. Isso está correto?
    a: Não. O registro de invocações de modelo vem desativado por padrão, portanto a empresa deve habilitá-lo e proteger os logs.
  ai-security-governance-090:
    q: Qual criptografia o Amazon Bedrock oferece e o que o cliente pode escolher?
    a: TLS para dados em trânsito e criptografia em repouso para modelos personalizados. O cliente pode escolher gerenciar as chaves com o AWS KMS.
  ai-security-governance-180:
    q: Onde o Amazon Bedrock lê os dados de treinamento para personalização de modelos e como ele obtém acesso?
    a: No Amazon S3, por meio de uma função do IAM que tenha permissão para ler os dados.
---
Cargas de trabalho de IA precisam de controles para dados confidenciais, acesso a modelos e comunicações. Esses controles ajudam a proteger dados de treinamento e prompts.

### Como funciona

1. Classifique os dados e restrinja quais categorias podem ser usadas para treinamento e inferência.
2. Conceda acesso de privilégio mínimo aos endpoints de modelos de base e use comunicação de rede privada entre os modelos e as aplicações.
3. Criptografe conjuntos de dados de treinamento e de ajuste fino e bancos de dados vetoriais em repouso, com controles de acesso granulares. Proteja prompts, saídas e contexto recuperado em trânsito com TLS.

Com o Amazon Bedrock, prompts e saídas não são usados para treinar os modelos. O cliente ainda governa seus dados e acessos e ativa o registro de invocações quando prompts e respostas precisam ser mantidos como evidência.

### Dicas para a prova

- Se a questão mencionar um aplicativo público para o consumidor e dados confidenciais, use dados públicos e não proprietários, pois o provedor pode usar os envios para aprimorar seus modelos.
- Se a questão disser que um assistente revela dados de outro departamento, pense nas próprias permissões do usuário, pois o assistente não deve ampliar o acesso de ninguém.
- Se a questão perguntar como proteger prompts em trânsito, pense em TLS.
- Se a questão perguntar como proteger dados de treinamento ou bancos de dados vetoriais em repouso, pense em criptografia e controles de acesso granulares.
- Se a questão perguntar como reduzir riscos de privacidade em prompts, pense em classificação de dados e restrições a informações pessoais.

### Para lembrar

- Conceda acesso de privilégio mínimo aos endpoints de modelos de base.
- O registro de invocações de modelo no Amazon Bedrock vem desativado por padrão.
- Criptografe conjuntos de dados e bancos de dados vetoriais em repouso e proteja prompts e contexto recuperado em trânsito.
- Dados de treinamento para personalização: Amazon S3, lidos por meio de uma função do IAM.

> **Pegadinha:** A criptografia por si só não decide quais dados confidenciais devem ser usados. Políticas de governança de dados também restringem os dados usados para treinamento e inferência.
