import { parseFragment, serialize, type DefaultTreeAdapterMap } from "parse5";
import { isPreview, url } from "./paths";

// Source Markdown and code examples remain unchanged; transform only attributes
// on the compiled HTML tree. Also covers the author's raw HTML photo galleries.
export function rebaseMarkdown(html: string): string {
  if (!isPreview) return html;
  const fragment = parseFragment(html);
  function walk(node: DefaultTreeAdapterMap["node"]) {
    if ("attrs" in node) {
      for (const attr of node.attrs) {
        if (["href", "src", "poster", "action"].includes(attr.name))
          attr.value = url(attr.value);
      }
    }
    if ("childNodes" in node) node.childNodes.forEach(walk);
  }
  walk(fragment);
  return serialize(fragment);
}
