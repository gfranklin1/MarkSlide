export const formatInline = (text: string): string => {
  if (!text) return text;

  let formatted = text;
  // Bold
  formatted = formatted.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  // Italic
  formatted = formatted.replace(/\*(.+?)\*/g, '<em>$1</em>');
  // Inline code
  formatted = formatted.replace(/`(.+?)`/g, '<code class="px-2 py-1 bg-gray-800 bg-opacity-50 rounded text-sm">$1</code>');

  return formatted;
};
