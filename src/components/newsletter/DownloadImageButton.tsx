import { toPng, toJpeg } from 'html-to-image';

const DownloadImageButton = () => {
  const download = async (format: 'png' | 'jpeg') => {
    try {
      const node = (document.getElementById('newsletter') || document.documentElement) as HTMLElement;
      const pixelRatio = window.devicePixelRatio || 2;

      // Ensure fonts are loaded for accurate layout
      if ('fonts' in document) await (document as any).fonts.ready;

      // Scroll the node into view to ensure any lazy styles are applied
      try {
        node.scrollIntoView({ block: 'start' });
        // small pause to let rendering settle
        await new Promise((r) => setTimeout(r, 60));
      } catch {}

      // Compute a background to apply. If the target has no visible background,
      // try falling back to body or documentElement backgrounds so the captured image
      // includes the expected page background (Tailwind classes are computed at runtime).
      const computed = getComputedStyle(node);
      const originalBackground = node.style.background;

      let backgroundToApply = '';
      if (computed.background && computed.background !== 'none') backgroundToApply = computed.background;
      if (!backgroundToApply && computed.backgroundColor) backgroundToApply = computed.backgroundColor;

      if (!backgroundToApply) {
        const bodyComp = getComputedStyle(document.body);
        const docComp = getComputedStyle(document.documentElement);
        if (bodyComp.background && bodyComp.background !== 'none') backgroundToApply = bodyComp.background;
        if (!backgroundToApply && bodyComp.backgroundColor) backgroundToApply = bodyComp.backgroundColor;
        if (!backgroundToApply && docComp.background && docComp.background !== 'none') backgroundToApply = docComp.background;
        if (!backgroundToApply && docComp.backgroundColor) backgroundToApply = docComp.backgroundColor;
      }

      if (!backgroundToApply) backgroundToApply = '#ffffff';

      // Apply the background on the node during capture and restore afterwards.
      node.style.background = backgroundToApply;

      // Hide any elements marked with .export-hide so the download buttons
      // are not visible in the exported image.
      const hiddenEls: Array<{ el: Element; visibility: string | null }> = [];
      document.querySelectorAll('.export-hide').forEach((el) => {
        // store current visibility and then hide
        const vis = (el as HTMLElement).style.visibility || null;
        hiddenEls.push({ el, visibility: vis });
        (el as HTMLElement).style.visibility = 'hidden';
      });

      try {
        if (format === 'png') {
          const dataUrl = await toPng(node as HTMLElement, {
            cacheBust: true,
            quality: 0.95,
            pixelRatio,
          });
          const link = document.createElement('a');
          link.download = 'newsletter.png';
          link.href = dataUrl;
          document.body.appendChild(link);
          link.click();
          link.remove();
          return;
        }

        const dataUrl = await toJpeg(node as HTMLElement, {
          cacheBust: true,
          quality: 0.95,
          pixelRatio,
        });
        const link = document.createElement('a');
        link.download = 'newsletter.jpg';
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        link.remove();
      } finally {
        // restore any hidden elements' visibility
        hiddenEls.forEach(({ el, visibility }) => {
          (el as HTMLElement).style.visibility = visibility || '';
        });
        // restore background
        node.style.background = originalBackground;
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Failed to generate image', err);
      alert('Could not generate image. Try disabling heavy animations or large images.');
    }
  };

  return (
    <div className="ml-4 inline-flex items-center gap-2 export-hide">
      <button
        onClick={() => download('png')}
        className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-95"
      >
        PNG
      </button>
      <button
        onClick={() => download('jpeg')}
        className="inline-flex items-center gap-2 rounded-md bg-secondary px-3 py-2 text-sm font-medium text-secondary-foreground hover:opacity-95"
      >
        JPEG
      </button>
    </div>
  );
};

export default DownloadImageButton;
