import test from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { loadNewsletters, renderHomeNewsletters, renderArchive, renderSocialMetadata, renderNewsletterPage } from "../newsletter.js";

const root = fileURLToPath(new URL("..", import.meta.url));
test("homepage and archive feature the newest letter once and collapse older letters in descending order", async () => {
  const published = (await loadNewsletters(root)).filter(item => item.status === "published");
  const expected = [...published].sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  const home = renderHomeNewsletters([...published].reverse());
  const archive = await renderArchive(root, [...published].reverse());
  for (const html of [home, archive]) {
    assert.match(html, /Previous Newsletters/);
    const opening = html.indexOf('<details class="' + (html === home ? 'previous-newsletters' : 'letter-archive'));
    assert(opening > html.indexOf(expected[0].title));
    assert(!html.slice(opening).includes(expected[0].title), "Latest letter is not duplicated inside archive");
    let position = opening;
    for (const item of expected.slice(1)) {
      const next = html.indexOf(`/newsletters/${item.slug}`, position);
      assert(next >= position, "Previous letters retain descending date order");
      position = next;
    }
    assert(!html.slice(opening, html.indexOf('>', opening)).includes(' open'), "Archive starts collapsed");
  }
});

test("sharing metadata uses the selected public origin, escaped text and each letter's own photograph", async () => {
  const metadata = renderSocialMetadata({ title: 'Logan & "Friends"', description: 'Prayer & ministry', origin: 'https://example.test', pathname: '/vision' });
  assert.match(metadata, /og:url" content="https:\/\/example.test\/vision/);
  assert.match(metadata, /og:image" content="https:\/\/example.test\/images\/social\/homepage-opening-v2.jpg/);
  assert.match(metadata, /og:image:width" content="1136"/);
  assert.match(metadata, /og:image:height" content="680"/);
  assert.match(metadata, /Logan &amp; &quot;Friends&quot;/);
  assert.match(metadata, /summary_large_image/);
  assert.throws(() => renderSocialMetadata({title:'Test',description:'Test',image:'https://external.test/image.jpg'}), /local public/);
  const published = (await loadNewsletters(root)).filter(item => item.status === "published");
  const html = await renderNewsletterPage(root, published[0], published, { origin: 'https://example.test' });
  assert(html.includes(`og:image" content="https://example.test${published[0].cover.src}`));
  assert.match(html, /class="signup-field" for="email"/);
});
