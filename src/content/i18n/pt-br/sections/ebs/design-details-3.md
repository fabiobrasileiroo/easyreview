---
source: 5813e2144cde
title: Recuperação e criptografia de snapshots
facts:
  regional: Snapshots são regionais; copie um snapshot para a Região de destino antes de compartilhá-lo ou restaurá-lo lá.
  completed: Copie um snapshot do EBS somente depois que ele atingir o estado completed; a cópia tem seu próprio ID de recurso.
  destination-key: Cópias de snapshots entre Regiões do DLM usam uma chave do KMS na Região de destino; a chave selecionada deve estar acessível à role da política.
  replace: Após criar um volume EBS substituto, desmonte e desanexe o volume antigo, anexe o substituto na mesma AZ e monte-o.
  encrypt-existing: Crie um snapshot de um volume não criptografado, copie o snapshot com criptografia e depois crie um volume substituto criptografado a partir da cópia.
  direct-encrypt: Um volume substituto criptografado também pode ser criado diretamente a partir de um snapshot não criptografado, habilitando a criptografia durante a criação do volume.
  sharing: O compartilhamento de snapshots EBS criptografados exige uma chave gerenciada pelo cliente e acesso tanto ao snapshot quanto à chave; um snapshot sob a chave gerenciada pela AWS padrão não pode ser compartilhado apenas por permissão, mas pode depois que uma chave gerenciada pelo cliente for associada a ele e compartilhada.
  change-key: Não é possível alterar a chave de um volume ou snapshot EBS existente; copiar um snapshot permite criptografar a cópia com uma chave diferente.
  config: A regra encrypted-volumes do AWS Config avalia volumes EBS anexados e pode sinalizar falta de criptografia ou uso de uma chave diferente da definida em seu parâmetro opcional kmsId.
  kms: O EBS criptografa os dados do volume e a E/S de disco no host do EC2 com uma chave de dados AES-256 gerada pelo AWS KMS; uma chave do KMS criptografa essa chave de dados para armazenamento junto ao volume.
  data-migration: Embora um volume EBS existente não possa alterar seu status de criptografia, seus dados podem ser migrados entre volumes criptografados e não criptografados.
  no-decrypt: O EBS não pode remover a criptografia ao copiar um snapshot criptografado ou restaurar um volume a partir dele.
  control-tower: O AWS Control Tower tem um controle detectivo altamente recomendado que reporta volumes EBS não criptografados anexados a instâncias do EC2; ele vem desativado por padrão, usa a verificação `ENCRYPTED_VOLUMES` do AWS Config e não criptografa nada.
cards:
  ebs-002:
    q: Como uma carga de trabalho do EC2 pode recuperar um volume EBS criptografado em outra Região da AWS?
    a: Copie o snapshot concluído (completed) para a Região de destino usando uma chave de destino acessível e, em seguida, crie um novo volume criptografado na AZ da instância de destino.
  ebs-013:
    q: Como uma equipe pode criptografar um volume EBS não criptografado existente usando uma cópia de snapshot?
    a: Crie um snapshot do volume, gere uma cópia criptografada do snapshot, restaure um novo volume criptografado e substitua o volume original. A restauração criptografada direta a partir do snapshot não criptografado também é suportada.
  ebs-038:
    q: Um snapshot EBS criptografado usa a chave gerenciada pela AWS padrão. O proprietário pode compartilhá-lo com uma conta de recuperação?
    a: Não apenas concedendo permissão. Associe uma chave gerenciada pelo cliente ao snapshot, ou copie-o usando uma, e então compartilhe o snapshot e conceda à conta de recuperação acesso a essa chave.
  ebs-039:
    q: Qual regra do AWS Config pode identificar volumes EBS anexados que não estão criptografados ou que usam uma chave do KMS inesperada?
    a: encrypted-volumes. Seu parâmetro opcional kmsId especifica a chave de criptografia esperada.
  ebs-069:
    q: Um volume do Amazon EBS usa criptografia do AWS KMS. Qual chave criptografa os dados em disco e onde a criptografia é executada?
    a: Uma chave de dados AES-256 criptografa os dados do disco e a E/S no host do EC2. A chave do KMS protege a cópia armazenada dessa chave de dados.
  ebs-071:
    q: Uma equipe precisa dos dados de um volume criptografado do Amazon EBS em um volume não criptografado, e as configurações da conta permitem volumes não criptografados. Qual abordagem é suportada?
    a: Migre os dados para um volume não criptografado separado. O volume existente mantém seu status de criptografia, e um snapshot criptografado não pode ser restaurado sem criptografia.
  ebs-140:
    q: Um controle do AWS Control Tower reporta volumes EBS não criptografados, mas um volume não criptografado desanexado nunca aparece. Por quê, e o controle corrige o que encontra?
    a: |-
      **Ele verifica apenas volumes anexados a instâncias do EC2 e somente detecta.**
      Substitua o volume reportado por um criptografado criado a partir de seu snapshot.
      Ative a criptografia por padrão para novos volumes.
