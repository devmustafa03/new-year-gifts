# New Year gifts

Websites for small shops that had none, made as New Year gifts. Each one is built from public
information about that shop: its street, its history, its hours. None of them is the shop's official
website, each says so at the top, and search engines are asked not to list them.

See them all: https://devmustafa03.github.io/new-year-gifts/

**Is one of these your shop?** It's yours if you want it. Reply to the email you received, or open an
issue here, and it will be handed over, corrected or taken down.

## How a site works

The page opens on an aerial photograph of the whole valley or city around the shop. As you scroll,
the camera falls to the shop's own roof, which is lit only while the shop is open. What follows is the
shop's own story.

Close aerial photographs are free to use in the United States, but not in India. There the camera falls
through a satellite photograph to roofs drawn from open building outlines.

## Where things are

| Folder                        | What it holds                                                                                    |
| ----------------------------- | ------------------------------------------------------------------------------------------------ |
| `src/sites/<shop>/`           | One shop: its page, colours and type, pictures, aerial photographs and street map                |
| `src/components/`             | Parts the sites share: the fall to the roof, the live opening line, the map, the credits         |
| `src/layouts/`, `src/styles/` | The page frame and the shared foundation. Neither has a look of its own                          |
| `src/lib/`                    | Opening hours: reading them, and working out whether a shop is open in its own time zone         |
| `scripts/`                    | Finding shops, fetching aerial photographs, maps and free pictures, and photographing the result |

## Commands

Needs Node 22.18 or later and pnpm. Starting a site in India also needs [uv](https://docs.astral.sh/uv/).

```sh
pnpm install
pnpm dev                                        # work on the sites
pnpm build                                      # build them all into dist/
pnpm test && pnpm typecheck && pnpm lint        # the checks that run before publishing

node scripts/shops/next.ts 10                                 # the next shops to look at
node scripts/sites/scaffold.ts <shop id> <folder>             # start a site: map, aerials, photo sheet
node scripts/pictures/find.ts <folder> "category:<name>"      # look for more free pictures
node scripts/pictures/save.ts <folder> <picture id>=<name>    # add a Wikimedia Commons picture
node scripts/sites/review.ts <folder>                         # check the words and the built page
node scripts/screenshots/capture.ts <folder> --out <folder>   # one long picture of a built site
```

## Credits

Aerial photographs: US Geological Survey and US Department of Agriculture, public domain. Maps:
© OpenStreetMap contributors, under the Open Database Licence. Other pictures are credited, with their
licences, at the foot of the page that uses them.
