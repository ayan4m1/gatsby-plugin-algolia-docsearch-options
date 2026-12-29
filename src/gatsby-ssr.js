import { stripIndent } from 'common-tags';

export const onRenderBody = (
  { setHeadComponents, setPostBodyComponents },
  options
) => {
  const { apiKey, indexName, container } = options;

  if (!apiKey || !indexName || !container) {
    console.error(
      'Required option(s) not present for docsearch, skipping it...'
    );
    return;
  }

  const optionString = JSON.stringify(options);

  setHeadComponents([
    <link
      key="docsearch-css"
      rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/@docsearch/css@5"
    />
  ]);

  setPostBodyComponents([
    <script
      key="docsearch-js"
      type="text/javascript"
      src="https://cdn.jsdelivr.net/npm/@docsearch/js@5"
    />,
    <script
      key="docsearch-initiate"
      type="text/javascript"
      dangerouslySetInnerHTML={{
        __html: stripIndent`
        const observer = new MutationObserver(function (mutations, instance) {
          const docSearchElem = document.querySelector('${container}');
          if (docsearch && docSearchElem) {
            docsearch(${optionString});
            instance.disconnect();
            return;
          } else {
            console.error('Failed to initialize docsearch!');
          }
        });
        document.addEventListener("DOMContentLoaded", function() {
          observer.observe(document, {
            childList: true,
            subtree: true
          });
        });
        `
      }}
    />
  ]);
};
