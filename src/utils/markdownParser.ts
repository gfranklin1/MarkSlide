export interface SlideElement {
  type: 'h1' | 'h2' | 'h3' | 'p' | 'ul' | 'ol' | 'quote' | 'code' | 'chart' | 'table';
  text?: string;
  items?: string[];
  lang?: string;
  code?: string;
  data?: any;
  headers?: string[];
  rows?: string[][];
}

export interface Slide {
  elements: SlideElement[];
  notes: string;
}

export const parseMarkdown = (markdown: string): Slide[] => {
  const slideTexts = markdown.split(/^---$/m);

  return slideTexts.map((slideText, idx) => {
    const lines = slideText.trim().split('\n');
    const elements: SlideElement[] = [];
    let i = 0;
    let notes = '';

    while (i < lines.length) {
      const line = lines[i];

      // Speaker notes
      if (line.includes('<!-- NOTES:')) {
        let noteText = line.replace('<!-- NOTES:', '').replace('-->', '').trim();
        i++;
        while (i < lines.length && !lines[i].includes('-->')) {
          noteText += '\n' + lines[i];
          i++;
        }
        if (i < lines.length) {
          noteText += '\n' + lines[i].replace('-->', '');
          i++;
        }
        notes = noteText.trim();
        continue;
      }

      // Code blocks
      if (line.startsWith('```')) {
        const lang = line.slice(3).trim();
        let code = '';
        i++;

        // Check for chart
        if (lang === 'chart') {
          while (i < lines.length && !lines[i].startsWith('```')) {
            code += lines[i] + '\n';
            i++;
          }
          const chartData: any = {};
          code.split('\n').forEach(l => {
            const [key, ...valueParts] = l.split(':');
            if (key && valueParts.length) {
              const value = valueParts.join(':').trim();
              if (key.trim() === 'data' || key.trim() === 'labels') {
                chartData[key.trim()] = value.replace(/[\[\]]/g, '').split(',').map(v => v.trim());
              } else {
                chartData[key.trim()] = value;
              }
            }
          });
          elements.push({ type: 'chart', data: chartData });
        } else {
          while (i < lines.length && !lines[i].startsWith('```')) {
            code += lines[i] + '\n';
            i++;
          }
          elements.push({ type: 'code', lang, code: code.trim() });
        }
        i++;
        continue;
      }

      // Headers
      if (line.startsWith('# ')) {
        elements.push({ type: 'h1', text: line.slice(2) });
      } else if (line.startsWith('## ')) {
        elements.push({ type: 'h2', text: line.slice(3) });
      } else if (line.startsWith('### ')) {
        elements.push({ type: 'h3', text: line.slice(4) });
      }
      // Blockquote
      else if (line.startsWith('>')) {
        let quote = line.slice(1).trim();
        i++;
        while (i < lines.length && lines[i].startsWith('>')) {
          quote += '\n' + lines[i].slice(1).trim();
          i++;
        }
        elements.push({ type: 'quote', text: quote });
        continue;
      }
      // Lists
      else if (line.match(/^[\-\*]\s/)) {
        const items = [];
        while (i < lines.length && lines[i].match(/^[\-\*]\s/)) {
          items.push(lines[i].slice(2));
          i++;
        }
        elements.push({ type: 'ul', items });
        continue;
      } else if (line.match(/^\d+\.\s/)) {
        const items = [];
        while (i < lines.length && lines[i].match(/^\d+\.\s/)) {
          items.push(lines[i].replace(/^\d+\.\s/, ''));
          i++;
        }
        elements.push({ type: 'ol', items });
        continue;
      }
      // Table
      else if (line.startsWith('|')) {
        const rows = [];
        while (i < lines.length && lines[i].startsWith('|')) {
          if (!lines[i].includes('---')) {
            rows.push(lines[i].split('|').map(c => c.trim()).filter(c => c));
          }
          i++;
        }
        if (rows.length > 0) {
          elements.push({ type: 'table', headers: rows[0], rows: rows.slice(1) });
        }
        continue;
      }
      // Regular text
      else if (line.trim()) {
        elements.push({ type: 'p', text: line });
      }

      i++;
    }

    return { elements, notes };
  });
};
