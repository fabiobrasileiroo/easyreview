---
source: 4db8f92c6b04
title: Rotação gerenciada e com Lambda
facts:
  rotation: A rotação de credenciais do Secrets Manager atualiza tanto o segredo armazenado quanto a credencial do banco de dados ou serviço.
  managed: A rotação gerenciada permite que um serviço compatível configure e gerencie a rotação de segredos sem uma função de rotação do Lambda.
  managed-db: O RDS e o Aurora oferecem suporte à rotação gerenciada para suas credenciais de usuário mestre.
  external: Os segredos externos gerenciados do Secrets Manager podem rotacionar segredos mantidos por parceiros compatíveis sem uma função Lambda.
  lambda: Outros segredos do Secrets Manager podem usar uma função de rotação do Lambda, com uma função personalizada quando não houver um modelo adequado.
  single: A rotação de banco de dados de usuário único altera a senha de um usuário; conexões abertas existentes permanecem, mas novas autenticações podem falhar brevemente entre a atualização do banco de dados e a promoção do segredo.
  alternating: A rotação de usuários alternados alterna entre um usuário de banco de dados original e um clonado, usando um segredo privilegiado separado para clonar o usuário; ambas as credenciais permanecem válidas após a rotação.
  policies: As políticas de parâmetro avançado do Parameter Store são Expiration, ExpirationNotification e NoChangeNotification; elas excluem ou notificam em vez de rotacionar credenciais de banco de dados.
  parameter-store: O AWS Systems Manager Parameter Store não possui rotação de credenciais, enquanto o Secrets Manager rotaciona automaticamente e possui integrações nativas com bancos de dados.
  external-launch: Os segredos externos gerenciados do Secrets Manager foram lançados em novembro de 2025.
  attachment: O recurso CloudFormation AWS::SecretsManager::SecretTargetAttachment adiciona as informações de conexão do banco de dados de destino ao JSON do segredo necessárias para a rotação.
  origin-test: A rotação documentada de cabeçalho de origem testa os valores de cabeçalho AWSPENDING e AWSCURRENT contra o ALB antes de finishSecret.
  origin: Uma origem do CloudFront é o backend do qual a distribuição recupera o conteúdo.
  alternating-propagation: A rotação de usuários alternados tem menor chance de conexões negadas do que a de usuário único, mas um banco de dados cuja alteração de senha demora para alcançar todos os servidores ainda pode negar chamadas; novas tentativas mitigam isso.
  secret-pricing: O Secrets Manager cobra por cada segredo armazenado por mês e por chamadas de API.
  standard-param-free: Parâmetros padrão do Systems Manager Parameter Store não têm custo adicional de armazenamento.
cards:
  secrets-manager-001:
    q: Uma senha de banco de dados deve rotacionar automaticamente mantendo seu valor no Secrets Manager e o banco de dados sincronizados. Qual serviço de rotação se aplica?
    a: Secrets Manager. Use a rotação gerenciada do serviço de banco de dados quando houver suporte ou configure uma função de rotação do Lambda.
  secrets-manager-002:
    q: Quais caminhos de rotação do Secrets Manager usam Lambda e quais não usam?
    a: A rotação gerenciada para serviços da AWS compatíveis e a rotação de segredos externos gerenciados não usam Lambda. Outros tipos de segredo podem usar uma função de rotação do Lambda configurada.
  secrets-manager-010:
    q: As políticas Expiration ou NoChangeNotification do Parameter Store podem substituir a rotação automática do Secrets Manager para uma senha de banco de dados?
    a: Não. Elas excluem um parâmetro ou emitem uma notificação. Use a rotação automática do Secrets Manager para atualizar tanto o armazenamento de credenciais quanto o banco de dados.
  secrets-manager-018:
    q: Uma aplicação precisa de credenciais de banco de dados que permaneçam válidas enquanto o Secrets Manager as rotaciona. Qual estratégia do Lambda se aplica?
    a: Usuários alternados. Ela alterna entre um usuário original e um clonado e exige um segredo privilegiado separado para a clonagem.
  secrets-manager-019:
    q: Uma credencial mestre do RDS compatível no Secrets Manager deve rotacionar sem manter uma função Lambda. Qual caminho de rotação se aplica?
    a: Rotação gerenciada configurada por meio do serviço de banco de dados compatível.
  secrets-manager-045:
    q: Uma aplicação mantém uma senha de banco de dados como SecureString no AWS Systems Manager Parameter Store. Agora a senha precisa rotacionar automaticamente. O que deve mudar?
    a: |-
      Mova-a para o **AWS Secrets Manager**, que rotaciona credenciais.
      O Parameter Store pode criptografar o valor, mas não o rotaciona.
  secrets-manager-032:
    q: Um segredo de banco de dados no CloudFormation não possui os campos de host e conexão necessários para a rotação. Qual recurso os preenche?
    a: AWS::SecretsManager::SecretTargetAttachment adiciona as informações de conexão do banco de dados ao JSON do segredo.
  secrets-manager-048:
    q: O AWS Secrets Manager rotaciona um segredo de banco de dados com usuários alternados, e algumas conexões ainda são negadas logo após a rotação. Isso é esperado, e o que ajuda?
    a: |-
      Pode acontecer enquanto a alteração de senha alcança todos os servidores de banco de dados.
      Use uma estratégia de novas tentativas na aplicação.
  secrets-manager-050:
    q: Um valor de segredo nunca precisa de rotação automática. Qual armazenamento da AWS custa menos, Secrets Manager ou Parameter Store?
    a: |-
      Parameter Store, com um parâmetro `SecureString` padrão.
      O Secrets Manager cobra por cada segredo todos os meses, além das chamadas de API.
