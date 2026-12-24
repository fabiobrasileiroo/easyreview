---
source: 9c9f66dbdcde
title: Chaves multirregião
facts:
  mrk-purpose: Chaves multirregião relacionadas compartilham o ID e o material da chave para que um texto cifrado compatível possa ser descriptografado localmente em outra Região.
  mrk-shared: As propriedades compartilhadas incluem ID da chave, material, origem do material, especificação da chave, algoritmos de criptografia, uso da chave e rotação.
  mrk-independent: Políticas, concessões, aliases, tags, descrição e estado habilitado são independentes para cada chave relacionada.
  mrk-arn: Chaves multirregião relacionadas têm ARNs diferentes porque a parte da Região é diferente.
  mrk-create: O KMS cria chaves de Região única por padrão; selecione MultiRegion=true na criação para uma chave primária multirregião, pois a propriedade não pode ser alterada depois.
  mrk-topology: Um conjunto relacionado tem uma chave primária e no máximo uma chave relacionada por Região, todas na mesma partição da AWS.
  mrk-replicate: Crie chaves de réplica explicitamente nas Regiões selecionadas; o KMS não escolhe Regiões nem cria réplicas automaticamente.
  mrk-rotation: Configure a rotação automática ou inicie a rotação sob demanda somente na chave primária.
  mrk-kms-material: Para chaves com origem AWS_KMS, o KMS transporta o material da chave primária para as réplicas dentro do próprio KMS.
  mrk-auth: Cada chave relacionada precisa de sua própria política de chave Regional, e edições de política não são sincronizadas.
  mrk-independent-use: Uma réplica pode executar operações criptográficas mesmo quando sua chave primária está desabilitada.
  mrk-custom: Chaves multirregião não podem ser criadas em um armazenamento de chaves personalizado.
  s3-reencrypt: A replicação entre Regiões do S3 continua descriptografando e criptografando novamente as chaves de dados sob a chave de destino, mesmo quando chaves multirregião relacionadas são usadas.
  primary-region-change: Alterar a Região primária promove uma réplica relacionada a primária e torna a antiga primária uma réplica, preservando as chaves e suas propriedades.
  mrk-delete-primary: O KMS exclui uma chave primária multirregião somente após todas as suas chaves de réplica serem excluídas; o período de espera começa quando a última réplica é removida e, enquanto isso, a chave não pode ser usada.
cards:
  kms-009:
    q: Quais propriedades as chaves multirregião relacionadas do AWS KMS compartilham e quais devem ser gerenciadas de forma independente?
    a: "Compartilhadas: ID da chave, material, origem, especificação, algoritmos, uso e rotação. Independentes: políticas, concessões, aliases, tags, descrição e estado habilitado. Configure a rotação na primária."
  kms-010:
    q: Uma chave existente de Região única do AWS KMS pode se tornar multirregião, ou uma chave multirregião pode usar um armazenamento de chaves personalizado?
    a: Não. A propriedade multirregião é fixa na criação, e armazenamentos de chaves personalizados não oferecem suporte a chaves multirregião. A replicação do S3 também continua criptografando novamente as chaves de dados mesmo com chaves multirregião relacionadas.
  kms-026:
    q: Uma aplicação precisa descriptografar os mesmos dados protegidos em uma Região de recuperação sem fazer uma chamada ao KMS na Região com falha. Qual design de chave se aplica?
    a: Use chaves multirregião relacionadas e autorize a aplicação na réplica local. O material e o ID da chave idênticos permitem a descriptografia local.
  kms-027:
    q: Uma equipe altera a política da chave primária multirregião do AWS KMS, mas sua Região de recuperação continua negando acesso. Por quê?
    a: As políticas de chave são independentes e não são sincronizadas. Atualize a política na chave Regional correspondente.
  kms-029:
    q: Uma chave primária multirregião do AWS KMS é desabilitada. Isso desabilita uma réplica relacionada que está habilitada?
    a: Não. O estado habilitado é independente, e uma réplica pode executar operações criptográficas enquanto a primária estiver desabilitada.
  kms-073:
    q: Um design do AWS KMS precisa realocar o papel primário de um conjunto de chaves multirregião existente. Como manter as chaves relacionadas?
    a: Atualize a Região primária para promover uma réplica relacionada. A primária anterior se torna uma réplica; os ARNs e o material das chaves permanecem inalterados.
  kms-074:
    q: Uma equipe cria uma chave do AWS KMS sem selecionar o suporte multirregião e depois precisa de réplicas relacionadas. Ela pode alterar a chave existente para multirregião?
    a: Não. As chaves são de Região única por padrão, e a propriedade multirregião é fixa na criação. Crie uma chave primária multirregião para ter réplicas relacionadas.
