---
source: 6cf4a39a53b7
title: Delegação de zona pública
facts:
  hosting: Um domínio pode manter seu registrador atual enquanto usa o Route 53 para hospedagem de DNS.
  delegate: Para um domínio registrado em outro provedor, crie uma zona hospedada pública no Route 53 e configure o registrador para usar os quatro servidores de nomes atribuídos a essa zona.
  automatic: Registrar um domínio no Route 53 cria sua zona hospedada, atribui quatro servidores de nomes e atualiza o domínio para usá-los.
  a: Um registro A fornece um endereço IPv4.
  aaaa: Um registro AAAA fornece um endereço IPv6.
  cname: Um CNAME mapeia um nome para outro nome de domínio e não pode existir no ápice da zona hospedada.
  ns: Registros NS identificam os servidores de nomes autoritativos de uma zona hospedada.
  mx: Registros MX especificam servidores de e-mail e seus valores de preferência.
  txt: Registros TXT armazenam valores de texto, incluindo valores usados para comprovar a propriedade do domínio.
  migrate-in-use: Para migrar um domínio ativo para o DNS do Route 53, recrie os registros em uma zona hospedada, reduza os TTLs, aguarde o TTL antigo expirar e, em seguida, aponte os registros NS do domínio para os servidores de nomes do Route 53.
  ttl-tradeoff: Um TTL de DNS mais curto faz os resolvedores perceberem alterações mais cedo, mas aumenta o volume de consultas e o custo; um TTL mais longo atende mais respostas a partir do cache, mas atrasa alterações. A AWS recomenda de 60 a 172.800 segundos.
  subdomain-delegation: Para delegar um subdomínio para sua própria zona hospedada no Route 53, adicione os servidores de nomes da zona filha em um registro NS na zona pai.
  recreated-zone: A exclusão de uma zona hospedada não pode ser desfeita. Uma nova zona para o domínio precisa de novos servidores de nomes no registro do domínio, o que pode levar até 48 horas para entrar em vigor.
  zone-price: Cada zona hospedada tem uma cobrança mensal, e consultas a zonas públicas são cobradas, exceto consultas alias A ou AAAA para recursos da AWS compatíveis. Consultas a zonas privadas não têm cobrança na maioria dos casos.
  registrar-only: "Um domínio registrado no Route 53 pode usar outro serviço de DNS: substitua os servidores de nomes no registro do domínio pelos do outro serviço."
  subdomain-record: Para rotear tráfego de um subdomínio, normalmente você cria um registro com o nome do subdomínio na zona hospedada do domínio pai.
cards:
  route53-048:
    q: Uma empresa mantém seu domínio em um registrador externo, mas quer hospedagem de DNS no Route 53. Ela precisa transferir o registro?
    a: Não. Crie uma zona hospedada pública e configure o registrador para usar os quatro servidores de nomes do Route 53 dessa zona.
  route53-049:
    q: Registros em uma nova zona pública do Route 53 não afetam consultas públicas de um domínio registrado externamente. O que deve ser verificado?
    a: A configuração de servidores de nomes no registrador. Ela deve delegar para os quatro servidores de nomes atribuídos à zona hospedada desejada.
  route53-050:
    q: Quais tipos de registro DNS do Route 53 representam endereços IP, outro nome, servidores de nomes, servidores de e-mail e texto?
    a: "A: IPv4. AAAA: IPv6. CNAME: outro nome. NS: servidores de nomes autoritativos. MX: servidores de e-mail. TXT: valores de texto."
  route53-072:
    q: Como migrar o DNS de um domínio em produção para o Route 53 com pouca interrupção?
    a: Recrie os registros em uma zona hospedada, reduza os TTLs, aguarde o TTL antigo expirar e altere os registros NS no registrador para os servidores de nomes do Route 53.
  route53-099:
    q: Como delegar um subdomínio para uma zona hospedada pública separada do Amazon Route 53?
    a: Adicione um registro NS na zona pai contendo os servidores de nomes da zona hospedada filha.
  route53-120:
    q: Um script excluiu uma zona hospedada pública do Route 53 e a recriou com os mesmos registros, e o domínio parou de resolver. O que falta fazer?
    a: |-
      **Atualizar os servidores de nomes do registro do domínio para os da nova zona.**
      Para uma zona de subdomínio, atualize o registro NS na zona pai. A alteração pode levar até 48 horas.
  route53-121:
    q: Uma empresa registra seu domínio no Amazon Route 53, mas quer que outro provedor responda às consultas DNS. Ela precisa mover o registro?
    a: |-
      **Não.** Registro e hospedagem de DNS são separados.
      Coloque os servidores de nomes do outro provedor no registro do domínio.
      Exclua a zona hospedada não utilizada após a alteração para interromper a cobrança mensal.
  route53-124:
    q: Uma empresa tem uma zona hospedada do Route 53 para `example.com` e quer que `api.example.com` chegue a um servidor. Ela precisa de uma segunda zona hospedada?
    a: |-
      Não. Crie um **registro chamado `api.example.com`** na zona hospedada de `example.com`.
      Uma zona separada é uma opção quando outra equipe precisa gerenciar o subdomínio.
