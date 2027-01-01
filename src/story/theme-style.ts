import { apart, contrast, mix } from "./colour";
import { faces, type Faces } from "./faces";
import { themes, type ThemeId } from "./themes";

/** As far towards the background as a text colour can go and still be read. */
function muted(text: string, background: string): string {
  const shares = [0.26, 0.22, 0.18, 0.14, 0.1, 0.06, 0.03];
  const share = shares.find((step) => contrast(mix(text, background, step), background) >= 4.6);
  return mix(text, background, share ?? 0);
}

/** Closer to the paper than this, and a button can't be told from it. */
const LEAST_APART = 40;

/** What a button turns to under the pointer: a step away from its words. */
const pressed = (button: string, words: string) =>
  mix(button, contrast(words, "#ffffff") < 2 ? "#000000" : "#ffffff", 0.18);

/** Every colour and type setting a theme decides, as custom properties for the page's <html>. */
export function themeVariables(id: ThemeId): Record<string, string> {
  const theme = themes[id];
  const { ground, onground, paper, ink, field, onfield, lamp, onlamp } = theme;
  const face: Faces = faces[theme.faces];
  const deep = mix(paper, ink, 0.1);
  const [button, onbutton] = apart(lamp, paper) > LEAST_APART ? [lamp, onlamp] : [field, onfield];
  return {
    "--color-ground": ground,
    "--color-onground": onground,
    "--color-onground-muted": muted(onground, ground),
    "--color-paper": paper,
    "--color-paper-deep": deep,
    "--color-ink": ink,
    "--color-ink-muted": muted(ink, deep),
    "--color-field": field,
    "--color-onfield": onfield,
    "--color-onfield-muted": muted(onfield, field),
    "--color-lamp": lamp,
    "--color-lamp-strong": pressed(lamp, onlamp),
    "--color-onlamp": onlamp,
    "--button-on-paper": button,
    "--button-on-paper-strong": pressed(button, onbutton),
    "--onbutton-on-paper": onbutton,
    /** What points the way on a light section: the lamp, unless it is too pale to be seen there. */
    "--color-pointer": contrast(lamp, paper) >= 3 ? lamp : ink,
    "--lamp-off": mix(ground, onground, 0.5),
    "--map-ground": ground,
    "--map-park": mix(ground, onground, 0.07),
    "--map-water": mix(ground, ink, 0.45),
    "--map-road": mix(ground, onground, 0.16),
    "--map-building": mix(ground, onground, 0.4),
    "--map-label": onground,
    "--font-display": `var(--font-${face.display})`,
    "--font-text": `var(--font-${face.text})`,
    "--face-weight": String(face.weight),
    "--face-tracking": `${face.tracking}em`,
    "--face-leading": String(face.leading),
    "--face-case": face.caps ? "uppercase" : "none",
    "--face-scale": String(face.scale ?? 1),
    "--button-radius": "round" in theme ? "99rem" : "0",
  };
}

export const themeStyle = (id: ThemeId) =>
  Object.entries(themeVariables(id))
    .map(([name, value]) => `${name}:${value}`)
    .join(";");
