import { unzipSync, strFromU8 } from "fflate";

const decode = (s: string) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");

/** Reads the text of a Word file in the browser. Word's automatic list numbers are not stored as text, so they are added back. */
export function docxText(bytes: Uint8Array): string {
  const xml = strFromU8(unzipSync(bytes, { filter: (f) => f.name === "word/document.xml" })["word/document.xml"]);
  let n = 0;
  return (xml.match(/<w:p[ >][\s\S]*?<\/w:p>/g) ?? [])
    .map((p) => {
      const t = decode((p.match(/<w:t(?: [^>]*)?>[^<]*<\/w:t>|<w:tab\/>|<w:br\/>/g) ?? []).map((x) => (x.startsWith("<w:t") && !x.startsWith("<w:tab") ? x.replace(/<[^>]+>/g, "") : " ")).join("")).trim();
      return t && /<w:numPr>/.test(p) && !/^\d{1,2}[.)]\s/.test(t) ? `${++n}. ${t}` : t;
    })
    .join("\n");
}
