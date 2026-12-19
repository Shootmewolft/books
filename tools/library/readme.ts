#!/usr/bin/env bun

import { readFile, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

import { findBookDirectories } from './find-book-directories.ts';
import { TAXONOMY } from './taxonomy.ts';
import type { Book, Kind } from './types.ts';

const ROOT = process.cwd();
const LIBRARY = join(ROOT, 'library');
const GITHUB_USER = 'shootmewolft';
const REPO = 'books';
const SITE_NAME = 'Library';

function repoLink(directory: string): string {
  return relative(ROOT, directory).split('/').map(encodeURIComponent).join('/');
}

function formatAuthors(authors: string[]): string {
  if (!authors || authors.length === 0) return '—';
  if (authors.length <= 2) return authors.join(' & ');
  return `${authors[0]} et al.`;
}

function bookRow(book: Book, directory: string): string {
  const link = repoLink(directory);
  const title = book.subtitle ? `${book.title}` : book.title;
  const edition = book.edition && book.edition > 1 ? ` *(${book.edition}e)*` : '';
  const badge = book.kind === 'book' ? '' : ` \`${book.kind}\``;
  const formats = [...new Set(book.files.map((file) => file.format))].sort().join(', ');
  const languages = [...new Set(book.files.map((file) => file.lang))].sort().join(', ');

  return `| [${title}](${link})${edition}${badge} | ${formatAuthors(book.authors)} | ${
    book.year ?? '—'
  } | ${formats} | ${languages} |`;
}

async function build(): Promise<string> {
  const directories = await findBookDirectories(LIBRARY);
  const books: Array<{ directory: string; data: Book }> = [];
  for (const directory of directories) {
    books.push({
      directory,
      data: JSON.parse(await readFile(join(directory, 'book.json'), 'utf8')) as Book,
    });
  }

  const totalFiles = books.reduce((sum, book) => sum + book.data.files.length, 0);
  const totalBytes = books.reduce(
    (sum, book) => sum + book.data.files.reduce((inner, file) => inner + file.bytes, 0),
    0,
  );
  const kinds: Record<Kind, number> = { book: 0, guide: 0, reference: 0 };
  for (const entry of books) kinds[entry.data.kind] += 1;

  const lines: string[] = [];

  lines.push('<div align="center">');
  lines.push('');
  lines.push(`# 📚 ${SITE_NAME}`);
  lines.push('');
  lines.push('**A curated collection of software engineering books, with a reader built in.**');
  lines.push('');
  lines.push(
    `\`${books.length} books\` · \`${totalFiles} files\` · \`${(totalBytes / 1024 ** 3).toFixed(
      2,
    )} GB\` · \`${TAXONOMY.length} categories\``,
  );
  lines.push('');
  lines.push(
    `[![Stars](https://img.shields.io/github/stars/${GITHUB_USER}/${REPO}?style=flat-square&label=stars&color=8b5cf6)](https://github.com/${GITHUB_USER}/${REPO}/stargazers)`,
  );
  lines.push(
    `[![Last commit](https://img.shields.io/github/last-commit/${GITHUB_USER}/${REPO}?style=flat-square&color=6366f1)](https://github.com/${GITHUB_USER}/${REPO}/commits)`,
  );
  lines.push(
    '[![License](https://img.shields.io/badge/code-MIT-blue?style=flat-square)](./LICENSE)',
  );
  lines.push('');
  lines.push(`Built by [**Shoot**](https://github.com/${GITHUB_USER})`);
  lines.push('');
  lines.push('</div>');
  lines.push('');
  lines.push('---');
  lines.push('');

  lines.push('## ⚖️ The books are not mine');
  lines.push('');
  lines.push('Every file under `library/` belongs to its authors and publishers. The MIT license');
  lines.push('covers the software in this repository — the reader, the tooling, the schemas — and');
  lines.push('nothing else. See [COPYRIGHT.md](./COPYRIGHT.md).');
  lines.push('');
  lines.push(
    '**If a book here is useful to you, buy it.** Removal requests from rights holders are',
  );
  lines.push('honoured immediately and without argument.');
  lines.push('');
  lines.push('---');
  lines.push('');

  lines.push('## How it is organised');
  lines.push('');
  lines.push('Every book is a directory holding its files and its metadata:');
  lines.push('');
  lines.push('```');
  lines.push('library/{category}/{subcategory}/{slug}/');
  lines.push('    book.json      metadata: title, authors, tags, files');
  lines.push('    cover.webp     extracted from page 1');
  lines.push('    en.pdf         one file per language and format');
  lines.push('    es.pdf         the same book in Spanish, when available');
  lines.push('```');
  lines.push('');
  lines.push(
    'A book lives in exactly one place. Everything cross-cutting is a **tag**, which is what',
  );
  lines.push(
    'the reader filters on — so a book that spans three topics stays findable without being',
  );
  lines.push('copied three times.');
  lines.push('');
  lines.push(
    `Content shapes: \`book\` (${kinds.book}) · \`guide\` (${kinds.guide}) · \`reference\` (${kinds.reference}).`,
  );
  lines.push('');
  lines.push('---');
  lines.push('');

  lines.push('## Catalogue');
  lines.push('');
  for (const category of TAXONOMY) {
    const inCategory = books.filter((book) => book.data.category === category.slug);
    if (inCategory.length === 0) continue;

    lines.push(`### ${category.label.en} <sup>${inCategory.length}</sup>`);
    lines.push('');
    lines.push(`*${category.summary.en}*`);
    lines.push('');

    for (const subcategory of category.subcategories) {
      const inSubcategory = inCategory
        .filter((book) => book.data.subcategory === subcategory.slug)
        .sort(
          (a, b) =>
            a.data.title.localeCompare(b.data.title) || a.directory.localeCompare(b.directory),
        );
      if (inSubcategory.length === 0) continue;

      lines.push(`<details>`);
      lines.push(
        `<summary><b>${subcategory.label.en}</b> — ${inSubcategory.length} title${
          inSubcategory.length === 1 ? '' : 's'
        }</summary>`,
      );
      lines.push('');
      lines.push('| Title | Author | Year | Formats | Languages |');
      lines.push('|---|---|:---:|:---:|:---:|');
      for (const book of inSubcategory) lines.push(bookRow(book.data, book.directory));
      lines.push('');
      lines.push('</details>');
      lines.push('');
    }
  }

  lines.push('---');
  lines.push('');
  lines.push('## Running the reader');
  lines.push('');
  lines.push('```bash');
  lines.push('bun install');
  lines.push('bun run dev');
  lines.push('```');
  lines.push('');
  lines.push('| Command | What it does |');
  lines.push('|---|---|');
  lines.push('| `bun run dev` | Start the reader in development |');
  lines.push('| `bun run build` | Production build |');
  lines.push('| `bun run lint` | Biome lint + format check |');
  lines.push('| `bun run library:validate` | Validate every book against the schema |');
  lines.push('| `bun run library:covers` | Extract missing covers from page 1 |');
  lines.push('| `bun run library:readme` | Regenerate this file |');
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## Contributing');
  lines.push('');
  lines.push(
    'Adding a book is welcome — read [CONTRIBUTING.md](./CONTRIBUTING.md) first. CI validates',
  );
  lines.push(
    'structure, rejects duplicates by hash, and enforces the naming rules, so a malformed',
  );
  lines.push('submission fails before review rather than after.');
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('<div align="center">');
  lines.push('');
  lines.push(
    '<sub>This file is generated by `bun run library:readme`. Do not edit it by hand.</sub>',
  );
  lines.push('');
  lines.push('</div>');
  lines.push('');

  return lines.join('\n');
}

async function main(): Promise<void> {
  const content = await build();
  const target = join(ROOT, 'README.md');

  if (process.argv.includes('--check')) {
    const current = await readFile(target, 'utf8').catch(() => '');
    if (current !== content) {
      console.error('README.md is stale. Run: bun run library:readme');
      process.exit(1);
    }
    console.info('README.md is up to date.');
    return;
  }

  await writeFile(target, content, 'utf8');
  console.info('Wrote README.md');
}

main().catch((cause: unknown) => {
  console.error(cause);
  process.exit(1);
});
