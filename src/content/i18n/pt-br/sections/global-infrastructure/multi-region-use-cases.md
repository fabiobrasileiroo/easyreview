---
source: 837ed2238a0a
title: Quando usar várias Regiões
facts:
  region-failure-scope: A separação entre Regiões limita uma falha de serviço a uma única Região, deixando as operações de outras Regiões intactas.
  dr-scope: Para a perda de um data center, uma carga de trabalho bem arquitetada e altamente disponível pode precisar apenas de backup e restauração; para a perda de uma Região ou requisitos regulatórios, considere pilot light, warm standby ou multi-site active/active.
  active-passive: A recuperação de desastres ativo/passivo hospeda a carga de trabalho em uma Região ativa e usa uma Região passiva para recuperação; a Região passiva não atende a nenhum tráfego até o failover.
  backup-other-region: Backup e restauração podem proteger contra um desastre regional replicando dados para outras Regiões, mas a infraestrutura, a configuração e o código também precisam ser reimplantados lá.
  latency: Selecionar uma Região próxima à maioria dos seus usuários reduz a latência de rede.
  legal: Uma conta da AWS oferece várias Regiões para que os recursos possam ser criados onde os requisitos exigirem, por exemplo, na Europa para ficar perto de clientes europeus ou atender a requisitos legais.
  data-residency: Recursos e dados permanecem na Região onde são criados, a menos que sejam explicitamente replicados ou copiados.
  global-network: As Regiões são interconectadas pela rede global da AWS, que fornece conectividade privada, de alta largura de banda e baixa latência.
  recovery-routing: A recuperação de desastres regional pode rotear o tráfego para um endpoint de recuperação após o failover.
  recovery-testing: A AWS recomenda testar regularmente uma estratégia de recuperação de desastres.
cards:
  global-infrastructure-011:
    q: Cite quatro motivos para executar uma carga de trabalho em mais de uma Região da AWS.
    a: |-
      - Recuperação de desastres
      - Continuidade de negócios se uma Região inteira for interrompida
      - Menor latência para usuários em outras partes do mundo
      - Residência de dados ou regras legais que exigem dados em um país específico
  global-infrastructure-012:
    q: Uma carga de trabalho altamente disponível já é executada em três Zonas de Disponibilidade. Ela também precisa continuar funcionando se uma Região inteira da AWS ficar indisponível. Do que ela precisa?
    a: De uma segunda Região, com uma estratégia de recuperação de desastres como pilot light, warm standby ou multi-site active/active. Múltiplas AZs protegem apenas contra falhas de data center.
  global-infrastructure-013:
    q: Uma lei exige que dados de clientes de usuários alemães permaneçam na Europa. Como a escolha da Região da AWS ajuda?
    a: Crie os recursos em uma Região europeia. Os dados permanecem em sua Região, a menos que você os replique ou copie para outro lugar.
  global-infrastructure-014:
    q: Em uma configuração multi-Região ativo/passivo, a Região passiva atende ao tráfego de usuários?
    a: Não. Ela fica pronta para recuperação e atende ao tráfego somente após um failover.
  global-infrastructure-015:
    q: Copiar backups para outra Região da AWS é suficiente para recuperar toda uma carga de trabalho lá?
    a: Não. A infraestrutura, a configuração e o código da aplicação também precisam ser reimplantados na Região de recuperação, de preferência com infraestrutura como código.
  global-infrastructure-027:
    q: Como um plano de recuperação de desastres multi-Região na AWS deve preparar dados, tráfego e procedimentos de recuperação?
    a: Replicar os dados, planejar o roteamento para a Região de recuperação e testar a estratégia de recuperação regularmente.
---
Uma única Região já abrange várias Zonas de Disponibilidade, o que lida com a perda de um data center. Uma segunda Região protege contra problemas que afetam uma Região inteira. Ela também aproxima a carga de trabalho de usuários em outros lugares e mantém os dados nos países que o exigem.

### Como funciona

1. Decida contra o que você está se protegendo. Para perda de data center, múltiplas AZs e backup e restauração podem bastar. Para perda de Região ou exigência regulatória, use uma estratégia multi-Região.
2. Replique os dados para a segunda Região. Nada atravessa Regiões a menos que você replique ou copie.
3. Prepare a infraestrutura lá também, de preferência com infraestrutura como código, para que possa ser implantada rapidamente.
4. Para usuários em outras partes do mundo, atenda-os a partir de uma Região próxima a eles.

| Motivo | Por que uma segunda Região ajuda |
|---|---|
| Recuperação de desastres | Uma falha em uma Região não afeta as outras |
| Continuidade de negócios | O negócio continua funcionando enquanto uma Região sofre uma interrupção |
| Baixa latência para usuários finais | Uma Região perto de usuários distantes encurta os caminhos de rede |
| Soberania de dados | Os dados criados em uma Região permanecem nela, a menos que sejam copiados |

### Dicas para a prova

- Se a questão mencionar recuperar uma carga de trabalho em outra Região, pense em replicação, roteamento de failover e testes regulares de recuperação, pois os dados e o tráfego precisam alcançar um ambiente de recuperação utilizável.
- Se a questão mencionar sobreviver à perda de uma Região inteira, pense em várias Regiões, não em mais AZs.
- Se a questão mencionar que os dados devem permanecer em um país ou área, pense em escolher a Região localizada lá.
- Se a questão mencionar que usuários em outro continente enfrentam alta latência, pense em uma Região próxima a eles, ou locais de borda para conteúdo em cache.

### Para lembrar

- Múltiplas AZs protegem contra falhas de data center; várias Regiões protegem contra falhas de Região.
- No modelo ativo/passivo, a Região passiva não atende a nenhum tráfego até o failover.
- As Regiões se conectam pela rede global privada da AWS.

> **Pegadinha:** Mais AZs não ajudam quando uma Região inteira cai. Apenas uma segunda Região cobre esse caso.
