declare module 'page-flip' {
  export interface PageFlipEvent {
    data: unknown;
    object: PageFlip;
  }

  export class PageFlip {
    constructor(parent: HTMLElement, settings?: Record<string, unknown>);

    on(event: string, callback: (event: PageFlipEvent) => void): PageFlip;
    off(event: string): void;

    loadFromImages(imagesHref: string[]): void;
    updateFromImages(imagesHref: string[]): void;
    loadFromHTML(items: NodeListOf<HTMLElement> | HTMLElement[]): void;
    updateFromHtml(items: NodeListOf<HTMLElement> | HTMLElement[]): void;

    update(): void;
    clear(): void;
    destroy(): void;

    flipNext(): void;
    flipPrev(): void;
    flip(page: number): void;
    turnToPage(page: number): void;
    turnToNextPage(): void;
    turnToPrevPage(): void;

    getPageCount(): number;
    getCurrentPageIndex(): number;
    getPage(pageIndex: number): unknown;
  }
}
