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
- Formulário com serviço, data, horário, nome e WhatsApp.
- Mensagem de retorno ao registrar uma solicitação.
- Painel do barbeiro com contadores e lista de solicitações.
- Alteração demonstrativa do status dos agendamentos.

> **Importante:** esta versão usa dados fictícios armazenados apenas na memória do navegador. Não há banco de dados, login real, integração com WhatsApp ou confirmação de atendimento real. Os valores e horários são ilustrativos.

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

Ela é uma versão separada criada pela plataforma. O código deste repositório é a versão simplificada em HTML, CSS e JavaScript puro.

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
