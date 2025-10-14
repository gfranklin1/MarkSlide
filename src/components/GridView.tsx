import React from 'react';
import { Slide } from '../utils/markdownParser';
import { Theme } from '../config/themes';
import { SlideRenderer } from './SlideRenderer';

interface GridViewProps {
  slides: Slide[];
  currentSlide: number;
  setCurrentSlide: (slide: number) => void;
  theme: Theme;
  onExit: () => void;
}

export const GridView: React.FC<GridViewProps> = ({
  slides,
  currentSlide,
  setCurrentSlide,
  theme,
  onExit
}) => {
  return (
    <div className={`w-screen h-screen ${theme.bg} ${theme.text} overflow-auto p-8`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">All Slides ({slides.length})</h2>
          <button
            onClick={onExit}
            className={`px-4 py-2 ${theme.accent} border ${theme.border} rounded hover:bg-opacity-10`}
          >
            Back to Editor
          </button>
        </div>
        <div className="grid grid-cols-3 gap-6">
          {slides.map((slide, idx) => (
            <div
              key={idx}
              onClick={() => {
                setCurrentSlide(idx);
                onExit();
              }}
              className={`cursor-pointer border-2 ${
                currentSlide === idx
                  ? theme.accent.replace('text-', 'border-')
                  : theme.border
              } rounded-lg overflow-hidden hover:scale-105 transition-transform`}
            >
              <div className="aspect-video bg-gray-900 relative">
                <div className="absolute inset-0 transform scale-50 origin-top-left">
                  <SlideRenderer slide={slide} theme={theme} fontSize="small" />
                </div>
              </div>
              <div className={`p-3 ${theme.bg} border-t ${theme.border}`}>
                <span className={theme.secondary}>Slide {idx + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
