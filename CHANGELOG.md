# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [0.16.0] - 2026-11-09

### Adicionado

- Faixa corrida terracota logo abaixo do hero, marcando a transição: presencial no Rio, online para todo o Brasil, 30 a 45 minutos, recibo para reembolso e IR, a partir dos 16 anos, escuta sem pressa. Pausa com o mouse em cima; com movimento reduzido, fica parada.

### Alterado

- Título do hero em 5 linhas: "Cuidar do seu coração / com escuta, / proximidade / e medicina / atualizada."

### Removido

- Vidro fosco na base da foto do hero (a base encosta na faixa corrida).

## [0.15.2] - 2026-11-09

### Alterado

- Hero: a seção acompanha a altura da foto e a cabeça da Dra. começa 20px abaixo do menu. Título em 4 linhas; textos e botões da direita alinhados à direita.

## [0.15.1] - 2026-11-09

### Alterado

- Hero: foto sem o esfumado nas laterais (recorte com os ombros inteiros); título em 3 linhas no computador e textos mais horizontais, avançando sobre os ombros sem chegar ao rosto.

## [0.15.0] - 2026-11-09

### Alterado

- Hero: foto em recorte mais fechado (cabeça e ombros, com as laterais sumindo suavemente), maior no rosto e um pouco menor no total. Textos no meio da altura da seção.
- Seção "Como posso te ajudar?" passa a se chamar "Serviços e consultas" (menu: "Serviços"), com o mesmo fundo bege do Sobre.

## [0.14.2] - 2026-11-09

### Alterado

- Rolagem do hero: os textos agora sobem mais rápido que a foto (a direita um pouco mais que a esquerda), com leve atraso.
- Textos do hero avançam de leve sobre a foto (coluna do meio com 70% da largura do retrato): o título ganha largura e ocupa menos linhas.

## [0.14.1] - 2026-11-09

### Alterado

- Hero mais compacto em altura: menos espaço vazio acima da foto; a seção seguinte já aparece no fim da primeira tela.

## [0.14.0] - 2026-11-09

### Alterado

- Largura base do layout de 1120px para 1280px (`--container`), em todo o site.
- Hero: textos nas colunas laterais, sem passar por cima da foto (a coluna do meio tem a largura exata do retrato) e mais altos na tela. Até 1100px, foto em cima e textos embaixo.
- Base da foto com vidro fosco (desfoque leitoso), no lugar da vinheta branca.
- Rolagem do hero: a foto sobe com a página; os textos ficam um pouco para trás, com atraso, a direita um pouco mais que a esquerda.

### Adicionado

- Marca atrás da Dra.: coração em traço contínuo com uma linha de batimento, em SVG original, num tom um pouco acima do fundo (`--color-hero-mark`). Ela se desenha uma vez ao abrir a página.

### Corrigido

- Com movimento reduzido, a faixa de avaliações (ainda invisível) aumentava a largura da página e criava rolagem lateral.

## [0.13.0] - 2026-11-09

### Alterado

- Novo hero, no estilo da referência enviada: fundo no tom mais claro da paleta; retrato da Dra. Giulia sem fundo (foto 6), grande e centralizado, se dissolvendo no fundo; título embaixo à esquerda com um selo "Presencial no Rio de Janeiro · online para todo o Brasil" (ponto verde pulsando); texto curto, botões e formação embaixo à direita. No celular, foto em cima e textos centralizados embaixo. O menu não mudou.
- Ao rolar, o retrato desce devagar e diminui um pouco, e os textos sobem (profundidade).

### Removido

- Do hero antigo: forma verde atrás da foto, quadro bege, card "Escuta sem pressa" e a lista de selos (o item pendente "Receita digital" saiu junto; volta quando for confirmado).

## [0.12.5] - 2026-11-09

### Alterado

- Link "Como funciona" renomeado para "Atendimento" no cabeçalho, na gaveta do celular e no rodapé.

## [0.12.4] - 2026-11-09

### Alterado

- Cabeçalho encolhendo na ordem inversa da abertura: o nome sai primeiro e só depois a barra diminui para a pílula.

