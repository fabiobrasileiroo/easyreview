---
source: 1738f2ab9eb8
title: Origin access control
facts:
  oac-regions: O OAC oferece suporte a buckets do S3 em todas as Regiões da AWS.
  oac-sse-kms: O OAC oferece suporte a objetos do S3 criptografados com SSE-KMS.
  oac-write: O OAC oferece suporte a solicitações PUT e DELETE para o S3.
  oac-recommended: A AWS recomenda o OAC em vez da origin access identity (OAI) legada para origens do S3.
  oac-website: Um endpoint de site do S3 é uma origem personalizada e não oferece suporte a OAC nem a OAI.
  oac-owner: Para o S3 com OAC, use S3 Object Ownership como Bucket owner enforced; se ACLs forem obrigatórias, use Bucket owner preferred.
  oac-read: O OAC não concede permissões do S3 por conta própria; uma política de bucket somente leitura deve permitir s3:GetObject para a entidade principal de serviço do CloudFront, com escopo limitado à distribuição.
  oac-signature: O OAC assina solicitações de origem usando Signature Version 4 (sigv4).
  oac-always: A opção recomendada Sign requests, valor de API always, assina todas as solicitações de origem.
  oac-https: Com o OAC configurado como always, o CloudFront sempre usa HTTPS para o S3.
  oac-never: A opção Do not sign requests, valor de API never, desativa a assinatura para as origens que compartilham o OAC.
  oac-no-override: Do not override authorization header, valor de API no-override, preserva o cabeçalho Authorization do visualizador quando fornecido e, caso contrário, assina a solicitação.
  oac-auth-forward: Com no-override, adicione Authorization à política de cache dos comportamentos do S3 relevantes para repassar o cabeçalho do visualizador.
  oac-kms: Para objetos do S3 criptografados com SSE-KMS, a política de chave do KMS concede acesso à entidade principal de serviço do CloudFront para a distribuição; restrinja AWS:SourceArn ao ARN da distribuição.
  oac-migrate-both: Antes de migrar de OAI para OAC, atualize a política de bucket para permitir tanto a OAI quanto a distribuição que usa o OAC.
  oac-migrate-remove: Após alternar a distribuição para OAC e aguardar a implantação completa, remova a permissão antiga da OAI na política de bucket.
  oac-arn: Um Amazon Resource Name (ARN) identifica exclusivamente um recurso da AWS.
  oac-ownership-definition: O S3 Object Ownership controla a propriedade dos objetos carregados e ativa ou desativa as listas de controle de acesso (ACLs).
  managed-prefix-list: A managed prefix list do CloudFront contém os intervalos de IP dos servidores do CloudFront voltados à origem; referenciá-la em um grupo de segurança permite que apenas o CloudFront alcance uma origem, como um ALB ou uma instância do EC2.
  oac-lambda-url: O Origin access control também pode restringir o acesso a uma origem de URL de função do Lambda, para que apenas o CloudFront possa invocar a URL.
  vpc-origins: As VPC origins do CloudFront alcançam Application Load Balancers, Network Load Balancers e instâncias do EC2 compatíveis em sub-redes privadas sem expor essas origens a acesso público.
  custom-origin-header: Uma origem de ALB voltada para a internet pode verificar um cabeçalho personalizado do CloudFront e rejeitar solicitações sem o valor esperado.
  custom-header-disclosure: Um cliente que descubra o nome e o valor do cabeçalho personalizado pode enviá-los diretamente para uma origem de ALB voltada para a internet.
  viewer-signed-access: URLs assinadas e cookies assinados do CloudFront controlam o acesso dos visualizadores a conteúdo privado.
  oai-bucket-principal: Uma política de bucket do S3 concede acesso a uma OAI legada do CloudFront especificando o ARN da OAI, incluindo seu ID de identidade, como Principal.
  distribution-propagation: Anexar o OAC implanta a configuração da distribuição em todos os locais de borda do CloudFront; cada local passa a assinar as solicitações de origem após receber a nova configuração.
