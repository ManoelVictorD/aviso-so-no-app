// regras.js - regras de negócio puras do Aviso Só no App.
// Sem DOM, sem rede, sem relógio escondido: a data de referência entra
// como parâmetro é o mesmo caso sempre produz o mesmo veredito.

import { CAMPOS, OPCOES, REGRAS } from './dados.js';

export function formatarData(iso) {
  if (typeof iso !== 'string') return 'data não informada';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${m[3]}/${m[2]}/${m[1]}`;
}

export function validarEntrada(entrada) {
  const erros = [];
  if (!entrada || typeof entrada !== 'object' || Array.isArray(entrada)) {
    return ['Preencha o formulario para ver o resultado.'];
  }
  for (const campo of CAMPOS) {
    const valor = entrada[campo.id];
    if (campo.tipo === 'select') {
      if (!OPCOES[campo.id].includes(valor)) {
        if (campo.obrigatorio) erros.push(`Responda: ${campo.rotulo}`);
      }
    } else if (campo.tipo === 'numero') {
      const numero = Number(valor);
      if (valor === '' || valor == null || !Number.isFinite(numero) || numero < 0 || numero > 100000000) {
        if (campo.obrigatorio) erros.push(`Informe um número válido: ${campo.rotulo}`);
      }
    } else if (campo.tipo === 'checkbox') {
      if (typeof valor !== 'boolean' && campo.obrigatorio) erros.push(`Responda: ${campo.rotulo}`);
    }
  }
  return erros;
}

function sinal(nivel, titulo, detalhe, regra) {
  const fonte = REGRAS[regra];
  return { nivel, titulo, detalhe, regra, fonte: fonte.fonte, dataFonte: fonte.dataFonte };
}

function finalizar(veredito, rotulo, sinais, extra) {
  const contar = (nivel) => sinais.filter((s) => s.nivel === nivel).length;
  return {
    ok: true,
    veredito,
    rotulo,
    sinais,
    graves: contar('grave'),
    atencoes: contar('atencao'),
    impeditivos: contar('impeditivo'),
    cumpridos: contar('ok'),
    pontuacao: extra.pontuacao ?? null,
    listaConferencia: extra.listaConferencia,
    textoPronto: extra.textoPronto,
    roteiro: extra.roteiro,
    alertas: extra.alertas,
  };
}

export function avaliar(entrada, hojeISO) {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };
  void hojeISO;

  const sinais = [];
  const canalOficial = entrada.canal === 'app' || entrada.canal === 'internet-banking';
  const pedidoGrave = ['codigo', 'senha', 'transferir', 'instalar'].includes(entrada.pedido);
  if (canalOficial) sinais.push(sinal('ok', 'Canal oficial', 'O aviso chegou pelo aplicativo ou internet banking, que é o canal que o Banco Central declara para esse tipo de comunicação. Confira mesmo assim dentro do app aberto por você, sem usar link de mensagem.', 'canal-oficial'));
  else sinais.push(sinal('grave', 'Canal fora do oficial', 'Aviso de incidente com chaves Pix fora do aplicativo e do internet banking é o roteiro clássico do golpe: a instituição não avisa por SMS, mensageiro, e-mail ou ligação pedindo ação.', 'canal-oficial'));
  if (pedidoGrave) sinais.push(sinal('grave', 'Pedido que banco nenhum faz', 'Código, senha, transferência para conta de segurança e instalação de acesso remoto são pedidos de golpe. A exposição comunicada não envolveu senhas nem saldos, e nenhuma conferência legítima precisa disso.', 'sem-senha'));
  else if (entrada.pedido === 'abrir-link' || entrada.pedido === 'dados') sinais.push(sinal('atencao', 'Link e dado pessoal pedem pausa', 'Link em aviso de vazamento leva para página falsa com seus dados já preenchidos. Feche a mensagem e abra o aplicativo oficial por conta própria.', 'canal-oficial'));
  else sinais.push(sinal('ok', 'Nada foi pedido', 'Mensagem que só informa e não pede ação é menos perigosa, mas a conferência de verdade continua sendo dentro do aplicativo oficial.', 'canal-oficial'));
  if (entrada.urgencia === 'sim') sinais.push(sinal('atencao', 'Pressão com prazo é técnica de golpe', 'Ameaça de bloqueio e prazo curto servem para impedir a conferência calma. Incidente de verdade não expira em minutos.', 'setimo-caso'));
  sinais.push(sinal('atencao', 'O roteiro se repete a cada incidente', 'Este é o sétimo incidente com chaves Pix em 2026. A cada caso novo, o aviso falso volta com o nome da instituição da vez.', 'setimo-caso'));
  let veredito = 'conferir-no-app';
  let rotulo = 'CONFIRA DENTRO DO APP';
  if (!canalOficial && (pedidoGrave || entrada.pedido === 'abrir-link')) { veredito = 'golpe-provavel'; rotulo = 'GOLPE PROVÁVEL: NÃO TOQUE'; }
  else if (canalOficial && !pedidoGrave) { veredito = 'canal-oficial'; rotulo = 'CANAL OFICIAL, CONFIRA COM CALMA'; }
  const roteiro = [];
  if (entrada.situacao === 'transferi') roteiro.push('Ligue agora para o banco pelo número do cartão e peça o bloqueio é o registro da contestação da transferência, com protocolo.', 'Registre boletim de ocorrência e guarde prints da conversa, do comprovante e dos horários.');
  else if (entrada.situacao === 'informei' || entrada.situacao === 'instalei') roteiro.push('Troque a senha do banco em outro aparelho limpo, revogue sessões e desinstale o que foi instalado a pedido da mensagem.', 'Ligue para o banco pelo número do cartão, avise o que foi informado e peça monitoramento da conta com protocolo.');
  else if (entrada.situacao === 'cliquei') roteiro.push('Feche a página, não digite nada nela e confira a conta abrindo o aplicativo oficial por conta própria.', 'Se digitou qualquer dado na página, trate como informação entregue: troque a senha e avise o banco.');
  else roteiro.push('Não responda, não clique e não ligue para número da mensagem. Abra o aplicativo oficial por conta própria e procure o aviso lá dentro.', 'Se não houver aviso dentro do app, apague a mensagem e avise a família: o mesmo roteiro chega para todo mundo na semana do incidente.');
  roteiro.push('Guarde print da mensagem com número, data e hora. Ele prova o roteiro se precisar contestar qualquer movimentação.');
  return finalizar(veredito, rotulo, sinais, {
    listaConferencia: ['Aplicativo oficial aberto por você, sem link da mensagem', 'Print da mensagem com número, data e hora', 'Número do banco tirado do cartão, nunca da mensagem', 'Nenhum código, senha ou transferência informados'],
    textoPronto: `Recebi um aviso sobre incidente com chaves Pix fora do aplicativo${entrada.instituicao ? ` citando ${entrada.instituicao}` : ''} e quero confirmar pelo canal oficial se fui atingido. Não informei código nem senha. Podem verificar e me passar o número de protocolo deste atendimento, por favor?`,
    roteiro,
    alertas: ['Esta ferramenta nunca pede CPF, senha, código ou chave Pix, e não tem vínculo com banco, Banco Central ou governo.', 'Aviso oficial de incidente chega pelo aplicativo ou internet banking. Fora disso, trate como golpe até prova dentro do app.'],
  });

}
