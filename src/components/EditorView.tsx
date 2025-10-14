import React from 'react';
import { Play, Download, Type, Grid3x3, Code2, ChevronLeft, ChevronRight, Copy, Check } from 'lucide-react';
import { Slide } from '../utils/markdownParser';
import { Theme, themes } from '../config/themes';
import { SlideRenderer } from './SlideRenderer';

interface EditorViewProps {
  markdown: string;
  setMarkdown: (markdown: string) => void;
  slides: Slide[];
  currentSlide: number;
  setCurrentSlide: (slide: number) => void;
  theme: string;
  setTheme: (theme: string) => void;
  currentTheme: Theme;
  fontSize: 'small' | 'medium' | 'large';
  setFontSize: (size: 'small' | 'medium' | 'large') => void;
  onPresent: () => void;
  onGridView: () => void;
  onExportHTML: () => void;
  onExportMarkdown: () => void;
  onExportPDF: () => void;
  onCopyMarkdown: () => void;
  copied: boolean;
  showExportMenu: boolean;
  setShowExportMenu: (show: boolean) => void;
}

export const EditorView: React.FC<EditorViewProps> = ({
  markdown,
  setMarkdown,
  slides,
  currentSlide,
  setCurrentSlide,
  theme,
  setTheme,
  currentTheme,
  fontSize,
  setFontSize,
  onPresent,
  onGridView,
  onExportHTML,
  onExportMarkdown,
  onExportPDF,
  onCopyMarkdown,
  copied,
  showExportMenu,
  setShowExportMenu
}) => {
  return (
    <div className={`w-screen h-screen flex flex-col ${currentTheme.bg} ${currentTheme.text}`}>
      {/* Top bar */}
      <div className={`flex items-center justify-between px-6 py-4 border-b ${currentTheme.border}`}>
        <div className="flex items-center gap-3">
          <Code2 className={currentTheme.accent} size={28} />
          <h1 className="text-2xl font-bold">MarkSlide</h1>
        </div>

        <div className="flex items-center gap-3">
          {/* Theme selector */}
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className={`px-3 py-2 ${currentTheme.codeBg} border ${currentTheme.border} rounded`}
          >
            {Object.keys(themes).map(t => (
              <option key={t} value={t}>{themes[t].name}</option>
            ))}
          </select>

          {/* Font size */}
          <div className={`flex items-center gap-2 border ${currentTheme.border} rounded`}>
            <button
              onClick={() => setFontSize('small')}
              className={`px-3 py-2 ${fontSize === 'small' ? currentTheme.accent : ''}`}
            >
              <Type size={16} />
            </button>
            <button
              onClick={() => setFontSize('medium')}
              className={`px-3 py-2 ${fontSize === 'medium' ? currentTheme.accent : ''}`}
            >
              <Type size={20} />
            </button>
            <button
              onClick={() => setFontSize('large')}
              className={`px-3 py-2 ${fontSize === 'large' ? currentTheme.accent : ''}`}
            >
              <Type size={24} />
            </button>
          </div>

          {/* Grid view */}
          <button
            onClick={onGridView}
            className={`px-3 py-2 border ${currentTheme.border} rounded hover:${currentTheme.accent}`}
          >
            <Grid3x3 size={20} />
          </button>

          {/* Export */}
          <div className="relative export-menu-container">
            <button
              onClick={() => setShowExportMenu(!showExportMenu)}
              className={`px-3 py-2 border ${currentTheme.border} rounded hover:${currentTheme.accent}`}
            >
              <Download size={20} />
            </button>
            {showExportMenu && (
              <div className={`absolute right-0 top-full mt-2 ${currentTheme.bg} border ${currentTheme.border} rounded shadow-lg z-10 min-w-48`}>
                <button
                  onClick={() => { onExportMarkdown(); setShowExportMenu(false); }}
                  className={`block w-full text-left px-4 py-2 hover:${currentTheme.codeBg} whitespace-nowrap`}
                >
                  Export Markdown
                </button>
                <button
                  onClick={() => { onExportHTML(); setShowExportMenu(false); }}
                  className={`block w-full text-left px-4 py-2 hover:${currentTheme.codeBg} whitespace-nowrap`}
                >
                  Export HTML
                </button>
                <button
                  onClick={() => { onExportPDF(); setShowExportMenu(false); }}
                  className={`block w-full text-left px-4 py-2 hover:${currentTheme.codeBg} whitespace-nowrap`}
                >
                  Export PDF
                </button>
                <button
                  onClick={() => { onCopyMarkdown(); setShowExportMenu(false); }}
                  className={`block w-full text-left px-4 py-2 hover:${currentTheme.codeBg} whitespace-nowrap`}
                >
                  {copied ? 'Copied!' : 'Copy to Clipboard'}
                </button>
              </div>
            )}
          </div>

          {/* Present button */}
          <button
            onClick={onPresent}
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center gap-2 font-semibold"
          >
            <Play size={20} />
            Present
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Editor */}
        <div className={`w-1/2 flex flex-col border-r ${currentTheme.border}`}>
          <div className={`px-4 py-2 border-b ${currentTheme.border} flex items-center justify-between`}>
            <span className={`text-sm ${currentTheme.secondary}`}>Markdown Editor</span>
            <span className={`text-sm ${currentTheme.secondary}`}>
              {markdown.split('---').length} slides • {markdown.length} characters
            </span>
          </div>
          <textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            className={`flex-1 p-6 ${currentTheme.bg} ${currentTheme.text} font-mono text-sm resize-none focus:outline-none`}
            placeholder="Start writing your presentation in markdown..."
            spellCheck={false}
          />
        </div>

        {/* Preview */}
        <div className={`w-1/2 flex flex-col`}>
          <div className={`px-4 py-2 border-b ${currentTheme.border} flex items-center justify-between`}>
            <span className={`text-sm ${currentTheme.secondary}`}>Live Preview</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
                disabled={currentSlide === 0}
                className={`p-1 ${currentSlide === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:' + currentTheme.accent}`}
              >
                <ChevronLeft size={20} />
              </button>
              <span className={`text-sm ${currentTheme.secondary}`}>
                {currentSlide + 1} / {slides.length}
              </span>
              <button
                onClick={() => setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))}
                disabled={currentSlide === slides.length - 1}
                className={`p-1 ${currentSlide === slides.length - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:' + currentTheme.accent}`}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            {slides.length > 0 && slides[currentSlide] ? (
              <SlideRenderer slide={slides[currentSlide]} theme={currentTheme} fontSize={fontSize} />
            ) : (
              <div className={`w-full h-full flex items-center justify-center ${currentTheme.secondary}`}>
                <p>Start typing to see your slides...</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom status bar */}
      <div className={`px-6 py-3 border-t ${currentTheme.border} flex items-center justify-between text-sm ${currentTheme.secondary}`}>
        <div className="flex items-center gap-6">
          <span>Theme: {currentTheme.name}</span>
          <span>Font: {fontSize.charAt(0).toUpperCase() + fontSize.slice(1)}</span>
        </div>
        <div className="flex items-center gap-2">
          <kbd className={`px-2 py-1 ${currentTheme.codeBg} rounded text-xs`}>---</kbd>
          <span>to separate slides</span>
        </div>
      </div>
    </div>
  );
};
