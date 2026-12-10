import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const css = await readFile(new URL('../assets/unime-promo-popup.css', import.meta.url), 'utf8');
const liquid = await readFile(new URL('../sections/unime-promo-popup.liquid', import.meta.url), 'utf8');
const schema = JSON.parse(liquid.split('{% schema %}')[1].split('{% endschema %}')[0]);
const defaults = Object.fromEntries(schema.settings.filter((s) => s.type === 'color').map((s) => [s.id, s.default]));
const rgb = (hex) => hex.slice(1).match(/../g).map((value) => parseInt(value, 16) / 255);
const tokens = { '--unime-promo-text': rgb(defaults.text_color), '--unime-promo-panel': rgb(defaults.panel_color) };
function color(value) {
  const direct = value.match(/^var\((--[\w-]+)\)$/);
  if (direct) return tokens[direct[1]];
  const mixed = value.match(/^color-mix\(in srgb, var\((--[\w-]+)\) (\d+)%, white\)$/);
  assert.ok(mixed, `unsupported color expression: ${value}`);
  const weight = Number(mixed[2]) / 100;
  return tokens[mixed[1]].map((channel) => channel * weight + 1 - weight);
}
function declaration(selector, property) {
  const block = css.split(`${selector} {`)[1]?.split('}')[0];
  return block?.match(new RegExp(`(?:^|\\n)\\s*${property}: ([^;]+);`))?.[1];
}
function luminance(channels) {
  const linear = channels.map((c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
}

test('default teaser support text meets 4.5:1 against its actual CSS background', () => {
  const foreground = luminance(color(declaration('.unime-promo-popup__teaser-support', 'color')));
  const background = luminance(color(declaration('.unime-promo-popup__teaser', 'background')));
  const ratio = (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
  assert.ok(ratio >= 4.5, `default contrast is ${ratio.toFixed(2)}:1; needs 4.5:1`);
});
