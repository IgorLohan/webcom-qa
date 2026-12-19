# Plano de Testes — WebCom

**Projeto:** WebCom (Automation Exercise)  
**URL:** https://automationexercise.com/  
**Disciplina:** Teste de Software para Sistemas Web — UNIPÊ  
**Papel:** QA  
**Prazo considerado:** 1 semana  
**Data:** 19/12/2026  
**Versão:** 1.0

---

## 1. Objetivo

Definir o planejamento de qualidade para validar se o WebCom atende aos requisitos de registro de usuário, pesquisa e visualização de produtos, adição de itens ao carrinho e finalização da compra, no prazo de uma semana.

O plano cobre o que será testado, o que ficará de fora, a estratégia de cobertura, o cronograma, os riscos e as contingências.

## 2. Escopo

### 2.1 Dentro do escopo

| ID | Requisito | O que será validado |
|---|---|---|
| REQ-01 | Registro de usuário | Criação de conta, campos obrigatórios, e-mail duplicado, autenticação após cadastro e regras mínimas de senha observáveis |
| REQ-02 | Pesquisa e visualização de produtos | Barra de pesquisa, resultados com nome e preço, ausência de resultado, detalhes do produto |
| REQ-03 | Adição de itens ao carrinho | Inclusão a partir da página de detalhes, quantidade, total e persistência no carrinho |
| REQ-04 | Finalização da compra | Checkout autenticado, bloqueio de visitante, endereço, pagamento e confirmação do pedido |
| API | Backend | Listagem de produtos e pesquisa de produtos |
| Extra | Performance | Carga HTTP com 1.000 ou mais requisições (JMeter) |

Tipos de teste previstos:

- Funcional caixa-preta (fluxo feliz, negativo e limite)
- Integração UI + sessão + carrinho
- API
- Exploratório dirigido a risco (pagamento, quantidade, autorização)
- Regressão automatizada dos fluxos críticos
- Performance de fumaça/carga leve

### 2.2 Fora do escopo

| Item | Justificativa |
|---|---|
| Testes de usabilidade formal com usuários reais | Prazo de 1 semana e ausência de público-alvo definido |
| Compatibilidade ampla de navegadores e dispositivos | O ciclo prioriza Chrome desktop, navegador de referência da automação |
| Teste de acessibilidade WCAG completo | Não há requisito explícito; apenas observações pontuais |
| Segurança ofensiva / pentest | Fora do pedido da atividade; apenas achados evidentes durante o teste funcional |
| Internacionalização e meios de pagamento reais | O site usa dados fictícios e não processa cobrança real |
| Conteúdo de anúncios de terceiros | Não faz parte dos requisitos de negócio, embora o impacto na jornada seja registrado |
| Administração, newsletter, contato e reviews | Não constam nos quatro requisitos da atividade |

## 3. Estratégia de testes

### 3.1 Abordagem

A estratégia combina risco, cobertura dos requisitos e o prazo de uma semana.

1. **Análise de risco primeiro.** Checkout, pagamento, quantidade e autenticação recebem prioridade alta, porque falha nesses pontos gera pedido inválido ou perda financeira.
2. **Caixa-preta nos requisitos.** Cada requisito terá no mínimo 4 casos manuais, cobrindo fluxo feliz, negativo, limite e regra de negócio.
3. **Automação seletiva.** Dois casos por requisito serão automatizados em Cypress, priorizando regressão estável. Defeitos conhecidos permanecem na suíte manual para não mascarar o resultado da pipeline.
4. **API como camada de suporte.** A API reduz o tempo de preparação de massa (criar/excluir conta) e valida o contrato mínimo de produtos e pesquisa.
5. **Evidência reproduzível.** Todo defeito será registrado com passos, resultado esperado, resultado obtido, severidade e evidência.

### 3.2 Técnicas de projeto de teste

- Particionamento de equivalência: e-mail válido/inválido, pesquisa com e sem resultado, usuário autenticado/visitante
- Valor limite: quantidade 0, 1 e maior que 1; senha com 1 caractere
- Tabela de decisão simplificada: autenticado + carrinho com item → checkout liberado; visitante + carrinho com item → login obrigatório
- Fluxo de ponta a ponta: cadastro → pesquisa → detalhe → carrinho → pagamento → confirmação

