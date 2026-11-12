# Roteiro de movimento

**Assinatura:** ritmo de repouso. O movimento segue um coração calmo (60 bpm). A página começa serena e cresce até o pico, no fechamento. Cada seção se move de um jeito próprio (cenas separadas).

Frase do pico: _"No fim, a frase dela aparece no ritmo de um coração calmo."_

| Seção           | Sensação         | Movimento                                                                                                                                                                                                                                                                                                       | Onde está                        |
| --------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| Cabeçalho       | orientação       | Ao rolar, a barra encolhe para uma pílula flutuante com fundo translúcido e desfoque (mola sem quique, 0,6 s). Um fundo desliza até o link sob o mouse ou com foco                                                                                                                                              | `header.js`                      |
| Hero            | calma, acolhida  | Foto em tela cheia sobe com a página; título e ações sobem mais rápido, a direita um pouco mais, com leve atraso. Ponto verde do selo pulsando                                                                                                                                                                  | `scroll-scenes.js`, `motion.css` |
| Sobre           | confiança        | A frase é revelada por uma cortina lenta                                                                                                                                                                                                                                                                        | `[data-wipe]`                    |
| Faixa corrida   | ritmo            | Faixa terracota abaixo do hero andando em loop contínuo (45 s); pausa com o mouse em cima; parada com movimento reduzido                                                                                                                                                                                        | `.marquee`                       |
| Atendimentos    | clareza          | Os cards chegam da lateral, um por vez                                                                                                                                                                                                                                                                          | `.service-grid` (grupo)          |
| Como funciona   | controle         | Conversa de WhatsApp: o celular e a lista de passos ficam parados lado a lado; a cada trecho de rolagem um passo entra no seu lugar (empilhando) e as mensagens dele aparecem no celular. Rolar para cima desfaz                                                                                                | `chat-steps.js`                  |
| Avaliações      | pertencimento    | A faixa desliza da direita                                                                                                                                                                                                                                                                                      | `.reviews`                       |
| Agendamento     | facilidade       | Ao chegar, o fundo da página muda para o bege e volta ao sair. O card, depois cada pergunta, depois cada opção, entram em cascata. Depois a página para e quem responde é o formulário                                                                                                                          | `.booking`                       |
| Consultório     | orientação       | O mapa assenta (escala 1,05 → 1)                                                                                                                                                                                                                                                                                | `[data-settle]`                  |
| Dúvidas         | alívio           | Acordeão com mola: o item aberto se descola do bloco (respiro em cima e embaixo, cantos arredondados) e a resposta abre com um leve passar do ponto                                                                                                                                                             | `faq.js`, `.faq`                 |
| **Fechamento**  | **ser recebido** | Tudo ligado à rolagem, sem prender a tela: o retrato sobe de dentro de um arco que fica parado (sticky) enquanto o texto sobe ao lado. A frase, visível em cinza claro, acende palavra por palavra conforme a rolagem. Texto, assinatura e convite entram cada um ao subir na tela. Rolar para cima desfaz tudo | `closing.js`                     |
| Botão flutuante | presença         | Aparece após o hero e bate continuamente a 60 bpm (pausa com mouse ou foco). Um anel em volta se completa com o progresso da rolagem                                                                                                                                                                            | `fab.js`                         |

## Regras

- Animar só `transform`/`translate`/`scale`, `opacity`, `filter` e `clip-path`.
- Curva suave padrão: `--ease-soft` (`cubic-bezier(.22, 1, .36, 1)`).
- Partes práticas (serviços, formulário, galeria, FAQ): entradas curtas de 0,45 s, deslocamento de 8px, sem desfoque, 80 ms entre elementos.
- Hero: entrada lenta (0,8 s) com leve desfoque.
- Fechamento: ligado à rolagem (`--p` por bloco, `--w` por palavra), reversível.
- Valores ligados à rolagem (`--p`, `--w`, `--hero-progress`) são registrados com `@property` e têm transição curta (0,22 s, linear): o desenho desliza entre os saltos da rodinha do mouse em vez de pular.
- Scripts de rolagem leem o layout primeiro e escrevem depois, e só escrevem quando o valor muda.
- Menu em gaveta: desliza da borda em 300 ms; com movimento reduzido, só aparece.
- Links de texto: o sublinhado cresce da esquerda em 300 ms.
- Ilustrações dos passos: ligadas à rolagem, não ao tempo (`--p` de 0 a 1, definido em `scroll-scenes.js`). O traço usa `pathLength="100"` e `stroke-dashoffset`; a ordem é contorno → detalhes → preenchimento → rabisco → brilhos. Rolar para cima desfaz o desenho.
- Pressionar qualquer controle: escala 0,96 em 150 ms.
- Hover só em dispositivos com mouse (`@media (hover: hover)`).
- `prefers-reduced-motion: reduce`: apenas esmaecimentos, na mesma ordem.
