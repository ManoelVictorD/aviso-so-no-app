// extra-ui.js - render da secao Explorar (sem innerHTML).
import { el } from './ui.js';
import { resumoExtra } from './lib/extra.js';

export function montarExtra(doc, container, callbacks = {}) {
  void callbacks;
  const resumo = resumoExtra();
  container.replaceChildren(el(doc, 'p', null,
    'Use o formulario acima para o seu caso e as fontes abaixo para conferir cada regra. O resultado traz lista de conferência, texto pronto e roteiro passo a passo.'));
  return resumo;
}
