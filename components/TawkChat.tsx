'use client';

import Script from 'next/script';

/**
 * Loads Tawk.to with the default floating widget hidden.
 * Open via HybridChat → Live Chat (Tawk_API.showWidget + maximize).
 */
export default function TawkChat() {
  return (
    <Script
      id="tawk-to"
      strategy="lazyOnload"
      dangerouslySetInnerHTML={{
        __html: `
          var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
          Tawk_API.onLoad = function () {
            try { Tawk_API.hideWidget(); } catch (e) {}
          };
          Tawk_API.onChatMinimized = function () {
            try { Tawk_API.hideWidget(); } catch (e) {}
          };
          (function(){
            var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
            s1.async=true;
            s1.src='https://embed.tawk.to/69735310f79094197f2918d0/1jfl7ousf';
            s1.charset='UTF-8';
            s1.setAttribute('crossorigin','*');
            s0.parentNode.insertBefore(s1,s0);
          })();
        `,
      }}
    />
  );
}
