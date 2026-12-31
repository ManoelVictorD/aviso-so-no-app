# Dicionario de dados: Aviso Só no App

| Campo | Tipo | Origem | Observacao |
|---|---|---|---|
| canal | select | formulario da pessoa | Por onde o aviso chegou? |
| pedido | select | formulario da pessoa | O que a mensagem pede? |
| instituicao | texto | formulario da pessoa | Instituição citada na mensagem |
| situação | select | formulario da pessoa | Você já fez alguma coisa? |
| urgencia | select | formulario da pessoa | A mensagem pressiona com prazo ou ameaça de bloqueio? |

| Saida | Tipo | Observacao |
|---|---|---|
| veredito | texto | identificador estável do resultado |
| rótulo | texto | veredito em linguagem comum |
| sinais | lista | nível, título, detalhe, fonte e data por regra |
| listaConferencia | lista | itens para conferir antes de agir |
| textoPronto | texto | mensagem pronta para copiar |
| roteiro | lista | passos em ordem |
| alertas | lista | limites honestos da ferramenta |

Dado salvo fica só no aparelho, em JSON exportavel pela propria pessoa.
