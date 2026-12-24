---
source: a90809cc1ff7
title: Criptografia e cópias regionais
facts:
  defaults: A criptografia por padrão é uma configuração de conta por Região aplicada a novos volumes e cópias de snapshot; ela não altera recursos existentes.
  inherit: Um snapshot de um volume criptografado herda a criptografia e sua chave do KMS; os dados restaurados de um snapshot criptografado permanecem criptografados.
  no-decrypt: O EBS não consegue remover a criptografia ao copiar um snapshot criptografado ou ao restaurar um volume a partir dele.
  symmetric-key: O Amazon EBS oferece suporte a chaves do KMS de criptografia simétrica e não consegue criptografar um volume com uma chave assimétrica do KMS.
  key-permissions: Usar um volume EBS criptografado exige as permissões aplicáveis da chave do KMS no IAM e uma política de chave do KMS compatível.
  transparent-encryption: O EBS lida com a criptografia e descriptografia do volume sem alterações no sistema operacional do EC2 nem nas aplicações que usam o volume.
  encryption-performance: Espera-se que volumes EBS criptografados entreguem os mesmos IOPS que volumes não criptografados, com um pequeno impacto na latência.
  default-key: Cada Região tem uma chave do KMS padrão do EBS, inicialmente a chave gerenciada pela AWS aws/ebs; a conta pode selecionar uma chave gerenciada pelo cliente como padrão regional.
  root-encryption: Um volume raiz do EBS pode ser criptografado.
cards:
  ebs-060:
    q: Uma chave assimétrica do AWS KMS pode criptografar um volume do Amazon EBS?
    a: Não. O Amazon EBS usa chaves do KMS de criptografia simétrica.
  ebs-068:
    q: Um usuário do IAM tem permissões do EC2 para criar e anexar um volume EBS criptografado usando uma chave do KMS gerenciada pelo cliente, mas o uso do volume falha. O que mais é necessário?
    a: Permissões aplicáveis da chave do KMS no IAM e uma política de chave do KMS compatível que permita ações criptográficas na chave.
  ebs-037:
    q: Uma conta habilita a criptografia do EBS por padrão em uma Região. Seus volumes existentes são criptografados e suas outras Regiões são cobertas automaticamente?
    a: Não. A configuração é específica da Região e não modifica volumes ou snapshots existentes.
  ebs-040:
    q: Um snapshot EBS criptografado pode ser copiado para um snapshot não criptografado para simplificar a recuperação regional?
    a: Não. O EBS preserva a criptografia em cópias e volumes restaurados de snapshots criptografados.
  ebs-070:
    q: Uma aplicação no Amazon EC2 passa a usar um volume do Amazon EBS criptografado. Seu sistema operacional ou a aplicação precisa implementar a descriptografia do EBS?
    a: Não. O EBS lida com a criptografia e descriptografia de forma transparente para o sistema operacional e as aplicações.
  ebs-075:
    q: Uma equipe está avaliando a criptografia do Amazon EBS para uma carga de trabalho sensível a IOPS. Qual impacto de desempenho a AWS descreve?
    a: Os mesmos IOPS esperados de um volume não criptografado, com um pequeno efeito na latência.
  ebs-076:
    q: Uma equipe quer que novos volumes do Amazon EBS em uma Região usem por padrão sua chave do KMS gerenciada pelo cliente. O que ela deve configurar?
    a: Definir essa chave gerenciada pelo cliente como a chave do KMS padrão do EBS da Região. O padrão inicial é a chave gerenciada pela AWS aws/ebs.
  ebs-092:
    q: Uma instância EC2 pode usar um volume raiz do EBS criptografado?
    a: Sim. Volumes raiz do EBS podem ser criptografados.
diagrams:
  ebs-encrypted-regional-recovery:
    title: Copiar um snapshot criptografado antes da recuperação regional
    nodes:
      source:
        label: Snapshot de origem
      copy:
        label: Cópia do snapshot
      volume:
        label: Volume restaurado
    groups:
      - Região de origem
      - Região de recuperação
    edges:
      source>copy: copiar com chave
      copy>volume: restaurar
    steps:
      - Copie o snapshot concluído para a Região de recuperação com uma chave de destino acessível.
      - Crie um volume criptografado na AZ da instância de recuperação e anexe-o lá.
