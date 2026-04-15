# AppBuss - Contexto Gemini

Este arquivo mantém o histórico e o status das implementações realizadas juntamente com o modelo Gemini, ajudando a manter o contexto consistente através das sessões.

## Status Atual
* **Fase Atual**: Início da Fase 3 (Navegação e Gerenciamento de Estado)
* **Objetivo da próxima sessão**: Consolidar o entendimento da navegação e iniciar os conceitos de React State (useState) na SearchScreen, antes de plugar na API.
* **Tarefas realizadas (Sessão 1)**:
  - Setup do projeto vazio com Expo e arquivos de configuração.
  - Componentização visual Base Dark Neon e estilos configurados (`src/components/NeonButton`).
  - Bibliotecas nativas do `React Navigation` e `Stack Navigator` instaladas.
  - Estrutura base de sub-telas criada (`HomeScreen`, `SearchScreen`).
  - Adicionado `jsconfig.json` para normalizar bugs comuns do VS Code (falsos positivos JSX).
  - README atualizado com Troubleshooting de rede e Windows.

## Decisões Técnicas
* **Plataforma alvo para teste**: iOS (usando Expo Go e Node local).
* **Stack**: React Native com Expo, React Navigation para Rotas.
* **Estilo**: Premium (Dark Neons / Glassmorphism).
* **Fluxo de Ensino**: O desenvolvedor solicitou foco **MUITO DIDÁTICO**. As implementações devem ser feitas devagar, sem atropelar conceitos de React, Hooks ou arquitetura. Sempre explique de forma humana o "porquê" de cada bloco novo.
