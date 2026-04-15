# AppBuss - Contexto Claude

Este arquivo atua como ponte para compartilhar detalhes arquiteturais e o estado da aplicação com sessões iniciadas com o Claude (Anthropic), preservando assim a memória de desenvolvimento entre modelos de IA.

## Status Atual
* **Fase Atual**: Fase 3 - Início do desenvolvimento de Estados e Integração (Busca)
* **Pendências Mapeadas**: A sessão terminou logo após instalarmos o `@react-navigation/native-stack` e refatorar a UI na `HomeScreen`. O próximo passo é ensinar estado (`useState`) para manipular botões na tela de pesquisa (`SearchScreen`) e depois preparar a API da SPTrans.

## Entendimento da Missão
O projeto "AppBuss" tem como pilar o consumo da API OlhoVivo (SP Trans).
**NOTA IMPORTANTE:** O viés deste projeto é educacional "passo a passo". O usuário quer codar devagar para reaprender programação moderna. Evite cuspir blocos complexos inteiros sem quebrar e explicar os conceitos fundamentais (Ex: Context API, Hooks, StyleSheet vs CSS).

## Progresso Técnico
- Ambiente Expo estruturado, com hot reload operante no aparelho iOS da LAN.
- Pilha de Telas funcional (`App.js` como Router, Telas separadas em `/src/screens/`).
- Sistema simples de importação de visual Premium (`NeonButton`).
