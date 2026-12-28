import test from "node:test";
import assert from "node:assert/strict";
import {
  buildHtmlSnippet,
  buildMarkdownSnippet,
  buildShieldUrl,
} from "../src/badge-builder.mjs";

test("buildShieldUrl escapes dashes and formats params", () => {
  const url = buildShieldUrl({
    label: "next-js",
    message: "15.5",
    color: "#2ea043",
    style: "for-the-badge",
    logo: "nextdotjs",
  });
  assert.equal(
    url,
    "https://img.shields.io/badge/next--js-15.5-2ea043?style=for-the-badge&logo=nextdotjs",
  );
});

test("buildMarkdownSnippet wraps with link when provided", () => {
  const md = buildMarkdownSnippet({
    label: "license",
    message: "MIT",
    color: "blue",
    style: "flat",
    linkUrl: "https://github.com/sandrosyahmed",
  });
  assert.ok(md.startsWith("[![license: MIT]("));
  assert.ok(md.endsWith("](https://github.com/sandrosyahmed)"));
});

test("buildHtmlSnippet outputs valid anchor tag when linkUrl is set", () => {
  const html = buildHtmlSnippet({
    label: "status",
    message: "live",
    color: "brightgreen",
    style: "flat-square",
    linkUrl: "https://example.com",
  });
  assert.ok(html.includes('<a href="https://example.com"><img src="'));
});
