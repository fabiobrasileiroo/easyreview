---
source: 4d26e2b64f41
title: Golden images e bootstrap
facts:
  ami-template: Uma AMI contém a configuração de software usada para executar instâncias EC2.
  bake: O prebaking incorpora componentes da aplicação em uma AMI e pode reduzir o trabalho na inicialização da instância.
  bootstrap: O bootstrapping instala ou personaliza software na inicialização da instância; downloads grandes e configurações complexas podem tornar a implantação e o escalonamento mais lentos.
  combine: O prebaking e o bootstrapping podem ser combinados para iniciar instâncias com o software já instalado e personalizá-las para o ambiente.
  image-recipe: Uma receita do Image Builder seleciona a imagem base e os componentes de compilação e teste; os componentes contêm instruções de instalação, configuração ou teste.
  test-before-distribute: O Image Builder distribui uma imagem somente após todos os testes configurados serem bem-sucedidos.
  build-infrastructure: O Image Builder executa instâncias EC2 na conta para personalizar imagens e rodar testes de validação.
  regional-ami: As AMIs são específicas de uma Região e podem ser copiadas para outra Região.
  distribution: As configurações de distribuição de AMI do Image Builder podem copiar imagens para Regiões e conceder permissão de execução a contas, organizações ou unidades organizacionais.
  parameter-output: A distribuição do Image Builder pode gravar o ID da AMI de saída em um parâmetro do Systems Manager Parameter Store.
  ami-validation: O tipo de dados de parâmetro de saída aws:ec2:image do Image Builder faz com que o Systems Manager valide o valor como um ID de AMI.
  template-output: A distribuição do Image Builder pode criar uma versão de launch template para a AMI de saída; setDefaultVersion tem como padrão true.
  schedule-condition: A condição de início do agendamento do Image Builder tem como padrão EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE; EXPRESSION_MATCH_ONLY compila em todo horário agendado correspondente.
  parameter-dependency: Quando uma receita do Image Builder seleciona sua base por meio de um parâmetro do Parameter Store, um valor de parâmetro alterado conta como uma atualização de dependência.
  schedule-evaluation: Um agendamento do Image Builder determina quando o pipeline avalia se sua condição de início foi satisfeita.
  refresh-separate: Para atualizar instâncias existentes com uma nova AMI, crie ou atualize um launch template e inicie uma atualização contínua de instâncias (rolling instance refresh).
  refresh-options: O rolling instance refresh oferece suporte a aquecimento de instância (warmup), checkpoints e reversão opcional.
  user-data-limit: O user data do EC2 é limitado a 16 KB antes da codificação em base64 e não é incluído quando uma AMI é criada a partir de uma instância.
  bootstrap-permissions: Scripts Linux de user data que chamam APIs da AWS precisam de um perfil de instância com permissões para essas chamadas; a saída do cloud-init é registrada em /var/log/cloud-init-output.log.
  ami-share-encryption: Compartilhar uma AMI criptografada exige acesso à sua chave KMS; AMIs baseadas em snapshots criptografados com a chave padrão gerenciada pela AWS não podem ser compartilhadas. Os snapshots referenciados não precisam ser compartilhados para a execução da instância.
  cross-account-copy: A cópia de AMI entre contas no Image Builder requer EC2ImageBuilderDistributionCrossAccountRole em cada conta de destino, uma política de distribuição gerenciada e relação de confiança para a conta de origem.
  cross-account-encryption: Para cópias criptografadas entre contas no Image Builder, as funções de destino precisam de permissões KMS e as políticas de chave de origem devem permitir que as contas de destino usem as chaves nas Regiões de origem e destino.
  distribution-retry: Após uma falha na fase de distribuição, o Image Builder pode tentar a distribuição novamente sem recompilar a imagem.
  build-failure: Por padrão, o Image Builder encerra instâncias de compilação ou teste em caso de falha; a configuração de infraestrutura pode mantê-las para solução de problemas.
  encrypt-ami: Para obter uma AMI criptografada a partir de uma não criptografada, copie-a com a criptografia ativada e uma chave KMS; os snapshots da cópia serão criptografados.
  instance-metadata: Os metadados da instância (instance metadata) são dados sobre uma instância EC2 em execução, como seu ID e tipo, que o software na instância pode ler; não são o script de inicialização, que é o user data.
  user-data: O user data do EC2 pode executar scripts de configuração na inicialização; scripts de user data do Linux e diretivas cloud-init são executados na primeira inicialização por padrão.
