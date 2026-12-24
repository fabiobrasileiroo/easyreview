---
source: bae6932d5d13
title: Estrutura de templates e dependências
facts:
  stackset-cli-instances: Com a AWS CLI (aws cloudformation), crie um StackSet antes de criar suas instâncias de pilha nas contas e Regiões de destino.
  resource-charges: Os recursos criados pelo CloudFormation geram as cobranças aplicáveis de cada serviço.
  template-version-control: Os templates do CloudFormation são arquivos de texto, portanto um sistema de controle de versão pode rastrear suas alterações, e uma versão anterior pode ser usada para reverter uma mudança na infraestrutura.
  template-stack: O CloudFormation provisiona e gerencia uma pilha de recursos a partir de um template JSON ou YAML.
  required-resources: Resources é a única seção obrigatória do template.
  logical-id: Uma declaração de recurso no template usa um ID lógico, um tipo e propriedades; o ID lógico o identifica dentro do template, enquanto um ID físico identifica o recurso criado fora do template.
  optional-sections: Parameters, Mappings, Conditions, Outputs, Metadata, Rules e Transform são seções opcionais do template.
  outputs: Cada saída do CloudFormation define um Value a retornar e pode incluir uma Description explicando esse valor.
  ref: Ref retorna um valor de parâmetro ou o valor identificador específico documentado para um recurso.
  getatt: Fn::GetAtt retorna um atributo nomeado de recurso documentado para aquele tipo de recurso.
  sub: Fn::Sub substitui variáveis em uma string usando valores de parâmetros, identificadores de recursos, atributos ou um mapa de variáveis.
  join: Fn::Join combina uma lista de strings com um separador especificado.
  implicit-order: "Uma referência de recurso via Ref, GetAtt ou Sub cria uma dependência implícita: o recurso referenciado é criado e atualizado primeiro e excluído por último."
  explicit-order: DependsOn aceita um ID lógico ou uma lista de IDs lógicos; o CloudFormation cria o recurso dependente depois que todos os pré-requisitos nomeados forem criados.
  infrastructure-composer: O AWS Infrastructure Composer visualiza e cria templates do CloudFormation em uma tela do tipo arrastar e soltar; o suporte para seu console autônomo terminou em 21 de dezembro de 2026. A experiência completa permanece no AWS Toolkit for VS Code, e um novo editor visual o substituiu nas páginas do console que o incorporavam.
  generated-names: Se um template omitir o nome de um recurso, o CloudFormation gerará um ID físico exclusivo; nomes personalizados devem ser exclusivos entre pilhas ativas, portanto um template reutilizado deve alterá-los ou removê-los.
  stack-updates: Uma atualização de pilha do CloudFormation compara o template e os parâmetros enviados com o template e os parâmetros atuais da pilha para determinar as alterações nos recursos.
  s3-website-config: A propriedade WebsiteConfiguration de um AWS::S3::Bucket pode definir os documentos de índice e de erro do site.
  describe-outputs: As saídas da pilha podem ser lidas na guia Outputs do console do CloudFormation ou recuperadas com o comando describe-stacks.
  gateway-dependency: Uma instância EC2 com IP público em um template que cria sua VPC e seu internet gateway depende do anexo do gateway da VPC.
  resource-import: A importação de recursos do CloudFormation traz recursos existentes compatíveis para uma pilha sem recriá-los.
  drift-comparison: A detecção de desvio (drift detection) do CloudFormation compara as configurações reais dos recursos com a configuração esperada da pilha.
  template-s3-url: O CloudFormation pode criar uma pilha usando a URL do S3 de um arquivo de template.
  lambda-inline-code: A propriedade Code.ZipFile de AWS::Lambda::Function aceita código Python ou Node.js inline.
  lambda-handler: A propriedade Handler de AWS::Lambda::Function identifica o ponto de entrada da função no código.
  sam-codeuri: A propriedade CodeUri de AWS::Serverless::Function no AWS SAM identifica o código da função usando uma URI do S3, um caminho local ou um objeto FunctionCode.
  ec2-launch-properties: AWS::EC2::Instance usa ImageId para escolher a AMI e InstanceType para escolher o tipo de instância.
  parameter-interface: Os metadados AWS::CloudFormation::Interface organizam grupos de parâmetros e rótulos de exibição no console do CloudFormation; chamadas de CLI e API não usam esses metadados.
  property-reference: As páginas de referência de recursos do CloudFormation especificam o tipo de uma propriedade, se ela é obrigatória e o comportamento de atualização ao alterá-la.
  custom-provisioning: Um recurso personalizado do CloudFormation delega o provisionamento que os tipos de recursos nativos não conseguem expressar ao código do provedor durante a criação da pilha, atualizações relevantes e exclusão.
  custom-declaration: Um template declara um recurso personalizado com Type definido como AWS::CloudFormation::CustomResource ou Custom::<name>; sua propriedade obrigatória ServiceToken identifica a função Lambda ou o tópico SNS que recebe as solicitações do provedor.
