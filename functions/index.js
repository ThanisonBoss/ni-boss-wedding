// Social crawlers need absolute image URLs on both Pages and Workers.
export async function onRequest({request, next}) {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  return new HTMLRewriter()
    .on('meta[property="og:image"], meta[name="twitter:image"]', {
      element(tag) {
        tag.setAttribute('content', new URL(tag.getAttribute('content'), request.url).href);
      }
    })
    .transform(response);
}
