# Nobre Barbearia — Webserviço de Agendamento

Projeto avaliativo da disciplina **UX | UI Design**, do curso **Sistemas para Internet — 2º período (UNI-CET)**.

A proposta é um protótipo de aplicação web para organizar solicitações de agendamento de uma barbearia. O cliente consulta serviços e solicita um horário; o barbeiro acompanha e organiza os agendamentos em um painel.

> **Observação acadêmica:** demora nas respostas, conflitos de horários e dificuldade de organização pelo WhatsApp são hipóteses usadas para orientar a proposta, não problemas confirmados pelo estabelecimento. Preços, durações e horários são simulados para a apresentação.

## 1. A dor e a proposta

O cenário considerado é o de clientes que encontram a barbearia em uma plataforma como o Instagram e seguem por um link até o WhatsApp para solicitar um horário. Nesse fluxo, pode ser necessário trocar mensagens para consultar serviços e disponibilidade.

A proposta da Nobre Barbearia é oferecer uma página com catálogo de serviços e solicitação de agendamento, além de uma área administrativa para o barbeiro visualizar e organizar os pedidos.

## 2. Ideação — IdeaMap

O IdeaMap organiza problema central, envolvidos, fluxo atual, possíveis causas e funcionalidades propostas. As dificuldades levantadas permanecem como hipóteses a validar.

![IdeaMap da Nobre Barbearia](docs/ideamap-nobre.png)

## 3. Mapeamento de requisitos

### 3.1 Requisitos funcionais (RF)

- **RF01:** Permitir que o cliente visualize os serviços disponíveis.
- **RF02:** Exibir nome, preço e duração estimada de cada serviço.
- **RF03:** Permitir que o cliente selecione o serviço desejado.
- **RF04:** Permitir que o cliente escolha uma data para o agendamento.
- **RF05:** Exibir os horários disponíveis para a data selecionada.
- **RF06:** Permitir que o cliente informe nome e número de WhatsApp.
- **RF07:** Permitir que o cliente solicite um agendamento e receba retorno visual.
- **RF08:** Permitir que o barbeiro visualize os agendamentos recebidos.
- **RF09:** Permitir que o barbeiro atualize o status ou cancele agendamentos.
- **RF10:** Apresentar os agendamentos em um painel administrativo.

### 3.2 Requisitos não funcionais (RNF)

- **RNF01:** A interface deve se adaptar a celulares, tablets e computadores.
- **RNF02:** A linguagem deve ser simples e adequada ao contexto de uma barbearia.
- **RNF03:** Cores, botões, menus e tipografia devem manter consistência visual.
- **RNF04:** A aplicação deve apresentar feedback visual durante as ações.
- **RNF05:** Os campos obrigatórios devem ser validados antes do envio.
- **RNF06:** O painel administrativo deve ter acesso restrito a usuários autorizados.
- **RNF07:** Textos e elementos devem buscar contraste e legibilidade adequados.
- **RNF08:** A navegação deve ser simples e permitir retornar às etapas anteriores.

## 4. Arquitetura da informação

- **Sitemap:** apresenta as páginas da área do cliente e do barbeiro.
- **User Flow:** descreve o caminho do cliente desde o acesso até a solicitação do agendamento.

![Sitemap e User Flow da Nobre Barbearia](docs/arquitetura-nobre.png)

**Materiais:**
- [Quadro do Miro — IdeaMap, Sitemap e User Flow](https://miro.com/app/board/uXjVEGYs_UE=/)
- [Arquivo de Design no Figma](https://www.figma.com/design/SSviFW2zn0edxJveTSOsAm)

## 5. Aplicação online

- **Aplicação publicada no Base44:** https://nobre-barbearia-a96155b5.base44.app
- **Editor Base44:** https://app.base44.com/apps/6b15b0ba746d3b77a96155b5/editor/preview

## 6. Heurísticas de usabilidade de Jakob Nielsen

As decisões de interface foram relacionadas às dez heurísticas:

1. **Visibilidade do status do sistema:** indicar retorno da solicitação e o status dos pedidos.
2. **Correspondência com o mundo real:** usar termos conhecidos, como serviço, horário, cliente e barbeiro.
3. **Controle e liberdade:** oferecer meios de voltar no fluxo e atualizar ou cancelar pedidos.
4. **Consistência e padrões:** manter padrões de cores, botões, tipografia e organização.
5. **Prevenção de erros:** validar informações obrigatórias e apresentar opções de horários.
6. **Reconhecimento em vez de memorização:** manter serviços, preços e etapas visíveis.
7. **Flexibilidade e eficiência:** organizar a solicitação em etapas diretas.
8. **Estética e design minimalista:** destacar as informações necessárias à tarefa.
9. **Reconhecer, diagnosticar e recuperar erros:** apresentar mensagens claras para correção.
10. **Ajuda e documentação:** usar rótulos e orientações nos campos.

## 7. Tecnologias e ferramentas

- **Base44:** criação e publicação da aplicação.
- **React / TanStack Start:** estrutura da aplicação.
- **JavaScript (JSX):** lógica e interface.
- **Tailwind CSS:** estilização.
- **Miro:** IdeaMap, Sitemap e User Flow.
- **Figma:** organização visual das telas.

> O código gerado pelo Base44 utiliza React/TanStack Start e Tailwind CSS; não é um projeto composto somente por três arquivos estáticos (index.html, style.css e script.js).

## 8. Dados ilustrativos

Os preços, durações e horários apresentados na aplicação são simulados para fins acadêmicos.

## 9. Identificação acadêmica

- **Instituição:** Centro Universitário Tecnológico de Teresina (UNI-CET)
- **Curso:** Sistemas para Internet — 2º período
- **Disciplina:** UX | UI Design
- **Docente:** Prof. Me. Juaceli Soares da Costa Junior
- **Projeto:** Nobre Barbearia — Webserviço de Agendamento
