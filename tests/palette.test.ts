import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const tokens = readFileSync(
  new URL("../src/styles/tokens.css", import.meta.url),
  "utf8",
);

function resolveColor(name: string, visited = new Set<string>()): string {
  assert.ok(!visited.has(name), `Circular color alias: ${name}`);
  visited.add(name);
  const match = tokens.match(new RegExp(`--color-${name}:\\s*([^;]+);`, "i"));
  assert.ok(match, `Missing color token: ${name}`);
  const value = match[1].trim();
  const alias = value.match(/^var\(--color-([\w-]+)\)$/);
  if (alias) return resolveColor(alias[1], visited);
  assert.match(value, /^#[\da-f]{6}$/i, `Invalid color token: ${name}`);
  return value;
}

function luminance(name: string) {
  return hexLuminance(resolveColor(name));
}

function hexLuminance(color: string) {
  const hex = color.slice(1);
  const channels = [0, 2, 4].map((offset) => {
    const channel = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

test("base interface color roles resolve to exactly eight shared colors", () => {
  const names = [...tokens.matchAll(/--color-([\w-]+):/g)].map(
    (match) => match[1],
  );
  const colors = new Set(
    names
      .filter(
        (name) =>
          ![
            "on-tide",
            "map-paper",
            "map-land",
            "map-ink",
            "case-pain-surface",
            "case-pain-ink",
          ].includes(name),
      )
      .map((name) => resolveColor(name).toLowerCase()),
  );
  assert.equal(colors.size, 8);
});

test("white tide header ink remains legible on both supported dark water bands", () => {
  for (const band of ["water", "deep"]) {
    const match = tokens.match(
      new RegExp(`--art-tide-${band}:\\s*(#[\\da-f]{6});`, "i"),
    );
    assert.ok(match);
    const ratio =
      (luminance("on-tide") + 0.05) / (hexLuminance(match[1]) + 0.05);
    assert.ok(ratio >= 4.5, `Tide header on ${band}: ${ratio.toFixed(2)}:1`);
  }
});

test("Other map ink and focus are readable on parchment and land", () => {
  for (const surface of ["map-paper", "map-land"]) {
    const ratio = (luminance(surface) + 0.05) / (luminance("map-ink") + 0.05);
    assert.ok(ratio >= 4.5, `Map ink on ${surface}: ${ratio.toFixed(2)}:1`);
  }
});

test("white media controls contrast with translucent surfaces over white", () => {
  for (const [ink, opacity] of [
    ["sand-dark", 0.75],
    ["ocean-dark", 0.8],
  ] as const) {
    const color = resolveColor(ink);
    const composite = [1, 3, 5]
      .map((offset) => {
        const channel = parseInt(color.slice(offset, offset + 2), 16);
        return Math.round(channel * opacity + 255 * (1 - opacity))
          .toString(16)
          .padStart(2, "0");
      })
      .join("");
    const ratio = 1.05 / (hexLuminance(`#${composite}`) + 0.05);
    assert.ok(
      ratio >= 3,
      `White on ${ink} at ${opacity}: ${ratio.toFixed(2)}:1`,
    );
  }
});

test("case-study pain and opportunity pills have readable paired inks", () => {
  for (const [surface, ink] of [
    ["case-pain-surface", "case-pain-ink"],
    ["grass-light", "grass-dark"],
  ]) {
    const ratio = (luminance(surface) + 0.05) / (luminance(ink) + 0.05);
    assert.ok(ratio >= 4.5, `${ink} on ${surface}: ${ratio.toFixed(2)}:1`);
  }
});

test("body text and focus remain accessible on off-white surfaces", () => {
  for (const surface of ["page", "surface"]) {
    for (const role of [
      "text",
      "secondary",
      "muted",
      "accent",
      "accent-hover",
      "focus",
      "utility-blue",
      "utility-orange",
      "accent-complement",
      "utility-blue-complement",
      "utility-orange-complement",
      "text-complement",
    ]) {
      const foreground = luminance(role);
      const background = luminance(surface);
      const ratio =
        (Math.max(foreground, background) + 0.05) /
        (Math.min(foreground, background) + 0.05);
      const minimum = role === "focus" ? 3 : 4.5;
      assert.ok(
        ratio >= minimum,
        `${role} on ${surface}: ${ratio.toFixed(2)}:1 is below ${minimum}:1`,
      );
    }
  }
});

test("each matching dark ink is readable on its light paired background", () => {
  for (const [surface, ink] of [
    ["sand-light", "sand-dark"],
    ["grass-light", "grass-dark"],
    ["sunset-pink", "horizon-purple"],
    ["sky-light", "ocean-dark"],
  ]) {
    const ratio = (luminance(surface) + 0.05) / (luminance(ink) + 0.05);
    assert.ok(ratio >= 4.5, `${ink} on ${surface}: ${ratio.toFixed(2)}:1`);
  }
});

test("sand grain preserves text contrast even at its darkest possible pixels", () => {
  const texture = readFileSync(
    new URL("../src/assets/sand-texture.svg", import.meta.url),
    "utf8",
  );
  const alpha = texture.match(/<feFuncA[^>]*tableValues="([^"]+)"/);
  assert.ok(alpha);
  const opacity = Math.max(...alpha[1].split(/\s+/).map(Number));
  const grain = texture.match(/<feFlood[^>]*flood-color="(#[\da-f]{6})"/i);
  assert.ok(grain);
  for (const [surface, ink] of [
    ["sand-light", "ocean-dark"],
    ["sand-light", "sand-dark"],
    ["sky-light", "ocean-dark"],
    ["sunset-pink", "ocean-dark"],
    ["map-paper", "map-ink"],
    ["map-land", "map-ink"],
  ]) {
    const color = resolveColor(surface);
    const darkest = [1, 3, 5]
      .map((offset) => {
        const base = parseInt(color.slice(offset, offset + 2), 16) / 255;
        const fleck = parseInt(grain[1].slice(offset, offset + 2), 16) / 255;
        const blended =
          surface === "sky-light" || surface === "sunset-pink"
            ? base * (1 - opacity) +
              (base - (1 - 2 * fleck) * base * (1 - base)) * opacity
            : base * (1 - opacity) + fleck * opacity;
        return Math.round(blended * 255)
          .toString(16)
          .padStart(2, "0");
      })
      .join("");
    const ratio =
      (hexLuminance(`#${darkest}`) + 0.05) / (luminance(ink) + 0.05);
    assert.ok(
      ratio >= 4.5,
      `${ink} on textured ${surface}: ${ratio.toFixed(2)}:1`,
    );
    if (surface === "sand-light" && ink === "ocean-dark") {
      const foreground = resolveColor(ink);
      const faded = [1, 3, 5]
        .map((offset) => {
          const channel = parseInt(foreground.slice(offset, offset + 2), 16);
          const background = parseInt(
            darkest.slice(offset - 1, offset + 1),
            16,
          );
          return Math.round(channel * 0.9 + background * 0.1)
            .toString(16)
            .padStart(2, "0");
        })
        .join("");
      const fadedRatio =
        (hexLuminance(`#${darkest}`) + 0.05) /
        (hexLuminance(`#${faded}`) + 0.05);
      assert.ok(
        fadedRatio >= 4.5,
        `Inactive contents label on grain: ${fadedRatio.toFixed(2)}:1`,
      );
    }
  }
});
