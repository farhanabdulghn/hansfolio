import { downloadResumePdf, getResumePdfBlob } from './utils/resumePdf';
import {
  createResumeFlipbook,
  renderResumePages,
  type ResumeFlipbook,
  type ResumePages,
} from './utils/resumeFlipbook';
import {
  createResumeDocumentViewer,
  type ResumeDocumentViewer,
} from './utils/resumeDocument';

type ResumeLang = 'en' | 'id';
type ViewMode = 'flipbook' | 'pdf' | 'document';

const params = new URLSearchParams(window.location.search);
const paramLang = params.get('lang');
const initialLang: ResumeLang =
  paramLang === 'id' ||
  (!paramLang && navigator.language.toLowerCase().startsWith('id'))
    ? 'id'
    : 'en';

let lang: ResumeLang = initialLang;
let viewMode: ViewMode = 'flipbook';

const blobs = new Map<ResumeLang, Blob>();
const objectUrls = new Map<ResumeLang, string>();
const pagesCache = new Map<ResumeLang, ResumePages>();

let flipbook: ResumeFlipbook | null = null;
let documentViewer: ResumeDocumentViewer | null = null;
let pdfReadyUrl = '';

const viewer = document.getElementById('viewer') as HTMLElement;
const flipbookEl = document.getElementById('flipbook') as HTMLElement;
const frame = document.getElementById('pdf-frame') as HTMLIFrameElement;
const documentEl = document.getElementById('document-view') as HTMLElement;
const status = document.getElementById('status') as HTMLElement;
const btnFlipbook = document.getElementById('btn-flipbook') as HTMLButtonElement;
const btnPdf = document.getElementById('btn-pdf') as HTMLButtonElement;
const btnDocument = document.getElementById('btn-document') as HTMLButtonElement;
const btnEn = document.getElementById('btn-en') as HTMLButtonElement;
const btnId = document.getElementById('btn-id') as HTMLButtonElement;
const btnOpen = document.getElementById('btn-open') as HTMLAnchorElement;
const btnDownload = document.getElementById('btn-download') as HTMLButtonElement;

const showStatus = (text: string): void => {
  status.textContent = text;
  status.classList.remove('hidden');
};

const hideStatus = (): void => {
  status.classList.add('hidden');
};

const setActiveLang = (): void => {
  btnEn.classList.toggle('active', lang === 'en');
  btnId.classList.toggle('active', lang === 'id');
};

const setActiveMode = (): void => {
  btnFlipbook.classList.toggle('active', viewMode === 'flipbook');
  btnPdf.classList.toggle('active', viewMode === 'pdf');
  btnDocument.classList.toggle('active', viewMode === 'document');
};

const getBlob = async (target: ResumeLang): Promise<Blob> => {
  let blob = blobs.get(target);
  if (!blob) {
    blob = await getResumePdfBlob(target);
    blobs.set(target, blob);
  }
  return blob;
};

const getObjectUrl = async (target: ResumeLang): Promise<string> => {
  let url = objectUrls.get(target);
  if (!url) {
    url = URL.createObjectURL(await getBlob(target));
    objectUrls.set(target, url);
  }
  return url;
};

const getPages = async (
  target: ResumeLang,
  blob: Blob,
): Promise<ResumePages> => {
  let pages = pagesCache.get(target);
  if (!pages) {
    pages = await renderResumePages(blob);
    pagesCache.set(target, pages);
  }
  return pages;
};

const teardownFlipbook = (): void => {
  flipbook?.destroy();
  flipbook = null;
  flipbookEl.innerHTML = '';
};

const teardownDocument = (): void => {
  documentViewer?.destroy();
  documentViewer = null;
  documentEl.innerHTML = '';
};

const ensureFlipbook = (): ResumeFlipbook => {
  if (!flipbook) {
    const host = document.createElement('div');
    host.className = 'flipbook-host';
    flipbookEl.appendChild(host);
    flipbook = createResumeFlipbook(host);
  }
  return flipbook;
};

const ensureDocumentViewer = (): ResumeDocumentViewer => {
  if (!documentViewer) {
    documentViewer = createResumeDocumentViewer(documentEl);
  }
  return documentViewer;
};

const loadPdfMode = async (target: ResumeLang): Promise<void> => {
  teardownFlipbook();
  teardownDocument();
  flipbookEl.classList.add('hidden');
  documentEl.classList.add('hidden');
  frame.classList.remove('hidden');

  const url = await getObjectUrl(target);
  btnOpen.href = url;

  if (pdfReadyUrl === url) {
    hideStatus();
    return;
  }

  showStatus('Loading PDF…');
  frame.addEventListener(
    'load',
    () => {
      pdfReadyUrl = frame.src;
      hideStatus();
    },
    { once: true },
  );
  frame.src = url;
};

const loadFlipbookMode = async (target: ResumeLang): Promise<void> => {
  teardownDocument();
  frame.classList.add('hidden');
  documentEl.classList.add('hidden');
  flipbookEl.classList.remove('hidden');

  const blob = await getBlob(target);
  btnOpen.href = await getObjectUrl(target);

  showStatus('Rendering pages…');
  const pages = await getPages(target, blob);
  await ensureFlipbook().loadPages(pages);
  hideStatus();
};

