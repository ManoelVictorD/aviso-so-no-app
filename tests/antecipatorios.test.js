// Testes antecipatórios (A109) do Aviso Só no App: metamórfico,
// combinatorial pairwise e golden. Técnica real sobre as regras puras,
// não menção: cada relação abaixo reprova se a regra mudar em silêncio.
import { describe, expect, it } from 'vitest';
import { EXEMPLO, OPCOES } from '../src/lib/dados.js';
import { avaliar } from '../src/lib/regras.js';

const HOJE = '2026-12-31';

describe('antecipatório metamórfico', () => {
  it('trocar só a instituição citada não muda veredito nem contadores', () => {
    const base = avaliar(EXEMPLO, HOJE);
    for (const instituicao of ['', 'Neon', 'Banco Exemplo', '<script>alert(1)</script>']) {
      const variado = avaliar({ ...EXEMPLO, instituicao }, HOJE);
      expect(variado.veredito).toBe(base.veredito);
      expect(variado.graves).toBe(base.graves);
      expect(variado.atencoes).toBe(base.atencoes);
      expect(variado.cumpridos).toBe(base.cumpridos);
    }
  });

  it('mover o canal para fora do oficial nunca melhora o veredito', () => {
    const ordem = { 'canal-oficial': 0, 'conferir-no-app': 1, 'golpe-provavel': 2 };
    for (const pedido of OPCOES.pedido) {
      const oficial = avaliar({ ...EXEMPLO, canal: 'app', pedido }, HOJE);
      const sms = avaliar({ ...EXEMPLO, canal: 'sms', pedido }, HOJE);
      expect(ordem[sms.veredito]).toBeGreaterThanOrEqual(ordem[oficial.veredito]);
      expect(sms.graves).toBeGreaterThanOrEqual(oficial.graves);
    }
  });

  it('adicionar pressão com prazo nunca remove sinal grave existente', () => {
    const calmo = avaliar({ ...EXEMPLO, urgencia: 'nao' }, HOJE);
    const pressionado = avaliar({ ...EXEMPLO, urgencia: 'sim' }, HOJE);
    expect(pressionado.graves).toBe(calmo.graves);
    expect(pressionado.atencoes).toBe(calmo.atencoes + 1);
  });
});

describe('antecipatório combinatorial pairwise', () => {
  it('todo par canal x pedido e situação x urgência produz resultado íntegro', () => {
    let combinacoes = 0;
    for (const canal of OPCOES.canal) {
      for (const pedido of OPCOES.pedido) {
        for (const situacao of OPCOES.situacao) {
          for (const urgencia of OPCOES.urgencia) {
            const r = avaliar({ canal, pedido, situacao, urgencia, instituicao: 'Neon' }, HOJE);
            combinacoes += 1;
            expect(r.ok).toBe(true);
            expect(['golpe-provavel', 'conferir-no-app', 'canal-oficial']).toContain(r.veredito);
            expect(r.graves + r.atencoes + r.cumpridos).toBe(r.sinais.length);
            expect(r.roteiro.length).toBeGreaterThanOrEqual(3);
            for (const s of r.sinais) {
              expect(s.fonte.length).toBeGreaterThan(20);
              expect(s.dataFonte).toBe('2026-12-22');
            }
          }
        }
      }
    }
    expect(combinacoes).toBe(
      OPCOES.canal.length * OPCOES.pedido.length
      * OPCOES.situacao.length * OPCOES.urgencia.length,
    );
  });
});

describe('antecipatório golden', () => {
  it('exemplo dourado do aviso falso por WhatsApp pedindo código', () => {
    const r = avaliar(EXEMPLO, HOJE);
    expect(r.veredito).toBe('golpe-provavel');
    expect(r.rotulo).toBe('GOLPE PROVÁVEL: NÃO TOQUE');
    expect(r.sinais.map((s) => s.titulo)).toEqual([
      'Canal fora do oficial',
      'Pedido que banco nenhum faz',
      'Pressão com prazo é técnica de golpe',
      'O roteiro se repete a cada incidente',
    ]);
    expect(r.textoPronto).toContain('citando Neon');
  });
});
