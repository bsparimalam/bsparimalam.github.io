import{n as e}from"./rolldown-runtime-9C0vUP4u.js";var t=e({CONSTRUCTS:()=>n,GUIDE_CACHE:()=>i,SYNTAX_GUIDE:()=>r,withSyntaxGuide:()=>a}),n=[{id:`blank-lines`,mention:`blank line before`,example:`Intro:

- one
- two
`,selector:`ul li`},{id:`autolinks`,mention:`<https://example.com>`,example:`See <https://example.com>.
`,selector:`a[href='https://example.com']`},{id:`title-block`,mention:`Title Block`,example:`---
title: A Note
author: Ada
date: 2026-12-19
---

Text.
`,selector:`header.title-block h1.title`},{id:`title-lines`,mention:"`% Title`",example:`% A Note
% Ada
% 2026-12-19

Text.
`,selector:`header.title-block h1.title`},{id:`heading-attributes`,mention:`{#id .class}`,example:`## Name {#name .wide}
`,selector:`h2#user-content-name.wide`},{id:`spans`,mention:`[text]{.class}`,example:`Some [marked]{.aside} text.
`,selector:`span.aside`},{id:`underline`,mention:"`[text]{.underline}`",example:`Some [underlined]{.underline} text.
`,selector:`u`},{id:`divs`,mention:`::: {.class #id}`,example:`::: {.aside #box}
Inside.
:::
`,selector:`div#user-content-box.aside`},{id:`strikethrough`,mention:`~~strike~~`,example:`~~gone~~
`,selector:`del`},{id:`highlight`,mention:`==highlight==`,example:`Mind the ==gap==.
`,selector:`mark`},{id:`subscript`,mention:`~sub~`,example:`H~2~O
`,selector:`sub`},{id:`superscript`,mention:`^sup^`,example:`x^2^
`,selector:`sup`},{id:`alerts`,mention:`> [!NOTE]`,example:`> [!WARNING]
> Mind the gap.
`,selector:`div.alert.warning`},{id:`task-lists`,mention:`- [x]`,example:`- [x] done
- [ ] to do
`,selector:`input[type=checkbox]`},{id:`definition-lists`,mention:`definition lists`,example:`Term
:   The definition.
`,selector:`dl dt`},{id:`example-lists`,mention:`(@)`,example:`(@) First.

Text.

(@) Second.
`,selector:`ol li`},{id:`line-blocks`,mention:`line blocks`,example:`| Roses are red,
| Violets are blue.
`,selector:`div.line-block`},{id:`pipe-tables`,mention:`pipe`,example:`| a | b |
|---|:-:|
| 1 | 2 |
`,selector:`table th`},{id:`simple-tables`,mention:`simple`,example:`  a   b
  --- ---
  1   2
`,selector:`table th`},{id:`multiline-tables`,mention:`multiline`,example:`-------------
 a      b
 ----- -----
 one    two
 more   lines
-------------
`,selector:`table th`},{id:`grid-tables`,mention:`grid`,example:`+---+---+
| a | b |
+===+===+
| 1 | 2 |
+---+---+
`,selector:`table th`},{id:`grid-spans`,mention:`span columns or rows`,example:`+-------+-------+
| Group         |
+=======+=======+
| a     | b     |
+-------+-------+
`,selector:`th[colspan='2']`},{id:`table-captions`,mention:`Table: Caption`,example:`| a |
|---|
| 1 |

Table: One column.
`,selector:`table caption`},{id:`footnotes`,mention:"`[^1]`",example:`A claim[^1].

[^1]: The source.
`,selector:`section.footnotes`},{id:`inline-notes`,mention:"`^[an inline note]`",example:`A claim^[The source.].
`,selector:`section.footnotes`},{id:`citations`,mention:"`[@key]`",example:`As shown [@smith2020].
`,selector:`span.citation`},{id:`reference-links`,mention:`[text][id]`,example:`See [the docs][docs].

[docs]: https://example.com/docs
`,selector:`a[href='https://example.com/docs']`},{id:`figures`,mention:`figure`,example:`![A dot.](https://example.com/dot.png)
`,selector:`figure figcaption`},{id:`inline-math`,mention:`single dollar signs`,example:`Euler: $e^{i\\pi} + 1 = 0$.
`,selector:`span.math-inline`},{id:`block-math`,mention:"between `$$` lines",example:`$$
\\int_0^1 x\\,dx
$$
`,selector:`span.math-block`},{id:`mermaid`,mention:"language is `mermaid`",example:"```mermaid\nflowchart LR\n  A --> B\n```\n",selector:`pre.mermaid`},{id:`embedded-images`,mention:`Embedded Images`,example:`![dot][img-1]

[img-1]: data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z8DwHwAFAAH/q842iQAAAABJRU5ErkJggg==
`,selector:`img[alt='dot'][src^='data:image/png']`}],r='Syntax guide. The Markdown in this app is Pandoc\'s Markdown (Pandoc 3.15), with `==highlight==` and Alerts added. All the constructs below are valid: never report one as a mistake, never rewrite one, and keep each exactly as it is written unless the instruction is about it.\n\nPandoc is stricter than GitHub, and that is where mistakes come from:\n\n- A list, a quote, a table, a code fence and a heading each need a blank line before them, or the line above swallows them into its paragraph. `#Heading` with no space is text. A bare URL is not a link: write `<https://example.com>` or `[text](https://example.com)`.\n- Quotes, dashes and ellipses are made typographic (`"x"` is curly, `--` is –, `---` is —, `...` is …). Leave them as typed. A backslash before a character keeps it literal (`\\*`, `\\$`).\n\nConstructs:\n\n- Title Block: a block between two `---` lines at the very start, holding YAML (`title`, `subtitle`, `author` or `authors`, `date`, `abstract`; other keys show nothing; values are Markdown), or `% Title`, `% Author` and `% Date` lines. A Note with a title needs no `# Heading` of its own. Example: `---`, `title: Costs`, `author: Ada`, `---`, each on its own line.\n- Headings: `# One`, or one line underlined with `===` or `---` (never two lines); attributes follow, `## Name {#id .class}`. Spans: `[text]{.class}`, and `[text]{.underline}` for underline. Divs: `::: {.class #id}`, lines, then `:::`.\n- Marks: `**strong**`, `*emphasis*`, `~~strike~~`, `==highlight==`, `~sub~` and `^sup^`, with no space just inside the marks (a space within is written `\\ `, as in `~a\\ b~`). Inline `code`; raw HTML such as `<kbd>Esc</kbd>` is allowed and sanitised.\n- Line breaks: one newline in a paragraph is a space; a line ending in a backslash, or in two spaces, is a hard break.\n- Alerts: a quote whose first line is only a marker, one of `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]` or `> [!CAUTION]`, followed by `> ` lines, as `> [!WARNING]` then `> Mind the gap.` The marker is part of the syntax, not text.\n- Lists: `-`, `*` or `1.` items (a numbered list starts at its first number), with a sublist indented to the column of its parent\'s text, and each further paragraph or code block of an item indented the same way; task lists, `- [x]` and `- [ ]`; definition lists (a term line, then `:   The definition.`); example lists, `(@) text`, numbered on across the Note; line blocks, lines starting `| `.\n- Tables, four kinds, each kept exactly as written: pipe (`| a | b |`, then `|---|:-:|`, colons set alignment); simple (columns of text under a header line, then a dashed line per column); multiline (the same, cells over several lines, between dashed lines); grid (`+---+---+` borders, `|` rows, `+===+===+` under the header), where a cell can span columns or rows: `| Group |` with no inner `|` across two columns spans both. Never re-align a table\'s columns or change its borders unless asked. A caption is a paragraph `Table: Caption` or `: Caption`, before or after.\n- Code and rules: fenced code is three or more backticks or tildes, with the language after the opening fence (`~~~python`); indented code is four spaces, after a blank line. A quote starts each line with `> `. A rule is `---` or `***` alone, with blank lines around it: right under a line of text, `---` makes that line a heading.\n- Footnotes: `[^1]` in the text and `[^1]: The note.` on a line of its own; or inline, `^[an inline note]`. Citations: `[@key]` and `@key`.\n- Links and images: `[text](url "title")`; reference links `[text][id]` with `[id]: https://example.com` on a line of its own; e-mail `<name@example.com>`. An image alone in its paragraph, `![A description](pic.png)`, is a figure and the description is its caption; `{width=50%}` after an image sets its size.\n- Math, in KaTeX syntax: inline between single dollar signs, `$x^2$` (the opening `$` is not followed by a space and the closing `$` is not followed by a digit, so `costs $5 and $10` is plain text), and as a block between `$$` lines. What is inside is LaTeX: its backslashes, braces and underscores are not Markdown and are never spelling mistakes.\n- Diagrams: a fenced block whose language is `mermaid` holds Mermaid diagram source, such as `flowchart LR`. Its words are the diagram\'s own syntax.\n- Raw TeX is dropped when rendered, except `\\newcommand` lines, which define macros for the formulas after them. A line of HTML comment, `<!-- note -->`, is invisible.\n- Embedded Images: where a picture is used, `![alt][img-1]`; at the very end of the Note, one definition per line, `[img-1]: data:image/webp;base64,…`. The base64 data is never touched. In a request it is replaced by `…[84 KB omitted]`: keep that placeholder exactly as it is.\n\nNot syntax in this app, so plain text that must not be "fixed" into something else: `[TOC]`, `[LOF]`, `Figure:` and `Equation:` captions, MultiMarkdown\'s `||` and `^^` table cells, and a bare URL.',i={cachePrefix:r};function a(e){return`${r}\n\n${e}`}export{t as n,a as r,i as t};