/**
 * Monta um caminho a partir da base do site.
 * Mantém os links certos mesmo se o site for publicado numa subpasta (opção `base` do Astro).
 */
export function withBase(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return `${base}/${path.replace(/^\/+/, '')}`;
}

/** Links externos e de e-mail ficam como estão; caminhos internos ganham a base. */
export function resolveHref(href: string): string {
  return /^(https?:|mailto:|#)/.test(href) ? href : withBase(href);
}
