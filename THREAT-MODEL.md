# Modelo de ameacas: Aviso Só no App

## Ativos

- A confiança de quem usa a ferramenta para decidir sobre o proprio caso.
- As conferências salvas no aparelho da pessoa.
- A integridade das regras, fontes e datas exibidas.

## Superficie

Aplicação web estática (PWA) servida no GitHub Pages, sem backend, sem conta, sem coleta. Código-fonte aberto neste repositorio. Tipo do projeto: Web/PWA.

## Ameacas e controles

| Ameaca | Controle |
|---|---|
| Link forjado mudando veredito | URL aceita só `exemplo=1`; nenhum parametro muda regra ou resultado, com teste estatico |
| XSS por campo de texto ou importação | DOM só com createElement e textContent; sem innerHTML, com teste estatico e de UI hostil |
| Dado salvo vazando | localStorage só neste aparelho, sem rede, sem telemetria; exportação e ação explicita da pessoa |
| Regra vencida exibida como atual | Frescor com validade até 31/03/2027; teste e workflow diário reprovam vencido |
| Fonte inventada ou numero sem prova | Fonte nomeada e data em cada regra; não publicado nunca vira zero |
| Framing e clickjacking | Frame-buster em JS, porque o GitHub Pages não permite header de framing; CSP restritiva via meta |
| Supply chain de dependências | Lockfile versionado, Dependabot, auditoria no CI, actions com SHA pinado e actions.lock |
| Copia indevida do repositorio | Canario A49 plantado abaixo; acesso dispara alerta |
| Console vazando erro ou dado | Gate de console silencioso no fluxo principal |
| Acessibilidade quebrada | Axe sem violacao critica ou seria em 3 viewports, foco visível, alvos de toque de 44px |

## Catálogo de ameaças A57 a A64 aplicado a este produto

Cobertura declarada por catálogo e por superfície, sem declarar cobertura
absoluta. Superfície real: página estática local, sem conta, sem servidor,
sem coleta. Probabilidade baixa não exclui ameaça da matriz.

| Item | Leitura neste produto | Prevenção, detecção e evidência |
|---|---|---|
| A57 cobertura por catálogo | OWASP Top 10 e ASVS L1 para página estática; STRIDE sobre canal, formulário e arquivo importado | Tabela de ameaças acima, testes estáticos e de UI hostil em `tests/`, SAST e secret scan no CI |
| A58 ASVS por risco | L1 aplicável, pois não há login, pagamento nem dado em servidor; subir de nível se um dia houver conta | CSP restritiva, sem innerHTML, validação de entrada e de importação em `src/lib/validators.js` |
| A59 LLM, agente e MCP | N/A por superfície inexistente: o produto não chama modelo, não tem agente nem ferramenta MCP | Nenhuma chave de API no cliente; entrada da pessoa nunca vira instrução executável |
| A60 KEV cruzado com inventário | Dependências npm são a superfície de componente conhecido vulnerável | Lockfile versionado, Dependabot, auditoria de dependências e SBOM no CI; alerta novo corrige na mesma passada |
| A61 SLSA e proveniência | Release é o site estático publicado pelo workflow de Pages a partir da main | Actions com SHA pinado e `actions.lock`, Scorecard e atestação verificável no CI |
| A62 superfícies cloud, IoT, mobile e desktop | Só web e PWA instalável; sem nuvem própria, sem firmware, sem app nativo | Service worker só do casco, manifesto e ícones conferidos no gate visual |
| A63 humano e engenharia social | É o centro do produto: falso atendente usando dado exposto para pedir código | Veredito por canal e pedido, roteiro de callback pelo número do cartão, nunca pelo número da mensagem |
| A64 detecção e resposta exercitada | Incidente aqui é regra vencida, fonte errada ou página fora do ar | Frescor com validade até 31/03/2027, workflow diário, uptime e runbook em `docs/RUNBOOK.md` |

A matriz de testes por camada (A65) está em `docs/MATRIZ-TESTES.md`, com
evidência por camada e N/A nomeado por superfície inexistente.

## Fora de escopo declarado

- A ferramenta não decide pela instituicao, órgão ou profissional responsável pelo caso.
- Não substitui fonte oficial, parecer jurídico, atendimento de saúde ou orientacao contábil.
- Não coleta rosto, senha, CPF, cartao nem conversa.

## Canario

- **Canary token (A49) plantado em 31/12/2026:** https://t1rulhli1zev45wftp602fd1w.canarytokens.com/ - tripwire de detecção. Não acesse: o acesso dispara alerta ao mantenedor, por desenho.
