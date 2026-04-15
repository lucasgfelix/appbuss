# 🚌 AppBuss - Monitoramento de Ônibus SPTrans

![Status: Em Desenvolvimento](https://img.shields.io/badge/Status-Em%20Desenvolvimento-brightgreen)
![Plataforma: Expo (React Native)](https://img.shields.io/badge/Plataforma-Expo_/_React_Native-indigo)
![Integração: De Olho Vivo](https://img.shields.io/badge/Integra%C3%A7%C3%A3o-API_SPTrans-yellow)

O **AppBuss** é um aplicativo voltado para agilizar e modernizar a visualização das informações do transporte público na cidade de São Paulo, consumindo os dados em tempo real fornecidos pela API oficial [De Olho Vivo (SPTrans)](https://www.sptrans.com.br/desenvolvedores).

---

## 🎯 Objetivo
Criar uma ferramenta multiplataforma (foco primordial em Mobile, com suporte amplo via React Native / Expo) utilizando as melhores e mais recentes práticas do ecossistema React.
O objetivo deste repositório é documentar não apenas o processo de criação de um app mobile limpo e chamativo, mas servir também de área de aprendizagem para tecnologia multiplataforma moderna.

## 🛠 Funcionalidades Planejadas

- **Autenticação Automática Background** 🔑: Automação completa para revalidar chaves (keys) exigidas para uso da API De Olho Vivo.
- **Painel de Ponto Virtual (Smart Stop)** 🚏: Exibição fluida em tempo real da proximidade de ônibus como painéis de LED (Aesthetic Dark Neons / Glassmorphism).
- **Rastreador de Presença** ⌚: Estimativa de chegada no ponto baseado em dados em tempo-real.

## 💻 Stack de Tecnologias Usada

* **Engine Principal**: [React Native](https://reactnative.dev) implementado usando [Expo (Framework Universal)](https://expo.dev/).
* **Network & API**: Fetch nativo / Axios para conectar à API pública de São Paulo.
* **Componentização e Estilos**: (A definir).

---

## 🚀 Como Visualizar
*(Instruções para quando o projeto estiver consolidado)*

1. Clone o repósitorio: `git clone https://github.com/lucasfelix/appbuss`
2. Instale dependências: `npm install`
3. Crie e preencha as chaves da API `SPTrans` num arquivo local `.env` (instruções a seguir).
4. Suba o servidor de testes multiplataformas localmente utilizando: `npx expo start`.

---

<br/>

## 🛠️ Solução de Problemas Comuns (Troubleshooting)

Ao desenvolver no ambiente Windows utilizando *Expo*, alguns obstáculos de rede ou permissão podem surgir:

**1. Erro de PSSecurityException (Permissão de Script do PowerShell)**
Ao tentar usar o `npx expo start`, o PowerShell pode bloquear a execução por conta de políticas de segurança.
*   **Solução Rápida:** Forçar a execução usando o batch do CMD:
    ```bash
    npx.cmd expo start
    ```
*   **Solução Permanente:** Autorizar a execução de scripts via PowerShell (em modo Admin ou User local):
    ```powershell
    Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
    ```

**2. Celular não conecta ("The internet connection appears to be offline")**
Isso ocorre porque o Windows ou a rede Wi-Fi está isolando os aparelhos (impedindo a comunicação Local/LAN).
*   **Solução Windows:** Alterar o Perfil da Rede Wi-Fi (Em Configurações de Wi-Fi) de *Público* para **Particular**.
*   **Solução iOS:** Verifique em *Ajustes > Expo Go* se a trava **Rede Local** está ativada.
*   **Solução via Expo (Túnel):** Se não for possível mudar o roteador, faça o Expo enviar seu pacote via internet com a flag de tunnel:
    ```bash
    npx.cmd expo start --tunnel
    ```

---

> **Nota do Desenvolvedor**  
> *"Foco em design e estabilidade cross-platform. Documentação viva, com andamento gravado."*