diagrams:
  kms-multi-region-local-use:
    title: Replique o material da chave e use uma chave local em cada Região
    nodes:
      app-a:
        label: Aplicação A
        sub: criptografa dados
      primary:
        label: Chave primária
        sub: origem AWS_KMS
      replica:
        label: Chave de réplica
        sub: mesmo ID e material
      app-b:
        label: Aplicação B
        sub: descriptografa localmente
    groups:
      - Região A
      - Região B
    edges:
      primary>replica: replicar
      app-a>primary: criptografar
      app-a>app-b: texto cifrado
      app-b>replica: descriptografar
    steps:
      - Crie uma réplica relacionada; o KMS transporta o material de origem AWS_KMS até ela.
      - A aplicação na Região A usa sua chave local para criptografar.
      - A aplicação disponibiliza o texto cifrado na Região B.
      - A aplicação na Região B descriptografa pela réplica local relacionada com suas próprias permissões.
---
Chaves KMS multirregião são chaves Regionais relacionadas com o mesmo ID da chave e o mesmo material da chave. Uma aplicação pode criptografar em uma Região e descriptografar por meio de uma chave relacionada em outra Região, evitando uma chamada de volta à primeira Região.

### Como funciona

1. Crie uma chave primária multirregião. Essa propriedade é fixa na criação; uma chave existente de Região única não pode ser convertida.
2. Crie réplicas explicitamente nas Regiões que precisam delas. Uma réplica é uma chave relacionada totalmente utilizável, não um ponteiro para a primária. Um conjunto relacionado tem uma primária e no máximo uma chave relacionada por Região, dentro de uma mesma partição da AWS, um limite que separa grupos de Regiões da AWS.
3. Para a origem `AWS_KMS`, o KMS transporta o material da chave para as réplicas dentro do próprio KMS.
4. Configure uma política de chave e outras configurações locais para cada chave. Políticas, concessões, aliases, tags, descrições e estados habilitados são independentes. Chaves relacionadas têm ARNs diferentes porque seus componentes de Região diferem.
5. Configure ou inicie a rotação na primária. O KMS sincroniza as propriedades compartilhadas; cada réplica habilitada pode atender a solicitações criptográficas locais mesmo quando a primária está desabilitada.

| Propriedade | Compartilhada entre chaves relacionadas | Responsabilidade local |
| --- | --- | --- |
| ID, material, origem, especificação, algoritmos, uso | Sim | Criar réplicas explicitamente |
| Rotação | Sim | Configurar ou iniciar na primária |
| Política, concessões, aliases, tags, descrição, estado habilitado | Não | Gerenciar cada chave Regional de forma independente |

Chaves do KMS são de Região única por padrão. Selecione o suporte multirregião durante a criação quando réplicas relacionadas forem necessárias. Para mover o papel primário depois, atualize a Região primária: uma réplica relacionada se torna primária e a antiga primária se torna uma réplica. Isso preserva seus ARNs e o material da chave.

### Dicas para a prova

- Se a questão mencionar descriptografar em uma Região de recuperação sem uma solicitação ao KMS entre Regiões, pense em chaves multirregião relacionadas, porque elas compartilham o material necessário para descriptografia local.
- Se a questão mencionar que uma edição na política da primária não corrigiu o acesso na réplica, pense na própria política da réplica, porque as políticas são independentes.
- Se a questão mencionar que a primária está desabilitada, pense em réplicas habilitadas de forma independente, porque uma réplica ainda pode executar operações criptográficas.

### Para lembrar

- Mesmo ID e material da chave; ARNs Regionais diferentes.
- Uma primária por conjunto relacionado; crie réplicas explicitamente.
- A rotação é controlada a partir da primária.
- O período de espera para excluir uma primária só começa quando sua última réplica é excluída.
- Armazenamentos de chaves personalizados não oferecem suporte a chaves multirregião.
- A replicação do S3 continua descriptografando e criptografando novamente as chaves de dados sob a chave de destino.

> **Pegadinha:** Multirregião não significa configurações de acesso globais. Réplicas precisam de suas próprias permissões e estado habilitado.
