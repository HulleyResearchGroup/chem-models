/* chem-models embed codes
 *
 * Packs the viewer settings (molecule, highlighted elements, options) into one short,
 * URL-safe code, so an embed link doesn't spell out what it shows.
 * This is scrambling, not encryption: it keeps the answer out of plain sight.
 *
 * Code layout (fixed forever):
 *   base64url( nonce[2 bytes] + scrambled( version[1], check[1], payload… ) )
 * The random nonce makes every code look different, even for identical settings.
 *
 * DO NOT change KEY or the scrambling below — every embed code already in a course
 * would stop working. To add a new setting, add a new payload key: older codes simply
 * won't have it, and unknown keys are ignored.
 */
(function (root) {
  'use strict';

  const KEY = 'chem-models:2026-12';
  const VERSION = 1;
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

  const utf8 = s => new TextEncoder().encode(s);

  function fnv1a(bytes) {
    let h = 0x811c9dc5;
    for (const b of bytes) { h ^= b; h = Math.imul(h, 0x01000193); }
    return h >>> 0;
  }

  function keystream(nonce) {               // mulberry32, seeded from KEY + nonce
    let a = (fnv1a(utf8(KEY)) ^ Math.imul(nonce, 0x9e3779b1)) >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) & 0xff;
    };
  }

  function toB64(bytes) {
    let out = '', bits = 0, val = 0;
    for (const b of bytes) {
      val = ((val << 8) | b) & 0xffff; bits += 8;
      while (bits >= 6) { bits -= 6; out += ABC[(val >> bits) & 63]; }
    }
    if (bits > 0) out += ABC[(val << (6 - bits)) & 63];
    return out;
  }

  function fromB64(str) {
    const out = []; let bits = 0, val = 0;
    for (const ch of str) {
      const i = ABC.indexOf(ch);
      if (i < 0) return null;
      val = ((val << 6) | i) & 0xffff; bits += 6;
      if (bits >= 8) { bits -= 8; out.push((val >> bits) & 0xff); }
    }
    return Uint8Array.from(out);
  }

  // settings  <->  "m=water;s=C2,sv;l=0;c=s;r=1"   (defaults are left out)
  function pack(s) {
    const parts = ['m=' + s.mol];
    if (s.show && s.show.length) parts.push('s=' + s.show.join(','));
    if (s.labels === false) parts.push('l=0');
    if (s.controls === 'shown') parts.push('c=s');
    if (s.controls === 'none') parts.push('c=n');
    if (s.spin) parts.push('r=1');
    return parts.join(';');
  }

  function unpack(str) {
    const kv = {};
    for (const p of str.split(';')) {
      const i = p.indexOf('=');
      if (i > 0) kv[p.slice(0, i)] = p.slice(i + 1);
    }
    if (!kv.m) return null;
    return {
      mol: kv.m,
      show: kv.s ? kv.s.split(',') : [],
      labels: kv.l !== '0',
      controls: ({ s: 'shown', n: 'none' })[kv.c] || 'all',
      spin: kv.r === '1',
    };
  }

  function randomNonce() {
    if (root.crypto && root.crypto.getRandomValues) {
      return root.crypto.getRandomValues(new Uint16Array(1))[0];
    }
    return Math.floor(Math.random() * 65536);
  }

  function encode(settings) {
    const body = utf8(pack(settings));
    const nonce = randomNonce();
    const ks = keystream(nonce);
    const plain = [VERSION, fnv1a(body) & 0xff, ...body];
    return toB64([nonce >> 8, nonce & 0xff, ...plain.map(b => b ^ ks())]);
  }

  function decode(code) {
    const bytes = fromB64(String(code || '').trim());
    if (!bytes || bytes.length < 4) return null;
    const ks = keystream((bytes[0] << 8) | bytes[1]);
    const plain = Array.from(bytes.slice(2), b => b ^ ks());
    if (plain[0] !== VERSION) return null;
    const body = Uint8Array.from(plain.slice(2));
    if ((fnv1a(body) & 0xff) !== plain[1]) return null;
    try { return unpack(new TextDecoder('utf-8', { fatal: true }).decode(body)); }
    catch (e) { return null; }
  }

  root.ChemModelsCode = { encode, decode, VERSION };
})(typeof window !== 'undefined' ? window : globalThis);
