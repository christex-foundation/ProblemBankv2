# AI Readiness Diagnostic contents

Text-only extraction of `AI Readiness Diagnostic.pdf`, World Bank (2026).
No pages, headers, footers, footnotes, references, or repeated text were deliberately removed.
The original PDF and existing `src/data/responses.tsv` are unchanged.

## Files

| File | Contents |
| --- | --- |
| `ai-readiness-diagnostic.tsv` | Complete embedded text, one record per PDF page, plus a separately labeled unverified image-OCR column. |
| `full-text.txt` | Independent extraction using `pdftotext -layout`, preserving spacing for reading tables and columns. |
| `tables.tsv` | 1,245 cells from 38 automatically detected table regions, identified by PDF page, table, row, and column. |
| `contents.tsv` | All 96 PDF outline entries, with heading levels and page destinations. |
| `links.tsv` | All 316 PDF link annotations, including external URLs and internal page destinations. URLs printed in the body also remain in the full text. |
| `image-text.tsv` | OCR results for all 23 embedded image occurrences, including empty results. No image files are included. |

## Importing the TSV files

The files use UTF-8 and tab delimiters. Cells containing newlines, tabs, or quotation marks use standard CSV-style quoting, with quotation marks doubled inside quoted cells. Import them as tab-separated files with `"` as the text qualifier. A physical line is not necessarily a complete record because content cells preserve line breaks.

`PDF Page` is the one-based physical page number, including covers and front matter. Printed page numbers remain in the content. `Section` identifies the latest PDF outline heading or headings encountered, rather than a manually inferred classification. Front matter before the first outline destination may have an empty section.

## Completeness and limitations

- All 117 PDF pages have a record, including the image-only final page.
- The main TSV's `Content` cells exactly match the PDF's embedded text extraction, character for character: 361,837 characters in total. This preserves the PDF's text-object order rather than rewriting or summarizing it. Use `full-text.txt` for an alternate layout-based reading order.
- All five TSV files were read back with a TSV parser and checked against their generated records, including multiline cells.
- All 23 embedded images were checked with English Tesseract OCR. The results are explicitly unverified. Most are noise from photographs; some identify cover logos. They are kept in separate fields so they cannot be mistaken for the report's embedded text.
- Table detection is automatic. Detected regions can include diagram or chart layouts and may split tables or merge cells. `missing_or_merged` marks cells returned without text by the detector. These exports supplement the complete page text; they are not a manually verified reconstruction of every table or chart.
- Chart labels and numeric values stored as PDF text are preserved. Values conveyed only through graphical positions, shapes, or colors have not been inferred or invented. PDF font encodings and OCR can introduce unusual characters, and OCR completeness is not guaranteed.

Python extraction and validation ran through `uv run --with pymupdf python`; text extraction used Poppler's `pdftotext`, and embedded-image text checks used Tesseract. No project dependencies or application code were changed.

Attribution: World Bank. 2026. Sierra Leone AI Readiness Diagnostic. © World Bank. The source PDF's rights, permissions, disclaimer, and AI disclosure are retained in the extracted text.
