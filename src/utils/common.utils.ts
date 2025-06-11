export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return function (...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }

    timeout = setTimeout(later, wait);
  };
}

/**
 * Formats long text into reasonably sized paragraphs
 * @param text The text to format
 * @param maxCharsPerParagraph Maximum characters per paragraph
 * @returns Array of paragraph strings
 */
export function formatLongText(
  text: string,
  maxCharsPerParagraph = 300
): string[] {
  if (!text || text.length <= maxCharsPerParagraph) return [text];

  // Try to split by sentences first
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
  if (sentences.length > 1) {
    const paragraphs: string[] = [];
    let currentParagraph = "";

    sentences.forEach((sentence) => {
      if ((currentParagraph + sentence).length > maxCharsPerParagraph) {
        paragraphs.push(currentParagraph.trim());
        currentParagraph = sentence;
      } else {
        currentParagraph += sentence;
      }
    });

    if (currentParagraph) paragraphs.push(currentParagraph.trim());
    return paragraphs;
  }

  // If can't split by sentences, split by character count
  const paragraphs: string[] = [];
  for (let i = 0; i < text.length; i += maxCharsPerParagraph) {
    // Try to break at a space if possible
    let endIndex = Math.min(i + maxCharsPerParagraph, text.length);
    if (endIndex < text.length) {
      const lastSpace = text.lastIndexOf(" ", endIndex);
      if (lastSpace > i) endIndex = lastSpace;
    }
    paragraphs.push(text.substring(i, endIndex).trim());
  }

  return paragraphs;
}

export function formatPrice(amount: number, currencyCode: string): string {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode.toUpperCase(),
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  return formatter.format(amount);
}
