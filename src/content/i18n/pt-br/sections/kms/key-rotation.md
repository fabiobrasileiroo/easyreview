---
source: 8f63d861ff46
title: Rotação de chaves
facts:
  rotation-material: A rotação automática e a rotação sob demanda substituem o material atual da chave dentro da mesma chave lógica do KMS.
  rotation-id: A rotação dentro de uma chave do KMS preserva o ID da chave, o ARN, as políticas e as permissões.
  old-material: O KMS retém o material da chave de origem AWS_KMS e escolhe a versão necessária para descriptografar texto cifrado antigo.
  no-data-rotation: A rotação de chaves do KMS não rotaciona chaves de dados nem recriptografa dados armazenados.
  auto-eligible: A rotação automática oferece suporte a chaves de criptografia simétrica com material gerado pelo KMS, origem AWS_KMS, no armazenamento padrão.
  auto-opt-in: A rotação automática fica desabilitada por padrão para chaves gerenciadas pelo cliente.
  auto-default: Quando a rotação automática é habilitada sem um período personalizado, seu período é de 365 dias.
  auto-range: Um período personalizado de rotação automática pode variar de 90 a 2560 dias.
  demand-eligible: A rotação sob demanda oferece suporte a chaves de criptografia simétrica gerenciadas pelo cliente com material AWS_KMS ou EXTERNAL importado.
  demand-limit: Uma chave do KMS aceita no máximo 25 rotações sob demanda.
  manual-required: Chaves assimétricas, chaves HMAC e chaves em armazenamentos de chaves personalizados não oferecem suporte à rotação automática nem à rotação sob demanda.
  manual-new-key: A rotação manual cria uma nova chave do KMS e redireciona aplicações ou aliases para ela.
  alias-old: Após a rotação manual, uma descriptografia assimétrica ou verificação HMAC deve identificar a chave original, e não um alias redirecionado para a substituta.
  managed-year: Chaves gerenciadas pela AWS rotacionam anualmente e os clientes não podem alterar suas configurações de rotação.
  rotation-status: GetKeyRotationStatus informa as configurações de rotação automática e a rotação sob demanda em andamento.
  flexible-date: Períodos personalizados de rotação automática e rotação sob demanda foram introduzidos em abril de 2024.
  asymmetric-term: Uma chave assimétrica possui uma chave pública e uma chave privada relacionadas.
  hmac-term: Chaves HMAC geram e verificam códigos de autenticação com chave usados para checar a integridade e a autenticidade dos dados.
  regional-alias: Um alias do KMS é um recurso separado que aponta para uma chave na mesma conta e Região; redirecionar o alias altera seu destino sem substituir a chave original.
cards:
  kms-007:
    q: Quais são os períodos padrão e configuráveis para a rotação automática do AWS KMS, e o que permanece inalterado?
    a: Após habilitada, o padrão é de 365 dias; escolha entre 90 e 2560 dias para chaves simétricas elegíveis de origem AWS_KMS. O ID da chave e o ARN permanecem iguais, e o texto cifrado antigo continua descriptografável com o material retido.
  kms-008:
    q: Quais chaves do AWS KMS exigem substituição manual em vez de rotação automática ou sob demanda?
    a: Chaves assimétricas, chaves HMAC e chaves em armazenamentos de chaves personalizados. Crie uma nova chave e redirecione a aplicação ou o alias. Chaves simétricas importadas oferecem suporte à rotação sob demanda, mas não à rotação automática.
  kms-013:
    q: Uma equipe rotaciona uma chave do AWS KMS e espera que os dados armazenados da aplicação e as chaves de dados sejam alterados. O que acontece?
    a: Apenas o material atual da chave do KMS é alterado. Os dados existentes não são recriptografados e as chaves de dados não são rotacionadas.
  kms-014:
    q: Uma equipe precisa que uma chave elegível do AWS KMS gerenciada pelo cliente rotacione anualmente enquanto o texto cifrado antigo continua legível. O que ela deve habilitar?
    a: Habilite a rotação automática com o período padrão de 365 dias. O KMS retém o material anterior de origem AWS_KMS para descriptografia enquanto preserva o ID da chave.
  kms-087:
    q: Uma aplicação identifica sua chave do AWS KMS por um alias durante a substituição manual da chave. O que o administrador pode alterar sem reescrever a aplicação, e onde deve estar o novo destino?
    a: Redirecione o alias para uma chave substituta compatível na mesma conta e Região. O alias é independente de sua chave original.
