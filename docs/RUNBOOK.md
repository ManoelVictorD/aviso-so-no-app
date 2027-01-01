# Runbook de operação: Aviso Só no App

Produto estático e local que ajuda a reconhecer aviso falso de incidente
com chaves Pix. Não há servidor para reiniciar nem banco para restaurar:
operar aqui é publicar certo, vigiar frescor das regras do Banco Central
e responder rápido se a página sair do ar ou a regra vencer.

## Subida e publicação

1. Rode `npm ci --ignore-scripts` e depois `npm test` na raiz do repo.
2. Confira `npm run build` sem erro e o gate visual antes de publicar.
3. O push na main dispara o CI e o workflow de Pages; a subida só termina
   quando o site responde e o título confere como usuário, não só com
   status verde. Endereço público:
   https://manoelvictord.github.io/aviso-so-no-app/
4. Depois da subida, abra o exemplo pelo botão da página e confirme o
   veredito de golpe provável com fonte e data visíveis.

## Saúde e monitoramento

- Workflow de uptime vigia a página publicada e o `security.txt`.
- Workflow diário de frescor reprova quando a validade das regras passa
  de 31/03/2027 sem reconferência das fontes do Banco Central.
- Sinais de saúde: CI verde no HEAD, Pages respondendo, console
  silencioso no fluxo principal e axe sem violação crítica ou séria.
- Métrica que importa: nenhuma regra vencida exibida como atual e nenhum
  veredito sem fonte nomeada e data de conferência.

## Diagnóstico de incidente e falha

- Página fora do ar: leia o job de Pages que falhou, corrija a causa e
  nunca enfraqueça gate para destravar publicação.
- Frescor vencido: reconferir a nota oficial do incidente, atualizar
  `src/lib/dados.js`, os testes e o CHANGELOG na mesma passada.
- Veredito errado relatado: reproduza com o exemplo determinístico de
  `tests/antecipatorios.test.js` antes de mexer em `src/lib/regras.js`.
- Alerta de dependência: leia o alerta, corrija a versão no lockfile e
  rode a suíte inteira, sem dispensar achado sem correção real.
- Sintoma de cópia indevida: o canário A49 dispara alerta ao mantenedor;
  trate como incidente de procedência e preserve o registro.

## Rollback para a versão anterior

Rollback é republicar o commit anterior conhecido bom pela API do GitHub,
sem reescrever histórico e sem apagar o commit defeituoso do registro.
Depois do rollback, repita a conferência de saúde: página no ar, exemplo
com veredito certo, frescor válido e CI verde no novo HEAD. Se a causa foi
regra ou fonte, a correção volta como commit novo com teste de regressão.

## Escalação, contatos e responsáveis

- Mantenedor e responsável único: Manoel Victor Duarte, pelo repositório
  público e pelo canal privado de relato de vulnerabilidade do GitHub.
- Relato de segurança: use o Private Vulnerability Reporting do repo,
  nunca issue pública com dado de pessoa atingida pelo golpe.
- Quem chamar primeiro: o mantenedor, com print da página, horário,
  navegador e o passo exato que produziu o sintoma.
- Prazo de resposta: incidente de regra vencida ou página fora do ar tem
  prioridade sobre qualquer melhoria, porque a ferramenta existe para a
  semana do incidente, quando o aviso falso circula.
