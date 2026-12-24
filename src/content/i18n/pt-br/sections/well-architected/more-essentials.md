---
source: d57b587111fc
title: Princípios de design dos pilares
facts:
  operational-excellence: Excelência operacional é a capacidade de apoiar o desenvolvimento e executar cargas de trabalho com eficácia, obter visibilidade sobre suas operações e aprimorar continuamente processos e procedimentos para entregar valor de negócio.
  performance-efficiency: Eficiência de performance é a capacidade de usar recursos de computação de forma eficiente para atender aos requisitos do sistema e manter essa eficiência à medida que a demanda muda e as tecnologias evoluem.
  cost-optimization: Otimização de custos é a capacidade de executar sistemas que entregam valor de negócio pelo menor preço possível.
  sustainability: Sustentabilidade é a capacidade de melhorar continuamente os impactos de sustentabilidade reduzindo o consumo de energia e aumentando a eficiência, aproveitando ao máximo os recursos provisionados e minimizando o total de recursos necessários.
  production-scale: Um ambiente de testes em escala de produção pode ser criado sob demanda e descomissionado após os testes, de modo que você paga por ele apenas enquanto estiver em execução.
  safely-automate: "Um princípio de design de excelência operacional é automatizar com segurança sempre que possível: definir toda a carga de trabalho e suas operações como código e executar procedimentos automaticamente."
  security-principles: "Princípios de design do pilar de segurança: implementar uma base sólida de identidades, manter a rastreabilidade, aplicar segurança em todas as camadas, automatizar as melhores práticas de segurança, proteger dados em trânsito e em repouso, manter as pessoas longe dos dados e preparar-se para eventos de segurança."
  oe-principles: "Princípios de design de excelência operacional: implementar observabilidade para obter insights acionáveis, automatizar com segurança sempre que possível, fazer mudanças frequentes, pequenas e reversíveis, refinar operações com frequência, antecipar falhas, aprender com todos os eventos e métricas operacionais e usar serviços gerenciados."
  performance-principles: "Princípios de design de eficiência de performance: usar serviços gerenciados para reduzir a complexidade operacional, implantar cargas de trabalho mais perto dos seus clientes, construir arquiteturas escaláveis, experimentar com mais frequência, considerar a simpatia mecânica e projetar para mudanças e demanda variável."
  cost-principles: "Princípios de design de otimização de custos: implementar o gerenciamento financeiro na nuvem, adotar um modelo de consumo, medir resultados de negócio em relação aos custos, usar serviços gerenciados e automação e implementar alocação granular de custos."
  sustainability-principles: "Princípios de design de sustentabilidade: compreender seu impacto, estabelecer metas de sustentabilidade, maximizar a utilização, antecipar e adotar hardware e software mais eficientes, alinhar a abordagem computacional à complexidade do problema e minimizar a pegada dos dados e de seu processamento."
  performance-right-sizing: O pilar de eficiência de performance recomenda adequar o tipo e a quantidade de computação ao que a carga de trabalho utiliza.
  scalability: Escalabilidade mede a capacidade de um sistema de crescer conforme a demanda aumenta.
  cost-optimization-2: Otimização de custos é a capacidade de executar sistemas que entregam valor de negócio pelo menor preço possível.
  game-days: Para antecipar falhas, o pilar de excelência operacional recomenda simular falhas e testar os procedimentos e a resposta da equipe diante delas.