cards:
  cloudformation-232:
    q: Quais operações de cloudformation na AWS CLI implantam um novo StackSet nas contas e Regiões de destino?
    a: Crie o StackSet e depois use create-stack-instances para implantar nos destinos.
  cloudformation-164:
    q: Como uma equipe pode rastrear revisões nos templates de infraestrutura do CloudFormation?
    a: Armazene os templates em um sistema de controle de versão.
  cloudformation-028:
    q: Qual seção um template do CloudFormation deve conter e o que ela define?
    a: Resources. Ela define cada recurso com um ID lógico, um tipo e propriedades de configuração.
  cloudformation-031:
    q: Como o CloudFormation ordena os recursos quando o recurso A referencia o recurso B?
    a: B é criado e atualizado antes de A, e excluído depois de A. Use DependsOn para uma dependência explícita quando nenhuma referência a estabelecer.
  cloudformation-063:
    q: Um template do CloudFormation precisa de um atributo gerado do recurso em vez de seu valor identificador. Qual função a equipe deve escolher?
    a: Fn::GetAtt. Ref retorna o valor identificador específico do recurso; GetAtt lê um atributo nomeado.
  cloudformation-064:
    q: Dois recursos do CloudFormation não têm referência entre si, mas um precisa concluir a criação primeiro. O que a equipe deve adicionar?
    a: DependsOn no recurso dependente. Ele estabelece a ordenação ausente.
  cloudformation-065:
    q: Uma equipe precisa provisionar e gerenciar a mesma infraestrutura a partir de uma definição reutilizável. O que ela deve usar?
    a: Use um template JSON ou YAML do AWS CloudFormation para provisionar e gerenciar uma pilha de recursos.
  cloudformation-155:
    q: Uma implantação do CloudFormation tem recursos que precisam ser criados em uma ordem específica. Como o template pode expressar esse requisito?
    a: Use referências de recursos para dependências implícitas ou DependsOn para especificar uma dependência explícita.
  cloudformation-158:
    q: "Um template do CloudFormation define BucketName: app-logs. Implantá-lo como uma segunda pilha na mesma conta falha. Qual alteração permite reutilizar o template?"
    a: "**Remova o nome personalizado.** O CloudFormation gera então um ID físico exclusivo; nomes personalizados devem ser exclusivos entre pilhas ativas."
  cloudformation-159:
    q: Uma pilha do AWS CloudFormation já gerencia um ambiente de aplicação. Como uma equipe deve aplicar um template revisado a esse ambiente?
    a: Atualize a pilha existente com o template revisado. O CloudFormation usa as diferenças em relação ao template e aos parâmetros atuais da pilha para determinar as alterações nos recursos.
  cloudformation-176:
    q: Como o CloudFormation pode adotar um recurso existente compatível sem recriá-lo?
    a: Importe o recurso para uma pilha.
  cloudformation-177:
    q: Como o CloudFormation pode identificar alterações feitas fora de uma pilha?
    a: Execute a detecção de desvio (drift detection) para comparar as configurações reais com a configuração esperada.
  cloudformation-179:
    q: Um template do CloudFormation cria uma VPC, um internet gateway e uma instância EC2 pública. Qual ordenação a instância precisa?
    a: Adicione DependsOn para o anexo do gateway da VPC.
  cloudformation-203:
    q: Como o CloudFormation pode criar uma pilha a partir de um template já armazenado no S3?
    a: Forneça a URL do S3 do template.
  cloudformation-204:
    q: Onde um template AWS::Lambda::Function do CloudFormation pode colocar código Python inline e como seu ponto de entrada é selecionado?
    a: Coloque o código-fonte em Code.ZipFile e identifique o ponto de entrada com Handler.
  cloudformation-205:
    q: Qual propriedade de função do AWS SAM identifica a localização do código da função?
    a: CodeUri em AWS::Serverless::Function.
  cloudformation-220:
    q: Como o ID lógico de um recurso do CloudFormation difere de seu ID físico?
    a: O ID lógico identifica a declaração dentro do template. O ID físico identifica o recurso que foi criado.
  cloudformation-221:
    q: Um recurso de aplicação no CloudFormation precisa aguardar vários recursos que ele não referencia. Como o template pode expressar esses pré-requisitos?
    a: Defina DependsOn com uma lista de seus IDs lógicos. O CloudFormation cria o recurso da aplicação após a criação de todos os recursos listados.
  cloudformation-222:
    q: Quais campos de saída do CloudFormation contêm os dados retornados e explicam sua finalidade?
    a: Value armazena os dados retornados; o campo opcional Description os explica.
  cloudformation-224:
    q: Quais propriedades de AWS::EC2::Instance selecionam a AMI e o tipo de instância em um template do CloudFormation?
    a: ImageId seleciona a AMI; InstanceType seleciona o tipo de instância.
  cloudformation-238:
    q: Um template de aplicação do AWS CloudFormation precisa de lógica de provisionamento que nenhum tipo de recurso nativo suporta. Qual recurso permite ao desenvolvedor fornecer essa lógica?
    a: Um recurso personalizado. Seu código do provedor executa o trabalho como parte do ciclo de vida da pilha.
  cloudformation-239:
    q: Como um template do AWS CloudFormation declara um recurso personalizado e seleciona o provedor que o processa?
    a: Defina Type como AWS::CloudFormation::CustomResource ou Custom::<name> e defina ServiceToken como o ARN da função Lambda ou do tópico SNS do provedor.