cards:
  cloudfront-093:
    q: Por que um cabeçalho personalizado de origem do CloudFront por si só é insuficiente se seu nome e valor forem expostos?
    a: Um cliente pode enviar o mesmo cabeçalho diretamente para o ALB voltado para a internet. Restrinja também o acesso de rede à origem.
  cloudfront-094:
    q: Quais recursos do CloudFront restringem o acesso de visualizadores a conteúdo privado?
    a: Use URLs assinadas ou cookies assinados para controlar o acesso dos visualizadores.
  cloudfront-054:
    q: Um ALB interno em sub-redes privadas deve atender usuários pelo CloudFront sem ter nenhum endpoint público próprio. O que o CloudFront oferece?
    a: Uma VPC origin. O CloudFront alcança ALBs, NLBs e instâncias do EC2 em sub-redes privadas por uma conexão privada e passa a ser o único ponto de entrada.
  cloudfront-010:
    q: Por que a AWS recomenda o CloudFront OAC em vez da OAI legada para origens do S3?
    a: O OAC oferece suporte a todas as Regiões do S3, objetos SSE-KMS e solicitações PUT e DELETE. O SSE-KMS também exige uma política de chave do KMS permitindo que a distribuição use a chave.
  cloudfront-011:
    q: O CloudFront OAC pode proteger um endpoint de site estático do S3?
    a: Não. Um endpoint de site do S3 é uma origem personalizada e não oferece suporte a OAC nem a OAI. Use uma origem de bucket do S3 comum para o OAC.
  cloudfront-035:
    q: O CloudFront OAC tem permissão de leitura na política de bucket do S3, mas os objetos usam SSE-KMS. Qual política de recurso adicional a equipe deve configurar?
    a: A política de chave do KMS. Conceda acesso à entidade principal de serviço do CloudFront e restrinja AWS:SourceArn ao ARN da distribuição. A permissão de leitura no S3 sozinha não concede acesso à chave.
  cloudfront-036:
    q: Como uma equipe deve migrar uma origem do S3 no CloudFront de OAI para OAC sem perder acesso à origem durante a implantação?
    a: Permita ambas as identidades na política de bucket primeiro. Altere a distribuição para OAC, aguarde a implantação completa e só então remova a permissão antiga da OAI.
  cloudfront-037:
    q: Qual opção de assinatura do CloudFront OAC garante HTTPS para sua origem de bucket do S3?
    a: Sign requests, valor de API always. Ela assina todas as solicitações de origem. A opção no-override preserva o Authorization do visualizador quando presente e exige Authorization na política de cache relevante.
  cloudfront-056:
    q: Um ALB voltado para a internet deve aceitar tráfego apenas do CloudFront. O que o restringe na camada de rede?
    a: Uma regra de entrada no grupo de segurança do ALB que permita apenas a managed prefix list do CloudFront (um cabeçalho personalizado de origem verificado pelo ALB adiciona um segundo controle).
  cloudfront-110:
    q: Qual Principal pertence a uma política de bucket do Amazon S3 que concede permissão de leitura de objetos a uma origin access identity legada do Amazon CloudFront?
    a: O ARN da OAI contendo seu ID de identidade. A política de bucket concede acesso a essa identidade de origem do CloudFront.
  cloudfront-111:
    q: Uma aplicação anexa o Amazon CloudFront OAC a uma origem do S3, mas não concedeu permissão de leitura na origem. A configuração de assinatura autoriza o acesso por conta própria?
    a: Não. Conceda s3:GetObject à entidade principal de serviço do CloudFront na política de bucket e restrinja o escopo à distribuição.
  cloudfront-113:
    q: Durante uma migração do Amazon CloudFront de OAI para OAC, a aplicação deve remover a permissão da OAI na política de bucket assim que a atualização for enviada?
    a: Não. Aguarde até que a distribuição esteja totalmente implantada e então remova a permissão antiga da OAI.
diagrams:
  cloudfront-oac-private-origin:
    title: CloudFront assina solicitações para uma origem privada do S3
    nodes:
      viewer:
        label: Visualizador
        info: Solicita conteúdo por meio do CloudFront.
      edge:
        sub: "OAC: sempre"
        info: Assina solicitações do S3 com Signature Version 4 e usa HTTPS.
      bucket:
        label: S3 privado
        sub: origem de bucket
        info: A política de bucket permite a entidade principal de serviço do CloudFront para o ARN da distribuição.
    edges:
      viewer>edge: solicitação
      edge>bucket: HTTPS assinado
    steps:
      - O visualizador solicita conteúdo por meio da distribuição.
      - Quando o CloudFront solicita o objeto ao S3, o OAC assina a solicitação; a política de bucket concede acesso à distribuição.
