# Landing page · Dra. Giulia Montano

Página única para agendamento de consultas (presencial no Rio de Janeiro e online). O objetivo da página é levar o visitante a agendar pelo WhatsApp.

> **Status: wireframe navegável (pré-lançamento).** O layout, a navegação, o formulário e as animações estão prontos. Fotos, identidade visual e alguns dados ainda são placeholders `[entre colchetes]`. A página está marcada para **não ser indexada** pelo Google até a versão final. Veja [Antes de publicar](#antes-de-publicar).

## Stack

- HTML5 semântico, CSS e JavaScript puros (um arquivo por comportamento, carregados com `defer`).
- **Sem etapa de build e sem dependências em produção.** Qualquer servidor de arquivos estáticos serve o site.
- Fonte: Inter (Google Fonts).
- Hospedagem prevista: Vercel (configuração em `vercel.json`).

## Rodar localmente

Requer Node.js 18 ou superior (só para o servidor local e as ferramentas de qualidade).

```bash
npm run dev          # http://localhost:3000
```

Também dá para abrir o `index.html` direto, com duplo clique: os scripts são clássicos (não ES modules) justamente para funcionar sem servidor.

## Estrutura

```
.
├── index.html               # Página única
├── 404.html                 # Página de erro
├── robots.txt               # Bloqueia indexação no pré-lançamento
├── vercel.json              # Cabeçalhos de segurança, cache e URLs limpas
├── package.json             # Scripts de desenvolvimento (sem dependências de produção)
├── assets/
│   ├── css/
│   │   ├── tokens.css       # Cores, tipografia, espaçamento, movimento (trocar a marca aqui)
│   │   ├── base.css         # Reset, tipografia base, utilitários de layout
│   │   ├── components.css   # Botões, chips, campos, placeholders...
│   │   ├── sections.css     # Estilo de cada seção, na ordem da página
│   │   └── motion.css       # Todas as animações e o modo de movimento reduzido
│   ├── js/
│   │   ├── main.js          # Ponto de entrada, inicia cada módulo de forma isolada
│   │   ├── config.js        # Número de WhatsApp, saudação, agenda presencial, compasso
│   │   ├── utils/dom.js     # Utilitários (seletores, rAF, listas em pt-BR)
│   │   └── modules/         # Um arquivo por comportamento
│   │       ├── header.js         # Cabeçalho que vira pílula, destaque no menu
│   │       ├── menu.js           # Menu em gaveta (celular/tablet)
│   │       ├── reveal.js         # Entrada dos blocos ao aparecer na tela
│   │       ├── scroll-scenes.js  # Profundidade do hero e linha dos passos
│   │       ├── format-toggle.js  # Presencial / Online em "Como funciona"
│   │       ├── carousel.js       # Avaliações
│   │       ├── booking-form.js   # Formulário que monta a mensagem do WhatsApp
│   │       ├── faq.js            # Acordeão exclusivo (fallback do <details name>)
│   │       ├── chat-steps.js     # Passo a passo como conversa de WhatsApp
│   │       ├── closing.js        # Pico da página: frase e blocos ligados à rolagem
│   │       ├── fab.js            # Botão flutuante do WhatsApp e anel de progresso
│   │       ├── tint.js           # Fundo que muda de cor no agendamento
│   │       └── copy-address.js   # Copiar endereço
│   └── img/                 # Fotos e marca (ver assets/img/README.md)
└── docs/
    ├── ARQUITETURA.md       # Seções, objetivos e ordem da página
    └── MOVIMENTO.md         # Roteiro de animações e decisões
```

## Convenções

- **CSS:** nomes no padrão BEM (`bloco__elemento--modificador`). Valores de cor, espaço e tempo só via variáveis de `tokens.css`. Propriedades lógicas (`inset-inline-start`, `padding-inline`) para facilitar idiomas da direita para a esquerda.
- **JavaScript:** um arquivo por comportamento, cada um isolado numa IIFE e registrado em `window.DraGiulia.modules`. A ordem de carregamento fica no `index.html` (`defer` preserva a ordem). Ligado ao HTML por atributos `data-*` (nunca por classes de estilo). Cada módulo verifica se seus elementos existem e falha de forma isolada.
- **Aprimoramento progressivo:** sem JavaScript, todo o conteúdo aparece e os links do WhatsApp funcionam. Os estados ocultos das animações só existem quando o JS adiciona `.has-motion` ao `<html>`.
- **Formatação:** `npm run format` (Prettier). Validação de HTML: `npm run lint:html`.

## Identidade visual

As cores ficam em `assets/css/tokens.css`, em três camadas:

1. **Paleta da marca** (`--brand-*`): os cinco tons entregues pela designer.
2. **Rampas** (`--neutral-*`, `--terracota-*`): neutros quase brancos e de croma baixo (matiz 70°) e terracota (matiz 45°) só para a ação principal, seguindo as referências (On, Loja Três): a cor fica por conta das fotos. Geradas em OKLCH para manter o matiz estável.
3. **Papéis** (`--color-*`): o que os componentes usam (fundo, texto, borda, ação...). Componentes nunca usam as camadas 1 e 2 direto.

| Cor da marca  | Hex (aprox.) | Uso                                                                              |
| ------------- | ------------ | -------------------------------------------------------------------------------- |
| Terracota     | `#914014`    | Ação principal, selecionados, destaques. Versão profunda na seção de agendamento |
| Pérola        | `#E7E4DB`    | Seções alternadas (base da rampa neutra)                                         |
| Bege rose     | `#DACEBE`    | Superfícies de destaque, placeholders                                            |
| Verde claro   | `#878F79`    | Detalhe decorativo (plano atrás da foto no hero)                                 |
| Azul golfinho | `#73848B`    | Reservado para fotos e ilustrações (fora da interface)                           |

Os hex foram lidos da imagem da paleta e podem variar alguns pontos. Confirmar os valores oficiais com a designer.

## Acessibilidade

- Landmarks (`header`, `nav`, `main`, `footer`), link "Pular para o conteúdo" e hierarquia de títulos.
- Formulário com controles nativos (`fieldset`/`legend`, rádios e checkboxes), rótulos visíveis e validação no envio. O botão nunca fica desabilitado. Os erros aparecem ao lado do campo, dizem como corrigir, e o foco vai para o primeiro campo com problema.
- Contraste medido: textos ≥ 4.5:1 e bordas de controles ≥ 3:1 (WCAG 2.2 AA).
- `prefers-reduced-motion`: só esmaecimentos, sem deslocamento, desfoque ou pulsação.
- Pendência conhecida: o botão flutuante pulsa continuamente. Ele pausa com mouse ou foco, mas a WCAG 2.2.2 pede um controle de pausa para movimento com mais de 5 s. Opções: pulsar em rajadas ou parar após o formulário.

## Deploy na Vercel

1. Suba este repositório no GitHub.
2. Em [vercel.com](https://vercel.com), use **Add New → Project** e importe o repositório.
3. Em **Framework Preset**, escolha **Other**. Deixe build e output em branco e clique em **Deploy**.

Cada `git push` na branch principal publica de novo automaticamente.

## Antes de publicar

**Conteúdo (com a Dra. Giulia)**

- [ ] Confirmar o número do CRM-RJ (o informado, `521316516`, não segue o formato 52-XXXXX-X).
- [ ] Faculdade, ano e residência para a seção Sobre.
- [ ] Endereço completo do Top Commerce (sala, bairro), estacionamento, links do Google Maps e do Waze.
- [ ] Dias e horários do presencial e do online. Ajustar também `IN_PERSON_SCHEDULE` em `assets/js/config.js`.
- [ ] Decidir se publica o valor da consulta e o que está incluso.
- [ ] Como funciona a consulta online (plataforma, receita digital).
- [ ] Avaliações reais do Google (só iniciais) e links "Ver todas" / "Avaliar".
- [x] Cores da identidade visual.
- [ ] Fotos, logo e fontes. Trocar os placeholders.
- [ ] Logo: a versão da identidade traz "Cardiologia e Clínica Médica" sob o nome. Sem RQE, isso não pode ser usado (CFM 2.336/2023). Pedir uma versão sem esse descritor ou com "Pós-graduada em Cardiologia · NÃO ESPECIALISTA".
- [ ] Assinatura manuscrita digitalizada.
- [ ] Política de privacidade e termos de uso.

**Conformidade (Resolução CFM nº 2.336/2023)**

- [ ] Validar todo o texto com o CREMERJ ou um advogado. A Dra. não tem RQE: o site nunca diz "cardiologista", e a pós aparece sempre com "NÃO ESPECIALISTA".
- [ ] Validar as tags de sintomas do formulário ("Pressão alta", "Dor no peito"...).
- [ ] Depoimentos sem promessa de resultado, com anonimato.

**Técnico**

- [ ] Remover `noindex` do `<meta name="robots">` em `index.html`.
- [ ] Remover o cabeçalho `X-Robots-Tag` em `vercel.json`.
- [ ] Liberar o `robots.txt` (instruções no próprio arquivo).
- [ ] Adicionar `og:image` e `og:url` quando houver domínio e imagem.
- [ ] Buscar links `href="#"` com `data-todo` e preenchê-los: `grep -n data-todo index.html`.
- [ ] Testar num iPhone e num Android reais (rolagem, formulário, abertura do WhatsApp).
