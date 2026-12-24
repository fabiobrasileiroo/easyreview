---
source: a0f30e7df325
title: Local Zones, criptografia e preços regionais
facts:
  local-zones: As AWS Local Zones posicionam recursos de computação, armazenamento, banco de dados e outros serviços selecionados perto de grandes centros populacionais e industriais para acesso de baixa latência.
  az-encryption: Todo o tráfego entre Zonas de Disponibilidade é criptografado.
  region-pricing: Os preços dos recursos variam por Região porque os custos operacionais diferem conforme a localização, então o custo é um fator de seleção junto com latência, residência de dados e disponibilidade de serviços.
cards:
  global-infrastructure-008:
    q: Um estúdio de jogos precisa de latência de poucos milissegundos (um dígito) para jogadores em uma grande cidade que não possui uma Região da AWS. Qual opção de infraestrutura da AWS se encaixa?
    a: AWS Local Zones. Elas posicionam recursos de computação, armazenamento e banco de dados perto de grandes centros populacionais.
  global-infrastructure-018:
    q: O tráfego entre Zonas de Disponibilidade em uma Região é criptografado?
    a: Sim. Todo o tráfego entre AZs é criptografado.
  global-infrastructure-022:
    q: Além de latência, requisitos legais e disponibilidade de serviços, o que mais pode diferir entre duas Regiões da AWS que hospedam a mesma carga de trabalho?
    a: O preço. Cada Região tem seus próprios preços de recursos; portanto, sem restrições de residência ou latência, a Região mais barata pode reduzir custos.
---
As AWS Local Zones aproximam recursos selecionados de grandes centros populacionais e industriais para acesso de baixa latência. Ao escolher onde executar recursos, considere também os preços da Região e a criptografia entre Zonas de Disponibilidade.

### Como funciona

1. Use uma Local Zone para posicionar recursos de computação, armazenamento, banco de dados e outros recursos selecionados mais perto de usuários que precisam de baixa latência.
2. Considere os preços da Região junto com latência, residência de dados e disponibilidade de serviços. Os custos operacionais variam conforme a localização, portanto os preços dos recursos variam por Região.
3. Todo o tráfego entre Zonas de Disponibilidade é criptografado.

### Dicas para a prova

- Se a questão mencionar que um estúdio de jogos precisa de latência muito baixa para jogadores em uma cidade grande sem uma Região, pense em Local Zones, pois elas posicionam recursos selecionados perto de centros populacionais.
- Se a questão mencionar que a mesma carga de trabalho pode ser executada em diferentes Regiões, pense no preço além de latência, residência de dados e disponibilidade de serviços, pois os preços dos recursos podem variar.
- Se a questão perguntar sobre o tráfego entre Zonas de Disponibilidade, lembre-se de que ele é criptografado.

### Para lembrar

- As Local Zones oferecem recursos selecionados de computação, armazenamento e banco de dados perto de centros populacionais e industriais.
- Os preços das Regiões podem variar conforme os custos locais.
- Todo o tráfego entre Zonas de Disponibilidade é criptografado.

> **Pegadinha:** Não presuma que o mesmo recurso custa igual em todas as Regiões. Compare os preços junto com latência, residência de dados e disponibilidade de serviços.
