---
title: References Guide
description: Examples for linking to other pages in the book and citing external works.
---

# References Guide

If you want references to look official, add structure and consistency:

1. choose one style guide for the whole book such as Chicago, MLA, or APA
2. use numbered inline markers instead of casual "see this link" prose
3. end each chapter with a `## References` or `## Notes` section
4. maintain a separate full-book bibliography page

Use normal Markdown links for both internal references and external works, but present them in a more formal pattern.

## Recommended pattern

For most books in Starlight, a clean and durable setup is:

1. inline numbered markers in the text
2. a numbered references list at the bottom of the chapter
3. a master bibliography page for the whole book

Example inline marker:

```md
The argument follows a widely used research-writing pattern<sup><a href="#ref-1">[1]</a></sup> and builds on the framing from [Chapter 2](/part-one/chapter-2/).
```

Example references section:

```md
## References

<ol class="references-list">
  <li id="ref-1">Turabian, Kate L. <em>A Manual for Writers of Research Papers, Theses, and Dissertations</em>.</li>
</ol>
```

## Link to another page in the book

Use the route for the target page:

```md
See [Chapter 1](/part-one/chapter-1/) for the core concepts.
Return to the [Part Two Overview](/part-two/) for the section summary.
```

Rendered examples:

- See [Chapter 1](/part-one/chapter-1/) for the core concepts.
- Return to the [Part Two Overview](/part-two/) for the section summary.

## Link to a specific heading on another page

Add a hash fragment to the page URL:

```md
Review the goals in [Chapter 1](/part-one/chapter-1/#goals).
```

Rendered example:

- Review the goals in [Chapter 1](/part-one/chapter-1/#goals).

## Cite an external work inline

Use a normal absolute URL:

```md
See [The Chicago Manual of Style](https://www.chicagomanualofstyle.org/) for citation guidance.
```

Rendered example:

- See [The Chicago Manual of Style](https://www.chicagomanualofstyle.org/) for citation guidance.

## Make chapter references look formal

This is more book-like than a plain bullet list:

```md
## References

<ol class="references-list">
  <li id="ref-1">Eco, Umberto. <em>How to Write a Thesis</em>.</li>
  <li id="ref-2"><a href="https://owl.purdue.edu/">Purdue OWL</a>.</li>
</ol>
```

Rendered example:

<ol class="references-list">
  <li id="ref-1">Eco, Umberto. <em>How to Write a Thesis</em>.</li>
  <li id="ref-2"><a href="https://owl.purdue.edu/">Purdue OWL</a>.</li>
</ol>

## Keep a short works-cited list

For a simple book project, a bullet list is often enough:

```md
## Works Cited

- Turabian, Kate L. *A Manual for Writers of Research Papers, Theses, and Dissertations*.
- Eco, Umberto. *How to Write a Thesis*.
- [MLA Style Center](https://style.mla.org/)
```

Example:

## Works Cited

- Turabian, Kate L. *A Manual for Writers of Research Papers, Theses, and Dissertations*.
- Eco, Umberto. *How to Write a Thesis*.
- [MLA Style Center](https://style.mla.org/)

If the book is academic or research-heavy, prefer a numbered `References` section in each chapter and keep `Works Cited` or `Bibliography` for the full-book list.

## Add a full-book bibliography

Keep longer entries on a dedicated page such as [Bibliography](/bibliography/). This helps chapters stay readable while still giving the project a formal back-matter section.

## Reusable pattern

One practical pattern is:

1. add an inline reference where you discuss a source
2. link back to a related chapter when the reader needs context
3. keep a short bibliography or works-cited section at the end of the page

For example:

```md
The argument here builds on ideas introduced in [Chapter 2](/part-one/chapter-2/).
For background on citation formats, see [Purdue OWL](https://owl.purdue.edu/).

## Sources

- [Purdue OWL](https://owl.purdue.edu/)
- Eco, Umberto. *How to Write a Thesis*.
```

## What to add next

To make your references feel official, add all of these:

1. a single citation style rule for the entire project
2. numbered inline citations or note markers
3. a `References` section at the end of each chapter
4. a global [Bibliography](/bibliography/)
5. consistent formatting with hanging indents and compact numbering
