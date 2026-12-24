---
source: debd608e973e
title: Filtros de assinatura
facts:
  default-all: Sem uma política de filtro, uma assinatura do SNS recebe todas as mensagens publicadas no tópico.
  per-subscription: Uma política de filtro é um objeto JSON anexado a uma assinatura que seleciona quais mensagens o SNS envia a esse assinante.
  attribute-default: FilterPolicyScope usa MessageAttributes por padrão.
  body-scope: "FilterPolicyScope: MessageBody aplica a filtragem às propriedades do corpo da mensagem."
  json-body: A filtragem no corpo da mensagem pressupõe que o payload seja um objeto JSON bem-formado.
  match: Cada propriedade da política deve corresponder a um atributo de mensagem ou propriedade do corpo correspondente, com pelo menos um valor correspondente por propriedade.
  ignore-extra: Atributos de mensagem ou propriedades do corpo não especificados na política de filtro são ignorados durante a avaliação.
  operators: A filtragem do SNS oferece suporte a correspondência exata de string, prefixos, sufixos, anything-but, correspondência numérica e outros operadores documentados.
  nonmatch: O SNS não entrega uma mensagem a uma assinatura quando ela falha no filtro dessa assinatura.
cards:
  sns-001:
    q: Um assinante do SNS precisa apenas de mensagens que correspondam a determinados atributos ou ao conteúdo do corpo. O que a equipe deve configurar?
    a: Uma política de filtro de assinatura. Ela avalia MessageAttributes por padrão; defina FilterPolicyScope como MessageBody para um corpo JSON bem-formado.
  sns-014:
    q: Uma mensagem do SNS contém um campo de roteamento apenas dentro do corpo JSON, mas o filtro de assinatura ainda usa o escopo padrão. O que deve mudar?
    a: Defina FilterPolicyScope como MessageBody. O escopo padrão MessageAttributes não inspeciona campos do corpo.
  sns-015:
    q: Um filtro de assinatura do SNS especifica region e severity. A mensagem corresponde a severity, mas não a region. O SNS a entregará?
    a: Não. Cada propriedade da política deve corresponder, com pelo menos um valor correspondente para cada propriedade.
  sns-017:
    q: Um atributo adicional na mensagem do SNS ausente do filtro de assinatura faz a mensagem falhar na filtragem?
    a: Não. O SNS ignora propriedades que a política não especifica.
  sns-018:
    q: O que uma assinatura do SNS recebe se nenhuma política de filtro for atribuída?
    a: Todas as mensagens publicadas no tópico, sujeitas a entrega bem-sucedida.
---
Um filtro de assinatura do SNS seleciona mensagens antes da entrega a esse assinante. Um atributo de mensagem é um metadado nomeado enviado junto com o payload, enquanto o corpo da mensagem é o próprio payload.

### Como funciona

1. Anexe uma política de filtro JSON à assinatura que precisa de um subconjunto de mensagens. Assinaturas sem política recebem todas as publicações.
2. Selecione o escopo do filtro: `MessageAttributes` é o padrão; `MessageBody` inspeciona um payload JSON bem-formado.
3. Defina as propriedades e os valores aceitos. Cada propriedade nomeada na política deve corresponder, e pelo menos um valor aceito deve corresponder para cada propriedade. Propriedades extras na mensagem não afetam o resultado.
4. Escolha os operadores que expressam a seleção.

   | Tipo de correspondência | Uso |
   |---|---|
   | String exata | Um valor específico nomeado |
   | Prefixo ou sufixo | String que começa ou termina com um valor selecionado |
   | `anything-but` | Valor fora de uma seleção excluída |
   | Correspondência numérica | Número que atende à condição escolhida |

5. O SNS entrega as mensagens correspondentes a essa assinatura e omite as não correspondentes.

### Dicas para a prova

- Se a questão mencionar que um campo de roteamento está dentro do payload JSON, pense em `MessageBody`, pois o escopo padrão analisa atributos.
- Se a questão mencionar que diferentes assinantes precisam de diferentes categorias de eventos, pense em políticas de filtro de assinatura, pois cada assinatura seleciona suas próprias mensagens.

### Para lembrar

- Escopo padrão: `MessageAttributes`.
- Escopo do corpo: `MessageBody`, exigindo um objeto JSON bem-formado.
- Todas as propriedades nomeadas na política devem corresponder; os valores dentro de uma propriedade oferecem alternativas.

> **Pegadinha:** Criar um filtro para um campo do corpo mantendo o escopo padrão inalterado não faz o SNS inspecionar o corpo.