cards:
  deployment-strategies-008:
    q: Quando uma implantação no EC2 deve combinar uma AMI pré-empacotada (prebaked) com bootstrapping na inicialização?
    a: Faça o prebaking dos componentes da aplicação para reduzir o trabalho na inicialização e use o bootstrapping para personalizações específicas do ambiente. Configurações complexas e downloads grandes na inicialização podem tornar a implantação ou o escalonamento mais lentos.
  deployment-strategies-025:
    q: Uma frota do EC2 Auto Scaling inicia lentamente porque cada nova instância baixa dependências grandes. Qual preparação de implantação ajuda?
    a: Faça o prebaking desses componentes da aplicação em uma AMI e use o bootstrapping na inicialização apenas para a personalização restante.
  deployment-strategies-026:
    q: O Image Builder publicou uma nova AMI e uma versão do launch template, mas as instâncias existentes do Auto Scaling ainda usam o software antigo. Qual etapa de implantação está faltando?
    a: Iniciar uma atualização de instâncias (instance refresh) usando a configuração de execução desejada. Publicar apenas a imagem e a versão do template não substitui as instâncias existentes.
  deployment-strategies-027:
    q: Uma frota do EC2 Auto Scaling precisa de uma nova versão da aplicação usando instâncias imutáveis. Como a equipe deve implantá-la?
    a: Compilar uma nova AMI, atualizar o launch template e iniciar um instance refresh para substituir as instâncias existentes.
  deployment-strategies-028:
    q: Uma frota EC2 demora muito para escalar porque cada instância baixa o software da aplicação na inicialização. Qual estratégia de imagem ajuda?
    a: Fazer o prebaking dos componentes da aplicação em uma AMI para reduzir o trabalho de inicialização.
  deployment-strategies-030:
    q: Um administrador cria uma AMI do EC2 a partir de uma instância cujo user data configura a aplicação. As instâncias iniciadas a partir dessa AMI herdarão o user data?
    a: Não. O user data pertence à instância e é excluído da AMI. Forneça-o ao iniciar a instância, respeitando o limite de 16 KB antes da codificação.
  deployment-strategies-031:
    q: Um script de user data Linux do EC2 chama uma API da AWS e falha durante a inicialização. Onde o operador deve verificar as permissões e a saída?
    a: Verificar as permissões de API da função do perfil de instância (instance profile) e o arquivo /var/log/cloud-init-output.log para ver a saída do script.
  deployment-strategies-032:
    q: Uma AMI criptografada do EC2 precisa ser compartilhada com outra conta para execução de instâncias. O que deve ser compartilhado?
    a: Conceder permissão de execução da AMI e acesso à sua chave KMS gerenciada pelo cliente. Os snapshots referenciados não precisam ser compartilhados separadamente para a execução; a chave padrão gerenciada pela AWS não pode ser usada em uma AMI compartilhada.
  deployment-strategies-033:
    q: Uma equipe precisa da mesma imagem EC2 testada disponível em várias Regiões da AWS. Como o Image Builder pode dar suporte a uma implantação imutável?
    a: Distribuir cópias da AMI para as Regiões necessárias e, em seguida, executar instâncias a partir dessas imagens.
  deployment-strategies-034:
    q: Uma equipe publica uma nova AMI para seu grupo do EC2 Auto Scaling. A publicação da imagem substitui as instâncias em execução?
    a: Não. Atualize o launch template e inicie um instance refresh para substituir as instâncias existentes.
  deployment-strategies-035:
    q: Uma equipe de EC2 deseja inicialização rápida das instâncias e configuração específica do ambiente. Como ela pode combinar estratégias de imagem e de inicialização?
    a: Fazer o prebaking do software comum na AMI e usar bootstrapping para a personalização específica do ambiente.
  deployment-strategies-037:
    q: Um pipeline do EC2 Image Builder deve impedir que uma imagem seja distribuída quando a validação falhar. O que a equipe deve configurar?
    a: Configurar testes de imagem. O Image Builder distribui a imagem somente após todos os testes configurados serem bem-sucedidos.
  deployment-strategies-042:
    q: Como uma equipe transforma uma AMI existente não criptografada em uma criptografada?
    a: Copie a AMI com a criptografia ativada e uma chave KMS; os snapshots da nova AMI serão criptografados.
  deployment-strategies-041:
    q: Uma empresa deseja que cada instância EC2 instale software automaticamente na primeira inicialização. Ela deve usar metadados da instância ou user data?
    a: User data, que executa scripts na inicialização. Os metadados da instância apenas descrevem a instância em execução.
