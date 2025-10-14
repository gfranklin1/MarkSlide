export const highlightCode = (code: string, lang: string): string => {
  const keywords: Record<string, RegExp> = {
    javascript: /\b(const|let|var|function|return|if|else|for|while|class|import|export|async|await|try|catch)\b/g,
    python: /\b(def|class|import|from|return|if|elif|else|for|while|try|except|async|await)\b/g,
    java: /\b(public|private|class|void|return|if|else|for|while|new|import|static)\b/g,
    css: /\b(color|background|margin|padding|display|flex|grid|font|border)\b/g,
  };

  const strings = /(["'`])(?:(?=(\\?))\2.)*?\1/g;
  const comments = /\/\/.+|\/\*[\s\S]*?\*\//g;
  const numbers = /\b\d+\.?\d*\b/g;

  let highlighted = code;
  highlighted = highlighted.replace(comments, '<span class="text-gray-500">$&</span>');
  highlighted = highlighted.replace(strings, '<span class="text-green-400">$&</span>');
  highlighted = highlighted.replace(numbers, '<span class="text-orange-400">$&</span>');

  if (keywords[lang]) {
    highlighted = highlighted.replace(keywords[lang], '<span class="text-purple-400">$&</span>');
  }

  return highlighted;
};
