import React, { useEffect, useRef } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { useColorMode } from '@docusaurus/theme-common';
import styles from './RutosCardsDemo.module.css';

function RutosCardsDemoInner() {
  const { colorMode } = useColorMode();
  const iframeRef = useRef(null);
  const initialThemeRef = useRef(colorMode);
  const demoBase = useBaseUrl('/demos/teltonika-rutos-cards/index.html');

  const embedSrc = `${demoBase}?embed=1&theme=${initialThemeRef.current}`;
  const fullSrc = `${demoBase}?theme=${colorMode}`;

  useEffect(() => {
    const win = iframeRef.current?.contentWindow;
    if (win) {
      win.postMessage({ type: 'rutos-theme', theme: colorMode }, '*');
    }
  }, [colorMode]);

  const handleLoad = () => {
    const win = iframeRef.current?.contentWindow;
    if (win) {
      win.postMessage({ type: 'rutos-theme', theme: colorMode }, '*');
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <span className={styles.badge}>Interactive Demo</span>
          <span>All 10 Bundled Lovelace Cards (Live Mock Data)</span>
        </div>
        <a
          className={styles.fullscreenBtn}
          href={fullSrc}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open Fullscreen Demo ↗
        </a>
      </div>
      <iframe
        ref={iframeRef}
        className={styles.frame}
        src={embedSrc}
        title="Teltonika RutOS Manager Custom Lovelace Cards Interactive Demo"
        loading="lazy"
        onLoad={handleLoad}
      />
    </div>
  );
}

export default function RutosCardsDemo() {
  return (
    <BrowserOnly
      fallback={
        <div className={styles.wrapper}>
          <div className={styles.fallback}>Loading interactive card demo…</div>
        </div>
      }
    >
      {() => <RutosCardsDemoInner />}
    </BrowserOnly>
  );
}