diagrams:
  route53-public-delegation:
    title: Delegar um domínio registrado externamente ao Route 53
    nodes:
      zone:
        label: Zona pública
        sub: quatro servidores de nomes
      registrar:
        label: Registrador
        sub: definir servidores de nomes da zona
      dns:
        label: Hospedagem de DNS
        sub: responder pela zona
    steps:
      - Crie a zona e obtenha os servidores de nomes atribuídos a ela.
      - Configure o registrador para usar esses servidores para que a zona forneça respostas DNS.
---
Uma zona hospedada pública armazena registros DNS de um domínio. Você pode hospedar o DNS em um provedor e registrar o domínio em outro. Um registrador gerencia o registro do domínio; a delegação informa ao DNS quais servidores de nomes respondem por ele.

### Como funciona

1. Se outro registrador mantiver o domínio, configure uma zona hospedada pública para ele no Route 53.
2. No registrador, configure os quatro servidores de nomes atribuídos a essa zona hospedada. Eles são seus servidores autoritativos, ou seja, fornecem as respostas DNS dela.
3. Adicione os registros necessários para a aplicação. Criar uma zona sem atualizar a delegação não faz o registrador usá-la.
4. Ao registrar pelo Route 53, o Route 53 cria a zona e atualiza os servidores de nomes do domínio para você.

| Registro | Valor fornecido |
|---|---|
| A | Endereço IPv4 |
| AAAA | Endereço IPv6 |
| CNAME | Outro nome de domínio; não permitido no ápice da zona |
| NS | Servidores de nomes autoritativos |
| MX | Servidores de e-mail e valores de preferência |
| TXT | Texto, incluindo valores de propriedade do domínio |

### Dicas para a prova

- Se a questão mencionar que uma zona hospedada separada deve responder por um subdomínio, pense em um registro NS na zona pai, pois ele delega consultas aos servidores de nomes filhos.
- Se a questão mencionar manter o registrador atual e usar o DNS do Route 53, pense em atualizar a delegação de servidores de nomes, pois a transferência do registro é desnecessária.
- Se a questão mencionar que a nova zona tem registros corretos, mas o DNS público usa respostas antigas de outro provedor, pense em delegação, pois o registrador deve apontar para os servidores da zona desejada.
- Se a questão mencionar que uma zona foi recriada e o domínio parou de resolver, pense nos servidores de nomes, pois a delegação ainda aponta para a zona excluída.
- Se a questão mencionar enviar um subdomínio para um recurso, pense em um registro na zona hospedada existente, pois um subdomínio não precisa de zona própria.

### Para lembrar

- O Route 53 atribui quatro servidores de nomes à zona hospedada.
- A usa IPv4; AAAA usa IPv6.
- Toda zona hospedada tem uma cobrança mensal; consultas alias para recursos da AWS são gratuitas.

> **Pegadinha:** Criar uma zona hospedada pública para um domínio registrado externamente não atualiza as configurações de servidores de nomes desse registrador.
