# MarkSlide 🎨

A production-quality markdown presentation builder for developers and technical presenters. Create beautiful slides using simple markdown syntax with live preview and full-featured presentation mode.

![MarkSlide Demo](https://img.shields.io/badge/React-18.x-blue) ![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### 🖊️ Powerful Editor
- **Real-time Preview**: See your slides update as you type with debounced rendering (300ms)
- **Markdown Support**: Headers, lists, tables, blockquotes, code blocks, and inline formatting
- **Syntax Highlighting**: Beautiful code blocks for JavaScript, Python, Java, CSS, and more
- **Interactive Charts**: Line, bar, and area charts using Recharts
- **Speaker Notes**: Hidden notes for presenters using `<!-- NOTES: ... -->` syntax
- **Slide Delimiter**: Use `---` to separate slides

### 🎭 Professional Themes
- **Dark**: High-contrast black background with cyan accents
- **Minimal**: Clean white design with blue highlights
- **Corporate**: Professional blue-gray gradient
- **Creative**: Bold purple-pink gradient with modern typography
- **Code**: Terminal-inspired green-on-dark theme

### 🎬 Presentation Mode
- **Full-Screen Display**: Distraction-free presentation view
- **Keyboard Navigation**: Arrow keys, Space, Backspace, Home, End, ESC
- **Live Timer**: Track presentation time with play/pause (T key)
- **Speaker Notes**: Toggle notes display (N key)
- **Progress Indicator**: Current slide / total slides counter
- **Smooth Transitions**: Professional slide animations

### 📊 Rich Content Support
- **Code Blocks**: Syntax-highlighted code with language labels
- **Charts**: Define charts with simple syntax:
  ````markdown
  ```chart
  type: line
  data: [65, 78, 85, 92, 88]
  labels: [Mon, Tue, Wed, Thu, Fri]
  title: Daily Active Users
  color: #8b5cf6
  ```
  ````
- **Tables**: Markdown tables render beautifully
- **Math Support**: (Ready for LaTeX integration)
- **Images**: Embed images with proper sizing

### 💾 Export Options
- **Markdown**: Download your presentation as `.md` file
- **HTML**: Export standalone HTML file with embedded styling and interactive charts (Chart.js)
- **PDF**: High-quality PDF export with all content, charts, and styling preserved
- **Clipboard**: Copy markdown to clipboard instantly

### 🎯 Additional Features
- **Grid View**: See all slides as thumbnails
- **Font Sizing**: Small, medium, and large text options
- **Slide Counter**: Track your position in the deck
- **Character Count**: Monitor presentation length

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/gfranklin1/MarkSlide.git
cd MarkSlide
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

To create a production build:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

## 📖 Usage

### Creating Your First Presentation

1. **Write Markdown** in the left editor panel
2. **Preview Live** in the right panel
3. **Separate Slides** using `---`
4. **Click "Present"** for full-screen mode

### Example Presentation

````markdown
# Welcome to MarkSlide
## Beautiful Presentations in Markdown

---

# Features

- **Easy**: Just write markdown
- **Powerful**: Code, charts, diagrams
- **Beautiful**: Multiple professional themes

<!-- NOTES: Welcome the audience -->

---

# Code Example

```javascript
function fibonacci(n) {
  return n <= 1 ? n : fibonacci(n-1) + fibonacci(n-2);
}
```

---

# Chart Example

```chart
type: bar
data: [120, 190, 150, 220, 180]
labels: [Q1, Q2, Q3, Q4, Q5]
title: Quarterly Revenue ($K)
color: #3b82f6
```

---

# Thank You!
````

### Export Your Presentation

MarkSlide supports multiple export formats:

#### Markdown Export
- Downloads your presentation as a `.md` file
- Preserves all formatting and content
- Perfect for version control and sharing

#### HTML Export
- Creates a standalone HTML file
- Includes embedded CSS and Chart.js
- Interactive charts with animations
- Keyboard navigation built-in
- No external dependencies needed

#### PDF Export
- High-quality PDF with 1920x1080 resolution
- All slides captured with charts and formatting
- 2x scale for crisp output
- Progress indicator during generation
- Smart chart rendering (waits for animations to complete)

**To export:** Click the Download button in the toolbar and select your format.

### Keyboard Shortcuts

#### Editor Mode
- Standard text editing shortcuts (Cmd/Ctrl+C, Cmd/Ctrl+V, etc.)

#### Presentation Mode
- **Arrow Right / Space**: Next slide
- **Arrow Left / Backspace**: Previous slide
- **Home**: First slide
- **End**: Last slide
- **N**: Toggle speaker notes
- **T**: Toggle timer
- **ESC**: Exit presentation mode

## 🏗️ Technical Architecture

### Built With
- **React 18**: Component-based UI with TypeScript
- **Vite**: Fast build tool and development server
- **Recharts**: Interactive chart library for live preview
- **Chart.js**: Chart rendering in exported HTML
- **jsPDF**: PDF generation
- **html2canvas**: High-quality slide capture
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Beautiful icons

### Key Components
- **Markdown Parser**: Custom parser converting markdown to slide objects
- **Slide Renderer**: Renders each content type (headers, code, charts, tables)
- **Theme System**: 5 professional themes with consistent styling
- **Presentation Mode**: Full-screen view with keyboard controls
- **Export System**: Generate standalone HTML presentations

### Performance Optimizations
- Debounced parsing (300ms) for smooth typing
- Efficient re-rendering (only updates current slide)
- 60fps animations
- No browser storage dependencies (all state in memory)

## 📁 Project Structure

```
MarkSlide/
├── src/
│   ├── components/
│   │   ├── ChartRenderer.tsx      # Renders line, bar, and area charts
│   │   ├── EditorView.tsx         # Main editor interface with preview
│   │   ├── GridView.tsx           # Thumbnail overview of all slides
│   │   ├── PresentationMode.tsx   # Full-screen presentation view
│   │   └── SlideRenderer.tsx      # Renders individual slides
│   ├── config/
│   │   └── themes.ts              # Theme configurations
│   ├── constants/
│   │   └── defaultMarkdown.ts     # Default presentation content
│   ├── utils/
│   │   ├── exportUtils.ts         # HTML/Markdown export functions
│   │   ├── formatInline.ts        # Inline markdown formatting
│   │   ├── highlightCode.ts       # Syntax highlighting
│   │   └── markdownParser.ts      # Parse markdown to slide objects
│   ├── App.tsx                    # Main app component
│   ├── main.tsx                   # App entry point
│   └── index.css                  # Global styles
├── index.html                     # HTML template
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
├── vite.config.ts                 # Vite configuration
├── tailwind.config.js             # Tailwind CSS configuration
└── postcss.config.js              # PostCSS configuration
```

## 🎨 Customization

### Adding a New Theme

Edit the `themes` object in `src/config/themes.ts`:

```typescript
newTheme: {
  name: 'New Theme',
  bg: 'bg-custom-color',
  text: 'text-custom-color',
  accent: 'text-accent-color',
  secondary: 'text-secondary-color',
  codeBg: 'bg-code-bg',
  border: 'border-custom',
  slidesBg: 'bg-slides-bg',
  slidesText: 'text-slides-text',
  slidesAccent: 'text-slides-accent',
  codeTheme: 'custom'
}
```

### Adding Chart Types

Extend the `ChartRenderer` component in `src/components/ChartRenderer.tsx` to support additional Recharts components:

```typescript
case 'scatter':
  return <ScatterChart>...</ScatterChart>;
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Roadmap

- [x] ~~PDF export~~ ✅ Completed
- [x] ~~HTML export with charts~~ ✅ Completed
- [ ] Mermaid diagram support
- [ ] LaTeX math equation rendering
- [ ] Drag-to-reorder slides in grid view
- [ ] Collaborative editing
- [ ] Cloud storage integration
- [ ] Custom CSS per slide
- [ ] Presenter display (current + next slide + notes)
- [ ] Slide transitions (fade, slide, zoom)
- [ ] Image upload and management
- [ ] Video embedding support
- [ ] Custom themes creator
- [ ] Slide templates library

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by the need for developer-friendly presentation tools
- Built for technical presenters who prefer markdown
- Designed to be an alternative to PowerPoint for developers

## 📧 Contact

Garrett Franklin - gfrank13@umd.edu

---

**Made with ❤️ for developers who love markdown**
```
