import React from 'react';
import { ChevronLeft, ChevronRight, Clock, FileText, X } from 'lucide-react';
import { Slide } from '../utils/markdownParser';
import { Theme } from '../config/themes';
import { SlideRenderer } from './SlideRenderer';

interface PresentationModeProps {
  slides: Slide[];
  currentSlide: number;
  setCurrentSlide: (slide: number) => void;
  theme: Theme;
  fontSize: 'small' | 'medium' | 'large';
  timer: number;
  timerRunning: boolean;
  setTimerRunning: (running: boolean) => void;
  showNotes: boolean;
  setShowNotes: (show: boolean) => void;
  onExit: () => void;
}

export const PresentationMode: React.FC<PresentationModeProps> = ({
  slides,
  currentSlide,
  setCurrentSlide,
  theme,
  fontSize,
  timer,
  timerRunning,
  setTimerRunning,
  showNotes,
  setShowNotes,
  onExit
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-screen h-screen bg-black overflow-hidden">
      <div className="w-full h-full relative">
        <SlideRenderer slide={slides[currentSlide]} theme={theme} fontSize={fontSize} />

        {/* Controls overlay */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center items-center gap-4 text-white">
          <button
            onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
            className="p-2 bg-gray-800 bg-opacity-50 rounded hover:bg-opacity-75"
          >
            <ChevronLeft size={24} />
          </button>
          <span className="bg-gray-800 bg-opacity-50 px-4 py-2 rounded">
            {currentSlide + 1} / {slides.length}
          </span>
          <button
            onClick={() => setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))}
            className="p-2 bg-gray-800 bg-opacity-50 rounded hover:bg-opacity-75"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Timer */}
        <div className="absolute top-8 right-8 flex items-center gap-3">
          <button
            onClick={() => setTimerRunning(!timerRunning)}
            className="p-2 bg-gray-800 bg-opacity-50 rounded hover:bg-opacity-75 text-white"
          >
            <Clock size={20} />
          </button>
          <span className="bg-gray-800 bg-opacity-50 px-4 py-2 rounded text-white font-mono">
            {formatTime(timer)}
          </span>
        </div>

        {/* Speaker notes */}
        {showNotes && slides[currentSlide]?.notes && (
          <div className="absolute bottom-24 left-8 right-8 bg-gray-900 bg-opacity-90 p-6 rounded-lg text-white max-w-2xl mx-auto">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-semibold flex items-center gap-2">
                <FileText size={16} /> Speaker Notes
              </h4>
              <button onClick={() => setShowNotes(false)}>
                <X size={16} />
              </button>
            </div>
            <p className="text-sm text-gray-300">{slides[currentSlide].notes}</p>
          </div>
        )}

        {/* Exit button */}
        <button
          onClick={onExit}
          className="absolute top-8 left-8 p-2 bg-red-600 bg-opacity-75 rounded hover:bg-opacity-100 text-white"
        >
          <X size={24} />
        </button>
      </div>
    </div>
  );
};
