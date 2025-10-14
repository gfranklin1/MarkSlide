import React, { useState, useEffect, useRef } from 'react';
import { themes } from './config/themes';
import { defaultMarkdown } from './constants/defaultMarkdown';
import { parseMarkdown, Slide } from './utils/markdownParser';
import { exportHTML, exportMarkdown, copyMarkdown, exportPDF } from './utils/exportUtils';
import { EditorView } from './components/EditorView';
import { PresentationMode } from './components/PresentationMode';
import { GridView } from './components/GridView';

export default function MarkSlide() {
  const [markdown, setMarkdown] = useState(defaultMarkdown);
  const [slides, setSlides] = useState<Slide[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [theme, setTheme] = useState('dark');
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [presentMode, setPresentMode] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [gridView, setGridView] = useState(false);
  const [timer, setTimer] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);

  const parseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Parse markdown with debounce
  useEffect(() => {
    if (parseTimeoutRef.current) {
      clearTimeout(parseTimeoutRef.current);
    }

    parseTimeoutRef.current = setTimeout(() => {
      const parsed = parseMarkdown(markdown);
      setSlides(parsed);
    }, 300);

    return () => {
      if (parseTimeoutRef.current) {
        clearTimeout(parseTimeoutRef.current);
      }
    };
  }, [markdown]);

  // Timer for presentation mode
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerRunning) {
      interval = setInterval(() => {
        setTimer(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerRunning]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (presentMode) {
        switch (e.key) {
          case 'Escape':
            setPresentMode(false);
            setTimerRunning(false);
            break;
          case 'ArrowRight':
          case ' ':
            e.preventDefault();
            setCurrentSlide(s => Math.min(s + 1, slides.length - 1));
            break;
          case 'ArrowLeft':
          case 'Backspace':
            e.preventDefault();
            setCurrentSlide(s => Math.max(s - 1, 0));
            break;
          case 'Home':
            setCurrentSlide(0);
            break;
          case 'End':
            setCurrentSlide(slides.length - 1);
            break;
          case 'n':
          case 'N':
            setShowNotes(n => !n);
            break;
          case 't':
          case 'T':
            setTimerRunning(t => !t);
            break;
        }
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (showExportMenu && !(e.target as HTMLElement).closest('.export-menu-container')) {
        setShowExportMenu(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [presentMode, slides.length, showExportMenu]);

  const currentTheme = themes[theme];

  const handleExportHTML = () => {
    exportHTML(slides, markdown);
  };

  const handleExportMarkdown = () => {
    exportMarkdown(markdown);
  };

  const handleExportPDF = async () => {
    if (slides.length === 0) {
      alert('No slides to export');
      return;
    }

    try {
      // Create PDF with landscape orientation (16:9 aspect ratio)
      const jsPDF = (await import('jspdf')).default;
      const html2canvas = (await import('html2canvas')).default;

      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [1920, 1080],
        compress: true
      });

      // Show loading indicator
      const loadingDiv = document.createElement('div');
      loadingDiv.id = 'pdf-export-loading';
      loadingDiv.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
        background: rgba(0, 0, 0, 0.95); display: flex; flex-direction: column;
        align-items: center; justify-content: center; z-index: 10000;
        color: white; font-size: 24px;
      `;
      loadingDiv.innerHTML = `
        <div style="text-align: center;">
          <div style="font-size: 32px; margin-bottom: 20px;">Generating PDF...</div>
          <div id="pdf-progress" style="font-size: 18px; opacity: 0.7;">Processing slide 1 of ${slides.length}</div>
        </div>
      `;
      document.body.appendChild(loadingDiv);

      // Enter presentation mode temporarily and disable animations
      setPresentMode(true);
      await new Promise(resolve => setTimeout(resolve, 500));

      // Add class to disable animations during export
      document.body.classList.add('pdf-export-mode');
      await new Promise(resolve => setTimeout(resolve, 200));

      // Track if we've seen a chart yet (first chart needs more time)
      let firstChartSeen = false;

      // Capture each slide
      for (let i = 0; i < slides.length; i++) {
        setCurrentSlide(i);
        await new Promise(resolve => setTimeout(resolve, 600));

        const progressEl = document.getElementById('pdf-progress');
        if (progressEl) {
          progressEl.textContent = `Processing slide ${i + 1} of ${slides.length}`;
        }

        // Find the slide container using data attribute
        const slideContainer = document.querySelector('[data-slide-content="true"]') as HTMLElement;
        if (!slideContainer) {
          console.error('Slide container not found');
          continue;
        }

        console.log('Capturing slide', i + 1, 'dimensions:', slideContainer.offsetWidth, 'x', slideContainer.offsetHeight);

        // Wait for charts to render (no animations now)
        const svgElements = slideContainer.querySelectorAll('svg');
        if (svgElements.length > 0) {
          console.log('Found', svgElements.length, 'SVG charts on slide', i + 1);

          // Wait longer for first chart to initialize Recharts library
          if (!firstChartSeen) {
            console.log('First chart detected, waiting 1200ms for Recharts initialization');
            await new Promise(resolve => setTimeout(resolve, 1200));
            firstChartSeen = true;
          } else {
            await new Promise(resolve => setTimeout(resolve, 600));
          }

          // Ensure chart paths are rendered
          let attempts = 0;
          while (attempts < 10) {
            const paths = slideContainer.querySelectorAll('svg path, svg rect, svg line, svg circle');
            if (paths.length > 8) {
              console.log('Chart elements rendered:', paths.length);
              await new Promise(resolve => setTimeout(resolve, 100));
              break;
            }
            console.log('Attempt', attempts + 1, '- Chart elements:', paths.length, '- waiting...');
            await new Promise(resolve => setTimeout(resolve, 200));
            attempts++;
          }
        } else {
          await new Promise(resolve => setTimeout(resolve, 200));
        }

        const canvas = await html2canvas(slideContainer, {
          width: slideContainer.offsetWidth,
          height: slideContainer.offsetHeight,
          scale: 2,
          useCORS: true,
          allowTaint: true,
          logging: false,
          backgroundColor: '#111827',
          windowWidth: slideContainer.scrollWidth,
          windowHeight: slideContainer.scrollHeight,
          foreignObjectRendering: false,
          removeContainer: false
        });

        console.log('Canvas created:', canvas.width, 'x', canvas.height);

        const imgData = canvas.toDataURL('image/png', 1.0);

        if (i > 0) {
          pdf.addPage([1920, 1080], 'landscape');
        }
        pdf.addImage(imgData, 'PNG', 0, 0, 1920, 1080, undefined, 'FAST');
      }

      // Clean up
      document.body.classList.remove('pdf-export-mode');
      document.body.removeChild(loadingDiv);
      setPresentMode(false);
      setCurrentSlide(0);

      // Save the PDF
      pdf.save('markslide-presentation.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
      document.body.classList.remove('pdf-export-mode');
      setPresentMode(false);
      const loadingDiv = document.getElementById('pdf-export-loading');
      if (loadingDiv) {
        document.body.removeChild(loadingDiv);
      }
    }
  };

  const handleCopyMarkdown = () => {
    copyMarkdown(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePresent = () => {
    setPresentMode(true);
    setTimer(0);
    setTimerRunning(true);
  };

  if (presentMode) {
    return (
      <PresentationMode
        slides={slides}
        currentSlide={currentSlide}
        setCurrentSlide={setCurrentSlide}
        theme={currentTheme}
        fontSize={fontSize}
        timer={timer}
        timerRunning={timerRunning}
        setTimerRunning={setTimerRunning}
        showNotes={showNotes}
        setShowNotes={setShowNotes}
        onExit={() => setPresentMode(false)}
      />
    );
  }

  if (gridView) {
    return (
      <GridView
        slides={slides}
        currentSlide={currentSlide}
        setCurrentSlide={setCurrentSlide}
        theme={currentTheme}
        onExit={() => setGridView(false)}
      />
    );
  }

  return (
    <EditorView
      markdown={markdown}
      setMarkdown={setMarkdown}
      slides={slides}
      currentSlide={currentSlide}
      setCurrentSlide={setCurrentSlide}
      theme={theme}
      setTheme={setTheme}
      currentTheme={currentTheme}
      fontSize={fontSize}
      setFontSize={setFontSize}
      onPresent={handlePresent}
      onGridView={() => setGridView(true)}
      onExportHTML={handleExportHTML}
      onExportMarkdown={handleExportMarkdown}
      onExportPDF={handleExportPDF}
      onCopyMarkdown={handleCopyMarkdown}
      copied={copied}
      showExportMenu={showExportMenu}
      setShowExportMenu={setShowExportMenu}
    />
  );
}