diagrams:
  secret-lambda-rotation-order:
    title: Criar, aplicar, testar e então promover o valor pendente
    nodes:
      create:
        sub: armazena AWSPENDING
      set:
        sub: atualiza o destino
      test:
        sub: testa acesso ao destino
    steps:
      - Crie a versão pendente antes de alterar o destino.
      - Aplique a credencial pendente antes de testá-la.
      - Promova a versão testada e mantenha AWSPREVIOUS.
  secret-origin-header-rotation:
    title: Coordenar os valores de cabeçalho permitidos e seu remetente
    nodes:
      rotation:
        label: Lambda de rotação
      waf:
        label: Regra do WAF
        sub: permite atual + pendente
      cloudfront:
        sub: envia cabeçalho pendente
      origin:
        label: Origem ALB
        sub: testa ambos os valores
    edges:
      rotation>waf: permite
      rotation>cloudfront: atualiza
      rotation>origin: testa
    steps:
      - Permita os valores de cabeçalho pendente e atual na regra do WAF.
      - Atualize o cabeçalho de origem personalizado do CloudFront enquanto ambos os valores permanecem aceitos.
      - Teste ambos os valores de cabeçalho contra o ALB antes de promover a nova versão do segredo.
---
A rotação de segredos altera periodicamente uma credencial tanto no Secrets Manager quanto no banco de dados ou serviço correspondente. Trate o valor armazenado e a credencial aceita pelo destino como um par que deve permanecer sincronizado.

### Como funciona

1. Escolha o caminho de rotação compatível com o segredo.

   | Caminho | Quem realiza a atualização | Função Lambda |
   |---|---|---|
   | Rotação gerenciada | Serviço da AWS compatível, como RDS ou Aurora para credenciais mestre | Não usada |
   | Rotação de segredos externos gerenciados | Secrets Manager atualiza segredo mantido por parceiro compatível | Não usada |
   | Rotação com Lambda | Função configurada atualiza o segredo e o destino | Obrigatória |

2. Para a rotação de banco de dados com Lambda, escolha uma estratégia. Usuário único altera a senha de um usuário. Usuários alternados alterna entre um usuário original e um clonado, com um segredo privilegiado separado para criar o clone. Ambas as credenciais permanecem válidas após a rotação de usuários alternados.
3. Para um segredo de banco de dados no CloudFormation, use AWS::SecretsManager::SecretTargetAttachment para adicionar ao JSON do segredo as informações de conexão necessárias para a rotação.

Os segredos externos gerenciados foram lançados em novembro de 2025.

### Dicas para a prova

- Se a questão mencionar credenciais mestre de banco de dados compatíveis sem função personalizada, pense em rotação gerenciada, pois o serviço de banco de dados gerencia as atualizações.
- Se a questão mencionar que a senha de um serviço personalizado deve mudar junto com seu valor armazenado, pense em rotação com Lambda, pois a função pode atualizar o segredo e o sistema de destino.
- Se a questão mencionar que as credenciais devem permanecer utilizáveis durante a rotação, pense em usuários alternados, pois o usuário atual permanece válido enquanto a senha do outro usuário é alterada.
- Se a questão mencionar expirar ou notificar sobre um valor antigo do Parameter Store, pense em políticas de parâmetro, pois essas ações não alteram uma senha de banco de dados.
- Se a questão mencionar que um segredo de banco de dados não possui informações de conexão para rotação, pense em SecretTargetAttachment, pois ele adiciona esses campos ao JSON do segredo.

### Para lembrar

- A rotação de usuário único mantém conexões de banco de dados abertas, mas pode afetar brevemente novas autenticações.
- Usuários alternados exigem um segredo privilegiado separado para clonagem.
- O Parameter Store não possui rotação de credenciais, mesmo para um SecureString.
- A rotação gerenciada para serviços compatíveis e a rotação de segredos externos gerenciados não exigem uma função Lambda.
- Usuários alternados reduzem o risco de conexões negadas; os clientes ainda precisam de novas tentativas.

> **Pegadinha:** Salvar um novo valor de senha é apenas uma parte da rotação. A credencial de destino também deve ser atualizada.
