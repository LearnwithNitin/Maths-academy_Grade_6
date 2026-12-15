import { useEffect, useRef } from 'react';

interface LwnCertOptions {
  quiz: string;
  detail?: string;
  score?: number;
  total?: number;
  scoreText?: string;
  name?: string;
  event?: string;
}

declare global {
  interface Window {
    LWNCert?: {
      mount: (el: Element, opts: LwnCertOptions, where?: InsertPosition) => void;
      box: (opts: LwnCertOptions) => string;
      open: (opts: LwnCertOptions) => void;
    };
  }
}

/**
 * Shows the standard LearnwithNitin "Get my certificate" box (from the brand kit's
 * certificate module, loaded in index.html) on a finished quiz.
 */
export function CertificateBox(props: LwnCertOptions) {
  const hostRef = useRef<HTMLDivElement>(null);
  const { quiz, detail, score, total, scoreText, name } = props;

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !window.LWNCert) return;
    window.LWNCert.mount(host, { quiz, detail, score, total, scoreText, name }, 'beforeend');
    return () => {
      host.innerHTML = '';
    };
  }, [quiz, detail, score, total, scoreText, name]);

  return <div ref={hostRef} className="no-print" />;
}
