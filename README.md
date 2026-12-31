# Aviso Só no App

Verificação guiada e 100% local do aviso de incidente com chaves Pix: o Banco Central comunicou em 22/12/2026 a exposição de dados de 471.843 chaves da Neon é o aviso oficial só chega pelo aplicativo ou internet banking. Canal, pedido da mensagem e situação entram, sai o veredito com a regra citada é o roteiro seguro, sem pedir CPF, senha nem chave.

**Usar agora:** https://manoelvictord.github.io/aviso-so-no-app/

## A dor

Dados cadastrais expostos dão credibilidade ao falso atendente que pede código, senha ou transferência de segurança na semana do Natal.

O Banco Central comunicou em 22/12/2026 a exposição de dados cadastrais ligados a 471.843 chaves Pix da Neon Pagamentos entre 01/08 e 27/11/2026, sem senhas nem saldos, é o aviso a quem foi atingido chega só pelo aplicativo ou internet banking (Banco Central, nota de 22/12/2026, via Agência Brasil e TI Inside).

## Como funciona

1. Conte o caso no formulario. Tudo roda neste aparelho, sem cadastro e sem enviar dado para servidor.
2. O resultado sai regra por regra, cada uma com fonte nomeada e data de conferência.
3. Você recebe lista de conferência, texto pronto para usar e roteiro passo a passo.
4. Salve conferências neste aparelho, exporte e importe em JSON, imprima ou copie o resumo.
5. A secao Explorar aprofunda o tema do tipo Web/PWA com a lógica pura testada deste repositorio.

Nunca pede senha, CPF ou cartao. Ferramenta educativa, sem vínculo com órgão público ou empresa citada. A decisão final e sempre de quem responde pelo caso, com a fonte oficial conferida.

## Fontes e validade

Regras conferidas em 31/12/2026, válidas até 31/03/2027. O teste de frescor reprova depois dessa data até as fontes serem reconferidas. Número que a fonte não pública aparece como não publicado, nunca como zero inventado.

- Banco Central, nota de 22/12/2026 sobre o incidente da Neon: o aviso a quem foi atingido chega só pelo aplicativo ou internet banking da instituição; contato por mensagem, ligação, SMS ou e-mail não é o canal oficial (conferido em 2026-12-22).
- Banco Central, nota de 22/12/2026: a exposição envolveu dados cadastrais ligados a 471.843 chaves Pix, sem senhas nem saldos; nenhuma conferência legítima precisa da sua senha ou de código (conferido em 2026-12-22).
- Banco Central via Agência Brasil e TI Inside, 22/12/2026: é o sétimo incidente com chaves Pix em 2026 é o 27º desde 2020, por isso o roteiro do aviso falso se repete a cada caso novo (conferido em 2026-12-22).

## Rodar localmente

```bash
npm ci --ignore-scripts
npm run dev
npm test
npm run test:coverage
npm run build
```

Gates do nascimento: lint, design-lint, knip, links, typecheck, testes com coverage, fuzz, gate visual com console silencioso, axe, regressão visual em 3 viewports e orçamento de performance. Workflows de CI, Pages, frescor, secret scan, Scorecard, ZAP e canario rodam no GitHub Actions.

## Estrutura

- `src/lib/dados.js`: fatos, fontes, campos e validade.
- `src/lib/regras.js`: regras de negocio puras e deterministicas.
- `src/lib/extra.js`: lógica pura da secao Explorar.
- `src/ui.js` e `src/extra-ui.js`: DOM só com createElement e textContent, sem innerHTML.
- `src/lib/store.js`: conferências salvas só no aparelho.
- `tests/`: regras, store, validators, UI, estática, frescor, extra, especialistas e qualidade.
- `docs/`: produto, design, arquitetura, matriz de testes, ameacas e operação.

## Segurança e privacidade

- Sem rede com dado do usuário, sem telemetria, sem conta.
- CSP restritiva, frame-buster, service worker só do shell.
- Entrada hostil vira texto ou erro legível, nunca marcacao nem excecao.
- **Canary token (A49) plantado em 31/12/2026:** https://t1rulhli1zev45wftp602fd1w.canarytokens.com/ - tripwire de detecção de cópia indevida do repositorio. Não acesse: o acesso dispara alerta ao mantenedor, por desenho.

## Licença

MIT. Veja `LICENSE`.
