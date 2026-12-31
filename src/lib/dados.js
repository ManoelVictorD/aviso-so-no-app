// dados.js - fatos, fontes, campos e validade do Aviso Só no App.
// Cada regra carrega fonte e data. O campo validoAte é a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: aparece como não publicado ou não entra.

export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};

export const PRODUTO = {
  repo: 'aviso-so-no-app',
  nome: "Aviso Só no App",
  tipo: "Web/PWA",
};

export const REGRAS = {
  "canal-oficial": {
    "fonte": "Banco Central, nota de 22/12/2026 sobre o incidente da Neon: o aviso a quem foi atingido chega só pelo aplicativo ou internet banking da instituição; contato por mensagem, ligação, SMS ou e-mail não é o canal oficial",
    "dataFonte": "2026-12-22"
  },
  "sem-senha": {
    "fonte": "Banco Central, nota de 22/12/2026: a exposição envolveu dados cadastrais ligados a 471.843 chaves Pix, sem senhas nem saldos; nenhuma conferência legítima precisa da sua senha ou de código",
    "dataFonte": "2026-12-22"
  },
  "setimo-caso": {
    "fonte": "Banco Central via Agência Brasil e TI Inside, 22/12/2026: é o sétimo incidente com chaves Pix em 2026 é o 27º desde 2020, por isso o roteiro do aviso falso se repete a cada caso novo",
    "dataFonte": "2026-12-22"
  }
};

export const CAMPOS = [
  {
    "id": "canal",
    "rotulo": "Por onde o aviso chegou?",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "pedido",
    "rotulo": "O que a mensagem pede?",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "instituicao",
    "rotulo": "Instituição citada na mensagem",
    "tipo": "texto",
    "obrigatorio": false
  },
  {
    "id": "situacao",
    "rotulo": "Você já fez alguma coisa?",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "urgencia",
    "rotulo": "A mensagem pressiona com prazo ou ameaça de bloqueio?",
    "tipo": "select",
    "obrigatorio": true
  }
];

export const OPCOES = {
  "canal": [
    "app",
    "internet-banking",
    "sms",
    "whatsapp",
    "email",
    "ligacao",
    "rede-social"
  ],
  "pedido": [
    "nada",
    "abrir-link",
    "codigo",
    "senha",
    "transferir",
    "instalar",
    "dados"
  ],
  "situacao": [
    "nada",
    "cliquei",
    "informei",
    "transferi",
    "instalei"
  ],
  "urgencia": [
    "sim",
    "nao"
  ]
};

export const ROTULOS_OPCAO = {
  "canal": {
    "app": "Dentro do aplicativo do banco",
    "internet-banking": "Internet banking aberto por mim",
    "sms": "SMS",
    "whatsapp": "WhatsApp ou mensageiro",
    "email": "E-mail",
    "ligacao": "Ligação telefônica",
    "rede-social": "Rede social"
  },
  "pedido": {
    "nada": "Só informa, não pede nada",
    "abrir-link": "Abrir um link",
    "codigo": "Informar código recebido",
    "senha": "Informar senha",
    "transferir": "Transferir para conta de segurança",
    "instalar": "Instalar aplicativo ou acesso remoto",
    "dados": "Confirmar CPF ou dados da conta"
  },
  "situacao": {
    "nada": "Não toquei em nada",
    "cliquei": "Cliquei no link",
    "informei": "Informei código, senha ou dados",
    "transferi": "Transferi dinheiro",
    "instalei": "Instalei o que pediram"
  },
  "urgencia": {
    "sim": "Sim, pressiona",
    "nao": "Não pressiona"
  }
};

export const EXEMPLO = {
  "canal": "whatsapp",
  "pedido": "codigo",
  "instituicao": "Neon",
  "situacao": "nada",
  "urgencia": "sim"
};
