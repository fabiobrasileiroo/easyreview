---
source: 54eced81e461
title: Modelos de implantação na nuvem
facts:
  cloud: Em uma implantação na nuvem, todas as partes da aplicação são executadas na nuvem, sejam elas criadas lá ou migradas de uma infraestrutura existente.
  cloud-levels: Aplicações baseadas em nuvem podem ser criadas sobre infraestrutura de baixo nível ou sobre serviços de nível mais alto que abstraem o gerenciamento, a arquitetura e a escalabilidade da infraestrutura central.
  on-premises: Implantar recursos on-premises com ferramentas de virtualização e gerenciamento de recursos às vezes é chamado de nuvem privada; isso oferece recursos dedicados, mas poucos dos benefícios da computação em nuvem.
  hybrid: Uma implantação híbrida conecta infraestrutura e aplicações entre recursos na nuvem e recursos existentes fora da nuvem, mais comumente infraestrutura on-premises.
  control: Cada tipo de computação em nuvem oferece um nível diferente de controle, flexibilidade e gerenciamento.
  service-models: Os serviços em nuvem são tradicionalmente agrupados como IaaS (blocos de construção de rede, computação e armazenamento com o maior controle), PaaS (o provedor gerencia o hardware e os sistemas operacionais subjacentes para que você se concentre na sua aplicação) e SaaS (software completo executado e gerenciado pelo provedor).
cards:
  cloud-value-010:
    q: Quais são os três modelos de implantação na nuvem que a AWS descreve?
    a: |-
      - Nuvem (Cloud): todas as partes da aplicação são executadas na nuvem
      - Híbrido: recursos na nuvem conectados a recursos fora da nuvem
      - On-premises (nuvem privada): recursos virtualizados no seu próprio data center
  cloud-value-011:
    q: Uma empresa mantém seu mainframe em seu data center e o conecta a novas aplicações executadas na AWS. Qual modelo de implantação é esse?
    a: Híbrido. Ele conecta recursos na nuvem a recursos existentes fora da nuvem.
  cloud-value-012:
    q: Uma empresa move todos os componentes de uma aplicação para a AWS e desliga os servidores antigos. Qual modelo de implantação é esse?
    a: Nuvem (Cloud). Todas as partes da aplicação são executadas na nuvem.
  cloud-value-013:
    q: Uma nuvem privada criada com virtualização no próprio data center de uma empresa oferece os mesmos benefícios da Nuvem AWS?
    a: Não. A nuvem privada on-premises oferece recursos dedicados, mas poucos dos benefícios da computação em nuvem, e funciona de maneira muito semelhante à TI legada.
  cloud-value-027:
    q: Uma equipe deseja implantar o código da sua aplicação sem gerenciar os servidores nem os sistemas operacionais subjacentes. Qual modelo de serviço em nuvem é esse?
    a: |-
      Platform as a Service (PaaS).
      IaaS fornece blocos de construção brutos para gerenciar; SaaS é software pronto executado pelo provedor.
  cloud-value-028:
    q: Qual modelo de serviço em nuvem oferece o maior controle sobre rede, computação e armazenamento?
    a: Infrastructure as a Service (IaaS).
---
Um modelo de implantação define onde as partes de uma aplicação são executadas. A AWS descreve três: tudo na nuvem, híbrido e on-premises. Cada um oferece um nível diferente de controle, flexibilidade e gerenciamento.

### Como funciona

1. **Nuvem (Cloud)**: todas as partes da aplicação são executadas na nuvem. Ela pode usar infraestrutura de baixo nível, como servidores virtuais, ou serviços de nível mais alto que assumem o gerenciamento e a escalabilidade.
2. **Híbrido**: recursos na nuvem conectam-se a recursos que permanecem fora da nuvem, geralmente um data center existente. As empresas usam esse modelo para crescer na nuvem mantendo sistemas internos.
3. **On-premises (nuvem privada)**: ferramentas de virtualização e gerenciamento de recursos são executadas no seu próprio data center. Você obtém recursos dedicados, mas mantém a maior parte do trabalho da TI legada.

| Modelo | Onde é executado | Motivo típico |
|---|---|---|
| Nuvem (Cloud) | Totalmente na AWS | Novas aplicações ou migrações completas |
| Híbrido | AWS mais o seu data center | Sistemas que precisam permanecer no local, migração gradual |
| On-premises | Apenas o seu data center | Recursos dedicados; poucos benefícios da nuvem |

### Dicas para a prova

- Se a questão mencionar que alguns sistemas permanecem no data center e se conectam à AWS, pense em híbrido.
- Se a questão mencionar que toda a aplicação é executada na AWS, pense em nuvem (cloud).
- Se a questão mencionar virtualização no próprio data center da empresa, pense em on-premises (nuvem privada).

### Para lembrar

- Três modelos: nuvem (cloud), híbrido, on-premises.
- Híbrido significa, na maioria das vezes, nuvem mais um data center existente.
- Nuvem privada on-premises oferece recursos dedicados, não os benefícios da nuvem.
- IaaS: blocos de construção, maior controle. PaaS: provedor executa hardware e SO. SaaS: software pronto.

> **Pegadinha:** Híbrido não significa usar dois provedores de nuvem. A AWS usa esse termo para recursos na nuvem conectados a recursos fora da nuvem, mais comumente on-premises.
