import html2pdf from 'html2pdf.js';
import type { PdfOptions } from '../types';

const PAPER_SIZES = {
  a4: [210, 297],
  letter: [215.9, 279.4],
  legal: [215.9, 355.6],
};

const FONT_SIZES = {
  small: '12px',
  medium: '14px',
  large: '16px',
};

export const pdfService = {
  async generatePdf(
    element: HTMLElement,
    filename: string,
    options: PdfOptions
  ): Promise<void> {
    const [width, height] = PAPER_SIZES[options.paperSize];
    const isLandscape = options.orientation === 'landscape';

    const clonedElement = element.cloneNode(true) as HTMLElement;
    clonedElement.style.fontSize = FONT_SIZES[options.fontSize];
    clonedElement.style.padding = '20px';
    clonedElement.style.background = 'white';
    clonedElement.style.color = 'black';

    const opt = {
      margin: [
        options.margins.top,
        options.margins.right,
        options.margins.bottom,
        options.margins.left,
      ] as [number, number, number, number],
      filename: `${filename}.pdf`,
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        letterRendering: true,
      },
      jsPDF: {
        unit: 'mm',
        format: (isLandscape ? [height, width] : [width, height]) as [number, number],
        orientation: options.orientation,
      },
    };

    await html2pdf().set(opt).from(clonedElement).save();
  },

  getDefaultOptions(): PdfOptions {
    return {
      paperSize: 'a4',
      orientation: 'portrait',
      margins: {
        top: 10,
        right: 10,
        bottom: 10,
        left: 10,
      },
      fontSize: 'medium',
    };
  },
};
