import React from 'react';
import { Slide } from '../utils/markdownParser';
import { Theme } from '../config/themes';
import { highlightCode } from '../utils/highlightCode';
import { formatInline } from '../utils/formatInline';
import { ChartRenderer } from './ChartRenderer';

interface SlideRendererProps {
  slide: Slide;
  theme: Theme;
  fontSize: 'small' | 'medium' | 'large';
}

const fontSizes = {
  small: { h1: 'text-4xl', h2: 'text-3xl', h3: 'text-2xl', p: 'text-lg', code: 'text-sm' },
  medium: { h1: 'text-5xl', h2: 'text-4xl', h3: 'text-3xl', p: 'text-xl', code: 'text-base' },
  large: { h1: 'text-6xl', h2: 'text-5xl', h3: 'text-4xl', p: 'text-2xl', code: 'text-lg' }
};

export const SlideRenderer: React.FC<SlideRendererProps> = ({ slide, theme, fontSize }) => {
  const sizes = fontSizes[fontSize];

  return (
    <div className={`w-full h-full ${theme.slidesBg} ${theme.slidesText} p-12 overflow-auto flex flex-col justify-center`} data-slide-content="true">
      <div className="max-w-5xl mx-auto w-full space-y-6">
        {slide.elements.map((el, idx) => {
          switch (el.type) {
            case 'h1':
              return <h1 key={idx} className={`${sizes.h1} font-bold ${theme.slidesAccent} mb-4`} dangerouslySetInnerHTML={{ __html: formatInline(el.text || '') }} />;
            case 'h2':
              return <h2 key={idx} className={`${sizes.h2} font-semibold mb-3`} dangerouslySetInnerHTML={{ __html: formatInline(el.text || '') }} />;
            case 'h3':
              return <h3 key={idx} className={`${sizes.h3} font-semibold mb-2`} dangerouslySetInnerHTML={{ __html: formatInline(el.text || '') }} />;
            case 'p':
              return <p key={idx} className={`${sizes.p} leading-relaxed`} dangerouslySetInnerHTML={{ __html: formatInline(el.text || '') }} />;
            case 'ul':
              return (
                <ul key={idx} className={`${sizes.p} space-y-2 list-disc list-inside ml-4`}>
                  {el.items?.map((item, i) => (
                    <li key={i} dangerouslySetInnerHTML={{ __html: formatInline(item) }} />
                  ))}
                </ul>
              );
            case 'ol':
              return (
                <ol key={idx} className={`${sizes.p} space-y-2 list-decimal list-inside ml-4`}>
                  {el.items?.map((item, i) => (
                    <li key={i} dangerouslySetInnerHTML={{ __html: formatInline(item) }} />
                  ))}
                </ol>
              );
            case 'quote':
              return (
                <blockquote key={idx} className={`${sizes.p} border-l-4 ${theme.slidesAccent.replace('text-', 'border-')} pl-6 italic py-2`}>
                  {el.text?.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </blockquote>
              );
            case 'code':
              return (
                <div key={idx} className="relative">
                  <div className="absolute top-2 right-2 text-xs bg-gray-700 px-2 py-1 rounded">{el.lang}</div>
                  <pre className={`${sizes.code} bg-gray-900 p-6 rounded-lg overflow-x-auto`}>
                    <code dangerouslySetInnerHTML={{ __html: highlightCode(el.code || '', el.lang || '') }} />
                  </pre>
                </div>
              );
            case 'chart':
              return <ChartRenderer key={idx} data={el.data} />;
            case 'table':
              return (
                <table key={idx} className={`${sizes.p} w-full border-collapse`}>
                  <thead>
                    <tr className={theme.slidesAccent}>
                      {el.headers?.map((h, i) => (
                        <th key={i} className="border border-gray-600 px-4 py-2 text-left font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {el.rows?.map((row, i) => (
                      <tr key={i}>
                        {row.map((cell, j) => (
                          <td key={j} className="border border-gray-600 px-4 py-2">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              );
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
};
