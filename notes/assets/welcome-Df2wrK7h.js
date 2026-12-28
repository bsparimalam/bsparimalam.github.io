var e=`---
title: Welcome to Notes
subtitle: A short tour
author: You
abstract: A tour of writing, reading and exporting in Notes. The lines at the top of this page, between the two rows of dashes, are its **Front Matter**, and they make the title block above. **Front Matter** on the Insert tab starts one.
tags: [welcome, guide]
---

Notes is a small place to write in Markdown. Nothing you write is kept by this app: your files are on your own drive, and nothing is sent anywhere unless you set up a model provider and use one of its features. This page is a file like any other: edit it, copy from it, or replace it with a new one.

## Writing

Press **Mod-E** to switch between Edit Mode and Read Mode. Everything below is written in plain text. In Edit Mode its picture (with its caption), equations and diagram are drawn in place, and their source comes back when the cursor reaches them. The dialect is Pandoc's Markdown, which is stricter than GitHub's: a list, a quote, a table or a heading needs a blank line before it, \`#Heading\` isn't a heading, and a bare web address isn't a link until it is written \`<https://example.com>\`. The **Syntax Guide** in the Tools tab lists it all.

You can write _emphasis_, **strong text**, ~~strikethrough~~, \`inline code\` and [links](https://developer.mozilla.org/en-US/docs/Web/HTML). A link can also point to a definition at the bottom of the file, like [this reference link][ref]. Quotes and dashes become typographic: "quoted" -- and so---on.

A few more marks: ==highlight== (\`==highlight==\`), H~2~O for subscript (\`H~2~O\`), x^2^ for superscript (\`x^2^\`) and [underline]{.underline} (\`[underline]{.underline}\`). A space inside a subscript or a superscript needs a backslash before it, as in \`~a\\ b~\`. Text in square brackets can take a class, \`[text]{.name}\`, and a heading can take an id, \`## Writing {#writing}\`.

### Lists and tasks

- A bullet
- Another bullet
  - A nested one

1. A numbered item
2. Another one

- [x] A finished task
- [ ] A task still to do

Term
:   A definition list is a term, then a colon and its definition.

(@) An example list is numbered on through the whole file,

and goes on after text in between.

(@) like this.

In Edit Mode, **Tab** puts a list item under the one above it, and **Shift-Tab** brings it back. Because Tab indents, press **Esc** and then **Tab** to leave the editor with the keyboard.

### Tables

Pandoc has four kinds of table. A grid table draws its borders and can merge cells, and it is the one that **Table** on the Insert tab writes. Its borders stay in line as you type, **Tab** and **Shift-Tab** go from cell to cell, and **Enter** starts a new line in a cell. **Merge cells** and **Split cell** are on the Format tab.

+---------+--------------+--------+
| Group   | Feature      | Needed |
+=========+==============+========+
| Writing | Editing      | No     |
|         +--------------+--------+
|         | Table Format | No     |
+---------+--------------+--------+
| Help    | Autocomplete | Yes    |
|         +--------------+--------+
|         | Compose      | Yes    |
+---------+--------------+--------+

A pipe table is shorter to type by hand, and **Convert to grid table** on the Format tab turns it into a grid table:

| Feature                  | Needs a model provider |
| ------------------------ | :--------------------: |
| Editing and Read Mode    |           No           |
| Table Format and Export  |           No           |
| Autocomplete and Compose |          Yes           |

Table: Which features need a model provider.

Put the cursor in either and press **Mod-Alt-F** to tidy it. A simple table has no pipes: the columns line up under a header line, and a dashed line says where each one is.

  Feature      Shortcut
  ------------ ---------
  Table Format Mod-Alt-F
  Review       Mod-Alt-P

A multiline table lets a cell run over several lines, and is set between two dashed lines.

------------------------------------------------
 Part         What it holds
 ------------ -----------------------------------
 Ribbon       Every command, in five tabs.

 Outline      The headings of the file, to jump
              to, beside the text.
------------------------------------------------

### Code, quotes and boxes

\`\`\`ts
function greet(name: string): string {
  return \`Hello, \${name}!\`;
}
\`\`\`

> A quotation looks like this.

> [!NOTE]
> An Alert like this one is a quote that starts with a marker.

> [!TIP]
> Alerts come in five kinds: NOTE, TIP, IMPORTANT, WARNING and CAUTION.

::: {.aside}
A div gathers blocks under a class, between lines of three colons.
:::

Line blocks keep each line as it is:

| Roses are red,
| Violets are blue.

## Beyond plain text

### Math

Write math between dollar signs, such as $e^{i\\pi} + 1 = 0$, or on its own lines:

$$
\\int_0^1 x^2 \\, dx = \\frac{1}{3}
$$

### Diagrams

A fenced block marked \`mermaid\` becomes a diagram:

\`\`\`mermaid
flowchart LR
  Write --> Read --> Export
\`\`\`

### Symbols and emoji

**Symbols & emoji** on the Ribbon's Insert tab searches every character by name, such as "rightwards arrow" or "grin", or by code point, such as U+2192. Enter puts the one you choose at your cursor. It needs no network.

### Footnotes and citations

A footnote sits at the end of the sentence that needs it.[^1] A short one can be written in place.^[Like this, with no definition below.] A citation, [@smith2020], is shown as it is written, with no bibliography, unless \`citeproc\` is turned on (see below).

### Images

Paste a picture, drop one on the editor, or press **Image** on the Ribbon's Insert tab. The picture is stored inside this file, and its data folds into one line in Edit Mode. An image on a line of its own is a figure, and its description is its caption.

With an Image model set up in Settings (Gemini or ChatGPT), you can ask for a picture in the **Prompt bar**, such as "draw a robot reading these notes". The bar shows the drawing prompt for you to change; the Image model is asked only when you press **Generate**, and is given your file as background and the pictures you selected. The picture goes into the file only when you **Accept** it.

![A small landscape, kept inside this file.][img-1]

### Pandoc options

Pandoc's options can stand under \`options:\` in the Front Matter, such as \`table-of-contents\`, \`number-sections\` or \`citeproc\` (citations from \`references:\` there); **Front Matter** on the Insert tab writes a few out. They apply in Read Mode, print and exports, and one that can't is named above the page.

## Getting around

| Shortcut  | What it does                           |
| --------- | -------------------------------------- |
| Mod-K     | Go to the Command Box                  |
| Mod-E     | Switch between Edit Mode and Read Mode |
| Mod-O     | Open a file                            |
| Mod-S     | Save file                              |
| Mod-F     | Find (the Edit tab's Find field)       |
| Mod-Alt-M | Comment on the selection               |
| Mod-Alt-G | Go to the Prompt bar                   |
| Mod-Alt-P | Review the selection or block          |
| Mod-Alt-V | Show comments & changes                |

The **Outline** lists this file's headings and goes to the one you choose. In a wide window it sits beside the text and stays open as you write, and the Outline button at the top left hides it and shows it again; in a narrow one the button opens it as a drawer.

The **Ribbon** under the top bar has a tab for each kind of command, and the **Command Box** finds any of them: press **Mod-K** and type a few letters. It only finds commands: to ask a model for something, use the **Prompt bar** at the bottom. The status bar counts the words, and **Word count** in the Tools tab says more. Until you save it, a file exists only in this page (if you lose text you hadn't saved, **Recover** in the File tab may still have a copy, for 30 days): in Chrome and Edge, **Save…** in the status bar (or **Mod-S**) chooses a file, and from then on it is saved as you type; in other browsers **Mod-S** downloads the file. You can work offline once the app has loaded.

## Suggestions and Comments

A change that is proposed, by a model or by you, is written into the file as a **Suggestion**, and counts only once it is accepted. Notes works {~~without a network connection~>offline~~} once it has loaded: put the cursor on that change and choose **Accept** or **Reject**.

A **Comment** is a remark that Read Mode and Export leave out, and that can be an instruction for the model. {==This sentence is rather longer than it needs to be, as sentences that nobody has gone back to very often are.==}{>>Make this shorter.<<} Put the cursor on it: with a model provider set up, **Delegate** hands the Comment to your model, and **Delete** takes it away. **Show comments & changes** in the Tools tab (**Mod-Alt-V**) opens a panel beside the text that lists every Suggestion, Comment and Correction, with the same buttons, and **Delegate all** takes the Comments one after another; **Show in panel**, in the tooltip of a change, opens it there. \`/auto-edit\` in the Prompt bar decides on all of them for you, in one step you can undo. **Review the file**, in the Tools tab, reads the file and its pictures, or what you selected, underlines small fixes and writes the rest in as Suggestions and Comments, checking facts and links on the web where your model can; to say what it should look for, type \`/review\` and that in the Prompt bar.

## Writing with help

Autocomplete, the Prompt bar, Review and Watch use a model from a model provider. To set one up, open Settings from the Ribbon's File tab, choose Claude, ChatGPT, Gemini or Ollama, and paste a key (Ollama needs none). Nothing is suggested, and nothing is sent, until you do.

When you pause, **Autocomplete** offers grey text: \`Right Arrow\` (\`Space\` on a touch screen) takes a word of it, \`Down\` and \`Up\` (or a tap) go through the other ways of going on, and \`Esc\` puts it away.

**Watch** reads the paragraphs you change and underlines mistakes, and from time to time the whole file, showing what it finds over the text for you to accept, keep or dismiss. Settings switches it off.

Select some text with the mouse and wait a second, or right-click it (long-press on a touch screen, or press the Menu key), and the **Context Menu** opens by it. Its Tool row (Cut, Copy, Paste and the three kinds of list) and its Format row (Bold, Italics, Underline, Highlight, Strikethrough, Subscript and Superscript) need no model provider. With one, five **Smart Actions** stand under them: things you may want to ask for next, the likeliest first. One click runs one on the selection; \`Up\` and \`Down\` move through them and \`Enter\` runs one. Opening the menu sends the selected text and the text around it to your Helper, which guesses them; turn that off by editing the \`smart-actions\` Skill, or stop the menu opening by itself in Settings.

The **Prompt bar** at the bottom of the window takes what you want done (_shorter_, _add a sentence on cost_, _what does this mean?_). \`Mod-Alt-G\` goes to it and \`Esc\` goes back to the text; \`Enter\` sends, **+** adds files or a Skill, and the button beside **Send** chooses the model that answers. It is about the selection, which a chip above the bar counts, or else the whole file. A change is written into the file as Suggestions, and an answer is shown in the bar, with **Copy**, **Add to context** (which sends it with your next request) and **Insert below**. With text selected, the empty bar shows the likeliest Smart Action in grey: \`Right Arrow\` (\`Space\` on a touch screen) takes it a word at a time. One Task runs at a time: **Stop** ends it, and what you had typed stays. Import, Export and Dictation show there too.

What a model is asked is written in a **Skill**, a Markdown file. **+** in the Prompt bar lists them: choose one, **Edit** it, switch it off, or add your own. Type \`/\` in the bar to run one by name, such as \`/format-table\`. As you write there, the bar offers the Skills that fit (click one, or press \`Tab\` and \`Enter\`), and your Helper attaches those it is sure of: what you have written, the selection and the headings go to it each time you pause, until you edit the \`choose-skill\` Skill to stop that. Any number can go on one prompt, each with **×**, and they run as one Task: \`/grill-me\` asks first, \`/auto-edit\` decides, the work is done, and \`/review\` reads it. **+** also adds files to what you ask next: nothing of them is sent until you ask. Tick **Embedded images** there for the file's pictures to go along. Answers, and what a model did, show in the bar, which also asks when what you ask is unclear; while a result shows, a word such as "shorter" follows it up. Before a large request, \`/grill-me\` asks you about it first, and writes your answers down as Decisions. When an answer goes wrong, **Export log…** in Settings saves exactly what was sent and what came back.

## Import and export

**Export** in the File tab writes a file as Word, OpenDocument, PowerPoint, EPUB, HTML, LaTeX and more, or as PDF through print, and math and diagrams come with it. **Import** brings a file of another kind in as a new file. Both ask how: **Convert locally**, which sends nothing, or a model, which is given the whole file and checks its own work. A model is how a PDF, a picture or a recording comes in, and how CSV, JSON or a format you describe is written.

## Privacy

Notes has no server, and nothing is sent to us. Your settings, keys, Skills, logs and copies of unsaved text are kept only in this browser, to make the app work and to recover lost text. If you set up a model provider, your whole file or parts of it, with its comments, pictures and attached files, may be sent to it, sometimes without your asking, as with Autocomplete. That provider's privacy policy applies. Pictures linked from the web are loaded from their own addresses.

[^1]: Footnotes are collected at the bottom of the page in Read Mode.

[ref]: https://pandoc.org/MANUAL.html#pandocs-markdown

[img-1]: data:image/webp;base64,UklGRjgFAABXRUJQVlA4ICwFAABQIACdASrwAHgAPlEmkEWjoiGT7CQAOAUEsbdv+mXKPnfDPp0WP+07yv/DMAz63MVHzPxw/I7tWJC4gh+d+3LtAeJZ03vMB+uv7R+916HvQA/onUAegB+qvppftB8Hn7Yfsx7Z7lYxQEqp7INQTybvW76AH7YjH8YW0V+Y5gbStX//Tf/wMgs57f4oBepQ4KJ//+r//3p////AyHhCFhkpOPUq2nSWovB/9JK3MP/9S5P9I//jXlmPHJu/5QMbGXxBf+V/bPUP+8t77QbSFpdLtnMcJ1xtHwP//+g2awb3fnJ3TWWseJvvUPOe9FjXZOGn8IHgQJ9yKJ+VuF8WFOqKe8AvxE6T750n1AAA/vAHK4B1/64CosdJmM/8guYXwJ5ux94ksmMMK90Mutk+Q8U+5v/0wdkRzT/jmckDE6cWytkG1FqEbEdVzXdGnI9Po0mPRpSv9bOIBA5HP1qG1qfKk3HMgisGkinuPHDT+TixilyVIWj9Y3rh8r3N1yWHEtq315H3/lU5gn5G6NR7HokZwHLX39eqm+Q23oRCY+LL60cYEhmNX3id/4c+fbsm6u5MfkDPUcJ5EuZfG8YgepxcSX2lx77+bmxbZFRHJOqW9sCj/IU+lRX/fdMT9+soyql9Fdr48LgTLiDeD36bONH+S6EOcE66MDx34Ko2yB9UNPf6jZoJQyl76NlsHyterDMGh7yetgg4OSFuCHEzuYKs97RACIDf3P8dLRdBkPjHNK+DBeB9nRN4F8Pvuc5wBgwwvRTfJkJM5vrnhtHRfvqJ1k+BNbyfiW5oMYgQakoqAaEffMHufeBEHwotVbjfTA43ktgq8uDrgwvzVcNmM+RhgXdrb2eJ4mcADa84RAFqB3YFqX4PCrZCxVaIEcOrfSw7VgXHnbi8cA5nffbo7Fr4ThAxBmouK6r+je+ayHTdaDH1/FFVZg+SH+cgsbFt0SsvVR9xNPsvprPh2/CtedIC+oJnonaMHxUK8qLL9XrUjRtN/N4bnr5e6MR69sY3FvzLP0YOeIPVlPKA2glenDNX8mlFrtu3yWGCz6V+ZMDWPM7x/vPVpr0lprhMNynirPxr4VD3Qi4dN/aczzhY7cBwAeLYO7WPxkAma6MvTfGerWVWtLlA+IugyHxjqS/ogOf8r3X5qWJjEVlFuS3EGeUDg84cqvPJO0o4CvHNNdvZNpqKG++1WbSjxwQCZ8zetTn8WELJNN9dv1oAXEUaPHdOjkie+/m+GbH8DgcGdeknCbbMjFJQiOkSEwXxjB625nnd8UaTqvagbh/J7WonXb978+0t283mzGbb4dWMc2Cf/+6uxniJh2IMUDkUvfqW+P/kuhpdTQsM/DkzgBp1f/UycJ06V8JNbB5HFf0CL461tG5ONFlHhreU/d+Cmiffd934KaGKTn2OysRzbIjLApo4ltxICLy/rv11XY82OMItP9JDktiFRP5zxF4l3xRRTawS4A+7QF10ANgcMesleMk6Qcab1oVnchO7rBPPuvOq69ywCFC1TTzttPSU95srT/Xs5Uu4xya4itqer4mOyUXbNChyrC9hD4Q7kL+CN7e8kSaR8Rirzw629nas3heVH+fjGQaz5aYxSFE27lmFRjoTsnIhFFFu8o2wqndAArpZG/pX3f8nsYl0dEDQ04+l3aAT00TS6QBLpnJh9fFc3zOBJ/B3oBSaoTRHoD+8tnq6WeoDJLltqlIH8IM5i8tmsQyU9TnoU9ahypQ6+HAAacAAAAAAAAA2EgAAAAAA
`;export{e as default};