---
O Origin access control (OAC) permite que o CloudFront se autentique em um bucket do S3 para que o bucket forneça conteúdo por meio de uma distribuição sem acesso público de leitura. Ele protege a conexão com a origem. Remova também as permissões de leitura direta para que os visualizadores não possam contornar o CloudFront usando URLs do S3.

### Como funciona

1. Use a origem de bucket do S3 comum. Um endpoint de site estático é uma origem personalizada, um endpoint de servidor HTTP, e não pode usar OAC nem a origin access identity (OAI) legada.
2. Defina S3 Object Ownership, a configuração de quem controla os objetos carregados, como `Bucket owner enforced`. Se listas de controle de acesso (ACLs), listas de permissões para buckets ou objetos, forem obrigatórias, a AWS especifica `Bucket owner preferred`.
3. Conceda permissão na política de bucket à entidade principal de serviço do CloudFront, a identidade de serviço da AWS `cloudfront.amazonaws.com`. Para leituras, conceda `s3:GetObject` nos objetos e use `AWS:SourceArn` para limitar a permissão ao Amazon Resource Name (ARN) da distribuição, seu identificador de recurso na AWS.
4. Anexe o OAC e selecione `Sign requests`. O OAC configura a assinatura das solicitações; a política de bucket fornece a permissão de leitura dos objetos. O CloudFront assina as solicitações de origem com Signature Version 4 (SigV4), o formato de autenticação de solicitações da AWS, e usa HTTPS para o S3.
5. Para criptografia do lado do servidor com AWS KMS (SSE-KMS), criptografia de objetos armazenados usando uma chave do KMS, conceda também acesso à chave para a entidade principal de serviço do CloudFront na política de chave do KMS, com `AWS:SourceArn` definido como o ARN da distribuição.

| Comportamento de assinatura | Valor da API | Efeito |
|---|---|---|
| Sign requests | `always` | Assina toda solicitação e usa HTTPS ao S3 |
| Do not sign requests | `never` | Desativa assinatura nas origens com este OAC |
| Do not override authorization header | `no-override` | Preserva o Authorization do visualizador quando enviado; caso contrário, assina |

Para `no-override`, adicione `Authorization` à política de cache nos comportamentos relevantes do S3 para que o CloudFront encaminhe o cabeçalho do visualizador.

Para acesso com a OAI legada, coloque o ARN da OAI contendo seu ID de identidade no `Principal` da política de bucket do S3. Isso identifica a identidade de origem do CloudFront que recebe a permissão.

Quando o OAC é anexado, o CloudFront propaga a configuração da distribuição para todos os locais de borda. Cada local começa a assinar as solicitações ao receber essa configuração. Aguarde a implantação completa antes de remover uma permissão de OAI durante a migração.

### Dicas para a prova

- Se a questão mencionar que uma origem de ALB deve rejeitar solicitações sem um cabeçalho do CloudFront, pense em uma regra de listener verificando o cabeçalho, porque o CloudFront o adiciona às solicitações de origem.
- Se a questão mencionar que um cabeçalho personalizado de origem foi exposto, pense que solicitações diretas podem reutilizá-lo, porque o cabeçalho sozinho não prova que a solicitação veio do CloudFront.
- Se a questão mencionar restringir visualizadores de conteúdo privado do CloudFront, pense em URLs assinadas ou cookies assinados, porque eles controlam o acesso dos visualizadores.


- Se a questão mencionar manter o S3 privado enquanto serve pelo CloudFront, pense em OAC mais uma política de bucket com escopo na distribuição, porque o S3 precisa autorizar as solicitações assinadas do CloudFront.
- Se a questão mencionar que o OAC consegue ler objetos comuns, mas precisa acessar objetos SSE-KMS, pense na política de chave do KMS, porque a distribuição também precisa de permissão para usar a chave.
- Se a questão mencionar migrar da OAI sem interromper o acesso, pense em permitir ambas as identidades, alternar para OAC, aguardar a implantação completa e só então remover a OAI, porque a política precisa cobrir a transição.

### Para lembrar

- O OAC oferece suporte a todas as Regiões do S3, SSE-KMS, `PUT` e `DELETE`.
- `always` é a opção de assinatura recomendada.
- O endpoint de site do S3 não oferece suporte a OAC nem a OAI.

> **Pegadinha:** Uma permissão na política de bucket não concede permissão a uma chave do KMS. O SSE-KMS também exige a política de chave.
