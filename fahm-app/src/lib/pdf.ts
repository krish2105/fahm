/** Reads text from a PDF in the browser. The file never leaves the device. */
export async function pdfText(file: File): Promise<string> {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  const pages: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const content = await (await doc.getPage(i)).getTextContent();
    let out = "";
    for (const it of content.items) if ("str" in it) out += it.str + (it.hasEOL ? "\n" : " ");
    pages.push(out);
  }
  // Join wrapped lines so each numbered term is one line
  return pages.join("\n").replace(/[ \t]+/g, " ").replace(/\n(?!\s*\d{1,2}[.)]\s|\s*\n)/g, " ");
}