---
Snapshots do EBS podem criar volumes substitutos para recuperação ou alterações de criptografia. A cópia de um snapshot é um recurso separado, e um snapshot criptografado permanece criptografado ao ser copiado ou restaurado.

### Como funciona

1. Copie um snapshot somente após ele atingir o estado `completed`. Snapshots são regionais; portanto, copie o snapshot para a Região de destino antes de compartilhá-lo ou restaurá-lo lá. A cópia tem seu próprio ID de recurso.
2. Para cópias de snapshots entre Regiões do DLM, use uma chave do KMS na Região de destino que a role da política possa acessar. Crie o volume substituto na Zona de Disponibilidade (AZ) da instância de destino. Para substituir um volume, desmonte e desanexe o antigo e, em seguida, anexe o substituto na mesma AZ e monte-o.
3. Para criptografar um volume não criptografado existente, crie seu snapshot, copie-o com criptografia e então crie um volume substituto criptografado. Você também pode habilitar a criptografia ao criar um volume diretamente a partir do snapshot não criptografado. O status de criptografia de um volume existente não pode ser alterado.
4. Para compartilhar um snapshot criptografado, use uma chave do KMS gerenciada pelo cliente e conceda acesso tanto ao snapshot quanto à chave. Um snapshot que usa a chave gerenciada pela AWS padrão não pode ser compartilhado apenas por permissão; associe uma chave gerenciada pelo cliente a ele ou copie-o usando uma, e então compartilhe-o.
5. O EBS criptografa os dados do volume e a E/S de disco no host do EC2 com uma chave de dados AES-256 gerada pelo AWS KMS. A chave do KMS criptografa a cópia armazenada dessa chave de dados.
6. A regra `encrypted-volumes` do AWS Config avalia volumes anexados. Seu parâmetro opcional `kmsId` pode sinalizar um volume que utiliza uma chave diferente.
7. Para mover dados de um volume criptografado para um não criptografado, migre-os para um volume separado. O EBS não remove a criptografia de uma cópia de snapshot criptografada nem de um volume restaurado a partir dela.

### Dicas para a prova

- Se a questão mencionar em recuperar um snapshot do EBS em outra Região, pense em copiá-lo após ser concluído e usar uma chave da Região de destino, porque snapshots são regionais.
- Se a questão mencionar em criptografar um volume EBS não criptografado existente, pense em criar um substituto criptografado a partir de um snapshot, porque o status de criptografia de um volume existente não pode mudar.
- Se a questão mencionar em compartilhar um snapshot EBS criptografado que usa a chave gerenciada pela AWS padrão, pense em acesso a uma chave gerenciada pelo cliente, porque apenas a permissão no snapshot não é suficiente.
- Se a questão mencionar em identificar volumes EBS anexados sem criptografia ou usando uma chave inesperada, pense na regra `encrypted-volumes` do AWS Config, porque seu parâmetro opcional `kmsId` verifica a chave.
- Se a questão mencionar em onde a criptografia do EBS é executada, pense no host do EC2 com uma chave de dados AES-256, porque a chave do KMS protege a cópia armazenada dessa chave.
- Se a questão mencionar em usar dados de um EBS criptografado em um volume não criptografado, pense em migrar os dados para um volume separado, porque snapshots criptografados e os volumes restaurados a partir deles não podem ser descriptografados.

### Para lembrar

- Copie um snapshot apenas no estado `completed`; a cópia recebe seu próprio ID de recurso.
- Use uma chave do KMS na Região de destino para cópias de snapshots entre Regiões.
- AES-256 criptografa os dados do volume e a E/S de disco; a chave do KMS criptografa a chave de dados armazenada.
- As verificações de criptografia do Control Tower e do AWS Config analisam apenas volumes anexados.

> **Pegadinha:** Apenas a permissão no snapshot não permite compartilhar um snapshot criptografado que usa a chave gerenciada pela AWS padrão. Além disso, copiar ou restaurar um snapshot criptografado não remove sua criptografia.