## [0.12.3] - 2026-11-09

### Alterado

- Nome da Dra. no cabeçalho entra com atraso ao voltar ao topo: a barra se abre primeiro e o nome aparece depois, deslizando. Ao encolher, ele sai na hora.

## [0.12.2] - 2026-11-09

### Alterado

- Linha do CRM com a mesma largura do nome da Dra. (de "Dra." até "Montano"). O ajuste é calculado a partir do texto real (`header.js`), então continua certo quando entrar o número do CRM. Nome um pouco maior para a linha do CRM não ficar pequena demais.

## [0.12.1] - 2026-11-09

### Alterado

- Dúvidas sem as linhas de divisão entre as perguntas: o bloco fechado fica liso.

## [0.12.0] - 2026-11-09

### Alterado

- "Como posso te ajudar?" (Atendimentos) vem logo depois do topo, antes do Sobre. Menus do cabeçalho, da gaveta e do rodapé seguem a nova ordem. Fundos ajustados para alternar: Atendimentos claro, Sobre bege.
- Avaliações mais baixas: dois cards por vez, horizontais (aspas à esquerda, avaliação à direita), e setas e links do Google numa linha só embaixo.
- Dúvidas com acordeão "bouncy" (ref. BeUI Bouncy Accordion): fechados, os itens formam um bloco só; o aberto se descola com respiro e cantos arredondados, os vizinhos arredondam os cantos soltos, e a resposta abre com mola. Sem JS ou com movimento reduzido, continua o `<details>` nativo.

## [0.11.1] - 2026-11-09

### Alterado

- Passo a passo mais compacto: a lista fica parada ao lado do celular e cada passo entra no seu lugar, empilhando de cima para baixo, junto com as mensagens dele. No celular, passos concluídos ficam só com o título.
- Nova mensagem depois da consulta: "Adorei a consulta, doutora! 😍". O recibo agora vem com uma frase da doutora antes do arquivo.

### Corrigido

- Bolinhas dos passos semitransparentes (a linha aparecia por dentro delas). A transparência saiu das bolinhas, e a linha agora é um trecho por passo, que termina antes da bolinha seguinte.

## [0.11.0] - 2026-11-09

### Alterado

- "Como funciona" virou uma conversa de WhatsApp: à esquerda, um celular minimalista (só o contorno da tela) fica parado; à direita, os quatro passos de cima para baixo, numa linha do tempo vertical. Quando cada passo cruza a linha de leitura, as mensagens dele aparecem no celular, na mesma ordem; rolar para cima esconde de novo. No celular, o aparelho fica preso no topo e os passos passam por baixo.
- As mensagens acompanham o formato escolhido acima (Presencial ou Online).

### Removido

- Ilustrações em traço dos passos e suas cores (`--color-illus-*`); a parte de "Como funciona" saiu de `scroll-scenes.js`, que agora cuida só do topo.

## [0.10.2] - 2026-11-09

### Adicionado

- Ícones de traço nos cards de atendimento (coração com pulso, prancheta conferida, haltere, calendário), em terracota sobre fundo claro; no hover o quadrado fica terracota e o ícone, branco. Dois deles vêm do Lucide (licença ISC).

## [0.10.1] - 2026-11-09

### Corrigido

- "Como funciona" travando na rolagem: o desenho das ilustrações e a linha dos passos andavam aos saltos a cada "dente" da rodinha do mouse. Os valores ligados à rolagem agora são registrados com `@property` e deslizam entre um salto e outro (vale também para o fechamento e o topo).
- O script de rolagem forçava o navegador a recalcular o layout a cada quadro (lia posições depois de escrever estilos). Agora lê tudo antes, escreve depois, só quando o valor muda, e ignora os passos quando estão longe da tela.
- Em telas médias (560 a 999px) os passos ficavam 3 + 1, com o último sozinho numa linha. Agora são 2 × 2.

## [0.10.0] - 2026-11-09

### Alterado

