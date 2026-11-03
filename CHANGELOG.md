# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [0.1.1] - 2026-11-02

### Corrigido

- Animações e formulário não funcionavam ao abrir o `index.html` direto (file://): o navegador bloqueia ES modules sem servidor. Os scripts agora são clássicos com `defer`, mantendo um arquivo por comportamento.

## [0.1.0] - 2026-11-02

### Adicionado

- Primeira versão navegável (wireframe) da landing page: 9 seções, cabeçalho e rodapé.
- Formulário de agendamento que monta a mensagem e abre o WhatsApp.
- Roteiro de movimento "ritmo de repouso", com suporte a movimento reduzido.
- Configuração de deploy para a Vercel, com indexação bloqueada no pré-lançamento.
