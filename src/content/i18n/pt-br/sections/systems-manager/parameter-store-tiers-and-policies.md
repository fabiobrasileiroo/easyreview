---
source: 1b065d808c84
title: Níveis e políticas do Parameter Store
facts:
  parameter-resource-policy: PutResourcePolicy pode compartilhar um parâmetro avançado do Parameter Store com outra conta.
  parameter-shared-key: Um SecureString compartilhado exige uma chave do KMS gerenciada pelo cliente compartilhada separadamente com o destinatário.
  parameter-runtime-read: Uma atualização no Parameter Store é retornada na próxima leitura, portanto uma aplicação que o lê em runtime pode usar o novo valor sem reimplantação.
  parameter-types: O Parameter Store aceita valores String, StringList separados por vírgula e SecureString criptografados.
  parameter-standard-size: Valores de parâmetros padrão podem ter até 4 KB.
  parameter-standard-count: O nível padrão aceita 10000 parâmetros por conta e Região.
  parameter-standard-cost: Parâmetros padrão não têm cobrança adicional de armazenamento.
  parameter-standard-cost-policy: Parâmetros padrão não oferecem suporte a políticas de parâmetros.
  parameter-advanced-size: Valores de parâmetros avançados podem ter até 8 KB.
  parameter-advanced-count: O nível avançado aceita 100000 parâmetros por conta e Região.
  parameter-advanced: Parâmetros avançados geram cobranças.
  parameter-advanced-policy: Parâmetros avançados oferecem suporte a políticas de parâmetros.
  parameter-tier: Um parâmetro padrão pode se tornar avançado; um parâmetro avançado não pode voltar a ser padrão.
  parameter-share: O compartilhamento entre contas por meio do AWS RAM exige parâmetros avançados.
  parameter-version: Os valores de parâmetros começam na versão um.
  parameter-version-increment: O Parameter Store mantém valores anteriores de parâmetros como versões numeradas; gravar um valor novamente, inclusive um valor obtido de uma versão mais antiga, cria uma nova versão.
  parameter-version-latest: Solicitações sem versão de parâmetro usam a versão mais recente.
  parameter-missing-version: Solicitar uma versão de parâmetro inexistente falha em vez de recorrer à mais recente.
  parameter-rotation: A AWS recomenda o Secrets Manager para credenciais que exigem rotação automática.
  regional: Os parâmetros do Parameter Store pertencem a uma conta e Região, portanto cada Região precisa de seu próprio parâmetro, por exemplo com o ID da AMI dessa Região.
  higher-throughput: O Parameter Store tem uma cota padrão de taxa de transferência para transações de API por segundo; uma taxa de transferência mais alta pode ser ativada para cargas de trabalho mais pesadas, com cobrança extra.
  ssm-vpc-endpoints: O Systems Manager pode ser acessado por meio de endpoints de VPC de interface (AWS PrivateLink), de modo que nós gerenciados e aplicações em uma VPC não precisam de acesso a endpoints públicos.
  hierarchies: Nomes no Parameter Store podem formar hierarquias de até 15 níveis separados por barras, e GetParametersByPath retorna todos os parâmetros abaixo de um nível escolhido.
  secrets-manager-pricing: O AWS Secrets Manager cobra pelos segredos armazenados e pelas chamadas de API para recuperá-los.
  kms-pricing: Chaves do AWS KMS gerenciadas pelo cliente geram cobranças pela chave e pelo uso da API; chaves do KMS gerenciadas pela AWS não têm cobrança pela chave em si.
  parameter-recursive: GetParametersByPath oferece suporte à recuperação recursiva de parâmetros abaixo de um caminho.
  parameter-iam-scope: Políticas do IAM do Parameter Store podem limitar ações de recuperação a ARNs de parâmetros ou prefixos de nomes selecionados; GetParametersByPath autoriza o caminho solicitado e pode retornar seus descendentes mesmo quando outra ação nega um parâmetro filho.
  parameter-intelligent-tiering: Quando o Intelligent-Tiering é usado, o Parameter Store promove automaticamente um parâmetro padrão para avançado se seu tipo de dados mudar para url, json ou jsonc.