---
O Amazon EBS oferece suporte a chaves simétricas do AWS KMS para criptografia. O EBS lida com a criptografia e descriptografia de forma transparente para o sistema operacional e as aplicações que usam o volume.

### Como funciona

1. Use uma chave simétrica do KMS para criptografia do EBS. Usar um volume criptografado exige permissões aplicáveis do IAM e uma política de chave do KMS compatível.
2. A criptografia por padrão é uma configuração de conta para uma Região. Ela se aplica a novos volumes e cópias de snapshot, mas não altera recursos existentes.
3. Um snapshot de um volume criptografado herda sua criptografia e chave do KMS. Um volume restaurado de um snapshot criptografado permanece criptografado, e o EBS não consegue remover a criptografia ao copiar esse snapshot ou restaurar um volume a partir dele.
4. Para a chave padrão da Região, a conta pode selecionar uma chave gerenciada pelo cliente. A chave padrão inicial do EBS em cada Região é a chave gerenciada pela AWS `aws/ebs`.

| Requisito | Mecanismo | Restrição |
|---|---|---|
| Criptografar novos volumes e cópias de snapshot | Criptografia do EBS por padrão | Por conta e Região; recursos existentes não mudam |
| Restaurar de snapshot criptografado | Snapshot mantém criptografia e chave KMS | EBS não remove criptografia na cópia ou restauração |
| Usar chave KMS com volume criptografado | Chave simétrica com IAM e política de chave | Chaves KMS assimétricas não têm suporte |
| Definir chave padrão da Região | Selecionar chave gerenciada pelo cliente | Padrão inicial é `aws/ebs` |

### Dicas para a prova

- Se a questão mencionar para criptografar o disco de inicialização do EC2, pense em um volume raiz do EBS criptografado, pois volumes raiz podem ser criptografados.
- Se a questão mencionar para escolher uma chave do KMS para criptografia do EBS, pense em chave simétrica, pois o EBS não oferece suporte a chaves assimétricas para criptografia de volumes.
- Se a questão mencionar que criar ou anexar um volume EBS criptografado falha apesar das permissões do EC2, pense em permissões aplicáveis do KMS e uma política de chave compatível, pois ambos são necessários para usar a chave.
- Se a questão mencionar que habilitar a criptografia por padrão deve criptografar volumes EBS existentes, pense em nenhuma alteração nos recursos existentes, pois a configuração se aplica a novos volumes e cópias de snapshot nessa Região.
- Se a questão mencionar que um snapshot EBS criptografado deve ser restaurado sem criptografia, pense que a criptografia permanece, pois snapshots de volumes criptografados e seus volumes restaurados permanecem criptografados.
- Se a questão mencionar que uma aplicação deve implementar a criptografia do EBS, pense em criptografia e descriptografia transparentes, pois o EBS cuida disso sem alterações no sistema operacional ou na aplicação.
- Se a questão mencionar para escolher a chave do KMS padrão do EBS da Região, pense em uma chave gerenciada pelo cliente, pois `aws/ebs` é o padrão inicial e pode ser alterado.
- Se a questão mencionar que uma carga de trabalho sensível a IOPS usa EBS criptografado, pense nos mesmos IOPS esperados com um pequeno impacto na latência, pois a criptografia tem esse perfil de desempenho.

### Para lembrar

- A criptografia do EBS usa chaves simétricas do KMS, não chaves assimétricas.
- A criptografia por padrão é específica da Região e não altera recursos existentes.
- A chave padrão regional do EBS começa como `aws/ebs` e pode ser alterada para uma chave gerenciada pelo cliente.
- A criptografia preserva os IOPS esperados, com um pequeno impacto na latência.
- Um snapshot de um volume criptografado e um volume restaurado dele permanecem criptografados.
- Volumes raiz do EBS podem ser criptografados.

> **Pegadinha:** A criptografia por padrão não altera volumes existentes. Além disso, um snapshot criptografado permanece criptografado ao ser copiado ou restaurado.
