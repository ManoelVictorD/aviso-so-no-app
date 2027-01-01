# Especialistas: Aviso Só no App

Vereditos por departamento em 31/12/2026, amarrados ao HEAD publicado,
cada um com referência, decisão e evidência executável neste repositório.
Departamento sem superfície neste produto estático local recebe N/A com o
motivo nomeado, nunca silêncio.

- ESP-01 Produto PASSA: trabalho a fazer é decidir em um minuto se o aviso de incidente Pix é golpe, critério de aceite no exemplo dourado de `tests/antecipatorios.test.js` e dor registrada em `docs/PRODUTO.md`.
- ESP-02 Arquitetura PASSA: núcleo puro em `src/lib/regras.js` sem DOM nem relógio escondido, bordas em `src/main.js` e `src/ui.js`, limite provado pelos testes de unidade.
- ESP-03 UX e design PASSA: prevenção de erro antes da mensagem, microcopy em português revisada, estados carregando, vazio e erro em `tests/ui-estados.test.js`, alvos de 44px.
- ESP-04 Front-end PASSA: HTML semântico, zero innerHTML com dado da pessoa, manifesto PWA completo, fonte embutida com reserva métrica em `src/styles.css`.
- ESP-05 Back-end e API N/A: não há servidor, rota, banco nem conta neste produto, a superfície não existe.
- ESP-06 Dados e BI PASSA: dicionário em `docs/DICIONARIO-DE-DADOS.md`, fonte e data por regra em `src/lib/dados.js`, número não publicado nunca vira zero.
- ESP-07 Mobile e PWA PASSA: manifesto com ícones maskable, service worker só do casco em `public/sw.js`, selo, persistência e sync periódico testados em `tests/esp01-07-2026-12-24.test.js`.
- ESP-08 Desktop N/A: nenhum empacotamento Electron ou nativo, o produto é página web instalável.
- ESP-09 IoT e embarcado N/A: nenhum hardware, sensor ou firmware neste repositório.
- ESP-10 Cloud, DevOps e SRE PASSA: GitHub Pages com workflow próprio, uptime e frescor agendados em `.github/workflows/`, runbook em `docs/RUNBOOK.md`.
- ESP-11 Segurança ofensiva PASSA: entrada hostil, importação forjada e link com parâmetro testados como ataque em `tests/ui-estados.test.js` e `tests/static.test.js`, fuzz com seed fixo.
- ESP-12 Segurança defensiva e AppSec PASSA: CSP restritiva, frame-buster, canário A49, CodeQL, Semgrep, Gitleaks e TruffleHog no CI, actions com SHA pinado.
- ESP-13 Privacidade, LGPD e governança de IA Aplicada PASSA: sem coleta, sem telemetria, conferências só no aparelho, nunca pede CPF, senha ou cartão, privacidade em `PRIVACY.md`.
- ESP-14 QA todas as camadas PASSA: matriz em `docs/MATRIZ-TESTES.md`, coverage com threshold, mutação Stryker, axe, visual, console zero e antecipatórios metamórficos.
- ESP-15 Performance PASSA: orçamento medido e travado em `scripts/performance-budget.mjs`, CLS do estado inicial testado, fonte com reserva para não deslocar layout.
- ESP-16 Acessibilidade PASSA: axe sem violação crítica ou séria em 3 viewports, teclado e foco visível em `scripts/teclado-check.mjs`, forced-colors e movimento reduzido no CSS.
- ESP-17 Código limpo PASSA: lint real e format check reprovando de verdade em `scripts/lint-real.mjs`, typecheck, knip e nenhum monolito de UI.
- ESP-18 Documentação e DX PASSA: README com dor, fonte, validade e como rodar, `llms.txt`, docs de produto, arquitetura, design e operação nomeados.
- ESP-19 Release e supply chain PASSA: lockfile, Dependabot, SBOM, Scorecard, Socket, dependency review e `actions.lock` cobrindo os workflows.
- ESP-20 Observabilidade e incidente PASSA: uptime do Pages, frescor diário que reprova vencido, resposta a incidente em `docs/INCIDENT-RESPONSE.md` e runbook exercitável.
- ESP-21 Dados, ML e IA Aplicada N/A: nenhum modelo, dataset de treino ou inferência neste produto, as regras são determinísticas e citadas.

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
