import { describe, expect, it } from 'vitest';
import { resumoExtra } from '../src/lib/extra.js';

describe('secao explorar', () => {
  it('resumo disponível', () => {
    expect(resumoExtra().titulo).toBe('Explorar');
  });
});
