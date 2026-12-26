---
title: How an article here is put together
dek: "A sample page showing every element an article can use: notes, pictures, code, tables and equations."
date: 2026-12-20
topic: Sample
draft: true
---

Every article is one text file. You write in plain paragraphs with a blank line between them, and the page takes care of the rest: the large first letter, the contents list, the reading time and the image people see when the link is shared.

## Notes in the margin

A note sits beside the sentence it belongs to.[^one] On a phone there is no margin, so the number becomes a small button that opens the note in place.

[^one]: Like this one. Notes suit sources, caveats and the aside you'd otherwise put in brackets.

Use *italics* for emphasis, **bold** sparingly, and [links](/research) as you normally would.

## Pictures

A picture can sit within the text column, or run wide into the margin like this one.

![OCT angiography input, vesselness map and vessel skeleton](/images/research/vamae-vessels.jpg#wide "From VAMAE: the scan, the map of where vessels are likely to be, and their skeleton.")

## Equations and code

Equations are set properly and stay sharp at any size. This one is the similarity score from When Retrieval Hurts:

$$
\alpha_k = \cos(\bar{v}, \bar{r}_k) = \frac{\bar{v} \cdot \bar{r}_k}{\lVert \bar{v} \rVert \, \lVert \bar{r}_k \rVert}
$$

Code keeps its spacing, and long lines scroll inside their own box:

```python
def borrowed(generated, retrieved, reference):
    """Findings the report took from the evidence, not from this patient."""
    return (generated & retrieved) - reference
```

### Smaller headings

A smaller heading like this one breaks up a long section. It stays out of the contents list.

1. Numbered lists work.
2. So do bulleted ones.

> A single line worth pausing on can stand by itself.
