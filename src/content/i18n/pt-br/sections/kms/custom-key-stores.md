---
source: fc873a40edd6
title: Armazenamentos de chaves personalizados
facts:
  store-definition: Um armazenamento de chaves é o local protegido onde o material de chave é armazenado e usado.
  standard-hsm: As chaves padrão do KMS são protegidas por módulos de segurança de hardware (HSMs), dispositivos especializados para proteger e usar segredos criptográficos.
  store-choice: A AWS recomenda armazenamentos de chaves personalizados para requisitos que exigem explicitamente HSMs de locatário único controlados pelo cliente ou gerenciamento de chaves fora da AWS.
  cloudhsm-store: Um armazenamento de chaves do CloudHSM usa um cluster CloudHSM de propriedade do cliente na mesma conta e Região para material de chave e operações criptográficas; um cluster pode sustentar apenas um armazenamento de chaves do CloudHSM.
  cloudhsm-setup: A configuração do armazenamento de chaves do CloudHSM exige pelo menos dois HSMs ativos em Zonas de Disponibilidade diferentes e um usuário de criptografia dedicado para o KMS.
  cloudhsm-disconnect: Desconectar um armazenamento de chaves do CloudHSM impede operações criptográficas do KMS usando suas chaves.
  xks-store: Um armazenamento de chaves externo mantém seu material de chave externo e processamento criptográfico em um gerenciador de chaves fora da AWS.
  xks-proxy: O KMS se comunica com um gerenciador de chaves externo por meio de software de proxy de armazenamento de chaves externo fornecido pelo cliente.
  xks-availability: O cliente é responsável pela disponibilidade, durabilidade e latência do gerenciador de chaves externo e do proxy.
  custom-types: Armazenamentos de chaves personalizados suportam apenas chaves de criptografia simétricas do KMS.
  custom-limits: Armazenamentos de chaves personalizados não suportam chaves assimétricas, chaves HMAC, material importado ou chaves multirregião.
  custom-rotation: Chaves de armazenamento de chaves personalizado não suportam rotação automática nem sob demanda do KMS.
  standard-sla: O armazenamento de chaves padrão tem um SLA de disponibilidade do KMS de 99,999%.
  custom-no-sla: A comparação de armazenamentos de chaves do KMS não lista nenhum SLA de disponibilidade do KMS para armazenamentos de chaves do CloudHSM e externos.
  custom-tradeoff: Armazenamentos de chaves personalizados adicionam custo e complexidade operacional e têm desempenho inferior ao do armazenamento padrão.
  import-different: Importar material para o armazenamento padrão dá controle sobre a geração e a remoção do material, mas mantém esse material importado no KMS.
  cloudhsm-nonextractable: Um armazenamento de chaves do CloudHSM mantém o material de chave do KMS não extraível no cluster CloudHSM do cliente.
  cloudhsm-audit: Cada instância do CloudHSM produz seu próprio log de auditoria, que o CloudHSM envia ao CloudWatch Logs.
  cloudhsm-cloudtrail: O CloudTrail registra chamadas de API do plano de controle do CloudHSM, enquanto os logs de auditoria do HSM rastreiam operações no HSM.
  kms-cloudtrail: O AWS CloudTrail registra chamadas de API de gerenciamento, criptográficas e internas do KMS.
  cloudhsm-control: Com um armazenamento de chaves do CloudHSM você controla o cluster CloudHSM e pode visualizar, auditar e gerenciar o material de chave das suas chaves do KMS com o cliente CloudHSM.
  cloudhsm-material-lost: Uma chave do KMS em um armazenamento de chaves do CloudHSM deixa de funcionar quando seu material de chave é excluído do cluster.