diagrams:
  image-builder-bake-and-roll:
    title: Compilar, distribuir e implantar uma golden AMI
    nodes:
      base:
        label: Imagem base
        sub: AMI ou parâmetro SSM
        info: A receita da imagem seleciona uma AMI pai diretamente ou por meio de um parâmetro do Systems Manager. Um valor de parâmetro alterado pode contar como atualização de dependência na avaliação do agendamento.
      ib:
        sub: receita + testes
        info: Componentes de compilação e teste personalizam e validam a imagem. Os testes configurados devem passar antes que o Image Builder a distribua.
      ami:
        label: Nova AMI
        sub: testada, com versão
        info: Pertence à conta de compilação. As AMIs são **regionais**.
      dist:
        label: Distribuição
        sub: Regiões + contas
        info: A distribuição pode copiar AMIs para Regiões, conceder permissões de execução a contas ou grupos organizacionais e publicar IDs de AMI ou versões de launch template.
      ssm:
        sub: ID da AMI mais recente
        info: O tipo de dados `aws:ec2:image` faz com que o Systems Manager valide o valor como um ID de AMI. Os consumidores leem esse parâmetro.
      lt:
        sub: nova versão
        info: A distribuição adiciona uma versão de launch template com o novo ID da AMI. Ela se torna a **versão padrão**, a menos que `setDefaultVersion` seja false.
      asg:
        info: Um rolling instance refresh substitui as instâncias existentes em lotes. Warmup e checkpoints apoiam a validação da implantação; a reversão opcional tem restrições do launch template.
    steps:
      - Inicie o pipeline sob demanda ou avalie seu agendamento. A condição de atualização de dependência pode ignorar uma compilação agendada quando as dependências não mudaram.
      - O Image Builder usa a receita e os componentes para compilar e testar uma imagem na infraestrutura do EC2.
      - Distribua a imagem de saída somente após todos os testes configurados serem bem-sucedidos.
      - A distribuição copia ou compartilha a AMI e pode publicar seu ID em um parâmetro do Parameter Store.
      - A distribuição pode criar uma versão de launch template referenciando a nova AMI; setDefaultVersion tem como padrão true.
      - Inicie um rolling instance refresh para substituir as instâncias em execução. A publicação da imagem por si só não atualiza a frota.
---
Uma golden AMI é uma imagem reutilizável de inicialização do EC2 preparada com o software e as configurações de que uma aplicação precisa. O prebaking coloca os componentes da aplicação nessa imagem. O bootstrapping executa a instalação ou configuração quando uma instância é iniciada. A orientação de implantação da AWS recomenda combinar os dois quando as instâncias precisam tanto de inicialização rápida quanto de personalização específica do ambiente.

### Como funciona

1. Defina uma receita do Image Builder: a imagem base mais os componentes de compilação e teste. Um componente é um conjunto de instruções de instalação, configuração ou teste. A imagem pai pode vir de um parâmetro do Systems Manager, que armazena um valor de configuração nomeado.
2. Inicie o pipeline sob demanda ou avalie seu agendamento. Com a condição padrão de atualização de dependência, uma execução agendada compila somente quando dependências correspondentes mudaram. Um parâmetro de imagem base alterado conta como uma atualização desse tipo.
3. O Image Builder inicia a infraestrutura do EC2, aplica a receita e executa os testes. Ele distribui a imagem somente quando todos os testes configurados são bem-sucedidos.
4. A distribuição pode copiar a AMI para Regiões, conceder permissões de execução a contas ou grupos organizacionais, gravar seu ID no Parameter Store e criar uma versão de launch template. Um launch template armazena configurações para novas instâncias EC2.
5. Inicie um rolling instance refresh para aplicar a nova configuração de execução às instâncias existentes da frota. Use warmup, checkpoints e configurações de reversão com suporte para controlar a substituição. Mantenha a personalização restante do ambiente na lógica de bootstrap, como o user data, a configuração de inicialização fornecida ao EC2.
6. Para cópias de AMI entre contas, crie a função de distribuição do Image Builder em cada destino com sua política gerenciada e relação de confiança para a origem. Cópias criptografadas também exigem permissões KMS na função de destino e políticas de chave que permitam o acesso do destino nas Regiões de origem e destino. Uma falha na fase de distribuição pode ser repetida sem recompilar.

### Dicas para a prova

- Se a questão mencionar que downloads grandes atrasam o escalonamento do EC2, pense em prebaking, pois o software é instalado antes de as instâncias iniciarem.
- Se a questão mencionar que uma nova AMI do Image Builder precisa chegar a uma frota existente, pense em launch template mais instance refresh, pois a publicação da imagem e a substituição da frota são operações separadas.
- Se a questão mencionar para publicar a AMI testada para implantação posterior de infraestrutura, pense em um valor de saída do Parameter Store ou em uma versão de launch template, pois a distribuição pode expor o identificador da imagem aos consumidores.
- Se uma conta só precisar iniciar uma AMI criptografada compartilhada, conceda acesso de execução e à chave KMS; os snapshots não precisam de compartilhamento separado para a execução. Uma AMI criptografada com a chave padrão gerenciada pela AWS não pode ser compartilhada.
- Se um script de bootstrap no Linux chamar APIs da AWS, use um perfil de instância com as permissões necessárias e inspecione `/var/log/cloud-init-output.log` para ver a saída.
- Se o diagnóstico de compilação do Image Builder precisar da instância com falha, desative o encerramento em caso de falha na configuração de infraestrutura.

### Para lembrar

- As AMIs são específicas de uma Região. Copie-as para uso em outra Região.
- O tipo de dados de parâmetro de saída aws:ec2:image valida o ID da AMI.
- A opção setDefaultVersion do launch template no Image Builder tem como padrão true.
- O agendamento tem como padrão EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE; EXPRESSION_MATCH_ONLY compila em todo horário correspondente.
- O user data no Linux é executado na primeira inicialização por padrão.
- O user data é limitado a 16 KB antes da codificação e não é incluído em uma AMI criada a partir da instância.

> **Pegadinha:** Publicar uma nova AMI e uma versão de launch template não atualiza as instâncias existentes. Inicie um instance refresh para substituí-las.
