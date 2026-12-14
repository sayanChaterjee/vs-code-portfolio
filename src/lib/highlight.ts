import type { Token, TokenKind } from '@/components/ui/TypedCode';

const KEYWORDS = new Set([
  'import',
  'type',
  'from',
  'const',
  'let',
  'export',
  'default',
  'return',
  'new',
  'true',
  'false',
]);

const PATTERN =
  /(\/\/.*$)|('(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d+(?:\.\d+)?\b|\bInfinity\b)|([A-Za-z_$][\w$]*)|([{}()[\];:,.=<>]+)|(\s+)|(.)/gu;

function classify(line: string): Token[] {
  const tokens: Token[] = [];
  let previousWord = '';
  for (const match of line.matchAll(PATTERN)) {
    const [text, comment, string, number, word, punct] = match;
    let kind: TokenKind = 'plain';
    if (comment) kind = 'comment';
    else if (string) kind = 'string';
    else if (number) kind = 'num';
    else if (punct) kind = 'punct';
    else if (word) {
      const rest = line.slice((match.index ?? 0) + word.length);
      if (KEYWORDS.has(word)) kind = 'keyword';
      else if (/^[A-Z]/.test(word)) kind = 'type';
      else if (rest.startsWith('(')) kind = 'fn';
      else if (previousWord === 'const' || previousWord === 'let' || /^\)/.test(rest)) kind = 'var';
      previousWord = word;
    }
    const last = tokens[tokens.length - 1];
    if (last && last[0] === kind) tokens[tokens.length - 1] = [kind, last[1] + text];
    else tokens.push([kind, text]);
  }
  return tokens;
}

export function highlight(source: string): Token[][] {
  return source
    .replace(/^\n|\n$/g, '')
    .split('\n')
    .map(classify);
}