cards:
  kms-048:
    q: Onde um armazenamento de chaves do CloudHSM mantém o material não extraível de uma chave do AWS KMS?
    a: No cluster AWS CloudHSM do cliente.
  kms-049:
    q: Como os logs de auditoria do CloudHSM diferem dos registros do CloudTrail para o AWS CloudHSM?
    a: Logs de auditoria do HSM rastreiam operações no HSM e são enviados ao CloudWatch Logs. O CloudTrail registra chamadas de API do plano de controle.
  kms-011:
    q: Quando um design do AWS KMS deve escolher um armazenamento de chaves do CloudHSM ou um armazenamento de chaves externo?
    a: Escolha CloudHSM quando houver requisito de proteger material em HSMs de locatário único controlados pelo cliente na AWS. Escolha um armazenamento de chaves externo quando chaves externas precisarem permanecer fora da AWS. Ambos suportam apenas chaves de criptografia simétricas e adicionam dependências operacionais.
  kms-030:
    q: Uma política exige criptografia integrada ao KMS com material de chave protegido por HSMs dedicados controlados pelo cliente na AWS. Qual armazenamento se encaixa?
    a: Um armazenamento de chaves do CloudHSM. A configuração exige pelo menos dois HSMs ativos em Zonas de Disponibilidade diferentes e um usuário de criptografia dedicado para o KMS.
  kms-031:
    q: Uma política exige que o material de chave externo nunca seja importado para a AWS. A equipe deve usar material importado do KMS ou um armazenamento de chaves externo?
    a: Usar um armazenamento de chaves externo. Importar material o coloca no KMS; um armazenamento de chaves externo usa um gerenciador de chaves fora da AWS por meio de um proxy.
  kms-032:
    q: Uma aplicação perde acesso criptográfico ao KMS quando seu armazenamento de chaves do CloudHSM é desconectado. Uma política do IAM pode restaurar esse acesso sozinha?
    a: Não. Reconecte o armazenamento e restaure a disponibilidade do cluster. O KMS não consegue executar essas operações enquanto o armazenamento estiver desconectado.
  kms-033:
    q: Um armazenamento de chaves personalizado do AWS KMS pode atender a um requisito de chaves multirregião e rotação automática?
    a: Não. Armazenamentos de chaves personalizados não suportam chaves multirregião nem rotação automática ou sob demanda do KMS.
  kms-062:
    q: Qual serviço da AWS registra chamadas de API de gerenciamento e criptográficas do AWS KMS para auditoria?
    a: O AWS CloudTrail registra chamadas de API de gerenciamento, criptográficas e internas do KMS.
  kms-086:
    q: Uma equipe projeta armazenamentos de chaves do CloudHSM no AWS KMS entre contas e Regiões. Onde cada cluster CloudHSM de suporte deve ficar, e dois armazenamentos podem compartilhar um cluster?
    a: Na mesma conta da AWS e Região que seu armazenamento de chaves. Cada cluster pode ser associado a apenas um armazenamento de chaves do CloudHSM.
  kms-138:
    q: O que um cliente pode fazer com o material de chave em um armazenamento de chaves do CloudHSM que o armazenamento de chaves padrão do AWS KMS não permite?
    a: |-
      Visualizar, auditar e gerenciar diretamente no cluster CloudHSM.
      Excluí-lo lá faz a chave do KMS parar de funcionar.
diagrams:
  kms-cloudhsm-store-flow:
    title: O KMS encaminha solicitações criptográficas para o cluster HSM do cliente
    nodes:
      app:
        label: Aplicação
        sub: chama o KMS
      kms:
        sub: autoriza uso da chave
      hsm:
        label: Cluster CloudHSM
        sub: mantém e usa o material
    steps:
      - A aplicação faz uma solicitação ao KMS usando suas permissões configuradas.
      - O KMS usa o cluster CloudHSM conectado de propriedade do cliente para a operação criptográfica.
  kms-external-store-flow:
    title: Operações de chaves externas dependem do proxy e do gerenciador de chaves
    nodes:
      app:
        label: Aplicação
        sub: chama o KMS
      kms:
        sub: usa armazenamento externo
      proxy:
        label: Proxy XKS
        sub: traduz solicitações
      manager:
        label: Gerenciador externo
        sub: fora da AWS
    steps:
      - A aplicação faz uma solicitação ao KMS para uma chave de armazenamento externo.
      - O KMS envia a solicitação para o proxy XKS fornecido pelo cliente.
      - O proxy chama o gerenciador externo e retorna a resposta ao KMS.