cards:
  systems-manager-152:
    q: Quais permissões um compartilhamento entre contas de um SecureString do Systems Manager exige?
    a: Compartilhe um parâmetro avançado e conceda separadamente acesso à sua chave do KMS gerenciada pelo cliente.
  systems-manager-151:
    q: Como uma aplicação pode usar um valor atualizado do Systems Manager Parameter Store sem reimplantação?
    a: Lendo o parâmetro em runtime. A próxima leitura retorna o valor atualizado.
  systems-manager-005:
    q: Como os parâmetros padrão e avançados do Systems Manager Parameter Store diferem?
    a: "Padrão: valores de 4 KB, 10000 parâmetros por conta e Região, sem cobrança adicional de armazenamento e sem políticas. Avançado: 8 KB, 100000 parâmetros, cobranças, políticas e compartilhamento via AWS RAM. Parâmetros avançados não podem ser rebaixados."
  systems-manager-072:
    q: Uma implantação deve continuar usando um valor revisado de parâmetro do Systems Manager após edições posteriores. Como ela deve recuperar o valor?
    a: Especifique a versão do parâmetro. Alterações de valor criam versões numeradas; omitir a versão recupera a mais recente, e solicitar uma versão inexistente falha.
  systems-manager-074:
    q: Uma implantação precisa armazenar uma credencial criptografada no AWS Systems Manager Parameter Store. Qual tipo de parâmetro deve ser usado?
    a: SecureString. O Parameter Store aceita valores SecureString criptografados.
  systems-manager-088:
    q: Quais tipos do Systems Manager Parameter Store representam texto, uma lista separada por vírgulas e um valor criptografado?
    a: String para texto, StringList para uma lista separada por vírgulas e SecureString para um valor criptografado.
  systems-manager-111:
    q: Um modelo lê o ID de uma golden AMI do Parameter Store e precisa implantar em três Regiões. O que é necessário?
    a: Um parâmetro em cada Região contendo o ID da AMI dessa Região; os parâmetros são regionais.
  systems-manager-113:
    q: Uma aplicação que lê parâmetros intensivamente recebe ThrottlingException do Parameter Store. Qual configuração ajuda?
    a: Ative uma taxa de transferência mais alta para o Parameter Store (cobrança extra) ou armazene os valores em cache na aplicação.
  systems-manager-117:
    q: Aplicações em sub-redes privadas sem NAT gateway precisam ler valores do AWS Systems Manager Parameter Store. O que a VPC deve adicionar?
    a: Um endpoint de VPC de interface para o Systems Manager (AWS PrivateLink).
  systems-manager-119:
    q: Uma aplicação deve carregar todos os valores do AWS Systems Manager Parameter Store para /prod/payments/ na inicialização. Qual nomenclatura e API se adequam?
    a: Nomes hierárquicos, como /prod/payments/db-url, lidos com GetParametersByPath (recursivamente, se necessário).
  systems-manager-128:
    q: Ao comparar custos do AWS Secrets Manager e do KMS para um projeto do Systems Manager Parameter Store, quais cobranças a equipe deve considerar?
    a: O Secrets Manager cobra por segredos e chamadas de API de recuperação. Chaves do KMS gerenciadas pelo cliente têm cobranças pela chave e pelo uso da API.
  systems-manager-153:
    q: Como uma aplicação pode restaurar uma configuração anterior do AWS Systems Manager Parameter Store enquanto continua solicitando a versão mais recente?
    a: Recupere a versão numerada anterior e grave seu valor novamente como uma nova versão. Leituras sem versão passarão a usar essa versão mais recente.
  systems-manager-154:
    q: Como um perfil de aplicação pode limitar as leituras do AWS Systems Manager Parameter Store aos seus próprios nomes de configuração?
    a: Permita as ações de recuperação necessárias nos ARNs ou prefixos de parâmetros desejados. Evite conceder um caminho ancestral mais amplo via GetParametersByPath.
  systems-manager-155:
    q: Uma aplicação altera um parâmetro padrão do AWS Systems Manager Parameter Store para o tipo de dados json enquanto usa o Intelligent-Tiering. O que acontece com seu nível?
    a: Ele se torna um parâmetro avançado automaticamente. O tipo de dados json exige o nível avançado.