---
A rotação do KMS altera o material da chave, o valor criptográfico secreto por trás de uma chave, enquanto a rotação automática e a rotação sob demanda mantêm a mesma chave lógica. A rotação manual substitui o recurso da chave e redireciona o uso futuro para ele.

### Como funciona

1. Identifique o tipo de chave e a origem do material, que indica se o KMS gerou o material ou se você o importou.

   | Tipo de chave | Rotação automática | Rotação sob demanda | Substituição manual |
   | --- | --- | --- | --- |
   | Criptografia simétrica, armazenamento padrão, origem `AWS_KMS` | Opcional | Suportada | Suportada |
   | Criptografia simétrica, material `EXTERNAL` importado | Não suportada | Suportada | Suportada |
   | Chave assimétrica, HMAC ou de armazenamento personalizado | Não suportada | Não suportada | Obrigatória para substituir material |

   Uma chave assimétrica possui um par de chaves pública e privada. Uma chave HMAC gera e verifica um código de autenticação com chave, um valor usado para detectar mensagens alteradas ou não autênticas.
2. Habilite a rotação automática para uma chave elegível gerenciada pelo cliente. Ela vem desativada por padrão. Depois de habilitada, o período padrão é de 365 dias.
3. Para chaves elegíveis que precisam de rotação imediata, use a rotação sob demanda. Uma chave aceita no máximo 25 rotações sob demanda.
4. Mantenha o ID da chave e o ARN inalterados durante a rotação automática ou sob demanda. Para material gerado pelo KMS, o KMS retém o material antigo e o seleciona ao descriptografar texto cifrado anterior. Dados armazenados e chaves de dados geradas não são recriptografados nem rotacionados.
5. Para substituição manual, crie uma nova chave e redirecione a aplicação ou o alias, um nome que aponta para uma chave do KMS. Mantenha o controle da chave original para operações em dados anteriores. Uma descriptografia assimétrica ou verificação HMAC não pode usar um alias que agora aponta para uma chave diferente.

Períodos automáticos personalizados e rotação sob demanda chegaram em abril de 2024. Chaves gerenciadas pela AWS rotacionam anualmente; os clientes não podem alterar essa configuração.

Um alias é um recurso regional independente associado a uma chave do KMS na mesma conta e Região. Para substituição manual, redirecione-o para uma nova chave compatível para que as aplicações que usam esse alias mantenham sua referência existente. A chave original continua sendo um recurso separado.

### Dicas para a prova

- Se a questão mencionar que a rotação automática é necessária para uma chave gerenciada pelo cliente, pense em habilitação opcional em uma chave simétrica elegível, pois a rotação automática é desabilitada por padrão.
- Se a questão mencionar que a rotação deve reescrever todo o texto cifrado armazenado, pense em um processo separado de recriptografia de dados, pois a rotação do KMS não reescreve dados nem chaves de dados.

### Para lembrar

- Automática: habilitação opcional pelo cliente, padrão de 365 dias.
- Sob demanda: chaves simétricas suportadas, no máximo 25 rotações por chave.
- Manual: novo recurso de chave e redirecionamento do uso futuro.
- Chaves gerenciadas pela AWS: rotação anual controlada pela AWS.

> **Pegadinha:** Rotacionar o material da chave não recriptografa dados armazenados nem rotaciona chaves de dados.
