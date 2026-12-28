function encodeShieldSegment(text) {
  return encodeURIComponent(
    String(text ?? "")
      .replace(/-/g, "--")
      .replace(/_/g, "__"),
  );
}

export function buildShieldUrl({
  label = "build",
  message = "passing",
  color = "2ea043",
  style = "flat-square",
  logo = "",
}) {
  const cleanColor = color.replace(/^#/, "").trim() || "2ea043";
  const path = `${encodeShieldSegment(label)}-${encodeShieldSegment(message)}-${encodeURIComponent(cleanColor)}`;
  const params = new URLSearchParams();
  if (style) params.set("style", style);
  if (logo.trim()) params.set("logo", logo.trim());
  return `https://img.shields.io/badge/${path}?${params.toString()}`;
}

export function buildMarkdownSnippet(options) {
  const url = buildShieldUrl(options);
  const alt = `${options.label || "badge"}: ${options.message || ""}`.trim();
  const img = `![${alt}](${url})`;
  return options.linkUrl?.trim() ? `[${img}](${options.linkUrl.trim()})` : img;
}

export function buildHtmlSnippet(options) {
  const url = buildShieldUrl(options);
  const alt = `${options.label || "badge"}: ${options.message || ""}`.trim();
  const img = `<img src="${url}" alt="${alt}" />`;
  return options.linkUrl?.trim()
    ? `<a href="${options.linkUrl.trim()}">${img}</a>`
    : img;
}
