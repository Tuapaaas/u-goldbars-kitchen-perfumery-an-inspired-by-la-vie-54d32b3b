# Kitchen Perfumery: An Inspired-by La Vie Est Belle Recipe

![make.fun entry](https://img.shields.io/badge/make.fun-entry-blue)
![License: MIT](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-%3E%3D22-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-main.ts-3178c6)

A make.fun bounty entry: a small TypeScript program that writes one
short, beginner-friendly DIY perfume recipe to `entry.txt`.

The blend is an original inspired-by creation built only from the
public note pyramid — top: blackcurrant and pear; heart: iris,
jasmine and orange blossom; base: praline, vanilla, patchouli and
tonka bean. It is not the proprietary formula.

## Recipe summary

- Concentrate: 10.0g of fragrance oils/accords, each ingredient
  weighed in grams (iris-led heart, praline/vanilla sweet base).
- Carrier: 40.0g perfumer's alcohol — 50.0g total, 20% concentrate.
- Method: add base → heart → top, top up with alcohol, shake,
  macerate 14 days in the dark with a daily shake, rest, decant.
- Safety: patch test on the inner elbow for 24h before wearing;
  keep away from eyes and flame.

## How to run

```bash
node main.ts
# writes ./out/entry.txt
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
# writes /tmp/out/entry.txt
```

The program checks the text is 1–800 characters before writing.

## License

MIT — see [LICENSE](LICENSE).