- Cabeçalho redimensionável (ref. Aceternity "Resizable Navbar"): no topo ocupa a largura do container, sem fundo; ao rolar, encolhe para uma pílula flutuante com fundo translúcido, desfoque e sombra suave. No computador a pílula mostra só o logo, os links e o botão; no celular, logo, nome e menu. A altura externa é fixa, então o conteúdo não pula.
- Links do menu com um fundo que desliza até o link sob o mouse ou com foco.

### Removido

- Frase-manifesto com fotos (versão 0.9.0) e seus recortes redondos.

## [0.9.0] - 2026-11-09

Ideias adaptadas do site Hoboken Yogi.

### Adicionado

- Frase-manifesto entre Sobre e Atendimentos ("Ouvir com calma, explicar com clareza e cuidar de perto"), com três fotos redondas da Dra. Giulia no meio do texto. Palavras acendem e fotos crescem com a rolagem; rolar para cima desfaz.
- Fundo que muda de cor ao chegar no agendamento: a página passa para o bege enquanto o formulário ocupa a tela e volta ao claro ao sair. Sem JS, o agendamento continua com o bege fixo.
- Anel em volta do botão do WhatsApp que se completa conforme a página é rolada.
- `splitWords` em `utils/dom.js`, usado pela frase-manifesto e pelo fechamento.

## [0.8.1] - 2026-11-09

### Adicionado

- Mapa do Google Maps (Edifício Top Commerce) na seção do consultório, e o botão "Abrir no Google Maps" agora leva ao local.

### Removido

- Batida ("tum-tum") do retrato no fechamento.

## [0.8.0] - 2026-11-09

### Alterado

- Fechamento redesenhado em duas colunas: retrato de jaleco dentro de um arco, parado na tela (sticky) enquanto o texto sobe ao lado. No celular, uma coluna centralizada.
- Animação do fechamento ligada à rolagem: cada bloco entra conforme sobe na tela e some ao rolar para cima. A frase acende palavra por palavra (sem batida no texto); ao terminar, o retrato dá um "tum-tum".

### Removido

- Sequência por tempo do fechamento (frase nítida a cada batida e atrasos fixos) e o token `--color-ink-pending`.
- `img-dragiulia-7-retrato.webp` deixa de ser usado (pode apagar da pasta).

## [0.7.0] - 2026-11-09

### Adicionado

- Primeiras fotos da Dra. Giulia: retrato recortado no hero (a cabeça passa da borda do quadro bege), retrato no Sobre, foto da sala de atendimento na galeria e retrato redondo no fechamento.
- Fotos renomeadas para `img-dragiulia-1` a `img-dragiulia-8`, com versões WebP leves para o site (ver `assets/img/README.md`).

## [0.6.0] - 2026-11-03

### Adicionado

- "Como funciona": uma ilustração em traço para cada passo (WhatsApp, formato, consulta, recibo), desenhada pela rolagem. Contorno, detalhes, preenchimento, rabisco e brilhos entram nessa ordem, e voltar a rolagem desfaz o desenho. Com os passos lado a lado, os desenhos vêm em sequência junto com a linha que os liga; no celular, cada um se desenha ao passar pela tela. Sem JS ou com movimento reduzido, as ilustrações aparecem prontas.
- Cores das ilustrações em `tokens.css` (`--color-illus-*`).

- 2026-11-03

### Adicionado

- Menu em gaveta no celular e tablet (até 1040px), com fundo desfocado. Usa `<dialog>` nativo: prende o foco, fecha com Esc, ao tocar fora ou num link. O cabeçalho volta a ficar fixo no topo (antes, os links rolavam de lado).
- Sublinhado que cresce no hover e no foco em links de texto (rodapé e "Prefere só mandar uma mensagem?").

### Alterado

- Animações das partes práticas mais curtas (entradas em 0,45s, sem desfoque). O ritmo lento e o desfoque ficam só no hero e no fechamento, onde o tom é emocional.
- Sombras mais leves: contorno de meio pixel e sombra curta.
- Cantos assimétricos ("orgânicos") em foto do hero, foto da seção Sobre, citação, painel de formato, formulário e galeria. Cards com cantos menores.

### Não aplicado (avaliado)

