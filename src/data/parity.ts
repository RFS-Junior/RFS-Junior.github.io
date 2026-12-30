// Verificação só de tipos (não vai para o site): `npm run check` falha se pt.ts e en.ts
// tiverem listas de tamanhos diferentes ou campos presentes em apenas um dos idiomas.
import type en from './en';
import type pt from './pt';

/** Campos que podem variar livremente entre os idiomas. */
type PerLanguage = 'stems' | 'titleLang';

/** Campos cujo valor precisa ser o mesmo nos dois idiomas. */
type SameValue = 'icon' | 'kind';

/** Estrutura do conteúdo, sem comparar os textos. */
type Shape<T> = T extends string
  ? string
  : T extends readonly unknown[]
    ? { [K in keyof T]: Shape<T[K]> }
    : T extends object
      ? { [K in keyof T as Exclude<K, PerLanguage>]: K extends SameValue ? T[K] : Shape<T[K]> }
      : T;

type AssertAssignable<A extends B, B> = A;

export type EnMatchesPt = AssertAssignable<Shape<typeof en>, Shape<typeof pt>>;
export type PtMatchesEn = AssertAssignable<Shape<typeof pt>, Shape<typeof en>>;
