import { Slide } from './markdownParser';
import { formatInline } from './formatInline';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const exportHTML = (slides: Slide[], markdown: string): void => {
  const themeCss = `
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      overflow: hidden;
    }
    .slide {
      width: 100vw;
      height: 100vh;
      display: none;
      padding: 3rem;
      box-sizing: border-box;
      overflow: auto;
    }
    .slide.active { display: flex; align-items: center; justify-content: center; }
    .slide-content { max-width: 1200px; width: 100%; }
    h1 { font-size: 3rem; margin-bottom: 1rem; font-weight: bold; }
    h2 { font-size: 2.5rem; margin-bottom: 0.75rem; font-weight: 600; }
    h3 { font-size: 2rem; margin-bottom: 0.5rem; font-weight: 600; }
    p, li { font-size: 1.5rem; line-height: 1.6; margin-bottom: 0.5rem; }
    code { background: rgba(0,0,0,0.1); padding: 0.25rem 0.5rem; border-radius: 0.25rem; }
    pre { background: #1e293b; color: #e2e8f0; padding: 1.5rem; border-radius: 0.5rem; overflow-x: auto; }
    pre code { background: none; padding: 0; }
    ul, ol { margin-left: 2rem; }
    li { margin-bottom: 0.5rem; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { border: 1px solid #ddd; padding: 0.75rem; text-align: left; }
    th { background: #f3f4f6; font-weight: 600; }
    blockquote { border-left: 4px solid #3b82f6; padding-left: 1.5rem; font-style: italic; margin: 1rem 0; }
    .chart-container { width: 100%; height: 400px; margin: 2rem 0; }
    .chart-title { font-size: 2rem; font-weight: 600; text-align: center; margin-bottom: 1rem; }
    .controls {
      position: fixed;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(0,0,0,0.7);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 2rem;
      display: flex;
      gap: 1rem;
      align-items: center;
    }
    button {
      background: rgba(255,255,255,0.2);
      border: none;
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 0.5rem;
      cursor: pointer;
      font-size: 1rem;
    }
    button:hover { background: rgba(255,255,255,0.3); }
    .dark { background: #111827; color: #f9fafb; }
    .dark h1, .dark h2 { color: #22d3ee; }
    .light { background: #ffffff; color: #111827; }
    .light h1, .light h2 { color: #2563eb; }
  `;

  let chartCounter = 0;
  const chartConfigs: any[] = [];

  const slideElements = slides.map((slide, idx) => {
    let content = '<div class="slide-content">';
    slide.elements.forEach(el => {
      switch (el.type) {
        case 'h1':
          content += `<h1>${formatInline(el.text || '')}</h1>`;
          break;
        case 'h2':
          content += `<h2>${formatInline(el.text || '')}</h2>`;
          break;
        case 'h3':
          content += `<h3>${formatInline(el.text || '')}</h3>`;
          break;
        case 'p':
          content += `<p>${formatInline(el.text || '')}</p>`;
          break;
        case 'ul':
          content += '<ul>' + (el.items?.map(item => `<li>${formatInline(item)}</li>`).join('') || '') + '</ul>';
          break;
        case 'ol':
          content += '<ol>' + (el.items?.map(item => `<li>${formatInline(item)}</li>`).join('') || '') + '</ol>';
          break;
        case 'quote':
          content += `<blockquote>${el.text?.split('\n').map(line => `<p>${line}</p>`).join('') || ''}</blockquote>`;
          break;
        case 'code':
          content += `<pre><code>${el.code || ''}</code></pre>`;
          break;
        case 'chart':
          const chartId = `chart-${chartCounter++}`;
          const chartData = el.data || {};
          content += `<div class="chart-container">`;
          if (chartData.title) {
            content += `<div class="chart-title">${chartData.title}</div>`;
          }
          content += `<canvas id="${chartId}"></canvas></div>`;
          chartConfigs.push({
            id: chartId,
            type: chartData.type || 'line',
            labels: chartData.labels || [],
            data: chartData.data || [],
            color: chartData.color || '#8b5cf6'
          });
          break;
        case 'table':
          content += '<table><thead><tr>' +
            (el.headers?.map(h => `<th>${h}</th>`).join('') || '') +
            '</tr></thead><tbody>' +
            (el.rows?.map(row => '<tr>' + row.map(cell => `<td>${cell}</td>`).join('') + '</tr>').join('') || '') +
            '</tbody></table>';
          break;
      }
    });
    content += '</div>';
    return `<div class="slide ${idx === 0 ? 'active' : ''}" data-slide="${idx}">${content}</div>`;
  }).join('\n');

  const chartInitScript = chartConfigs.map(config => {
    const datasets = config.type === 'line'
      ? `{
          label: 'Value',
          data: ${JSON.stringify(config.data)},
          borderColor: '${config.color}',
          backgroundColor: '${config.color}00',
          borderWidth: 3,
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBackgroundColor: '${config.color}',
          pointBorderColor: '#fff',
          pointBorderWidth: 2
        }`
      : config.type === 'bar'
      ? `{
          label: 'Value',
          data: ${JSON.stringify(config.data)},
          backgroundColor: '${config.color}',
          borderColor: '${config.color}',
          borderWidth: 0,
          borderRadius: 4,
          hoverBackgroundColor: '${config.color}dd'
        }`
      : `{
          label: 'Value',
          data: ${JSON.stringify(config.data)},
          backgroundColor: '${config.color}80',
          borderColor: '${config.color}',
          borderWidth: 2,
          fill: true,
          tension: 0.4,
          pointRadius: 3,
          pointHoverRadius: 5,
          pointBackgroundColor: '${config.color}',
          pointBorderColor: '#fff',
          pointBorderWidth: 2
        }`;

    return `
      new Chart(document.getElementById('${config.id}'), {
        type: '${config.type}',
        data: {
          labels: ${JSON.stringify(config.labels)},
          datasets: [${datasets}]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          animation: {
            duration: 750,
            easing: 'easeInOutQuart'
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              padding: 12,
              cornerRadius: 8,
              titleFont: { size: 14 },
              bodyFont: { size: 13 },
              displayColors: false
            }
          },
          scales: {
            x: {
              grid: {
                display: true,
                color: 'rgba(255, 255, 255, 0.1)',
                drawBorder: false
              },
              ticks: {
                color: 'rgba(255, 255, 255, 0.7)',
                font: { size: 12 }
              }
            },
            y: {
              beginAtZero: true,
              grid: {
                display: true,
                color: 'rgba(255, 255, 255, 0.1)',
                drawBorder: false
              },
              ticks: {
                color: 'rgba(255, 255, 255, 0.7)',
                font: { size: 12 }
              }
            }
          },
          interaction: {
            intersect: false,
            mode: 'index'
          }
        }
      });
    `;
  }).join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MarkSlide Presentation</title>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
  <style>${themeCss}</style>
</head>
<body class="dark">
  ${slideElements}

  <div class="controls">
    <button onclick="prevSlide()">← Previous</button>
    <span id="slideCounter">1 / ${slides.length}</span>
    <button onclick="nextSlide()">Next →</button>
  </div>

  <script>
    let currentSlide = 0;
    const totalSlides = ${slides.length};

    function showSlide(n) {
      const slides = document.querySelectorAll('.slide');
      slides.forEach(slide => slide.classList.remove('active'));
      currentSlide = Math.max(0, Math.min(n, totalSlides - 1));
      slides[currentSlide].classList.add('active');
      document.getElementById('slideCounter').textContent = (currentSlide + 1) + ' / ' + totalSlides;
    }

    function nextSlide() { showSlide(currentSlide + 1); }
    function prevSlide() { showSlide(currentSlide - 1); }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        showSlide(0);
      } else if (e.key === 'End') {
        showSlide(totalSlides - 1);
      }
    });

    // Initialize charts after page load
    window.addEventListener('load', () => {
      ${chartInitScript}
    });
  </script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'markslide-presentation.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const exportMarkdown = (markdown: string): void => {
  const blob = new Blob([markdown], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'markslide-presentation.md';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const copyMarkdown = (markdown: string): void => {
  navigator.clipboard.writeText(markdown);
};

export const exportPDF = async (): Promise<void> => {
  try {
    // Get the root element to capture
    const rootElement = document.getElementById('root');
    if (!rootElement) {
      alert('Unable to find presentation container');
      return;
    }

    // Find all slide content divs (they're inside the presentation view)
    const slideContainers = rootElement.querySelectorAll('[class*="slidesBg"]');
    if (slideContainers.length === 0) {
      alert('No slides found to export. Please ensure you are in presentation mode.');
      return;
    }

    // Create PDF with landscape orientation (16:9 aspect ratio)
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [1920, 1080], // 16:9 ratio
      compress: true
    });

    // Show a loading indicator
    const loadingDiv = document.createElement('div');
    loadingDiv.id = 'pdf-export-loading';
    loadingDiv.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0, 0, 0, 0.95);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      color: white;
      font-size: 24px;
    `;
    loadingDiv.innerHTML = `
      <div style="text-align: center;">
        <div style="font-size: 32px; margin-bottom: 20px;">Generating PDF...</div>
        <div id="pdf-progress" style="font-size: 18px; opacity: 0.7;">Processing slide 1 of ${slideContainers.length}</div>
        <div style="font-size: 14px; opacity: 0.5; margin-top: 10px;">Please wait...</div>
      </div>
    `;
    document.body.appendChild(loadingDiv);

    // Wait a bit for loading screen to show
    await new Promise(resolve => setTimeout(resolve, 100));

    // Process each slide
    for (let i = 0; i < slideContainers.length; i++) {
      const progressEl = document.getElementById('pdf-progress');
      if (progressEl) {
        progressEl.textContent = `Processing slide ${i + 1} of ${slideContainers.length}`;
      }

      const slideContainer = slideContainers[i] as HTMLElement;

      // Wait for any charts or images to render
      await new Promise(resolve => setTimeout(resolve, 300));

      // Capture the slide as canvas
      const canvas = await html2canvas(slideContainer, {
        width: slideContainer.offsetWidth,
        height: slideContainer.offsetHeight,
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#111827',
        windowWidth: 1920,
        windowHeight: 1080
      });

      // Convert canvas to image
      const imgData = canvas.toDataURL('image/jpeg', 0.95);

      // Add to PDF
      if (i > 0) {
        pdf.addPage([1920, 1080], 'landscape');
      }
      pdf.addImage(imgData, 'JPEG', 0, 0, 1920, 1080);
    }

    // Clean up
    document.body.removeChild(loadingDiv);

    // Save the PDF
    pdf.save('markslide-presentation.pdf');
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Failed to generate PDF. Please try again.');
    // Clean up loading indicator if it exists
    const loadingDiv = document.getElementById('pdf-export-loading');
    if (loadingDiv) {
      document.body.removeChild(loadingDiv);
    }
  }
};
