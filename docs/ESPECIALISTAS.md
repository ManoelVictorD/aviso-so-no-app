# Especialistas: Aviso Só no App

Passadas de especialistas aplicadas no nascimento, com evidência executavel:

- ESP-01 a ESP-07: selo de contagem, persistencia, sync periodico, camadas de cascata, foco e movimento reduzido, testados em `tests/esp01-07-2026-12-24.test.js` adaptado ao produto.
- ESP-16: teclado em uso, ordem de tabulacao e foco visível, `scripts/teclado-check.mjs`.
- ESP-17: lint real e format check reprovando de verdade.
- Qualidade A132: inventário de endpoints e contrato de dados em `tests/a132-qualidade.test.js`.
- Design A160: design-lint com ratchet de tokens.
- Segurança: CSP, sem innerHTML, entrada saneada, canario A49, secret scan e SAST no CI.
- Acessibilidade: axe em 3 viewports, alvos de 44px, contraste conferido.
- Dados: fonte e data por regra, frescor com validade, não publicado nunca zero.

## Arsenal aplicado (referência, decisão, evidência)

Ordem de Manoel em 31/12/2026: arsenal é para aplicar, não para colecionar.
Referências de ~/workspace/referencias-github-arsenal.md e da fila A108 da
varredura de 31/12/2026, com a decisão que cada uma sustentou neste produto.

- **GoogleChrome/workbox (arsenal, PWA/Web)**
  - Decisão: PWA offline de verdade: service worker próprio com cache do casco, sem depender de rede na hora do golpe.
  - Evidência: src/main.js registra ./sw.js; public/sw.js no build; teste estático em tests/static.test.js.
- **microsoft/playwright (arsenal, Testes)**
  - Decisão: Gate visual em navegador real nos 3 viewports, não só teste unitário.
  - Evidência: scripts/visual-regression.mjs, scripts/gate-visual.mjs e baselines em tests/visual/.
- **fonttools/fonttools (A108, varredura 31/12)**
  - Decisão: Fonte embutida com reserva métrica para não deslocar layout.
  - Evidência: src/styles.css com @font-face Liberation Sans, Reserva e Reserva Noto com ascent-override.
