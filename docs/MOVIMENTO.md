# Roteiro de movimento

**Assinatura:** ritmo de repouso. O movimento segue um coração calmo (60 bpm). A página começa serena e cresce até o pico, no fechamento. Cada seção se move de um jeito próprio (cenas separadas).

Frase do pico: _"No fim, a frase dela aparece no ritmo de um coração calmo."_

| Seção           | Sensação         | Movimento                                                                                                                                                                                                                                                                                | Onde está                        |
| --------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| Hero            | calma, acolhida  | Profundidade em camadas: fundo, retrato e card se movem em velocidades diferentes ao rolar                                                                                                                                                                                               | `scroll-scenes.js`, `motion.css` |
| Sobre           | confiança        | A frase é revelada por uma cortina lenta                                                                                                                                                                                                                                                 | `[data-wipe]`                    |
| Atendimentos    | clareza          | Os cards chegam da lateral, um por vez                                                                                                                                                                                                                                                   | `.service-grid` (grupo)          |
| Como funciona   | controle         | A linha liga os passos e se preenche com a rolagem. Os círculos acendem                                                                                                                                                                                                                  | `scroll-scenes.js`               |
| Avaliações      | pertencimento    | A faixa desliza da direita                                                                                                                                                                                                                                                               | `.reviews`                       |
| Agendamento     | facilidade       | O card, depois cada pergunta, depois cada opção, entram em cascata. Depois a página para e quem responde é o formulário                                                                                                                                                                  | `.booking`                       |
| Consultório     | orientação       | O mapa assenta (escala 1,05 → 1)                                                                                                                                                                                                                                                         | `[data-settle]`                  |
| Dúvidas         | alívio           | Só esmaecimento: o momento mais quieto antes do pico                                                                                                                                                                                                                                     | `.section--quiet`                |
| **Fechamento**  | **ser recebido** | A seção fica parada na tela (sticky, 180vh). O retrato bate a 60 bpm. A frase, já visível em cinza e desfocada, fica mais nítida a cada batida e acende duas palavras por batida. Depois entram o texto, a assinatura (escrita da esquerda para a direita), a linha, o convite e o botão | `closing.js`                     |
| Botão flutuante | presença         | Aparece após o hero e bate continuamente a 60 bpm (pausa com mouse ou foco)                                                                                                                                                                                                              | `fab.js`                         |

## Regras

- Animar só `transform`/`translate`/`scale`, `opacity`, `filter` e `clip-path`.
- Curva suave padrão: `--ease-soft` (`cubic-bezier(.22, 1, .36, 1)`). Entradas de 0,8–0,9 s, com 120 ms entre elementos.
- Pressionar qualquer controle: escala 0,96 em 150 ms.
- Hover só em dispositivos com mouse (`@media (hover: hover)`).
- `prefers-reduced-motion: reduce`: apenas esmaecimentos, na mesma ordem.
