# Auditoria especializada: Aviso Só no App

Passada de correção de 31/12/2026 sobre o HEAD publicado, um auditor por
disciplina. Achado corrigível entra na mesma passada e é reverificado;
evidência executável mora em `tests/`, `scripts/` e nos workflows do CI.
A identidade é cartaz de agência em papel creme com faixa vermelha de
alerta e carimbo de conferência, direção própria deste produto.

- AUD-01 PASSA: design e personalidade conferidos na folha de contato das capturas desktop, tablet e mobile em `tests/visual/`, paleta própria sem cor de consultoria e motivo do carimbo bancário, sem gêmeo de layout entre os vizinhos do lote.
- AUD-02 PASSA: layout visual com screenshot nos 3 viewports olhado item a item na rubrica, zero overflow horizontal e nenhum corte no veredito, evidência nas baselines de `tests/visual/` e no gate `scripts/visual-regression.mjs`.
- AUD-03 PASSA: UX e navegação exercidas no percurso completo conferir, salvar, exportar e importar nos 3 viewports, com foco visível, alvos de toque de 44px e estados carregando, vazio e erro testados em `tests/ui-estados.test.js`.
- AUD-04 PASSA: acessibilidade e performance com axe sem violação crítica ou séria nos 3 viewports, contraste conferido nos tokens de `src/styles.css` e budget de performance medido em `scripts/performance-budget.mjs`.
- AUD-05 PASSA: front-end e código com console silencioso no fluxo principal, zero innerHTML com dado da pessoa, nenhum monolito de UI e dados extremos cobertos em `tests/static.test.js` e `tests/ui-estados.test.js`.
- AUD-06 N/A por superfície inexistente: não há back-end, API, banco nem servidor neste produto estático local, então não existe validação de servidor para auditar.
- AUD-07 N/A por superfície inexistente: sem integração front-back, contrato de API nem webhook, o fluxo inteiro roda no aparelho e é coberto de ponta a ponta pelos testes de UI.
- AUD-08 PASSA: arsenal aplicado com cadeia referência, decisão e evidência registrada em `docs/ESPECIALISTAS.md`, workbox para o PWA offline, playwright para o gate visual e fonttools para a reserva métrica da fonte.
- AUD-09 PASSA: cético independente tentou refutar cada veredito acima relendo o diff, os testes antecipatórios metamórficos e combinatoriais de `tests/antecipatorios.test.js` e as capturas, sem encontrar supressão nem evidência emprestada.
