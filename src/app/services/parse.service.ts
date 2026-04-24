// parser.service.ts
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ParserService {
  parseToHtml(raw: string): string {
  const lines = raw.split('\n').map(l => l.trim()).filter(l => l.length > 0);

  let html = '';
  let listItems: string[] = [];

  // Helper: break long strings into chunks and insert <br>
  function breakLongLine(str: string, maxChars = 120): string {
    const regex = new RegExp(`(.{1,${maxChars}})(\\s+|$)`, 'g');
    return str.replace(regex, '$1<br>');
  }

  for (const line of lines) {
    // Convert markdown links [text](url) → <a href="url">text</a>
    let withLinks = line.replace(/\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

    // Convert bold markers **text** or *text* → <b>text</b>
    withLinks = withLinks
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/\*([^*]+)\*/g, '<b>$1</b>');

    // Apply breakline logic
    const withBreaks = breakLongLine(withLinks);

    if (/^\d+\./.test(line) || /^[-•*]/.test(line)) {
      // list item
      const cleaned = withBreaks.replace(/^\d+\.\s*/, '').replace(/^[-•*]\s*/, '');
      listItems.push(`<li>${cleaned}</li>`);
    } else {
      // treat as header/intro
      html += `<p>${withBreaks}</p>`;
    }
  }

  if (listItems.length > 0) {
    html += '<ul>' + listItems.join('') + '</ul>';
  }

  return html;
}
}