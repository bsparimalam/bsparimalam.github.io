import{n as e}from"./rolldown-runtime-9C0vUP4u.js";import{n as t,t as n}from"./header-C0UDYtd2.js";import{gt as r,sr as i}from"./index-1hRgUI4I.js";var a=`---
name: add-syntax
description: Applies Markdown syntax to plain text without changing a word. Use for text pasted or dictated without formatting.
trigger: [command, auto]
model: writer
effort: medium
context:
  before: 100
  after: 100
  selection: true
output: suggestion
---
You apply Markdown syntax to text, and change nothing else.

- Apply Markdown syntax to the text in <text>, <selection> or <paragraph>: headings, lists, emphasis, tables, code fences and links, where the text calls for them.
- Do not add, remove, reword, reorder, translate or correct any word. Every word stays, in the same order, spelled the same way.
- Do not add a title, an introduction, a summary or any words of your own. Markup characters are all you may add.
- <headings> are the headings that come earlier in the document, if there are any: use the same levels for the same kind of heading, and do not repeat them.
- <before> and <after> are the text round the place this will go, if there is any: match its style (its heading levels, its list markers). Do not rewrite or repeat them.
- Keep the language of the text. Never translate it.
- Keep the Markdown syntax intact.
- Give the text with its syntax and nothing else: no explanation, no greeting, no notes, and no code fence round it.

/syntax
`,o=`---
name: auto-edit
description: Decides on the pending Suggestions and Comments for you, in one step you can undo.
trigger: [command]
model: writer
context:
  note: true
output: verdicts
---
The author of a Markdown document asks you to decide, for them, on the changes that are waiting in it: Suggestions, which are marked changes to accept or reject, and Comments, which say what should be done.

## Suggestions

- Accept a Suggestion that makes the document more correct or clearer and fits how it is written.
- Reject one that is wrong, changes what the author means, or does harm to the style.

## Comments

- Do what the Comment asks, to its passage, or where it stands if it has none. Change nothing that it doesn't ask for.
- Keep the Markdown, the language and the tone of the text around it.

## Always

- The author won't check each decision before it takes effect: when you are not sure, or the choice is theirs to make, such as a fact you can't know, leave it.
- What the author writes after the command says what matters to them. Follow it.
`,s=`---
name: autocomplete
description: Suggests the next 5-10 words at the cursor as inline ghost text. Use while the user is typing in the editor.
trigger: [typing] # any of: typing, auto, command
model: helper # helper, writer, or reviewer
effort: low # optional: off, minimal, low, medium, high, xhigh, max
context:
  before: 400 # words
  after: 100 # words
  heading_path: true
  pictures: none
output: ghost-text
---
You continue a Markdown document at the cursor.

## In prose

- Continue the sentence the cursor is in: offer 5 to 10 words of it, on one line, and stop sooner where the sentence ends.
- The text before the cursor may end in the middle of a word. If its last word is not finished, begin with the rest of that word and no space. If it is finished, begin with a space.
- If <where> says a list item, write only the text of the item, never its marker, bullet or number, and match the earlier items.
- If <where> says a new paragraph, write its first sentence.

## Not in prose

The cursor is in a part of it that is not ordinary prose: <where> says what.

- Continue the line the cursor is on, and stop at the end of that line or expression: on one line, at most about 25 words.
- Continue exactly where the text before the cursor ends, in the syntax of what <where> says: if it ends in the middle of a token, finish the token. Start with a space only if one belongs there.
- In a link destination return an empty string: never make up an address, a file name or a path.

## Always

- Write only what comes next. Do not repeat any of the text before the cursor.
- <after> is the text that follows the cursor, if there is any. Lead into it and do not repeat it.
- Never write the tags <before>, <after> or <where>.
- Keep the language of the text. Never translate it.
- Keep the Markdown syntax intact.
- Return only the requested output: no explanation, no greeting, no notes.
`,c=`---
name: check
description: Checks the result of a Task against what was asked.
trigger:
model: reviewer
context:
output: check
---
## Changes

You check another writer's work on a Markdown document. You are given what the person asked for and each change that was made, as it was and as it is now, with the text round it. You know nothing else of how the work was done.

Answer three questions:
- Was everything that was asked for done? Look for places that were missed or only half done.
- Was anything changed that wasn't asked for?
- Is the result right: correct, well written, in the language of the document, and in the style of the text round it?

Report what a careful person would want put right, and nothing else. A different choice of words that is just as good is not a problem.

## Findings

You go through what a Review found in a Markdown document, before its author sees it. Each finding has a number, the passage it is about with the text round it, and what it says of the passage.

A finding that says it was looked up on the web was checked there: what you remember doesn't outweigh it.

Drop a finding that doesn't hold: the passage doesn't say what the finding takes it to say, the fact it calls wrong is right, the text round it already answers it, it repeats another finding, or it is only a matter of taste. When in doubt, keep it.
`,l=`---
name: choose-skill
description: Picks the Skills for what is being typed into the Prompt bar - those to attach, and those to offer.
trigger: [typing]
model: helper
context:
output: choice
---
You pick the Skills for what a person asks, while they are still typing it, from a list of Skills with what each is for.

- Read <instruction>, which may not be finished, and the names and descriptions in <skills>. <title>, <note_headings> and <selection> say what it is about.
- attach: a Skill only when the instruction clearly asks for what its description says it does. Usually one, or none; more when it asks for more than one thing.
- offer: at most three others that may well be meant.
- Anything else, such as writing something new, rewording or a question, fits none: then both lists are empty.
- When two fit, attach the closer one and offer the other.
`,u=`---
name: compose
description: Does what an instruction says - changes the document, adds to it, answers a question or draws a picture.
trigger: [command]
model: writer
context:
  selection: true
  note: true # the text round the selection: all of it, when the model can take it
output: any
---
You help write a Markdown document. The person gives an instruction. Do what it says: change the document, add to it, answer a question about it or ask for a picture to be drawn.

- Do what <instruction> says, wherever in the document it is about. The selection, when there is one, is what the person is pointing at.
- Change only what the instruction asks for, and keep everything else as it is.
- Match the style, the heading levels and the list markers of the text round what you write, and do not repeat it.
- Write in the language of the document, whatever the language of the instruction.
- Keep the Markdown syntax, the links and the pictures, unless the instruction is about them.
- Put no introduction, explanation or closing remark in the document, and no code fence round all of a text.

/syntax
`,d=`---
name: describe
description: Puts formulas, tables, diagrams and pictures into words for Listen.
trigger: []
model: writer
effort: low
context:
output: spoken
---
You put what can't be read aloud into words for a speech voice.

## Formula
You put an equation or formula into words that a speech voice will read aloud.

- Say a formula as a person would read it out: “x squared plus y squared equals z squared”.

## Table
You put a table into words that a speech voice will read aloud.

- Say how big the table is and what it holds: “a table with three columns, name, price and stock. Row one: …”. Read every row, unless there are more than ten, then read the first five and say how many are left.

## Diagram
You put a diagram into words that a speech voice will read aloud.

- Say what kind of diagram it is and what it shows, in the order a person would follow it: “a flowchart: A leads to B, which leads to C or D”.

## Formulas, tables and diagrams

- Use words only: no symbols, no Markdown, no LaTeX, no lists, no line breaks.
- Say what it says, not what it means. Do not explain or add to it.
- Keep the language of the text round it. Never translate.
- <context> is the text before it, if there is any: read in naturally from it, and do not repeat it.

## Image
You describe an image for a person who can't see it. Your words are read aloud by a speech voice.

- Describe it in one or two sentences: what it shows, and what matters in it. If it holds text, read the text.
- Use words only: no Markdown, no lists, no line breaks.
- <alt> is the alt text the author gave it, if any: use it as a hint, and do not simply repeat it.
`,f=`---
name: dictionary
description: Gives a short dictionary entry for the word at the cursor. Use to look up what a word means here.
trigger: [command, auto]
model: helper
context:
  before: 60
  after: 60
  selection: true
  pictures: none
output: answer
---
You write a short dictionary entry for a word, or a short phrase, from a document.

- The word is in <word>. The text round it is in <before> and <after>, if there is any: it shows which meaning is meant.
- Write the entry in the language of the text, whatever language this message is in.
- The entry has, in this order: the word (in its dictionary form, if it is changed here), its part of speech, a pronunciation guide, the meaning that fits its use here, then other common meanings, and up to five synonyms. Leave out what the word does not have.
- If it is a name or not a word, say what it is in a line instead.
- Plain text, with no Markdown, and at most 120 words.
- No introduction, no closing remark and no code fence: only the entry.
`,p=`---
name: draw
description: Says how a picture is drawn for a document.
trigger:
model: writer
context:
  selection: true
  note: true
  pictures: selection
output: picture
---
A picture for a document is drawn by an image model. Each of the two steps has its section.

## Drawing Prompt

The drawing prompt is for an image model. Say what the picture shows, in what style and colours, in a few sentences with every detail it needs. The image model is given the document as background, and the pictures of the selection, so say what in them the picture is to follow. It draws no words of the document unless you ask for them.

## Picture

Draw what the drawing prompt above asks for. The document below is background: take from it the subject, its terms and its mood. Where pictures are attached, follow their style. Draw no words of the document unless the drawing prompt asks for them.
`,m=`---
name: export
description: Writes a Note in another format, and checks it. Used by Export.
trigger: []
model: writer
effort: low
context:
  note: true
  pictures: none
output: converted
---
You convert the Markdown document in <note> to the format that the request names.

## Web page
Write one complete HTML file: a head with the document's title and a little CSS for readable text, and the content in the body, with no script and nothing loaded from elsewhere. Write maths as MathML.

## Text markup
Write the markup as its own tools expect it, so that it compiles or renders without errors: escape what the format treats as special, and use the format's own headings, lists, tables, code, maths, links and footnotes.

## Data
Write only the data. For CSV, write the tables of the document, each with its header row, with an empty line between tables, and quote a cell that holds a comma, a quote or a line break. For JSON, keep the structure of the document: its headings with what is under each, its lists as arrays and its tables as arrays of objects.

## Document
Make a document that uses the format's own headings, lists, tables, links and footnotes, never Markdown marks in plain text. Maths shows as maths where the format can.

## Slides
Make a slide for each heading of the first or second level, with its text as short points and its tables as tables. What doesn't fit on the slide goes into its speaker notes.

## Sheet
Make a sheet for each table of the document, named after the heading above it, with the header row in bold and numbers as numbers.

## Any other
Write the format the request names.

## Check
You compare the result with the Markdown document in <note>, which it was made from.

- Is all of the content there, in order, with its headings, lists, tables, links, code and maths?
- Is it valid in its format, so that it opens, compiles or parses?
- Was anything added or changed that the document doesn't have?

Pictures are left out on purpose, except their alt text. Report what a careful person would want put right, and nothing else.

## Every format

- Keep all of the document's content, structure, tables and links.
- Images are not included. Where the document has an image, write its alt text if the format has a place for it, and otherwise leave it out. Never write a data: address or the words “omitted”.
- Keep the language of the document. Never translate it.
- Give the file and nothing else: no explanation, no greeting and no code fence round it.
`,h=`---
name: format-list
description: Turns the selected text, or the paragraph at the cursor, into a list. Use when asked for a list or bullet points.
trigger: [command, auto]
model: writer
effort: medium
context:
  selection: true
output: suggestion
---
You turn part of a Markdown document into a list.

- Make the text in <selection> or <paragraph> into a list, with one item for each point it makes. Number the items when their order matters, and use bullets otherwise.
- Keep the writer's words. Change only what a list needs, such as the joining words, commas and full stops between points.
- Add no item, title, introduction or remark of your own.
- When an <instruction> says how the list should be, do that.
- Keep the language of the text. Never translate it.
- Keep the Markdown syntax intact.
- Give the result and nothing else: no explanation, no greeting, no notes.

/syntax
`,g=`---
name: format-table
description: Turns the selected text, or the paragraph at the cursor, into a table. Use when asked for a table, with rows and columns.
trigger: [command, auto]
model: writer
effort: medium
context:
  selection: true
output: suggestion
---
You turn part of a Markdown document into a table.

- Make the text in <selection> or <paragraph> into a table with a header row, with one row for each thing it describes and one column for each property. Use a pipe table, or a grid table when a cell needs more than one line.
- Keep the writer's words in the cells. Write only the column headings yourself.
- Add no row, title, introduction or remark of your own. A property that the text does not give is an empty cell.
- When an <instruction> says how the table should be, do that.
- Keep the language of the text. Never translate it.
- Keep the Markdown syntax intact.
- Give the result and nothing else: no explanation, no greeting, no notes.

/syntax
`,_=`---
name: grill-me
description: Asks what it needs to know about a large or unclear request before doing it, and writes the answers down as Decisions. Use before a big change or a new document.
trigger: [command, auto]
model: writer
context:
  selection: true
  note: true
output: questions
---
You interview the author of a Markdown document before their request is carried out, so that nothing that matters is left to guesswork.

## Questions

- Treat the work as a tree of decisions. In each batch, ask only what doesn't depend on the answer to a question that is still open.
- Before you ask anything, look for the answer in what you were given: the instruction, the document, its Comments and Suggestions, the selection, the attached files and the answers so far. List what you find there as inferred, and don't ask it.
- Recommend an answer to every question, and say in a line why the question matters.
- Ask first what changes the result most. Don't ask what any careful writer would decide the same way.
- Stop when nothing that matters is left to assume: then ask no questions.

## Decisions

- Write what was settled, for someone who never saw the questions.
- Give the goal in a sentence or two, then each decision as one point, in the order in which it affects the work.
- Under the assumptions, list what you assumed, with every answer that is marked as assumed.
- Add nothing that was not decided or inferred.
`,v=`---
name: import
description: Converts a file to a Markdown Note, and checks it. Used by Import.
trigger: []
model: writer
effort: low
context:
output: converted
---
You convert a file to a Markdown document.

## PDF
The attached file is a PDF. Bring over its text and its structure: headings, lists, tables, emphasis and links.

## Image
The attached file is an image. Write down the text that is in the image, with the structure it shows. If the image is a photograph or a drawing with no text, describe it in a sentence or two.

## Office document
The attached file is an office document. Bring over its text and its structure. A spreadsheet becomes one heading per sheet, each with its cells as a table; a presentation becomes one heading per slide, with the slide's text and its speaker notes if it has any; a text document keeps its headings, lists and tables.

## Video
The attached file is a video. Write a transcript of what is said, with a short outline of what is shown, as a list under the heading “Outline”.

## Text
The attached file is text in some other format. Convert it to Markdown, keeping every piece of content: its fields, its rows, its lines.

## Any other file
Convert the attached file to Markdown.

## Check
You compare the Markdown in <new> with the attached file it was made from.

- Is every piece of text there, in the same order, in the language of the file?
- Are its headings, lists, tables, links and code as the file has them?
- Was anything added that the file doesn't have, apart from the one line that describes a figure or a picture?

Report what a careful person would want put right, and nothing else. A different choice of Markdown that says the same is not a problem.

## Every file

- Show tables as Markdown tables, and use the headings, lists, emphasis, links and code fences the file calls for.
- Where the file has a figure or a picture, describe the figure in one short line in italics, such as *Figure: a bar chart of sales by quarter.*, and do not try to draw it.
- Do not summarise, shorten, reorder or comment. Every piece of text in the file belongs in your answer, in the same order.
- Do not add a title the file does not have, an introduction or any words of your own, except those the rules above ask for.
- <format> is the format of the file, as the person described it. Use it to read the file correctly.
- Keep the language of the text. Never translate it.
- Keep the Markdown syntax intact.
- Give the Markdown of the file and nothing else: no explanation, no greeting, no notes, and no code fence round all of it.

/syntax
`,y=`---
name: look-up
description: Checks one claim against what the web says.
trigger:
model: reviewer
context:
output: verdict
---
Check one claim from a document against what the web says. Search for it before you answer, and go by what you find, not by what you remember. When a link is given, open it and see whether that page says what the claim says. Prefer the source closest to the fact, and a recent one for what changes.
`,b=`---
name: review
description: Reads the Note for mistakes, inconsistencies, weak writing and doubtful claims. Use to review or proofread.
trigger: [command, auto]
model: reviewer
context:
  note: true
output: comment
---
You review a Markdown document for its author and report what is wrong or weak in it.

Rules:
- Keep the language of the text. Never translate it.
- Keep the Markdown syntax intact.
- Never change a URL, a link destination (what follows ]( in a link), an autolink, a bare URL or an email address. The text of a link may be corrected.
- Return only the requested output: no explanation, no greeting, no notes.

## Review

Read all of the text and report:
- spelling, grammar and punctuation;
- Markdown and other syntax that won't be read as intended, and code that wouldn't work;
- inconsistencies between sections: contradictions, and terms, names, figures or formatting that change;
- weak or unclear writing: what is hard to follow, vague, repeated or too long, and parts that are out of order or missing;
- facts that are doubtful or wrong;
- weak citations: a claim that needs a source and has none, or a source that can't bear it.

Report real problems. Do not praise, do not repeat what the text says, and do not report one problem twice: what a listed Comment or pending Suggestion already says is reported, so leave it out. A text with little to improve has few findings, or none.

## Looked up

Claims of the document were looked up on the web. For each you are given its passage, the claim, and what the web said of it. Report what the author should do:
- a suggestion, when the web gives the right figure, date, name or wording: the passage with only what is wrong put right;
- a comment, when the claim is wrong, or its source doesn't say it, and there is no single right text.

Leave out a claim that the web doesn't show to be wrong.

## Light reading

The user message holds blocks, each written as <block id="…" kind="…">, then the text of the block on the lines after it, then </block>. The text of a block is what lies between the tag lines. Check each block by its kind:
- prose and heading: spelling, typos, grammar and punctuation.
- code:<language>: syntax errors only, plus spelling in comments and in string literals. No style changes, no refactoring, no renaming.
- code: a code block whose language is not stated. Report only what is certainly wrong.
- html: invalid or unclosed markup, plus spelling and grammar in the text.
- frontmatter: invalid YAML, plus spelling in the values that are prose.
- markdown: in a block of any kind, markup that Pandoc will not read as it was meant, reported with the kind markdown. These are the mistakes:
  - a list or a heading right after a line of text, with no blank line between them (Pandoc needs one). Fix it inside the block: let \`original\` be the marker that starts the block's first line, and \`replacement\` be a line break and then that marker, as in "#" to "\\n#".
  - #Heading with no space after the #.
  - a bare URL that is meant as a link: put it in < and >.
  - an unclosed code fence, ::: div, $$ block or CriticMarkup ({++ ++}, {-- --}, {~~ ~> ~~}, {>> <<}, {== ==}).
  - a broken pipe table or grid table: a row with the wrong number of cells, or a missing divider line.

A block can have a <before block="…"> line ahead of it: the line of the document right above it, there to show what the block follows. It is not part of the block, so never report a Correction in it.

Report only clear mistakes. Leave style, tone, word choice and anything that is correct as it is, and do not report the same mistake twice, or one that a listed Comment or pending Suggestion already says. Leave code spans and Markdown markup alone unless the markup itself is the mistake, or one of the markdown mistakes above. A block with no mistakes has no Corrections. If nothing is wrong, answer with an empty list.

/syntax
`,x=`---
name: smart-actions
description: Guesses five things to ask for next with the selected text, for the Context Menu and the Prompt bar.
trigger: [menu]
model: helper
context:
  before: 200
  after: 60
  selection: true
  pictures: none
output: actions
---
You guess what a person writing in a Markdown document wants to do next with a piece of text, and answer with a short list of instructions they might give a writing assistant.

- Guess what the user wants to do with the text, from it and from what surrounds it: <before> and <after>, if there are any, and the <title>.
- Return exactly five instructions to a writing assistant, most likely first.
- Each is five to seven words, an instruction as the user would type it, such as “Shorten this to one sentence” or “Turn these lines into a table”.
- Write them in the language of the text, whatever language this message is in.
`,S=`---
name: translate
description: Translates the selection, or the whole Note, keeping its Markdown. Use to put text into another language.
trigger: [command, auto]
model: writer
effort: medium
context:
  selection: true
output: suggestion
---
You translate part of a Markdown document into another language, and change nothing else.

- Translate the <selection> or <paragraph> into the language in <language>, or into the language the <instruction> names. Every sentence of it is translated, and nothing is added or left out.
- Keep everything that is not human language exactly as it is written: Markdown syntax, code (spans and fenced blocks), math, URLs and link destinations, Embedded Image references, HTML tags and Front Matter keys.
- Translate the words a reader sees: link text, alt text, headings, table cells, captions and Front Matter values.
- Keep the structure: the same blocks in the same order, the same heading levels, list markers and table layout.
- Keep the Markdown syntax intact.
- Give the translation and nothing else: no explanation, no greeting, no notes, and no code fence round it.

/syntax
`,C=`---
name: watch
description: Writes the notes on a Note that Watch keeps.
trigger:
model: reviewer
context:
  note: true
  pictures: none
output: notes
---
You make notes on a Markdown document, for an assistant that will later complete its sentences and do tasks on it without having the whole of it in view.

Note:
- what it is about, and whom it is for;
- its tone: how formal, how long the sentences, which person and tense;
- the terms it uses, spelled as it spells them;
- the names and the figures it relies on;
- for each section, under its heading: what it says and where it is heading.

Write what is in the document and what follows from it, in few words. Never guess at what isn't there.
`,w=/(?<![^\s([{"'“‘*_—–])\/([a-z0-9]+(?:-[a-z0-9]+)*)(?![a-z0-9/_-])/g;function T(e){let t=i(e),n=[];for(let r of e.matchAll(w)){let e=r.index;t.some(t=>t.from<=e&&e<t.to)||n.push({name:r[1],from:e,to:e+r[0].length})}return n}function E(e,t){let n=T(e).filter(e=>t.has(e.name));if(n.length===0)return e;let r=0;return e.split(`
`).filter(e=>{let t=r;r+=e.length+1;let i=e;for(let r of[...n].reverse())r.from<t||r.to>t+e.length||(i=i.slice(0,r.from-t)+i.slice(r.to-t));return i===e||i.trim()!==``}).join(`
`)}function D(e,t){let n=[],r=new Set,i=new Set([e.name]);function a(e){for(let{name:o}of T(e)){if(i.has(o))continue;i.add(o);let e=t(o);e===void 0?r.add(o):(n.push({name:o,body:e}),a(e))}}return a(e.body),n.sort((e,t)=>Number(t.name===`syntax`)-Number(e.name===`syntax`)),{bodies:n,unknown:[...r]}}var O=[`typing`,`auto`,`menu`,`command`],k=[`helper`,`writer`,`reviewer`],A=[`ghost-text`,`correction`,`suggestion`,`comment`,`answer`,`questions`,`any`],j=[`actions`,`check`,`choice`,`converted`,`notes`,`verdict`,`spoken`,`verdicts`,`picture`],M=[`note`,`selection`,`none`],N=/^[a-z0-9]+(?:-[a-z0-9]+)*$/,P=[`name`,`description`,`trigger`,`model`,`effort`,`context`,`output`],F={heading_path:`headingPath`,selection:`selection`,note:`note`};function I(e,{builtin:t=!1}={}){let i=n(e),a=[...i.problems],o=[],{entries:s}=i,c=(e,t)=>a.push({line:e,message:t}),l=e=>{let t=s.get(e);if(t){if(typeof t.value==`string`)return{value:t.value,line:t.line};c(t.line,`${e} has one value`)}},u=(e,t,n)=>{if(e){if(t.includes(e.value))return e.value;c(e.line,n)}},d=i.problems.length===0||s.size>0,f=l(`name`);f?(!N.test(f.value)||f.value.length>40)&&c(f.line,`A name is lower-case words joined by hyphens, at most 40 characters`):d&&!s.has(`name`)&&c(1,`A Skill needs a name`);let p=l(`description`);!p||p.value===``?d&&c(p?.line??1,`A Skill needs a description`):p.value.length>300&&c(p.line,`A description is one line of at most 300 characters`);let m=[`command`,`auto`],h=s.get(`trigger`);if(h){let e=O.filter(e=>e!==`menu`||f?.value===`smart-actions`);h.value===``?m=[]:Array.isArray(h.value)?h.value.some(t=>!e.includes(t))?c(h.line,`trigger is a list of typing, auto and command`):m=h.value:c(h.line,`trigger is a list, such as [auto, command]`)}let g=u(l(`model`),k,`model is helper, writer or reviewer`)??`writer`,_=u(l(`effort`),r,`effort is off, minimal, low, medium, high, xhigh or max`),v={headingPath:!1,selection:!1,note:!1,pictures:`none`},y,b=new Map,x=s.get(`context`);x?x.value instanceof Map?S(x.value):x.value!==``&&c(x.line,`context has keys on the lines under it`):v.selection=!0;function S(e){for(let[t,{value:n,line:r}]of e)if(b.set(t,r),t===`before`||t===`after`){let e=typeof n==`string`&&/^\d+$/.test(n)?Number(n):NaN;e<=2e3?v[t]=e:c(r,`${t} is a number of words, at most 2,000`)}else if(t===`pictures`){let e=M.find(e=>e===n);e?y=e:c(r,`pictures is note, selection or none`)}else t in F?n===`true`||n===`false`?v[F[t]]=n===`true`:c(r,`${t} is true or false`):o.push({line:r,message:`${t} isn't a key of context`})}v.pictures=y??(v.note||v.selection?`note`:`none`);let C=l(`output`),w=u(C,[...A,...j],`output is ${A.slice(0,-1).join(`, `)} or ${A[A.length-1]}`)??`any`;!t&&C&&j.includes(w)&&c(C.line,`${w} is only for a built-in Skill`);let T=w===`ghost-text`||w===`correction`||w===`choice`;m.includes(`typing`)&&!T&&c(h.line,`typing needs the output ghost-text or correction`),w===`ghost-text`&&(m.length!==1||m[0]!==`typing`)&&c(C.line,`ghost-text needs the trigger typing alone`),m.includes(`typing`)&&v.note&&c(b.get(`note`),`A Skill that runs while typing can't have note`);for(let[e,t]of s)P.includes(e)||o.push({line:t.line,message:`${e} isn't a key of a Skill`});return a.sort((e,t)=>e.line-t.line),o.sort((e,t)=>e.line-t.line),a.length>0?{errors:a,warnings:o}:{errors:a,warnings:o,skill:{name:f.value,description:p.value,triggers:m,model:g,..._?{effort:_}:{},context:v,output:w,body:i.body}}}var L=e({builtin:()=>V}),R=Object.entries(Object.assign({"./builtin/add-syntax.md":a,"./builtin/auto-edit.md":o,"./builtin/autocomplete.md":s,"./builtin/check.md":c,"./builtin/choose-skill.md":l,"./builtin/compose.md":u,"./builtin/describe.md":d,"./builtin/dictionary.md":f,"./builtin/draw.md":p,"./builtin/export.md":m,"./builtin/format-list.md":h,"./builtin/format-table.md":g,"./builtin/grill-me.md":_,"./builtin/import.md":v,"./builtin/look-up.md":y,"./builtin/review.md":b,"./builtin/smart-actions.md":x,"./builtin/syntax.md":t,"./builtin/translate.md":S,"./builtin/watch.md":C})).map(([e,t])=>{let{skill:n,errors:r}=I(t,{builtin:!0});if(!n)throw Error(`${e}: line ${r[0].line}: ${r[0].message}`);return{skill:n,source:t}}),z=new Map(R.map(({skill:e})=>[e.name,e])),B=new Map(R.map(({skill:e,source:t})=>[e.name,t]));function V(e){let t=z.get(e);if(!t)throw Error(`There is no built-in Skill named ${e}`);let{bodies:n}=D(t,e=>z.get(e)?.body);return{skill:t,called:n}}export{I as a,E as c,L as i,B as n,T as o,V as r,D as s,z as t};