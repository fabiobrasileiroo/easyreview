---
source: fd0b28135128
title: Envio de e-mails
facts:
  purpose: O Amazon Simple Email Service (SES) é uma plataforma de e-mail fácil e econômica para enviar e receber e-mails usando seus próprios endereços de e-mail e domínios.
  send-types: O Amazon SES envia e-mails de marketing, como ofertas, e-mails transacionais, como confirmações de pedidos, e newsletters.
  receive: O recebimento de e-mails com o Amazon SES dá suporte a soluções como respostas automáticas, sistemas de cancelamento de inscrição e chamados de suporte criados a partir de e-mails recebidos.
  authentication: O SES oferece suporte a DKIM e SPF para autenticar e-mails enviados, e a conformidade com DMARC se baseia neles; provedores de internet (ISPs) podem recusar e-mails não autenticados.
  dedicated-ips: Por padrão, o SES envia a partir de endereços IP compartilhados com outros clientes; endereços IP dedicados podem ser alugados por um custo adicional para que a sua reputação de envio seja exclusivamente sua.
cards:
  ses-001:
    q: Uma loja on-line precisa enviar e-mails de confirmação de pedido aos clientes a partir do próprio domínio. Qual serviço da AWS se encaixa?
    a: Amazon Simple Email Service (SES).
  ses-002:
    q: O Amazon SES consegue receber e-mails além de enviar?
    a: Sim. E-mails recebidos podem acionar respostas automáticas, gerenciamento de cancelamento de inscrição ou chamados de suporte.
  ses-003:
    q: Uma equipe precisa que alertas sejam enviados a administradores por e-mail, SMS e para outros serviços quando um alarme é disparado. O Amazon SES é o serviço certo?
    a: Não. Notificações distribuídas (fan-out) para vários tipos de endpoints se encaixam no Amazon SNS; o SES serve para enviar e receber e-mails completos a partir dos seus domínios.
  ses-004:
    q: Qual serviço da AWS pode enviar confirmações de pedidos e e-mails de marketing usando o domínio de uma empresa?
    a: O Amazon Simple Email Service (Amazon SES) envia e-mails transacionais e de marketing usando seus próprios endereços de e-mail e domínios.
---
O Amazon SES envia e-mails em escala, como campanhas de marketing, recibos e newsletters, a partir dos seus próprios domínios, e também pode receber e-mails.

### Como funciona

1. Verifique seu domínio ou endereço.
2. Envie pela API, SMTP ou pelo console.
3. Opcionalmente, receba e-mails e processe-os automaticamente.

| Necessidade | Serviço |
|---|---|
| E-mails de marketing, transacionais ou em massa | Amazon SES |
| Notificações distribuídas para e-mail, SMS, filas e funções | Amazon SNS |
| Mensagens entre componentes da aplicação | Amazon SQS |

### Dicas para a prova

- Se a questão mencionar enviar e-mails transacionais ou de marketing, pense no Amazon SES.

### Para lembrar

- Envia e recebe; seus próprios endereços e domínios.

> **Pegadinha:** O SNS pode enviar uma notificação por e-mail, mas e-mails em massa e com a marca do seu domínio são feitos com o SES.
