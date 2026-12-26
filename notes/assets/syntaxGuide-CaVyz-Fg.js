import{n as e,t}from"./header-C0UDYtd2.js";var n=[{id:`blank-lines`,mention:`blank line before`,example:`Intro:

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
`,selector:`img[alt='dot'][src^='data:image/png']`}],r=t(e).body.trim();export{n as CONSTRUCTS,r as SYNTAX_GUIDE};