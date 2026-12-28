import * as pdfjsLib from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { PageFlip } from 'page-flip';
import 'page-flip/src/Style/stPageFlip.css';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

const PAGE_RENDER_SCALE = 2;
const MAX_CANVAS_DPR = 2;

export interface ResumePages {
  images: string[];
  pageWidth: number;
  pageHeight: number;
}

export const renderResumePages = async (blob: Blob): Promise<ResumePages> => {
  const pdf = await pdfjsLib
    .getDocument({ data: await blob.arrayBuffer() })
    .promise;

  try {
    const images: string[] = [];
    let pageWidth = 595.28;
    let pageHeight = 841.89;

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const baseViewport = page.getViewport({ scale: 1 });
      pageWidth = baseViewport.width;
      pageHeight = baseViewport.height;

      const viewport = page.getViewport({ scale: PAGE_RENDER_SCALE });
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);

      await page.render({
        canvas,
        viewport,
        background: '#ffffff',
      }).promise;

      images.push(canvas.toDataURL('image/jpeg', 0.92));
      page.cleanup();
    }

    return { images, pageWidth, pageHeight };
  } finally {
    await pdf.destroy();
  }
};

export interface ResumeFlipbook {
  loadPages(pages: ResumePages): Promise<void>;
  flipNext(): void;
  flipPrev(): void;
  turnToPage(index: number): void;
  getPageCount(): number;
  getCurrentPageIndex(): number;
  destroy(): void;
}

export const createResumeFlipbook = (host: HTMLElement): ResumeFlipbook => {
  let book: PageFlip | null = null;

  const applyCanvasDpr = (): void => {
    const canvas = host.querySelector<HTMLCanvasElement>('canvas.stf__canvas');
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, MAX_CANVAS_DPR);
    const width = Math.round(canvas.clientWidth * dpr);
    const height = Math.round(canvas.clientHeight * dpr);
    if (width <= 0 || height <= 0) return;

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    canvas.getContext('2d')?.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const onResize = (): void => {
    book?.update();
    applyCanvasDpr();
  };
  window.addEventListener('resize', onResize);

  return {
    loadPages(pages) {
      if (book) {
        book.updateFromImages(pages.images);
        return new Promise((resolve) => setTimeout(resolve, 120));
      }

      const page = document.createElement('div');
      page.className = 'flipbook-page';
      host.appendChild(page);

      book = new PageFlip(page, {
        size: 'stretch',
        width: pages.pageWidth,
        height: pages.pageHeight,
        minWidth: 460,
        maxWidth: 900,
        minHeight: 240,
        maxHeight: 1400,
        flippingTime: 900,
        usePortrait: true,
        autoSize: true,
        showCover: false,
        mobileScrollSupport: true,
        drawShadow: true,
        useMouseEvents: true,
        swipeDistance: 40,
        showPageCorners: true,
      });

      page.style.minWidth = '0';
      page.style.minHeight = '0';

      return new Promise((resolve) => {
        book?.on('init', () => {
          applyCanvasDpr();
          setTimeout(resolve, 120);
        });
        book?.loadFromImages(pages.images);
      });
    },

    flipNext() {
      book?.flipNext();
    },

    flipPrev() {
      book?.flipPrev();
    },

    turnToPage(index) {
      book?.turnToPage(index);
    },

    getPageCount() {
      return book?.getPageCount() ?? 0;
    },

    getCurrentPageIndex() {
      return book?.getCurrentPageIndex() ?? 0;
    },

    destroy() {
      window.removeEventListener('resize', onResize);
      book?.destroy();
      book = null;
    },
  };
};
