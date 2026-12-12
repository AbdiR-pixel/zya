import { localExplanationProvider } from '@/features/study/explanation.provider';
import type { Card } from '@/types';

const card = (explanation?: string) => ({ id: 'a', explanation }) as Card;

describe('localExplanationProvider', () => {
  it('rend ce que l’utilisatrice a écrit', async () => {
    await expect(localExplanationProvider.explain(card(' Parce que. '))).resolves.toEqual({ text: 'Parce que.', source: 'user' });
  });

  it('n’invente rien sans explication', async () => {
    await expect(localExplanationProvider.explain(card())).resolves.toBeNull();
    await expect(localExplanationProvider.explain(card('  '))).resolves.toBeNull();
  });
});