- Barra fixa de ações no rodapé do celular: substituiria o botão do WhatsApp que pulsa no ritmo do coração, a assinatura do site.
- Lista "o que está incluso na consulta": depende do conteúdo da Dra. Giulia.
- Hero em foto de tela cheia, cards de atendimento com foto e cabeçalho transparente: aguardam as fotos.

## [0.4.0] - 2026-11-03

### Alterado

Melhorias inspiradas nas referências da Dra. Giulia (On, Loja Três, NovoCare):

- Interface mais neutra: neutros quase brancos e de croma muito baixo; a terracota fica só na ação principal. A seção de agendamento usa um bege claro, um tom acima das seções, para marcar a área de ação.
- Títulos com contraste de peso: parte em negrito e parte em traço fino (Inter 300).
- Avaliações com linha fina de progresso no lugar do contador "1/6" (texto continua anunciado a leitores de tela).
- Galeria do consultório editorial: fotos quase encostadas (4px), cantos retos por dentro.
- Botões mais leves: borda de 1,5px, peso 500, um pouco menores (mín. 46px de altura).

## [0.3.2] - 2026-11-03

### Alterado

- Paleta suavizada, mantendo o conceito bege/alaranjado: neutros mais quentes e bege (matiz 70°), terracota mais clara e menos saturada, texto em marrom em vez de quase preto.
- Seção de agendamento em pêssego claro (antes, terracota profunda) e rodapé em marrom quente (antes, quase preto). Menos saltos bruscos de contraste entre seções.
- Papéis renomeados para o que fazem: `--color-feature-*` (agendamento) e `--color-footer-*` / `--color-ink-on-footer-*` (rodapé). Classes `section--feature`, `link-on-feature`, `placeholder--footer`.

## [0.3.1] - 2026-11-03

### Alterado

- Cores reorganizadas em duas rampas OKLCH: uma neutra quente (matiz 80°, ancorada em pérola e bege rose) e uma de terracota (matiz 45°). Antes, os neutros misturavam tons quentes com o azul golfinho, e a página ficava acinzentada e sem unidade.
- Seção de agendamento em terracota profunda e rodapé em neutro quase preto (antes, azul acinzentado).
- Azul golfinho e verde claro saem dos papéis da interface: o verde fica como detalhe decorativo e o azul reservado para fotos/ilustrações.
- Vermelho de erro afastado da terracota (matiz 22° contra 45°).
- Hero com uma única ação preenchida ("Agendar presencial"); "Agendar online" passa a contornado.

## [0.3.0] - 2026-11-03

### Alterado

- Nova paleta da marca: terracota, azul golfinho, bege rose, pérola e verde claro (substitui a paleta marrom da versão 0.2.0). Tons derivados para texto, fundo e seções escuras, com contrastes medidos (WCAG 2.2 AA).
- Favicon provisório nas novas cores.

## [0.2.1] - 2026-11-03

### Corrigido

- A rolagem "travava" no fechamento antes do rodapé (seção presa na tela com 180vh). A seção agora rola normalmente e a sequência começa quando a frase entra na tela.

## [0.2.0] - 2026-11-03

### Alterado

- Cores da identidade visual da Dra. Giulia aplicadas em todo o site (paleta espresso, cacau, canela, caramelo e areia, fundo off-white). As primitivas ficam em `tokens.css` e os componentes usam só os papéis semânticos.
- Nenhuma cor fixa fora de `tokens.css`. Contrastes medidos para WCAG 2.2 AA.
- Favicon provisório nas cores da marca.

## [0.1.1] - 2026-11-02

### Corrigido

- Animações e formulário não funcionavam ao abrir o `index.html` direto (file://): o navegador bloqueia ES modules sem servidor. Os scripts agora são clássicos com `defer`, mantendo um arquivo por comportamento.

## [0.1.0] - 2026-11-02

### Adicionado

- Primeira versão navegável (wireframe) da landing page: 9 seções, cabeçalho e rodapé.
- Formulário de agendamento que monta a mensagem e abre o WhatsApp.
- Roteiro de movimento "ritmo de repouso", com suporte a movimento reduzido.
- Configuração de deploy para a Vercel, com indexação bloqueada no pré-lançamento.
