export interface Theme {
  name: string;
  bg: string;
  text: string;
  accent: string;
  secondary: string;
  codeBg: string;
  border: string;
  slidesBg: string;
  slidesText: string;
  slidesAccent: string;
  codeTheme: string;
}

export const themes: Record<string, Theme> = {
  dark: {
    name: 'Dark',
    bg: 'bg-gray-900',
    text: 'text-gray-100',
    accent: 'text-cyan-400',
    secondary: 'text-gray-400',
    codeBg: 'bg-gray-800',
    border: 'border-gray-700',
    slidesBg: 'bg-black',
    slidesText: 'text-white',
    slidesAccent: 'text-cyan-400',
    codeTheme: 'dark'
  },
  minimal: {
    name: 'Minimal',
    bg: 'bg-white',
    text: 'text-gray-900',
    accent: 'text-blue-600',
    secondary: 'text-gray-600',
    codeBg: 'bg-gray-50',
    border: 'border-gray-200',
    slidesBg: 'bg-white',
    slidesText: 'text-gray-900',
    slidesAccent: 'text-blue-600',
    codeTheme: 'light'
  },
  corporate: {
    name: 'Corporate',
    bg: 'bg-slate-50',
    text: 'text-slate-900',
    accent: 'text-blue-700',
    secondary: 'text-slate-600',
    codeBg: 'bg-slate-100',
    border: 'border-slate-300',
    slidesBg: 'bg-gradient-to-br from-slate-50 to-blue-50',
    slidesText: 'text-slate-900',
    slidesAccent: 'text-blue-700',
    codeTheme: 'corporate'
  },
  creative: {
    name: 'Creative',
    bg: 'bg-purple-50',
    text: 'text-purple-900',
    accent: 'text-pink-600',
    secondary: 'text-purple-600',
    codeBg: 'bg-purple-100',
    border: 'border-purple-200',
    slidesBg: 'bg-gradient-to-br from-purple-500 to-pink-500',
    slidesText: 'text-white',
    slidesAccent: 'text-yellow-300',
    codeTheme: 'creative'
  },
  code: {
    name: 'Code',
    bg: 'bg-slate-900',
    text: 'text-green-400',
    accent: 'text-emerald-400',
    secondary: 'text-slate-400',
    codeBg: 'bg-slate-800',
    border: 'border-slate-600',
    slidesBg: 'bg-slate-900',
    slidesText: 'text-green-400',
    slidesAccent: 'text-emerald-400',
    codeTheme: 'code'
  }
};