diagrams:
  cfn-dependency-order:
    title: Crie as dependências antes de seus consumidores
    nodes:
      network:
        label: Recurso de rede
        info: O CloudFormation cria o recurso referenciado primeiro e o exclui por último.
      compute:
        label: Recurso dependente
        info: Ref, GetAtt, Sub ou DependsOn estabelece a ordenação.
      stack:
        label: Recursos da pilha
        info: Operações independentes de recursos podem ser executadas em paralelo.
    steps:
      - Crie o recurso referenciado antes do seu dependente.
      - Conclua os recursos restantes da pilha de acordo com suas dependências.
---
O CloudFormation transforma um template JSON ou YAML em uma pilha, um grupo de recursos gerenciados em conjunto. O template descreve os recursos; as referências indicam ao CloudFormation quais operações devem ocorrer primeiro.

### Como funciona

1. Defina os recursos em `Resources`. Um ID lógico é o nome usado para se referir a um recurso dentro do template; um ID físico identifica o recurso criado fora do template. As referências de propriedades dos recursos documentam tipos, obrigatoriedade e comportamento de atualização. Em `AWS::EC2::Instance`, `ImageId` seleciona a AMI e `InstanceType` seleciona o tipo de instância.
2. Forneça entradas e lógica opcionais usando as seções abaixo.
3. Use `Ref` para o valor de um parâmetro ou o valor identificador de um recurso, e `Fn::GetAtt` para um atributo documentado. Use `Fn::Sub` para substituir variáveis em uma string, `Fn::Join` para unir strings com um separador ou `Fn::Split` para transformar uma string delimitada em uma lista.
4. O CloudFormation segue as dependências e executa operações independentes em paralelo. Um recurso referenciado é criado e atualizado primeiro e excluído por último. Adicione `DependsOn` quando a ordem exigida não tiver referência. Ele aceita um ID lógico ou uma lista e aguarda a criação de cada pré-requisito nomeado.
5. Para alterar um ambiente existente, atualize sua pilha com o template ou os parâmetros revisados. O CloudFormation os compara com o template e os parâmetros atuais da pilha para determinar as alterações nos recursos.

