import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

function renderInline(text) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="font-mono text-[12px] px-1.5 py-0.5 rounded bg-[#F3EEFF] dark:bg-white/10 text-[#6927FF] dark:text-[#C4B5FD]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#0B0F19] dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic opacity-90">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

function CodeBlock({ language, code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard unavailability
    }
  };

  return (
    <div className="my-2.5 rounded-xl overflow-hidden border border-[#EEF0F4] dark:border-white/10 bg-[#0D111C] text-[#E2E8F0]">
      <div className="flex items-center justify-between px-3 py-1.5 bg-white/[0.06] border-b border-white/10 text-[11px] font-mono text-[#94A3B8]">
        <span>{language || 'code'}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 hover:text-white transition-colors"
        >
          {copied ? <Check className="w-3 h-3 text-[#34D399]" /> : <Copy className="w-3 h-3" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="p-3 overflow-x-auto text-[12px] leading-relaxed font-mono">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function MarkdownRenderer({ content }) {
  if (!content) return null;

  const blocks = [];
  const lines = content.split('\n');
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim();
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      blocks.push({ type: 'code', lang, code: codeLines.join('\n') });
      i += 1;
      continue;
    }

    // Markdown table
    if (line.trim().startsWith('|') && lines[i + 1]?.trim().startsWith('|')) {
      const tableRows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i]
          .trim()
          .slice(1, -1)
          .split('|')
          .map((c) => c.trim());
        tableRows.push(cells);
        i += 1;
      }
      blocks.push({ type: 'table', rows: tableRows });
      continue;
    }

    // Headings
    if (line.startsWith('### ')) {
      blocks.push({ type: 'h3', text: line.slice(4) });
      i += 1;
      continue;
    }

    // List item
    if (line.trim().startsWith('- ') || line.trim().startsWith('• ')) {
      const items = [];
      while (i < lines.length && (lines[i].trim().startsWith('- ') || lines[i].trim().startsWith('• '))) {
        items.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push({ type: 'list', items });
      continue;
    }

    if (line.trim() !== '') {
      blocks.push({ type: 'p', text: line });
    }
    i += 1;
  }

  return (
    <div className="space-y-2 text-[13.5px] leading-[1.6] text-[#344054] dark:text-[#CBD5E1]">
      {blocks.map((block, idx) => {
        if (block.type === 'code') {
          return <CodeBlock key={idx} language={block.lang} code={block.code} />;
        }
        if (block.type === 'h3') {
          return (
            <h4 key={idx} className="text-[14px] font-bold text-[#0B0F19] dark:text-white pt-1">
              {renderInline(block.text)}
            </h4>
          );
        }
        if (block.type === 'list') {
          return (
            <ul key={idx} className="space-y-1 pl-4 list-disc marker:text-[#6927FF]">
              {block.items.map((item, j) => (
                <li key={j}>{renderInline(item)}</li>
              ))}
            </ul>
          );
        }
        if (block.type === 'table') {
          const [header, , ...body] = block.rows;
          return (
            <div key={idx} className="overflow-x-auto my-2 rounded-xl border border-[#EEF0F4] dark:border-white/10">
              <table className="w-full text-left text-[12px]">
                <thead className="bg-[#FAFAFC] dark:bg-white/[0.05] text-[#0B0F19] dark:text-white">
                  <tr>
                    {header?.map((cell, cIdx) => (
                      <th key={cIdx} className="px-3 py-2 font-semibold">
                        {renderInline(cell)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF0F4] dark:divide-white/[0.06]">
                  {body.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3 py-2">
                          {renderInline(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return <p key={idx}>{renderInline(block.text)}</p>;
      })}
    </div>
  );
}