cards:
  well-architected-002:
    q: Uma equipe quer executar sua carga de trabalho com eficácia, aprender com as operações e continuar aprimorando seus procedimentos. Qual pilar do AWS Well-Architected abrange isso?
    a: Excelência operacional.
  well-architected-004:
    q: Uma empresa quer continuar usando recursos de computação de forma eficiente conforme a demanda muda e novos tipos de instância surgem. Qual pilar do AWS Well-Architected abrange isso?
    a: Eficiência de performance.
  well-architected-005:
    q: Uma empresa quer entregar valor de negócio pelo menor preço possível. Qual pilar do AWS Well-Architected abrange isso?
    a: Otimização de custos.
  well-architected-006:
    q: Uma empresa quer reduzir a energia que sua carga de trabalho consome e o total de recursos de que precisa. Qual pilar do AWS Well-Architected abrange isso?
    a: Sustentabilidade.
  well-architected-010:
    q: Como a Nuvem AWS torna acessíveis os testes em escala de produção, de acordo com o AWS Well-Architected Framework?
    a: Criar o ambiente em escala de produção sob demanda, testar e depois descomissioná-lo. Você paga apenas enquanto ele estiver em execução.
  well-architected-015:
    q: Qual pilar do Well-Architected inclui o princípio de design de definir a carga de trabalho e suas operações como código?
    a: Excelência operacional (automatizar com segurança sempre que possível).
  well-architected-016:
    q: Qual pilar do Well-Architected tem os princípios de design "manter a rastreabilidade" e "manter as pessoas longe dos dados"?
    a: Segurança.
  well-architected-018:
    q: '"Fazer mudanças frequentes, pequenas e reversíveis" e "antecipar falhas" são princípios de design de qual pilar do Well-Architected?'
    a: Excelência operacional.
  well-architected-022:
    q: '"Implantar cargas de trabalho mais perto dos seus clientes" e "considerar a simpatia mecânica" são princípios de design de qual pilar do Well-Architected?'
    a: Eficiência de performance.
  well-architected-023:
    q: '"Medir resultados de negócio em relação aos custos" e "implementar alocação granular de custos" são princípios de design de qual pilar do Well-Architected?'
    a: Otimização de custos.
  well-architected-024:
    q: '"Maximizar a utilização" e "minimizar a pegada dos dados e de seu processamento" são princípios de design de qual pilar do Well-Architected?'
    a: Sustentabilidade.
  well-architected-027:
    q: Qual pilar do AWS Well-Architected inclui escolher recursos de computação que atendam aos requisitos de desempenho da carga de trabalho?
    a: Eficiência de performance. Use as características da carga de trabalho para selecionar os recursos de computação adequados.
  well-architected-028:
    q: O que a escalabilidade mede no AWS Well-Architected Framework?
    a: A capacidade de um sistema de crescer para acomodar o aumento da demanda.
  well-architected-009:
    q: A otimização de custos no AWS Well-Architected Framework significa gastar o mínimo possível?
    a: Não. Significa entregar valor de negócio pelo menor preço possível.
  well-architected-033:
    q: Como uma equipe coloca em prática o princípio do Well-Architected "antecipar falhas"?
    a: Simulando falhas e testando seus procedimentos e a própria resposta da equipe diante delas.
---
Os pilares do AWS Well-Architected abordam diferentes aspectos de uma carga de trabalho, desde executá-la com eficácia até usar os recursos de forma eficiente e reduzir seu impacto ambiental. Seus princípios de design ajudam as equipes a identificar práticas para cada objetivo.

### Como funciona

1. Na excelência operacional, defina a carga de trabalho e suas operações como código e automatize procedimentos com segurança. Faça mudanças pequenas e reversíveis e antecipe falhas.
2. Na segurança, mantenha a rastreabilidade e mantenha as pessoas longe dos dados. Outros princípios incluem uma base sólida de identidades e proteção de dados em trânsito e em repouso.
3. Na eficiência de performance, implante mais perto dos clientes e considere a simpatia mecânica: escolha a tecnologia adequada às necessidades da carga de trabalho.
4. Na otimização de custos, meça os resultados de negócio em relação aos custos e faça a alocação de custos em nível granular.
5. Na sustentabilidade, aumente a utilização de recursos e reduza a pegada dos dados e de seu processamento.

### Dicas para a prova

- Se a questão mencionar que um sistema deve crescer com a demanda, pense em escalabilidade, pois ela mede a capacidade de acomodar o aumento da demanda.
- Se a questão mencionar escolher tipos e tamanhos de computação para o desempenho da carga de trabalho, pense em eficiência de performance, pois os recursos devem corresponder ao perfil da carga de trabalho.
- Se a questão mencionar melhorar procedimentos e aprender com as operações, pense em excelência operacional, pois ela se concentra em executar cargas de trabalho com eficácia e aprimorar as operações.
- Se a questão mencionar manter os recursos de computação eficientes conforme a demanda muda, pense em eficiência de performance, pois ela aborda a eficiência à medida que os requisitos e as tecnologias evoluem.
- Se a questão mencionar entregar valor de negócio pelo menor preço possível, pense em otimização de custos, pois seu objetivo inclui tanto valor quanto custo.
- Se a questão mencionar reduzir o consumo de energia e os recursos necessários, pense em sustentabilidade, pois ela se concentra em reduzir o impacto ambiental.
- Se a questão mencionar rastrear ações ou manter as pessoas longe dos dados, pense em segurança, pois ambos são princípios de design de segurança.
- Se a questão mencionar testar em escala de produção sem manter o ambiente em execução, pense em criá-lo sob demanda e descomissioná-lo após os testes. Você paga apenas enquanto ele estiver em execução.

### Para lembrar

- Operações como código e mudanças frequentes, pequenas e reversíveis são princípios de excelência operacional.
- Implantar mais perto dos clientes e adotar simpatia mecânica são princípios de eficiência de performance.
- Medir resultados de negócio em relação aos custos e fazer alocação granular de custos são princípios de otimização de custos.
- Maximizar a utilização e minimizar a pegada do processamento de dados são princípios de sustentabilidade.

> **Pegadinha:** A otimização de custos foca no preço de entregar valor de negócio. A sustentabilidade foca em reduzir o consumo de energia e os recursos necessários.