| Seção | Finalidade |
|---|---|
| Parameters | Entradas fornecidas para criação ou atualização |
| Mappings | Tabelas de pesquisa |
| Conditions | Decidem se recursos existem ou propriedades recebem valores |
| Outputs | Retornam um `Value` com uma `Description` opcional |
| Metadata | Informações adicionais; `AWS::CloudFormation::Interface` agrupa e rotula parâmetros no console |
| Rules | Validam parâmetros em conjunto |
| Transform | Seção opcional do template |

Leia os outputs da pilha concluída na guia **Outputs** do console ou com `describe-stacks`. Os metadados de interface afetam apenas a apresentação no console.

Uma instância EC2 pública em um template que também cria sua VPC e seu internet gateway precisa de `DependsOn` no anexo do gateway. A importação de recursos adota recursos compatíveis, enquanto a detecção de desvio compara as configurações reais com a configuração esperada.

Um recurso personalizado inclui código do provedor no provisionamento da pilha quando os tipos de recursos nativos não conseguem expressar o trabalho necessário. Declare-o como `AWS::CloudFormation::CustomResource` ou `Custom::<name>` e use `ServiceToken` para selecionar a função Lambda ou o tópico SNS que recebe as solicitações.

### Dicas para a prova

- Se a questão mencionar implantar um novo StackSet usando a CLI, pense em criar o StackSet e depois suas instâncias de pilha, porque as instâncias implantam pilhas nos destinos selecionados.
- Se a questão mencionar incorporar código-fonte Python ou Node.js do Lambda no CloudFormation, pense em `Code.ZipFile` e `Handler`, porque eles armazenam o código e selecionam seu ponto de entrada.
- Se a questão mencionar localizar o código de função do AWS SAM, pense em `CodeUri`, porque ele identifica um caminho local ou uma localização no S3.
- Se a questão mencionar adotar um recurso compatível existente, pense em importação de recursos, porque ela coloca o recurso sob gerenciamento da pilha sem recriá-lo. O `WebsiteConfiguration` de um bucket S3 pode definir documentos de índice e erro, e `describe-stacks` retorna os outputs.
- Se a questão mencionar recursos criados pelo CloudFormation, pense nas cobranças usuais de cada serviço, porque o provisionamento não remove essas cobranças.
- Se a questão mencionar rastrear alterações em templates de infraestrutura, pense em controle de versão para templates do CloudFormation, porque ele registra as revisões.
- Se a questão mencionar que um template deve retornar um atributo gerado de recurso, pense em `Fn::GetAtt`, porque `Ref` retorna o valor identificador daquele tipo de recurso.
- Se a questão mencionar dois recursos que precisam ser ordenados sem referenciar um ao outro, pense em `DependsOn`, porque operações independentes podem ser executadas em paralelo.
- Se a questão mencionar que um ambiente existente precisa de definições de recursos revisadas, pense em uma atualização de pilha, porque o CloudFormation aplica as diferenças do template e dos parâmetros enviados.

### Para lembrar

- `Resources` é a única seção obrigatória.
- A ordem de criação é invertida na exclusão: os dependentes saem primeiro.

> **Pegadinha:** `Ref` nem sempre retorna um ARN. Seu valor de retorno depende do tipo de recurso.
