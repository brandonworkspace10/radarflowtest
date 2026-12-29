const containerId = "GTM-PTHVHN8F";

/** Google's install snippet, unchanged. The tags themselves are managed in Google Tag Manager. */
const startTag = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`;

export function GoogleTag() {
  return (
    <>
      <script
        async
        src={`https://www.googletagmanager.com/gtm.js?id=${containerId}`}
      />
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: fixed text from Google, with no visitor input.
        dangerouslySetInnerHTML={{ __html: startTag }}
        id="google-tag"
      />
    </>
  );
}
