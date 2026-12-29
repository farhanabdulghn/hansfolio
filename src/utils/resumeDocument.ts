/**
 * resumeDocument.ts
 *
 * Scrollable document viewer for the resume page. Each PDF page is rendered
 * onto a <canvas> with a matching text layer overlay, so text selection and
 * keyboard search (Ctrl/Cmd + F via our custom UI) work natively.
 *
 * Usage:
 *   const viewer = createResumeDocumentViewer(containerEl);
 *   await viewer.load(blob);
 *   viewer.destroy();
 */

import * as pdfjsLib from 'pdfjs-dist';
import type { TextItem } from 'pdfjs-dist/types/src/display/api';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

const RENDER_SCALE = 1.5; // base render scale; actual scale factors in device dpr

// ─── Styles injected once ──────────────────────────────────────────────────

let stylesInjected = false;

const injectStyles = (): void => {
  if (stylesInjected) return;
  stylesInjected = true;

  const style = document.createElement('style');
  style.textContent = `
    .rdv-root {
      display: flex;
      flex-direction: column;
      position: absolute;
      inset: 0;
      overflow: hidden;
      background: #e2e8f0;
      font-family: Helvetica, Arial, sans-serif;
    }

    /* ── Search bar ── */
    .rdv-search-bar {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      background: #ffffff;
      border-bottom: 1px solid #cbd5e1;
      flex-shrink: 0;
      flex-wrap: wrap;
    }
    .rdv-search-bar input {
      flex: 1;
      min-width: 160px;
      max-width: 320px;
      font: inherit;
      font-size: 13px;
      padding: 6px 10px;
      border: 1px solid #cbd5e1;
      border-radius: 999px;
      outline: none;
      color: #0f172a;
      background: #f8fafc;
    }
    .rdv-search-bar input:focus {
      border-color: #f97316;
      background: #fff;
    }
    .rdv-search-btn {
      font: inherit;
      font-size: 12px;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid #cbd5e1;
      background: #fff;
      color: #0f172a;
      cursor: pointer;
      white-space: nowrap;
    }
    .rdv-search-btn:hover { border-color: #f97316; color: #ea580c; }
    .rdv-search-btn:disabled { opacity: 0.4; cursor: default; }
    .rdv-search-count {
      font-size: 12px;
      color: #64748b;
      white-space: nowrap;
      min-width: 48px;
    }
    .rdv-search-close {
      font: inherit;
      font-size: 15px;
      line-height: 1;
      padding: 4px 8px;
      border: none;
      background: none;
      cursor: pointer;
      color: #64748b;
    }
    .rdv-search-close:hover { color: #0f172a; }

    /* ── Page list ── */
    .rdv-pages {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }

    /* ── Individual page wrapper ── */
    .rdv-page {
      position: relative;
      background: #fff;
      box-shadow: 0 4px 16px rgba(15, 23, 42, 0.12);
      border-radius: 4px;
      overflow: hidden;
      line-height: 0; /* prevent gap under canvas */
      width: 100%;
      max-width: 860px;
      flex-shrink: 0;
    }
    .rdv-page canvas {
      display: block;
      width: 100%;
      height: auto;
    }

    /* ── Text layer (pdfjs) ── */
    .rdv-page .textLayer {
      position: absolute;
      inset: 0;
      overflow: hidden;
      opacity: 1;
      line-height: 1;
      /* Scale text layer to match canvas CSS size vs its natural pixel size */
      transform-origin: top left;
    }
    .rdv-page .textLayer span {
      color: transparent;
      position: absolute;
      white-space: pre;
      cursor: text;
      transform-origin: 0% 0%;
    }
    .rdv-page .textLayer ::selection {
      background: rgba(249, 115, 22, 0.35);
    }
    /* search highlights */
    .rdv-page .textLayer .rdv-highlight {
      background: rgba(253, 224, 71, 0.6);
      border-radius: 2px;
    }
    .rdv-page .textLayer .rdv-highlight.rdv-highlight-active {
      background: rgba(249, 115, 22, 0.55);
    }

    /* ── Loading placeholder ── */
    .rdv-page-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      color: #94a3b8;
      font-size: 13px;
      min-height: 300px;
    }
  `;
  document.head.appendChild(style);
};

// ─── Types ────────────────────────────────────────────────────────────────

export interface ResumeDocumentViewer {
  load(blob: Blob): Promise<void>;
  openSearch(): void;
  closeSearch(): void;
  destroy(): void;
}

// ─── Text search helpers ───────────────────────────────────────────────────

interface SearchState {
  query: string;
  /** [pageIndex, spanEl] tuples for each match */
  matches: Array<{ pageIndex: number; span: HTMLElement; text: string; charIndex: number; matchLen: number }>;
  current: number;
}

// ─── Main factory ─────────────────────────────────────────────────────────

