# HiveUtils (source)

The source for https://hiveutils.github.io/, a free hive planner for Bee Swarm Simulator.

| Path | What is in it |
| --- | --- |
| `src/page.html` | the page's markup and `<head>` |
| `src/css/` | styles: `base`, then `desktop`, then `small-screens` |
| `src/js/data.js` | bees, combos, beequips, mutations, abilities |
| `src/js/art.js` | hexes, bee faces, combo outlines |
| `src/js/rules.js` | placing, matching combos, beequip limits |
| `src/js/board.js` | drawing the hive and the Stats lists |
| `src/js/panels.js` | the left-hand tabs |
| `src/js/menu.js` | the bee menu, hints, tooltips |
| `src/js/lines.js` | the lines from floating cards to what they describe |
| `src/js/home.js` | the home screen over the builder |
| `src/js/cine.js` | the full-screen view for videos |
| `src/js/scan.js` | reading a hive out of a screenshot |
| `src/js/tour.js` | the tutorial |
| `src/js/demo.js` | the tutorial acting each step out |
| `src/js/input.js` | pointer, tabs and buttons |
| `src/js/share.js` | codes, links, pictures, saved hives |
| `src/js/optimise.js` | the combo optimiser |
| `src/js/count.js` | visit counting on the live site |
| `public/` | files copied to the site as they are, including `img/` and `font/` |
| `tools/sources.json` | where each picture and font was copied from |

The scripts share one scope and are joined in the order listed in `build.mjs`.

## Run it on your computer

You need [Git](https://git-scm.com/) and [Node.js](https://nodejs.org/) (a current version). There are no packages to install.

    git clone https://github.com/hiveutils/hiveutils.git
    cd hiveutils
    node build.mjs

This writes the whole site to `dist/`. Serve that folder with any web server, for example:

    npx serve dist

or, if you have Python:

    python -m http.server -d dist

Then open the address it prints. Edit files in `src/`, run `node build.mjs` again and reload. Don't edit `dist/`:
each build replaces it.

## Add a bee, combo or beequip

All game data is in `src/js/data.js`.

- **Combo:** add a line to `COMBOS`: `name|effect|required mutation (or empty)|slots`. Each slot is `Bee.column.row`,
  and `Bee*` means it must be gifted. Row 1 is the bottom one, and even-numbered columns sit half a hex higher.
- **Bee:** add its name to `ICONS`, to its rarity in `RG`, to `RED` or `BLUE` if it has that colour, and to `BONUS`
  and `ABIL`. Save its picture as `public/img/bee/<name>.webp`.
- **Beequip:** add a line to `EQUIP` (`name|limit per hive|who can wear it|extra need`), its name to `EQPIC` and its
  stat ranges to `ROLLS`. Save its picture as `public/img/equip/<name>.webp`.

In picture file names, use lower case, write `+` as `-plus`, and turn spaces and punctuation into `-`
(`Toy Drum` is `toy-drum.webp`). Note where the picture came from in `tools/sources.json`.

## Host your own copy

Run `node build.mjs` and upload the contents of `dist/` to any static host, such as GitHub Pages. Before you do,
change the parts that belong to this site:

| What | Where |
| --- | --- |
| Tip links | `src/page.html`, `src/js/optimise.js`, `public/README.md` |
| Site address and Google verification tag | the `<head>` of `src/page.html`, `public/sitemap.xml`, `public/robots.txt` |
| Address printed on saved pictures | `src/js/share.js` |
| Visit counting | `src/js/count.js` (it only runs on `hiveutils.github.io`; change it, or remove `"count"` from `build.mjs`) |
| Publishing | `SITE` and `WHO` at the top of `publish.mjs` |

Please give your copy its own name, and keep the copyright notice from `LICENSE`.

## Publishing (maintainer)

    node publish.mjs "what changed"

builds, then makes `hiveutils/hiveutils.github.io` match `dist/`. It needs write access to that repository. Never edit
that repository by hand: publishing replaces its files.

## Contributing

Fixes and new bees, combos or beequips are welcome. Fork the repository, make the change on a branch, check it with
`node build.mjs` in your browser, then open a pull request.

## License

The code is under the [MIT License](LICENSE). The license does **not** cover game names or artwork: the pictures in
`public/img/` and the backgrounds belong to their owners (see `tools/sources.json` for where the icons and fonts came
from). Sticker and hive skin icons are game art taken from [bss-sticker-tracker](https://github.com/qxDawidxp/bss-sticker-tracker),
which got them from the wiki. This is an unofficial fan tool, not affiliated with or endorsed by Roblox or the game's creator. The fonts,
Fredoka and Nunito, are under the [SIL Open Font License](https://openfontlicense.org/).

Amulet stats and ranges come from the Bee Swarm Simulator Wiki's
[Module:Amulet Stats/data](https://bee-swarm-simulator.fandom.com/wiki/Module:Amulet_Stats/data) (CC BY-SA), so
`tools/amulets.json` and `src/js/amulet-data.js` are under that licence. The amulet icons and the Basic Egg are game art from the wiki, via
[Hub-Fan-Bee-Swarm-Simulator](https://github.com/Faucheuselamort/Hub-Fan-Bee-Swarm-Simulator).

Maintained by GrandDom.

If HiveUtils is useful to you, you can [leave a tip on Ko-fi](https://ko-fi.com/granddom).
