import type { ChatAnswer, ChatKey } from '../data/types';

/** Ordem de desempate: em caso de empate, vence a primeira da lista. */
export const CHAT_ORDER: ChatKey[] = ['privacy', 'services', 'projects', 'publications', 'experience', 'languages', 'contact'];

/** Escolhe a resposta pronta cujos começos de palavra mais aparecem na pergunta. */
export function classify(text: string, answers: Record<ChatKey, ChatAnswer>): ChatKey | null {
  const words = String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  let best: ChatKey | null = null;
  let bestHits = 0;
  for (const key of CHAT_ORDER) {
    const stems = answers[key].stems;
    const hits = words.filter((w) => stems.some((s) => w.startsWith(s))).length;
    if (hits > bestHits) {
      best = key;
      bestHits = hits;
    }
  }
  return best;
}
