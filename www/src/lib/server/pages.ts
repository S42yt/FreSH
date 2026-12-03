import { execSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { posix } from 'node:path';
import GithubSlugger from 'github-slugger';
import { Marked, type Tokens } from 'marked';
import { createHighlighter } from 'shiki';

const highlighter = await createHighlighter({
  themes: ['github-light', 'github-dark'],
  langs: ['sh', 'powershell', 'awk', 'yaml', 'c']
});

function highlight(code: string, lang: string): string {
  const known = highlighter.getLoadedLanguages().includes(lang);
  return highlighter.codeToHtml(code, {
    lang: known ? lang : 'text',
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false
  });
}

const root = '..';
const blob = 'https://github.com/S42yt/FreSH/blob/master/';
const tree = 'https://github.com/S42yt/FreSH/tree/master/';
const raw = 'https://raw.githubusercontent.com/S42yt/FreSH/master/';

export type Page = { route: string; source: string; title: string; html: string };
export type Link = { title: string; route: string; date?: string };
export type Group = { title: string; links: Link[] };

const sources = execSync('git ls-files "*.md"', { cwd: root })
  .toString()
  .split('\n')
  .filter((file) => file && file !== 'README.md' && !file.startsWith('www/'));

export function routeOf(file: string): string {
  return (
    '/' +
    file
      .replace(/(^|\/)README\.md$/, '')
      .replace(/\.md$/, '')
      .toLowerCase()
      .replaceAll('_', '-')
  );
}

const routes = new Map(sources.map((file) => [routeOf(file), file]));

function rewrite(href: string, from: string, image: boolean): string {
  if (/^[a-z]+:/i.test(href) || href.startsWith('#') || href.startsWith('//')) {
    return href;
  }
  const [path, hash] = href.split('#');
  let target = posix.normalize(posix.join(posix.dirname(from), path)).replace(/\/$/, '');
  if (target === '.' || target === '') {
    target = 'README.md';
  }
  if (image) {
    return raw + target;
  }
  if (target === 'README.md') {
    return '/' + (hash ? '#' + hash : '');
  }
  const local = posix.join(root, target);
  if (existsSync(local) && statSync(local).isDirectory() && sources.includes(target + '/README.md')) {
    target += '/README.md';
  }
  if (sources.includes(target)) {
    return routeOf(target) + (hash ? '#' + hash : '');
  }
  const kind = existsSync(local) && statSync(local).isDirectory() ? tree : blob;
  return kind + target + (hash ? '#' + hash : '');
}

function render(file: string): Page {
  const markdown = readFileSync(posix.join(root, file), 'utf8');
  const slugger = new GithubSlugger();
  let title = '';
  const marked = new Marked({
    gfm: true,
    walkTokens(token) {
      if (token.type === 'link' || token.type === 'image') {
        token.href = rewrite(token.href, file, token.type === 'image');
      }
    },
    renderer: {
      code({ text, lang }: Tokens.Code) {
        return highlight(text, (lang ?? '').split(/\s/)[0] || 'text');
      },
      heading({ tokens, depth, text }: Tokens.Heading) {
        const plain = text.replace(/`/g, '');
        if (depth === 1 && !title) {
          title = plain;
        }
        const id = slugger.slug(plain);
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
      }
    }
  });
  const html = marked.parse(markdown, { async: false });
  return { route: routeOf(file), source: file, title: title || file, html };
}

export function allRoutes(): string[] {
  return [...routes.keys()];
}

export function pageAt(route: string): Page | undefined {
  const file = routes.get(route);
  return file ? render(file) : undefined;
}

function titleOf(file: string): string {
  const match = readFileSync(posix.join(root, file), 'utf8').match(/^# (.+)$/m);
  return match ? match[1].replace(/`/g, '') : file;
}

function link(file: string, title = titleOf(file)): Link {
  const date = file.match(/(\d{4}-\d{2}-\d{2})-/)?.[1];
  return { title, route: routeOf(file), date };
}

export function navigation(): Group[] {
  const groups: Group[] = [];
  const index = readFileSync(posix.join(root, 'docs/README.md'), 'utf8');
  for (const section of index.split(/^## /m).slice(1)) {
    const [heading, ...body] = section.split('\n');
    const links = [...body.join('\n').matchAll(/^- \[([^\]]+)\]\(([^)]+)\)/gm)]
      .map(([, title, href]) => posix.normalize(posix.join('docs', href)))
      .filter((file) => sources.includes(file))
      .map((file) => link(file, titleOf(file)));
    if (links.length) {
      groups.push({ title: heading.trim(), links });
    }
  }
  const posts = sources.filter((file) => /^blog\/\d/.test(file)).sort().reverse();
  groups.push({ title: 'Blog', links: posts.map((file) => link(file)) });
  groups.push({
    title: 'Project',
    links: ['CONTRIBUTING.md', 'CODE_OF_CONDUCT.md', 'bucket/README.md', 'manifests/README.md']
      .filter((file) => sources.includes(file))
      .map((file) => link(file, file === 'CODE_OF_CONDUCT.md' ? 'Code of conduct' : titleOf(file)))
  });
  return groups;
}
