import type { Block, Inline } from './data';

/** Text content of an inline run, used for headings and reading time. */
export function inlineText(content: Inline[]): string {
    return content.map((seg) => (typeof seg === 'string' ? seg : seg.text)).join('');
}

const slugify = (text: string) =>
    text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

/**
 * Stable ids for every h2 block, keyed by block index. Shared by the article
 * body and the "On this page" list so anchors always match.
 */
export function headingIds(blocks: Block[] | undefined): Map<number, string> {
    const ids = new Map<number, string>();
    if (!blocks) return ids;

    const used = new Set<string>();
    blocks.forEach((block, index) => {
        if (block.kind !== 'h') return;
        const base = slugify(inlineText(block.content)) || 'section';
        let id = base;
        let n = 2;
        while (used.has(id)) id = `${base}-${n++}`;
        used.add(id);
        ids.set(index, id);
    });
    return ids;
}

export function headingsOf(blocks: Block[] | undefined): { id: string; text: string }[] {
    const ids = headingIds(blocks);
    if (!blocks) return [];
    return blocks.flatMap((block, index) => {
        if (block.kind !== 'h') return [];
        return [{ id: ids.get(index) ?? 'section', text: inlineText(block.content) }];
    });
}

/** Rough word count across every text-bearing block. */
export function wordCount(article: { blocks?: Block[]; body?: string[] }): number {
    const text = article.blocks
        ? article.blocks
              .map((block) => {
                  if (block.kind === 'img') return block.alt;
                  if ('items' in block) return block.items.map((item) => inlineText(item)).join(' ');
                  return inlineText(block.content);
              })
              .join(' ')
        : (article.body ?? []).join(' ');
    return text.split(/\s+/).filter(Boolean).length;
}