---
O Parameter Store mantém a configuração da aplicação como valores nomeados. O nível determina os limites de armazenamento e o suporte a políticas; o tipo do parâmetro determina como o valor é representado.

### Como funciona

1. Escolha `String` para texto, `StringList` para uma lista separada por vírgulas ou `SecureString` para um valor criptografado.
2. Escolha o nível padrão ou avançado. Promova um parâmetro padrão se o tamanho, as políticas ou a necessidade de compartilhamento exigirem o nível avançado. Com o Intelligent-Tiering, alterar um parâmetro padrão para o tipo de dados `url`, `json` ou `jsonc` o promove para avançado automaticamente.
3. Atualize o valor para criar uma versão numerada. Solicite uma versão específica quando uma implantação precisar manter um valor revisado. Para restaurar uma configuração anterior para leitores sem versão, recupere essa versão e grave seu valor novamente como uma nova versão.
4. Anexe políticas de parâmetros a um parâmetro avançado quando necessário. Limite as permissões de recuperação do IAM aos ARNs ou prefixos de parâmetros da aplicação. Mantenha as permissões de `GetParametersByPath` restritas: elas se aplicam ao caminho solicitado e podem expor parâmetros descendentes mesmo havendo uma negação em outra ação de recuperação.

| Propriedade | Padrão | Avançado |
|---|---|---|
| Tamanho do valor | 4 KB | 8 KB |
| Parâmetros por conta e Região | 10000 | 100000 |
| Cobrança de armazenamento | Sem cobrança extra | Cobrado |
| Políticas de parâmetros | Sem suporte | Com suporte |
| Compartilhamento AWS RAM entre contas | Sem suporte | Com suporte |

### Dicas para a prova

- Se a questão mencionar que outra conta precisa descriptografar um SecureString compartilhado, pense em acesso separado à chave do KMS, porque compartilhar o parâmetro avançado não concede acesso à sua chave.
- Se a questão mencionar que a configuração da aplicação deve mudar sem uma implantação, pense em leitura do Parameter Store em runtime, porque a próxima leitura retorna o valor atualizado.
- Se a questão mencionar comparar custos de armazenamento de segredos, pense nas cobranças de segredos e recuperação do Secrets Manager mais as cobranças aplicáveis de chave e uso do KMS.
- Se a questão mencionar que a configuração precisa de políticas de parâmetros, pense no nível avançado, porque parâmetros padrão não oferecem suporte a políticas.
- Se a questão mencionar que credenciais exigem rotação automática, pense no Secrets Manager, porque a AWS o recomenda para esse requisito.
- Se a questão mencionar reutilizar configurações entre contas, pense em parâmetros avançados com AWS RAM, porque parâmetros padrão não podem usar esse recurso de compartilhamento.
- Se a questão mencionar que um parâmetro de AMI é necessário em várias Regiões, pense em um parâmetro em cada Região, porque os parâmetros pertencem a uma conta e Região.
- Se a questão mencionar que leituras intensas de parâmetros sofrem limitação, pense em taxa de transferência mais alta, porque ela aumenta a cota de transações de API com cobrança extra.

### Para lembrar

- O Intelligent-Tiering promove automaticamente um parâmetro padrão para avançado quando seu tipo de dados muda para `url`, `json` ou `jsonc`.
- A versão um é a inicial; edições a incrementam. Restaurar um valor antigo cria outra versão.
- Restrinja a recuperação de parâmetros por ação e ARN; uma leitura ampla de caminho pode expor valores descendentes.
- Nenhuma versão especificada significa a mais recente; uma versão inexistente causa um erro.
- Sub-redes privadas acessam o Systems Manager por meio de endpoints de VPC de interface.
- Hierarquias: até 15 níveis; GetParametersByPath lê tudo abaixo de um nível.

> **Pegadinha:** Reduzir um valor avançado não permite rebaixar o parâmetro.