### 3.3 Critérios de entrada

- Ambiente https://automationexercise.com/ disponível
- Requisitos da atividade compreendidos
- Massa de teste preparada (e-mails únicos, produtos existentes)
- Cypress e JMeter disponíveis para as etapas automatizada e de performance

### 3.4 Critérios de saída

- 16 casos manuais executados e com resultado registrado
- 8 testes E2E e no mínimo 2 testes de API automatizados e executados
- Pipeline do GitHub Actions executada
- Defeitos reportados com severidade
- Parecer de liberação emitido

### 3.5 Critério de aprovação do produto

O WebCom só seria considerado apto para produção se:

- Os quatro requisitos forem atendidos no fluxo principal
- Não houver defeito crítico aberto em pedido, pagamento, quantidade ou exposição de dados
- A confirmação de compra ocorrer somente após pagamento válido e pedido consistente

## 4. Ambiente, massa e ferramentas

| Item | Definição |
|---|---|
| Aplicação | https://automationexercise.com/ |
| API | https://automationexercise.com/api_list |
| Navegador | Google Chrome / Chromium |
| Automação | Cypress |
| CI | GitHub Actions |
| Performance | Apache JMeter |
| Massa | Contas descartáveis com e-mail único; produtos Blue Top (id 1) e Men Tshirt (id 2) |
| Evidências | Capturas de tela, logs da pipeline e relatório JMeter |

## 5. Cronograma de 1 semana

| Dia | Atividade | Entrega |
|---|---|---|
| Dia 1 | Entendimento dos requisitos, exploração do sistema, análise de risco | Escopo e riscos |
| Dia 2 | Plano de testes e projeto dos 16 casos manuais | Plano + casos |
| Dia 3 | Execução manual e registro de evidências | Resultado da execução |
| Dia 4 | Automação Cypress E2E e API | Suíte automatizada |
| Dia 5 | Pipeline, reteste e JMeter | CI + script de performance |
| Dia 6 | Consolidação de defeitos e parecer | Relatório e decisão |
| Dia 7 | Revisão dos artefatos, repositório e convite de colaboração | Pacote final |

## 6. Papéis

| Papel | Responsabilidade |
|---|---|
| QA | Planejar, projetar, executar, automatizar, reportar e emitir parecer |
| Professor / revisor | Avaliar os artefatos e o repositório |

Neste ciclo, o QA acumula as atividades de planejamento, execução e automação.

## 7. Riscos e contingências

| Risco | Impacto | Contingência |
|---|---|---|
| Instabilidade ou lentidão do site público | Atraso na execução | Retestar em horário alternativo; usar timeout maior na automação |
| Anúncios em tela cheia bloqueando cliques | Falso negativo na UI e na automação | Navegar por URL direta quando o anúncio interceptar o menu; registrar o anúncio como defeito de experiência |
| Conta de teste já existente | Falha no cadastro | Gerar e-mail único com timestamp |
| Mudança no site durante a semana | Casos desatualizados | Reexecutar fumaça no Dia 6 |
| Indisponibilidade do GitHub Actions | Pipeline não evidenciada | Reexecutar o workflow e anexar o log local do Cypress |
| JMeter ausente na máquina | Diferencial incompleto | Entregar o `.jmx` e executar assim que a ferramenta estiver disponível |
| Dados compartilhados do ambiente público | Carrinho ou sessão residual | Isolar massa por conta nova e limpar carrinho no início dos testes de carrinho |

## 8. Gestão de defeitos

Cada defeito será registrado com:

- Identificador
- Título
- Requisito afetado
- Severidade e prioridade
- Ambiente
- Pré-condição
- Passos para reproduzir
- Resultado esperado
- Resultado obtido
- Evidência
- Impacto no negócio

Severidade:

- **Crítica:** impede a operação segura do pedido ou expõe dado/configuração
- **Alta:** requisito não atendido ou regra de negócio quebrada
- **Média:** comportamento incorreto com contorno possível
- **Baixa:** inconsistência de interface ou mensagem

## 9. Entregáveis

1. Plano de testes
2. Casos de teste manuais
3. Registro da execução manual
4. Relatório de defeitos e melhorias
5. Projeto Cypress (E2E + API)
6. Pipeline GitHub Actions
7. Script JMeter
8. Parecer de liberação