export const createResumeDocumentViewer = (
  container: HTMLElement,
): ResumeDocumentViewer => {
  injectStyles();

  // Build DOM
  const root = document.createElement('div');
  root.className = 'rdv-root';

  // Search bar (hidden initially)
  const searchBar = document.createElement('div');
  searchBar.className = 'rdv-search-bar';
  searchBar.style.display = 'none';

  const searchInput = document.createElement('input');
  searchInput.type = 'text';
  searchInput.placeholder = 'Search in resume…';
  searchInput.setAttribute('aria-label', 'Search');

  const btnPrev = document.createElement('button');
  btnPrev.className = 'rdv-search-btn';
  btnPrev.textContent = '↑';
  btnPrev.title = 'Previous match';
  btnPrev.disabled = true;

  const btnNext = document.createElement('button');
  btnNext.className = 'rdv-search-btn';
  btnNext.textContent = '↓';
  btnNext.title = 'Next match';
  btnNext.disabled = true;

  const countEl = document.createElement('span');
  countEl.className = 'rdv-search-count';

  const btnClose = document.createElement('button');
  btnClose.className = 'rdv-search-close';
  btnClose.textContent = '✕';
  btnClose.title = 'Close search';

  searchBar.append(searchInput, btnPrev, btnNext, countEl, btnClose);

  // Pages scroll area
  const pagesEl = document.createElement('div');
  pagesEl.className = 'rdv-pages';

  root.append(searchBar, pagesEl);
  container.appendChild(root);

  // State
  let pdfDoc: pdfjsLib.PDFDocumentProxy | null = null;
  let destroyed = false;
  const pageWrappers: HTMLElement[] = [];
  // text content per page (for search)
  const pageTextItems: Array<Array<{ str: string; transform: number[] }>> = [];
  const pageTextLayers: Array<HTMLElement | null> = [];

  let search: SearchState = { query: '', matches: [], current: -1 };

  // ── Render a page ────────────────────────────────────────────────────────

  const renderPage = async (
    pdf: pdfjsLib.PDFDocumentProxy,
    pageNum: number,
    wrapper: HTMLElement,
  ): Promise<void> => {
    const page = await pdf.getPage(pageNum);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const baseViewport = page.getViewport({ scale: RENDER_SCALE });
    const viewport = page.getViewport({ scale: RENDER_SCALE * dpr });

    const naturalW = Math.ceil(baseViewport.width);
    const naturalH = Math.ceil(baseViewport.height);

    // Reset wrapper styles set during placeholder phase
    wrapper.style.minWidth = '';
    wrapper.style.minHeight = '';
    wrapper.style.aspectRatio = '';
    wrapper.innerHTML = '';

    // Canvas rendered at full DPR resolution — CSS sizes it to fill wrapper width,
    // height: auto preserves the intrinsic pixel aspect ratio.
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    canvas.style.display = 'block';
    // width/height set by CSS class (.rdv-page canvas { width:100%; height:auto })

    await page.render({ canvas, viewport }).promise;

    // Text layer — positioned in natural PDF pixel space, then scaled to match canvas display size
    const textLayerDiv = document.createElement('div');
    textLayerDiv.className = 'textLayer';
    // Natural size in PDF pixel coordinates
    textLayerDiv.style.width = `${naturalW}px`;
    textLayerDiv.style.height = `${naturalH}px`;

    const textContent = await page.getTextContent();

    // Store text items for search
    const pageIdx = pageNum - 1;
    pageTextItems[pageIdx] = textContent.items
      .filter((item): item is TextItem => 'str' in item)
      .map((item) => ({ str: item.str, transform: item.transform }));

    // Render text layer spans
    for (const item of textContent.items) {
      if (!('str' in item) || !item.str.trim()) continue;
      const span = document.createElement('span');
      span.textContent = item.str;

      const tx = item.transform;
      const fontSize = Math.sqrt(tx[0] * tx[0] + tx[1] * tx[1]);
      const angle = Math.atan2(tx[1], tx[0]);

      const x = tx[4] * RENDER_SCALE;
      const y = baseViewport.height - tx[5] * RENDER_SCALE;

      span.style.left = `${x}px`;
      span.style.top = `${y - fontSize * RENDER_SCALE}px`;
      span.style.fontSize = `${fontSize * RENDER_SCALE}px`;
      if (Math.abs(angle) > 0.01) {
        span.style.transform = `rotate(${-angle}rad)`;
      }

      textLayerDiv.appendChild(span);
    }

    wrapper.append(canvas, textLayerDiv);
    pageTextLayers[pageIdx] = textLayerDiv;

    // Keep text layer scaled to match canvas display size
    // canvas CSS width = 100% of wrapper, height = auto (intrinsic ratio)
    const syncTextLayer = (): void => {
      const displayW = canvas.offsetWidth;
      if (displayW > 0 && naturalW > 0) {
        const scale = displayW / naturalW;
        textLayerDiv.style.transform = `scale(${scale})`;
      }
    };

    syncTextLayer();
    const ro = new ResizeObserver(syncTextLayer);
    ro.observe(canvas);
    // Store observer reference on the wrapper for cleanup
    (wrapper as HTMLElement & { _ro?: ResizeObserver })._ro = ro;

    page.cleanup();
  };

  // ── Search logic ─────────────────────────────────────────────────────────

  const clearHighlights = (): void => {
    for (const tl of pageTextLayers) {
      if (!tl) continue;
      for (const el of tl.querySelectorAll<HTMLElement>('.rdv-highlight')) {
        el.classList.remove('rdv-highlight', 'rdv-highlight-active');
      }
    }
  };

  const runSearch = (query: string): void => {
    clearHighlights();
    search = { query, matches: [], current: -1 };
    countEl.textContent = '';
    btnPrev.disabled = true;
    btnNext.disabled = true;

    if (!query) return;

    const q = query.toLowerCase();

    for (let pi = 0; pi < pageTextLayers.length; pi++) {
      const tl = pageTextLayers[pi];
      if (!tl) continue;
      const spans = tl.querySelectorAll<HTMLElement>('span');
      for (const span of spans) {
        const text = span.textContent ?? '';
        const lower = text.toLowerCase();
        let idx = 0;
        while ((idx = lower.indexOf(q, idx)) !== -1) {
          search.matches.push({
            pageIndex: pi,
            span,
            text,
            charIndex: idx,
            matchLen: q.length,
          });
          span.classList.add('rdv-highlight');
          idx += q.length;
        }
      }
    }

    if (search.matches.length > 0) {
      btnPrev.disabled = false;
      btnNext.disabled = false;
      goToMatch(0);
    } else {
      countEl.textContent = '0 / 0';
    }
  };

  const goToMatch = (index: number): void => {
    const { matches } = search;
    if (!matches.length) return;

    // Remove active from previous
    if (search.current >= 0 && search.current < matches.length) {
      matches[search.current].span.classList.remove('rdv-highlight-active');
    }

    search.current = ((index % matches.length) + matches.length) % matches.length;
    const match = matches[search.current];
    match.span.classList.add('rdv-highlight-active');
    countEl.textContent = `${search.current + 1} / ${matches.length}`;

    // Scroll the wrapper into view
    const wrapper = pageWrappers[match.pageIndex];
    wrapper?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    match.span.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  // ── Search bar interactions ───────────────────────────────────────────────

  let searchDebounce: ReturnType<typeof setTimeout> | null = null;

  searchInput.addEventListener('input', () => {
    if (searchDebounce) clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => runSearch(searchInput.value.trim()), 220);
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (e.shiftKey) {
        goToMatch(search.current - 1);
      } else {
        goToMatch(search.current + 1);
      }
    }
    if (e.key === 'Escape') closeSearch();
  });

  btnNext.addEventListener('click', () => goToMatch(search.current + 1));
  btnPrev.addEventListener('click', () => goToMatch(search.current - 1));
  btnClose.addEventListener('click', () => closeSearch());

  // Global Ctrl/Cmd+F
  const onKeydown = (e: KeyboardEvent): void => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
      // Only intercept if our viewer is visible
      if (!root.isConnected || root.offsetParent === null) return;
      e.preventDefault();
      openSearch();
    }
  };
  window.addEventListener('keydown', onKeydown);

  // ── Public API ────────────────────────────────────────────────────────────

  const openSearch = (): void => {
    searchBar.style.display = 'flex';
    searchInput.focus();
    searchInput.select();
  };

  const closeSearch = (): void => {
    searchBar.style.display = 'none';
    clearHighlights();
    search = { query: '', matches: [], current: -1 };
    searchInput.value = '';
    countEl.textContent = '';
    btnPrev.disabled = true;
    btnNext.disabled = true;
  };

  const load = async (blob: Blob): Promise<void> => {
    if (destroyed) return;

    // Destroy previous document
    if (pdfDoc) {
      await pdfDoc.destroy();
      pdfDoc = null;
    }

    pagesEl.innerHTML = '';
    pageWrappers.length = 0;
    pageTextItems.length = 0;
    pageTextLayers.length = 0;
    closeSearch();

    const data = await blob.arrayBuffer();
    pdfDoc = await pdfjsLib.getDocument({ data }).promise;
    const numPages = pdfDoc.numPages;

    // Create placeholder wrappers first so the layout is stable
    for (let i = 0; i < numPages; i++) {
      const wrapper = document.createElement('div');
      wrapper.className = 'rdv-page rdv-page-loading';
      wrapper.textContent = `Page ${i + 1}…`;
      pagesEl.appendChild(wrapper);
      pageWrappers.push(wrapper);
    }

    // Render pages sequentially to avoid memory spikes
    for (let i = 0; i < numPages; i++) {
      if (destroyed) break;
      const wrapper = pageWrappers[i];
      wrapper.classList.remove('rdv-page-loading');
      wrapper.textContent = '';
      await renderPage(pdfDoc, i + 1, wrapper);
    }
  };

  const destroy = (): void => {
    destroyed = true;
    window.removeEventListener('keydown', onKeydown);
    if (searchDebounce) clearTimeout(searchDebounce);
    // Disconnect all ResizeObservers on page wrappers
    for (const wrapper of pageWrappers) {
      (wrapper as HTMLElement & { _ro?: ResizeObserver })._ro?.disconnect();
    }
    void pdfDoc?.destroy();
    pdfDoc = null;
    root.remove();
  };

  return { load, openSearch, closeSearch, destroy };
};