---
Um armazenamento de chaves personalizado do KMS permite que o KMS use material de chave mantido em um gerenciador de chaves que você controla. Ele atende a requisitos de hardware dedicado ou custódia externa de chaves mantendo a interface do KMS. Um módulo de segurança de hardware (HSM) é um dispositivo especializado que protege e usa segredos criptográficos.

### Como funciona

1. Comece pelo requisito de custódia da chave, ou seja, onde o material é mantido e quem o controla. A AWS recomenda um armazenamento personalizado quando esse requisito exige explicitamente HSMs de locatário único controlados pelo cliente, dedicados a um único cliente, ou gerenciamento externo de chaves.
2. Para um armazenamento de chaves do CloudHSM, crie ou selecione um cluster de propriedade do cliente, um grupo de HSMs. A configuração exige pelo menos dois HSMs ativos em Zonas de Disponibilidade diferentes e um usuário de criptografia dedicado, a conta do cluster que o KMS usa. Conecte o armazenamento antes de usar suas chaves.
3. Para um armazenamento de chaves externo, opere um gerenciador de chaves fora da AWS e um proxy de armazenamento de chaves externo (XKS), software que repassa e traduz solicitações entre o KMS e esse gerenciador. O material de chave externo permanece fora da AWS.
4. Mantenha essas dependências disponíveis. Um armazenamento CloudHSM desconectado não consegue executar operações criptográficas do KMS. Para XKS, o gerenciador externo e o proxy adicionam responsabilidades de disponibilidade, durabilidade e latência.

| Opção de armazenamento | Onde o material é mantido e usado | Responsabilidade operacional |
| --- | --- | --- |
| KMS padrão | Infraestrutura de HSM gerenciada pela AWS | A AWS gerencia a infraestrutura |
| Armazenamento de chaves do CloudHSM | Cluster do CloudHSM do cliente na AWS | O cliente gerencia o cluster e a conexão |
| Armazenamento de chaves externo | Gerenciador de chaves externo, fora da AWS | O cliente opera o gerenciador, o proxy e a conectividade |

Importar material para um armazenamento de chaves padrão dá controle sobre sua geração e remoção, mas o coloca no KMS. Isso não atende a um requisito de custódia exclusivamente externa.

Posicione um cluster CloudHSM de suporte na mesma conta da AWS e Região que seu armazenamento de chaves do KMS. Cada cluster pode sustentar apenas um armazenamento de chaves do CloudHSM, portanto dois armazenamentos não podem compartilhar um cluster.

### Dicas para a prova

- Se a questão mencionar inspecionar operações do HSM, pense em logs de auditoria do CloudHSM no CloudWatch Logs, pois cada HSM produz seu próprio log. O CloudTrail registra chamadas de API do plano de controle.
- Se a questão mencionar HSMs dedicados controlados pelo cliente na AWS, pense em um armazenamento de chaves do CloudHSM, pois seu cluster mantém e usa o material.
- Se a questão mencionar que a chave externa deve permanecer fora da AWS, pense em XKS, pois o KMS chama um proxy conectado ao gerenciador externo.
- Se a questão mencionar que operações de chave falharam após a desconexão de um armazenamento, pense em sua conexão e gerenciador de suporte, pois o IAM não substitui uma dependência de armazenamento de chaves ativa.

### Para lembrar

- Armazenamentos personalizados suportam apenas chaves de criptografia simétricas.
- Sem chaves assimétricas ou HMAC, material importado, chaves multirregião, rotação automática ou rotação sob demanda.
- O CloudTrail registra chamadas de API de gerenciamento, criptográficas e internas do KMS.
- SLA de disponibilidade do armazenamento padrão: 99,999%. A comparação do KMS não lista SLA de disponibilidade do KMS para armazenamentos personalizados.
- Armazenamentos personalizados adicionam custo, trabalho operacional e menor desempenho.

> **Pegadinha:** Material gerado pelo cliente e importado para o KMS não é um armazenamento de chaves externo. A custódia externa exige XKS.
