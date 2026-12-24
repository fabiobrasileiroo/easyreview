---
source: 257b0451d308
title: Detalhes da política de encerramento no scale-in
facts:
  termination-default: Para um grupo com modelo de execução, a política de encerramento padrão prioriza configurações de execução, depois outros modelos de execução e, por fim, a versão mais antiga do modelo atual.
  termination-tie: Após os critérios de configuração, a política de encerramento padrão escolhe as instâncias mais próximas da próxima hora de faturamento e desempata aleatoriamente os casos restantes.
  termination-custom: Uma política de encerramento personalizada do Lambda retorna os IDs das instâncias prontas para encerramento; sua entrada inclui a capacidade a encerrar e as instâncias sugeridas.
  termination-oldest-config: OldestLaunchConfiguration encerra primeiro instâncias em uma configuração de execução não atual. OldestLaunchTemplate encerra primeiro instâncias em um modelo de execução não atual e, depois, aquelas na versão mais antiga do modelo atual.
  termination-zone: Para o scale-in com distribuição balanceada, o Auto Scaling prioriza o equilíbrio entre Zonas de Disponibilidade antes de aplicar as políticas de encerramento às instâncias elegíveis.
  mixed-scale-in: Em um grupo com opções mistas de compra de instâncias, o scale-in primeiro escolhe se deve encerrar capacidade Spot ou On-Demand para que o grupo tenda à proporção configurada ao longo do tempo e, depois, aplica o equilíbrio entre Zonas de Disponibilidade e a política de encerramento dentro dessa opção de compra.
  attach-capacity: Anexar uma instância em execução a um grupo do Auto Scaling aumenta a capacidade desejada em um, e a solicitação falha se isso exceder o tamanho máximo.
  attach-terminated: Uma instância anexada é tratada como uma instância iniciada pelo grupo, portanto o scale-in pode encerrá-la.
  detach-replace: Uma instância desanexada continua em execução e sendo faturada; o grupo inicia uma substituta, a menos que você decremente a capacidade desejada.
cards:
  ec2-auto-scaling-031:
    q: Qual ordem de configuração a política de encerramento padrão do EC2 Auto Scaling prefere em um grupo com modelo de execução?
    a: Configurações de execução, outros modelos de execução e, depois, a versão mais antiga do modelo atual. A proximidade da hora de faturamento e a seleção aleatória resolvem os empates restantes.
  ec2-auto-scaling-032:
    q: Uma aplicação no EC2 Auto Scaling precisa selecionar workers ociosos para scale-in usando o estado da aplicação. Qual recurso pode escolher os candidatos?
    a: Uma política de encerramento personalizada do Lambda. Ela avalia os candidatos fornecidos e retorna os IDs prontos para encerramento.
  ec2-auto-scaling-078:
    q: Um grupo do Auto Scaling migrou para um novo modelo de execução, e o scale-in precisa remover primeiro as instâncias da configuração antiga. Quais políticas de encerramento atendem a isso?
    a: OldestLaunchTemplate, ou OldestLaunchConfiguration para grupos com configurações de execução. O equilíbrio entre zonas ainda é aplicado antes de qualquer uma das políticas.
  ec2-auto-scaling-080:
    q: Em um grupo do Amazon EC2 Auto Scaling com instâncias Spot e On-Demand mistas, o que o scale-in escolhe antes da Zona de Disponibilidade e da instância a encerrar?
    a: A opção de compra, Spot ou On-Demand, para que o grupo tenda à proporção configurada ao longo do tempo. Em seguida, ele equilibra as Zonas de Disponibilidade e aplica a política de encerramento dentro dessa opção.
  ec2-auto-scaling-118:
    q: Uma instância EC2 iniciada manualmente usa o mesmo modelo de execução de um grupo do EC2 Auto Scaling. O grupo a gerencia?
    a: |-
      Não até você anexá-la. Compartilhar um modelo não a torna membro.
      Anexar aumenta a capacidade desejada em um, e o scale-in pode encerrar a instância posteriormente.
---
As políticas de encerramento do EC2 Auto Scaling ajudam a escolher quais instâncias remover durante o scale-in. A escolha pode seguir a idade da configuração ou o estado da aplicação, levando em conta a distribuição de capacidade do grupo.

### Como funciona

1. Para um grupo com capacidade Spot e On-Demand, o scale-in primeiro seleciona a opção de compra a encerrar para corresponder à alocação configurada. Em seguida, considera o equilíbrio entre Zonas de Disponibilidade e a política de encerramento.
2. Sob distribuição balanceada, o equilíbrio entre zonas tem prioridade antes que uma política de encerramento seja aplicada às instâncias elegíveis.
3. Para um grupo com modelo de execução, a política padrão prioriza instâncias que usam configurações de execução, depois outros modelos de execução e, por fim, a versão mais antiga do modelo atual. Após os critérios de configuração, seleciona as instâncias mais próximas da próxima hora de faturamento e resolve os empates restantes aleatoriamente.
4. Escolha uma política para direcionar configurações mais antigas ou use uma função do Lambda para selecionar instâncias com base no estado da aplicação. A função recebe a capacidade a encerrar e as instâncias sugeridas, e então retorna os IDs prontos para encerramento.
5. Uma instância existente ingressa em um grupo somente quando você a anexa. Ela então passa a contar para a capacidade desejada e pode ser selecionada no scale-in como qualquer outro membro.

| Política | Regra de seleção |
|---|---|
| OldestLaunchConfiguration | Primeiro instâncias em configuração de execução não atual |
| OldestLaunchTemplate | Primeiro as instâncias que usam um modelo de execução não atual; depois a versão mais antiga do modelo atual |
| Política personalizada do Lambda | Retorna IDs de instâncias prontas para encerramento |

### Dicas para a prova

- Se a questão mencionar que workers ociosos devem ser selecionados usando o estado da aplicação, pense em uma política de encerramento personalizada do Lambda, pois a função pode retornar os IDs prontos para encerramento.
- Se a questão mencionar desativar gradualmente um modelo de execução ou uma configuração de execução antiga, pense em `OldestLaunchTemplate` ou `OldestLaunchConfiguration`, pois cada uma prioriza sua respectiva configuração não atual.
- Se a questão mencionar que um grupo misto de Spot e On-Demand fica desigual entre zonas após o scale-in, pense primeiro na alocação por opção de compra, pois o grupo seleciona o tipo de capacidade antes de considerar o equilíbrio entre zonas.

### Para lembrar

- Ordem padrão de configuração para um grupo com modelo de execução: configurações de execução, outros modelos de execução e, por fim, a versão mais antiga do modelo atual.
- Após os critérios de configuração, a política padrão considera a proximidade da próxima hora de faturamento e desempata os casos restantes aleatoriamente.
- Em um grupo com opções mistas de compra, o scale-in considera a alocação, o equilíbrio entre zonas e, depois, a política de encerramento.
- Anexar: a capacidade desejada aumenta. Desanexar: a instância continua em execução e o grupo a substitui, a menos que você decremente.

> **Pegadinha:** Uma política que visa um modelo de execução ou configuração antiga não tem prioridade sobre o equilíbrio entre Zonas de Disponibilidade sob distribuição balanceada.
