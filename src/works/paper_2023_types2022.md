---
title: 'A Metatheoretic Analysis of Subtype Universes'
workType: 'paper'
pubDate: 2023-07-28
in: 'Leibniz International Proceedings in Informatics'
for: 'Post-proceedings of TYPES 2022'
author: ['Felix Bradley', 'Zhaohui Luo']
links: [{
        desc: 'paper',
        url: '../papers/paper_2023_metatheory_subtype_universes.pdf'
    },{
        desc: 'doi',
        url: 'https://doi.org/10.4230/LIPIcs.TYPES.2022.9'
    }]
errata : true
tags: ['type theory', 'coercive subtyping', 'subtype universes']
---
**Definition 4** -- $\mathcal{L}_{\Gamma}$ is poorly defined. This is due to its treatment of dependent function types $\Pi (x : A) \cdot B$ and dependent pair types $\Sigma (x : A) \cdot B$. For any $\Gamma$ where $\Gamma, x : A \vdash B$, it's possible for $B$ to inhabit a higher type universe than each $[a/x]B$, where $a : A$. As a result, $\mathcal{L}_{\Gamma}$ works for all simple types, but isn't correct for dependent types. This is fixed in the full follow-up paper, which examines subtype universes in a type theory with type universes -- the type theory in this work can be considered a subsystem of that type theory in that work.

**Lemma 5** -- The list item '$\exists s$ such that $\Gamma \vdash A \stackrel{.}{=} {\sigma_{1}}(s)$' should be ommitted from this list. It's relatively simple to construct a set $\mathcal{C}$ such that there exists distinct $s, s'$ where $\Gamma \vdash {\sigma_{1}}(s) \stackrel{.}{=} {\sigma_{1}}(s')$. This does not affect any other proof content.

**Theorem 8, Corollary 9** -- 