# Reusable Codex Infobox Template

<div class="archive-page-label">Wiki editing tool · Chapter, crusading household and army side-panels</div>

The **Codex Infobox** is a compact, right-aligned reference panel with an emblem, quick facts and links, based on the familiar factboxes in [Lexicanum’s Black Templars article](https://wh40k.lexicanum.com/wiki/Black_Templars) and [Warhammer 40K Wiki's Black Templars entry](https://warhammer40k.fandom.com/wiki/Black_Templars). It uses the site's own dark-and-gold styling rather than importing their copyrighted text or artwork.

The live example appears on the [Sons of Sigismund overview](../index.md). On desktop it floats to the **right** of the introductory article; on mobile it becomes a **full-width panel** above the text.

## Copy-and-edit markup

Copy the following into an article and change only the data, links and image. This is the **editable shared template specification**; the site currently uses static MkDocs Markdown/HTML, so each inserted panel is an independent copy. Changing this page alone will **not** automatically update a panel already pasted elsewhere. A future theme partial or snippet system could centralize shared values.

```html
<aside class="codex-infobox" aria-label="[ARMY NAME] quick facts">
  <div class="codex-infobox__heading">[ARMY NAME]</div>
  <div class="codex-infobox__subheading">[Space Marine Chapter / crusading household / other]</div>
  <div class="codex-infobox__emblem">
    <img src="[RELATIVE PATH TO APPROVED EMBLEM]"
         alt="[accurate description of emblem]">
    <span>[Heraldry caption or image status]</span>
  </div>
  <dl class="codex-infobox__facts">
    <div><dt>Allegiance</dt><dd>[Imperium / Chaos / Xenos ...]</dd></div>
    <div><dt>Parent Chapter</dt><dd><a href="[LINK]">[NAME]</a></dd></div>
    <div><dt>Primarch / lineage</dt><dd>[NAME or not applicable]</dd></div>
    <div><dt>Founding</dt><dd>[era / commission; mark undecided]</dd></div>
    <div><dt>Commander</dt><dd><a href="[LINK]">[PLACEHOLDER NAME]</a></dd></div>
    <div><dt>Homeworld / base</dt><dd>[world / fleet-based]</dd></div>
    <div><dt>Flagship</dt><dd><a href="[LINK]">[VESSEL]</a></dd></div>
    <div><dt>Colors &amp; markings</dt><dd><a href="[LINK]">[SCHEME]</a></dd></div>
    <div><dt>Specialty</dt><dd><a href="[LINK]">[DOCTRINE]</a></dd></div>
    <div><dt>Motto / battle cry</dt><dd>[NAME or Not yet established]</dd></div>
    <div><dt>Current roster</dt><dd>[confirmed strength only]</dd></div>
    <div><dt>Campaign</dt><dd><a href="[LINK]">[THEATER]</a></dd></div>
  </dl>
  <div class="codex-infobox__links">
    <strong>Related dossiers</strong>
    <a href="[LINK]">Origins</a>
    <a href="[LINK]">Organization</a>
    <a href="[LINK]">Battle archive</a>
  </div>
  <div class="codex-infobox__foot">[Status/source note; no invented facts]</div>
</aside>
```

## Rules for accurate and reusable panels

- **Only put established facts in the panel.** If a Marshal, motto, warcry, founding date, strength or exact insignia is undecided, write **Name pending**, **Not established**, or **Strength not finalized**.
- **Choose correct organization labels.** The Sons of Sigismund are a **Black Templars crusading household** under Helbrecht, **not** an independent successor Chapter. Other armies may omit irrelevant fields or add army-specific ones.
- **Use a real article link** for the commander, flagship, heraldry, doctrine, campaign and roster. A placeholder label can link to an existing unfinished dossier, but not to an invented article URL.
- **Use only approved images.** The site's current stylized sigil is *editorial decoration*, **not** yet the finalized Sons of Sigismund Chapter badge. Replace the image path when an approved insignia exists.
- **Separate lore from real tabletop results.** Do not let founding story victories inflate the scored battle archive or an unplayed force's campaign honors.
- **Keep it compact.** The infobox is a quick reference, not a substitute for the detailed article. On smaller screens the stylesheet automatically makes it full width.
- **Use stable internal paths** relative to the page containing the panel. External links may point to authoritative contextual references such as the [Black Templars Lexicanum](https://wh40k.lexicanum.com/wiki/Black_Templars), but should not imply third-party endorsement.

## Other panel types planned

The same reusable `codex-infobox` styling can support a **character card** (name, rank, allegiance, wargear, status, related battles), **ship card** (name, class, captain, affiliation, armament status, links) and **campaign card** (theater, participants, games, actual W–L–D record, status). Those variants remain **future templates**, not automatically populated dossiers.

[Back to Sons of Sigismund →](../index.md) · [Continuity register →](../archive/canon-status.md)