const loadDocumentMode = async (target: ResumeLang): Promise<void> => {
  teardownFlipbook();
  frame.classList.add('hidden');
  flipbookEl.classList.add('hidden');
  documentEl.classList.remove('hidden');

  const blob = await getBlob(target);
  btnOpen.href = await getObjectUrl(target);

  showStatus('Rendering document…');
  await ensureDocumentViewer().load(blob);
  hideStatus();
};

const load = async (next: ResumeLang): Promise<void> => {
  lang = next;
  setActiveLang();
  showStatus('Generating resume…');
  viewer.classList.remove('hidden');

  if (viewMode === 'pdf') {
    await loadPdfMode(lang);
  } else if (viewMode === 'document') {
    await loadDocumentMode(lang);
  } else {
    await loadFlipbookMode(lang);
  }
};

const setMode = async (mode: ViewMode): Promise<void> => {
  if (mode === viewMode) return;
  viewMode = mode;
  setActiveMode();
  await load(lang);
};

btnFlipbook.addEventListener('click', () => void setMode('flipbook'));
btnPdf.addEventListener('click', () => void setMode('pdf'));
btnDocument.addEventListener('click', () => void setMode('document'));
btnEn.addEventListener('click', () => void load('en'));
btnId.addEventListener('click', () => void load('id'));
btnDownload.addEventListener('click', () => void downloadResumePdf(lang));

// ── Embed Code ───────────────────────────────────────────────────────────────
const btnEmbed = document.getElementById('btn-embed') as HTMLButtonElement;
const embedModal = document.getElementById('embed-modal') as HTMLElement;
const embedClose = document.getElementById('embed-close') as HTMLButtonElement;
const embedCode = document.getElementById('embed-code') as HTMLPreElement;
const embedCopy = document.getElementById('embed-copy') as HTMLButtonElement;

const getEmbedSnippet = (): string => {
  const base = window.location.origin + window.location.pathname;
  const url = `${base}?lang=${lang}`;
  return `<iframe\n  src="${url}"\n  width="100%"\n  height="600"\n  frameborder="0"\n  allowfullscreen\n  title="Resume — Farhan Abdul Ghani"\n></iframe>`;
};

const openEmbedModal = (): void => {
  embedCode.textContent = getEmbedSnippet();
  embedModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  embedCopy.textContent = 'Copy code';
  embedCopy.classList.remove('copied');
};

const closeEmbedModal = (): void => {
  embedModal.classList.add('hidden');
  document.body.style.overflow = '';
};

btnEmbed.addEventListener('click', openEmbedModal);
embedClose.addEventListener('click', closeEmbedModal);
embedModal.addEventListener('click', (e) => {
  if (e.target === embedModal) closeEmbedModal();
});

embedCopy.addEventListener('click', () => {
  void navigator.clipboard.writeText(getEmbedSnippet()).then(() => {
    embedCopy.textContent = 'Copied!';
    embedCopy.classList.add('copied');
    setTimeout(() => {
      embedCopy.textContent = 'Copy code';
      embedCopy.classList.remove('copied');
    }, 2000);
  });
});
// ─────────────────────────────────────────────────────────────────────────────

// ── QR Code ──────────────────────────────────────────────────────────────────
const btnQr = document.getElementById('btn-qr') as HTMLButtonElement;
const qrModal = document.getElementById('qr-modal') as HTMLElement;
const qrClose = document.getElementById('qr-close') as HTMLButtonElement;
const qrCanvas = document.getElementById('qr-canvas') as HTMLCanvasElement;
const qrUrlEl = document.getElementById('qr-url') as HTMLParagraphElement;
const qrCopy = document.getElementById('qr-copy') as HTMLButtonElement;

const getResumeUrl = (): string => {
  const base = window.location.origin + window.location.pathname;
  return `${base}?lang=${lang}`;
};

const openQrModal = async (): Promise<void> => {
  const url = getResumeUrl();
  qrUrlEl.textContent = url;
  qrModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  const QRCode = (await import('qrcode')).default;
  await QRCode.toCanvas(qrCanvas, url, {
    width: 220,
    margin: 2,
    color: { dark: '#0f172a', light: '#ffffff' },
  });
};

const closeQrModal = (): void => {
  qrModal.classList.add('hidden');
  document.body.style.overflow = '';
  qrCopy.textContent = 'Copy link';
  qrCopy.classList.remove('copied');
};

btnQr.addEventListener('click', () => void openQrModal());
qrClose.addEventListener('click', closeQrModal);
qrModal.addEventListener('click', (e) => {
  if (e.target === qrModal) closeQrModal();
});

qrCopy.addEventListener('click', () => {
  void navigator.clipboard.writeText(getResumeUrl()).then(() => {
    qrCopy.textContent = 'Copied!';
    qrCopy.classList.add('copied');
    setTimeout(() => {
      qrCopy.textContent = 'Copy link';
      qrCopy.classList.remove('copied');
    }, 2000);
  });
});
// ─────────────────────────────────────────────────────────────────────────────

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !embedModal.classList.contains('hidden')) {
    closeEmbedModal();
    return;
  }
  if (event.key === 'Escape' && !qrModal.classList.contains('hidden')) {
    closeQrModal();
    return;
  }
  if (viewMode !== 'flipbook' || !flipbook) return;
  if (event.key === 'ArrowLeft') flipbook.flipPrev();
  if (event.key === 'ArrowRight') flipbook.flipNext();
});

setActiveMode();
void load(lang);
