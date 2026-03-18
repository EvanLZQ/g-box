import { useEffect } from "react";

function injectScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
  return s;
}

export function Analytics() {
  useEffect(() => {
    const ga4 = import.meta.env.VITE_GA4_ID as string | undefined;
    const pixel = import.meta.env.VITE_META_PIXEL_ID as string | undefined;

    // GA4
    let gaScript: HTMLScriptElement | null = null;
    let inline: HTMLScriptElement | null = null;

    if (ga4) {
      gaScript = injectScript(
        `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4)}`,
      );
      inline = document.createElement("script");
      inline.text = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${ga4}', { anonymize_ip: true });
      `;
      document.head.appendChild(inline);
    }

    // Meta Pixel
    let pixelScript: HTMLScriptElement | null = null;
    let pixelNoscript: HTMLDivElement | null = null;

    if (pixel) {
      pixelScript = document.createElement("script");
      pixelScript.text = `
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${pixel}');
        fbq('track', 'PageView');
      `;
      document.head.appendChild(pixelScript);

      // Noscript fallback
      pixelNoscript = document.createElement("div");
      pixelNoscript.innerHTML = `
        <noscript>
          <img height="1" width="1" style="display:none"
            src="https://www.facebook.com/tr?id=${pixel}&ev=PageView&noscript=1" />
        </noscript>
      `;
      document.body.appendChild(pixelNoscript);
    }

    return () => {
      if (gaScript) document.head.removeChild(gaScript);
      if (inline) document.head.removeChild(inline);
      if (pixelScript) document.head.removeChild(pixelScript);
      if (pixelNoscript) document.body.removeChild(pixelNoscript);
    };
  }, []);

  return null;
}
