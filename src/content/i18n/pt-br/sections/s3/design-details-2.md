---
source: e3efea3b56bb
title: Trilhas de auditoria, CORS e cobrança de objetos pequenos
facts:
  audit-data: Os eventos de dados do S3 no CloudTrail registram atividades de API no nível de objeto, como leituras e gravações.
  audit-default: O CloudTrail não registra eventos de dados por padrão; eles precisam ser habilitados e geram cobranças adicionais.
  inventory-purpose: O S3 Inventory gera listagens diárias ou semanais de objetos e metadados para um bucket inteiro ou para chaves com um prefixo selecionado.
  cors-browser: O compartilhamento de recursos entre origens (CORS) do S3 permite que aplicações em navegadores configuradas acessem recursos entre origens diferentes.
  mfa-simple-delete: Uma solicitação de exclusão no S3 que não especifica uma versão pode ser concluída sem um token MFA em um bucket com MFA habilitado.
  simple-delete-marker: Excluir sem um ID de versão em um bucket do S3 com versionamento habilitado cria um marcador de exclusão em vez de excluir o objeto permanentemente.
  ia-minimum-size: O S3 Standard-IA cobra por no mínimo 128 KB por objeto e pelo menos 30 dias de armazenamento.
cards:
  s3-034:
    q: Uma auditoria no S3 precisa registrar leituras de objetos enquanto um trabalho agendado lista o conteúdo do bucket. Quais recursos atendem a isso?
    a: Habilite os eventos de dados do S3 no CloudTrail para atividade de objetos e o S3 Inventory para a listagem. Eventos de dados não são registrados por padrão; o S3 Inventory lista objetos e metadados, e não chamadas de acesso.
  s3-214:
    q: O que controla o acesso de um navegador a um recurso do Amazon S3 a partir de uma origem diferente?
    a: Configure o compartilhamento de recursos entre origens (CORS) do S3.
  s3-240:
    q: Uma solicitação simples de exclusão no Amazon S3 precisa de um token MFA quando o MFA Delete está habilitado?
    a: Uma solicitação de exclusão sem um ID de versão pode ter sucesso sem um token MFA e criar um marcador de exclusão.
  s3-208:
    q: Qual cobrança mínima de armazenamento se aplica a um objeto no Amazon S3 Standard-IA?
    a: Pelo menos 128 KB por objeto e 30 dias de armazenamento.
---
As questões sobre S3 costumam depender de pequenos detalhes: o que uma trilha de auditoria captura, como um navegador alcança outra origem, o que uma solicitação de exclusão faz sob o MFA Delete e qual é a menor cobrança para um objeto de acesso infrequente. Cada um tem um fato para lembrar.

### Como funciona

1. Para registros de auditoria no nível de objeto, habilite os eventos de dados do CloudTrail para o S3. Eles registram atividades de API de objetos, como leituras e gravações. O CloudTrail não os registra por padrão e eles têm custo extra.
2. Para uma listagem do que está armazenado, use o S3 Inventory. Ele gera listas diárias ou semanais de objetos e metadados para um bucket inteiro ou para chaves sob um prefixo escolhido. Ele lista objetos; não registra quem chamou a API.
3. Para aplicações em navegador que carregam recursos do S3 a partir de uma origem diferente, configure o compartilhamento de recursos entre origens (CORS) do S3.
4. Em um bucket com MFA habilitado, uma solicitação de exclusão que não informa uma versão pode ter sucesso sem um token MFA. Em um bucket com versionamento habilitado, ela cria um marcador de exclusão e não exclui o objeto permanentemente.
5. O S3 Standard-IA cobra pelo menos 128 KB por objeto e pelo menos 30 dias de armazenamento.

### Dicas para a prova

- Se a questão mencionar registrar leituras ou gravações de objetos para uma auditoria, pense em eventos de dados do S3 no CloudTrail, pois eles capturam atividades de API no nível de objeto.
- Se a questão mencionar que a auditoria não mostra leituras de objetos, pense que os eventos de dados nunca foram habilitados, pois ficam desativados por padrão e são cobrados separadamente.
- Se a questão mencionar listar cada objeto e seus metadados de forma agendada, pense no S3 Inventory, pois ele gera listagens diárias ou semanais.
- Se a questão mencionar que uma aplicação em navegador em outra origem não consegue usar um recurso do S3, pense em CORS, pois ele permite o acesso configurado entre origens.
- Se a questão mencionar que uma exclusão sem ID de versão funcionou sem MFA, pense em marcador de exclusão, pois uma exclusão simples não precisa de token e não remove nada permanentemente.
- Se a questão mencionar que objetos pequenos ou de curta duração custam mais no Standard-IA, pense nos mínimos de 128 KB e 30 dias, pois esses são os valores mínimos cobrados.

### Para lembrar

- Eventos de dados do CloudTrail: atividade no nível de objeto, desativados por padrão, cobranças extras.
- S3 Inventory: diário ou semanal, bucket inteiro ou um prefixo.
- CORS é o recurso do S3 para acesso de navegadores entre origens.
- Exclusão sem ID de versão: nenhum token MFA necessário, marcador de exclusão criado em um bucket versionado.
- Mínimos do Standard-IA: 128 KB por objeto e 30 dias.

> **Pegadinha:** O S3 Inventory não é um log de acesso. Ele lista objetos e metadados, portanto não pode mostrar quem os leu. Leituras de objetos só aparecem se os eventos de dados do CloudTrail tiverem sido ativados.
