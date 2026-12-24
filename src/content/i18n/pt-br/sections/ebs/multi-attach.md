---
source: dad03f057c88
title: Multi-Attach
facts:
  eligible: O Multi-Attach permite que várias instâncias EC2 leiam e gravem no mesmo volume io1, io2 ou io2a em uma Zona de Disponibilidade.
  limit: Um volume Multi-Attach pode ser anexado a até 16 instâncias baseadas em Nitro na mesma AZ.
  os: O Linux suporta Multi-Attach em io1, io2 e io2a; o Windows suporta Multi-Attach em io2 e io2a.
  filesystem: Sistemas de arquivos padrão EXT4 e XFS não foram projetados para acesso simultâneo de vários servidores; use um sistema de arquivos em cluster.
  coordination: As aplicações devem ordenar as gravações entre as instâncias anexadas; o I/O fencing controla o acesso de gravação para preservar a consistência dos dados.
  boot: Volumes Multi-Attach não podem ser volumes de inicialização (boot).
  shared-failure: Um problema na camada de infraestrutura do EBS pode tornar um volume Multi-Attach indisponível para todas as instâncias anexadas.
  capacity: O desempenho provisionado do volume Multi-Attach é compartilhado entre todas as instâncias anexadas.
  termination: O encerramento da última instância anexada determina a exclusão do volume conforme sua configuração delete-on-termination.
  modify-attach: O Multi-Attach não pode ser habilitado nem desabilitado enquanto o volume estiver anexado a uma instância.
cards:
  ebs-012:
    q: Várias instâncias EC2 podem compartilhar qualquer volume EBS com o Multi-Attach?
    a: Não. O Multi-Attach suporta io1, io2 ou io2a com até 16 instâncias baseadas em Nitro na mesma AZ. O Linux suporta os três; o Windows suporta io2 e io2a. Coordene as gravações simultâneas.
  ebs-022:
    q: Duas instâncias EC2 montam o mesmo volume EBS Multi-Attach usando EXT4 comum e gravam simultaneamente. A permissão de anexo basta para preservar os dados?
    a: Não. Use um sistema de arquivos em cluster e coordene a ordem das gravações. EXT4 e XFS comuns não suportam esse modelo de gravação compartilhada.
  ebs-023:
    q: Uma aplicação precisa que duas instâncias EC2 em AZs diferentes compartilhem um volume EBS io2 Multi-Attach. O Multi-Attach atende ao requisito?
    a: Não. Todas as instâncias anexadas devem estar na mesma AZ do volume.
  ebs-024:
    q: Um volume EBS Multi-Attach é provisionado com uma taxa específica de IOPS. Cada instância EC2 anexada recebe essa taxa inteira de forma independente?
    a: Não. O desempenho do volume é compartilhado entre as instâncias anexadas.
  ebs-025:
    q: O que determina se um volume EBS Multi-Attach é excluído quando sua última instância anexada é encerrada?
    a: A configuração delete-on-termination no anexo da última instância. Use configurações consistentes entre os anexos para ter comportamento previsível.
diagrams:
  ebs-multi-attach-shared-volume:
    title: Dois gravadores coordenados compartilham um volume na mesma AZ
    nodes:
      a:
        label: Gravador EC2 A
      b:
        label: Gravador EC2 B
      v:
        label: Volume io2 compartilhado
    groups:
      - Uma Zona de Disponibilidade
    edges:
      a>v: gravações coordenadas
      b>v: gravações coordenadas
---
O EBS Multi-Attach conecta um volume io1, io2 ou io2a a várias instâncias EC2 na mesma Zona de Disponibilidade (AZ). Ele suporta aplicações projetadas para coordenar o acesso ao armazenamento em blocos compartilhado; ele não fornece essa coordenação para elas.

### Como funciona

1. Habilite o Multi-Attach em um volume elegível io1, io2 ou io2a e anexe-o a instâncias compatíveis baseadas em Nitro — instâncias EC2 criadas na plataforma Nitro da AWS — na mesma AZ.
2. Cada instância anexada pode ler e gravar no volume. Todos os anexos compartilham o desempenho provisionado.
3. Use um sistema de arquivos em cluster, software projetado para coordenar o acesso compartilhado ao disco, e ordenação de gravações na aplicação. O I/O fencing controla quais instâncias podem gravar para que um gravador conflitante não corrompa os dados compartilhados.
4. Defina um comportamento consistente de delete-on-termination. A configuração da última instância anexada determina a exclusão quando essa instância é encerrada.

| Requisito | Suporte |
|---|---|
| Tipos de volume | io1, io2 e io2a |
| Linux | io1, io2 e io2a |
| Windows | io2 e io2a |
| Posicionamento | Mesma AZ; até 16 instâncias baseadas em Nitro |
| Volume de boot | Não suportado |

### Dicas para a prova

- Se a questão mencionar que uma aplicação coordena gravações em disco compartilhado dentro de uma AZ, pense em Multi-Attach, pois instâncias compatíveis podem acessar um volume io1, io2 ou io2a.
- Se a questão mencionar que EXT4 ou XFS comum deve ser montado por gravadores simultâneos, pense em um sistema de arquivos em cluster, pois sistemas de arquivos padrão não coordenam esse acesso.
- Se a questão mencionar que instâncias em AZs diferentes devem se anexar a um mesmo volume, pense em requisito de posicionamento não atendido, pois o Multi-Attach permanece dentro de uma única AZ.

### Para lembrar

- O Multi-Attach suporta até 16 instâncias baseadas em Nitro por volume na mesma AZ.
- O Windows suporta io2 e io2a; o Linux suporta io1, io2 e io2a.
- Um problema na infraestrutura do EBS pode afetar todos os anexos ao volume compartilhado.
- Desanexe o volume antes de habilitar ou desabilitar o Multi-Attach.

> **Pegadinha:** O Multi-Attach adiciona anexos, não cópias independentes. Ele não transforma o volume de uma AZ em armazenamento compartilhado entre AZs.
