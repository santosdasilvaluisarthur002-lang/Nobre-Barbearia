# Nobre Barbearia — Protótipo de Agendamento

Projeto acadêmico de UX/UI para uma aplicação web simples de agendamento de serviços de barbearia.

## A proposta

O cenário estudado considera clientes que chegam ao WhatsApp por um link divulgado em uma plataforma como o Instagram. A troca de mensagens para consultar serviços e horários pode gerar demora, confusão de horários ou dificuldade de organização. Esses pontos são **hipóteses a confirmar com o barbeiro**, não fatos já validados.

A proposta é apresentar um catálogo de serviços, um formulário de solicitação de horário e um painel demonstrativo para o barbeiro acompanhar as solicitações.

## Como abrir

1. Baixe ou clone este repositório.
2. Abra a pasta do projeto.
3. Dê dois cliques em `index.html` para abrir no navegador.

Não é necessário instalar Node.js, dependências ou frameworks para executar esta versão demonstrativa.

## Tecnologias

- HTML5 — estrutura da página e formulários.
- CSS3 — aparência visual e adaptação para celular.
- JavaScript puro — navegação, envio demonstrativo e atualização dos status no painel.

## Funcionalidades demonstrativas

- Catálogo de serviços e valores ilustrativos.
- Galeria com seis referências visuais de cortes e barba.
- Botões para escolher uma referência e levar o cliente ao formulário com o serviço correspondente selecionado.
- Formulário com serviço, data, horário, nome e WhatsApp.
- Mensagem de retorno ao registrar uma solicitação.
- Painel do barbeiro com contadores e lista de solicitações.
- Alteração demonstrativa do status dos agendamentos.

> **Importante:** esta versão usa dados fictícios armazenados apenas na memória do navegador. Não há banco de dados, login real, integração com WhatsApp ou confirmação de atendimento real. Os valores e horários são ilustrativos.

## Galeria de inspirações de cortes

A versão demonstrativa também apresenta referências visuais para ajudar o cliente a explicar o estilo desejado. Ao clicar em **Usar como referência**, o serviço correspondente é selecionado no formulário de agendamento.

| Corte tradicional | Corte degradê | Barba alinhada |
|:---:|:---:|:---:|
| <img src="https://media.base44.com/images/public/6b15b0ba746d3b77a96155b5/136fb795abdb280861878dff7b58547f_corte-tradicional.jpg" alt="Referência de corte tradicional" width="220"> | <img src="https://media.base44.com/images/public/6b15b0ba746d3b77a96155b5/b2fed3ad5d348d9323ac3031af10dd77_corte-degrade.jpg" alt="Referência de corte degradê" width="220"> | <img src="https://media.base44.com/images/public/6b15b0ba746d3b77a96155b5/1b1b72ffd50df4036d1fdba8d5e0d029_referencia-barba.jpg" alt="Referência de barba alinhada" width="220"> |
| Corte clássico e alinhado | Laterais com transição suave | Contorno definido |

| Corte cacheado | Degradê com desenho | Corte + barba |
|:---:|:---:|:---:|
| <img src="https://media.base44.com/images/public/6b15b0ba746d3b77a96155b5/9dce31ad630da3a08894c193430302ba_corte-cacheado.jpg" alt="Referência de corte cacheado" width="220"> | <img src="https://media.base44.com/images/public/6b15b0ba746d3b77a96155b5/ca4e5b24fca618d4a9dbab56ca574649_corte-desenho.jpg" alt="Referência de degradê com desenho" width="220"> | <img src="https://media.base44.com/images/public/6b15b0ba746d3b77a96155b5/c7fbacaf761be1934ae1a72550cde57f_corte-com-barba.jpg" alt="Referência de corte com barba" width="220"> |
| Textura e volume no topo | Detalhe marcado na lateral | Visual completo |

> As imagens são ilustrativas e estão hospedadas na biblioteca pública de mídia do projeto Base44, sendo carregadas também pela versão HTML/CSS/JavaScript deste repositório. O resultado real depende das características do cabelo e da avaliação do barbeiro.

## Ideação — IdeaMap

O mapa mental registra a hipótese do problema, os envolvidos, o fluxo atual, possíveis causas, funcionalidades e a necessidade de validação com o barbeiro.

![IdeaMap da Nobre Barbearia](docs/ideamap-nobre.svg)

## Arquitetura da informação — Sitemap e User Flow

O Sitemap organiza as áreas do cliente e do barbeiro. O User Flow representa o caminho de solicitação de agendamento.

![Sitemap e User Flow da Nobre Barbearia](docs/arquitetura-nobre.svg)

- [Abrir o quadro completo no Miro](https://miro.com/app/board/uXjVEGYs_UE=/)
- [Abrir o design das telas no Figma](https://www.figma.com/design/SSviFW2zn0edxJveTSOsAm)

## Aplicação publicada no Base44

A versão online criada anteriormente pelo Base44 continua disponível em:

https://nobre-barbearia-a96155b5.base44.app

Ela é uma versão separada criada pela plataforma e também exibe a galeria de inspirações. O código deste repositório é a versão simplificada em HTML, CSS e JavaScript puro, agora atualizada para apresentar as mesmas referências visuais e permitir selecionar um serviço a partir delas.

## Heurísticas de Nielsen consideradas

1. **Visibilidade do status do sistema:** mensagem após a solicitação e status na agenda.
2. **Correspondência com o mundo real:** termos familiares ao contexto da barbearia.
3. **Controle e liberdade do usuário:** navegação entre a área do cliente e a área do barbeiro.
4. **Consistência e padrões:** cores, botões e componentes visuais consistentes.
5. **Prevenção de erros:** campos obrigatórios e validação de data.
6. **Reconhecimento em vez de memorização:** preços, serviços e etapas ficam visíveis.
7. **Flexibilidade e eficiência:** fluxo curto para solicitar um horário.
8. **Estética e design minimalista:** foco nas informações necessárias.
9. **Ajuda para reconhecer e recuperar erros:** mensagens claras no formulário.
10. **Ajuda e documentação:** rótulos objetivos e orientações nos campos.

## Identificação acadêmica

- **Instituição:** Centro Universitário Tecnológico de Teresina (UNI-CET)
- **Curso:** Sistemas para Internet — 2º período
- **Disciplina:** UX | UI Design
- **Docente:** Prof. Me. Juaceli Soares da Costa Junior
- **Projeto:** Nobre Barbearia — Webserviço de Agendamento
