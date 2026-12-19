export function renderHtml(html, renderPage) {
  return html.replace(/(<div id="root" data-page="([^"]+)">)<\/div>/, (_, root, page) =>
    root + renderPage(page) + '</div>'
  );
}
