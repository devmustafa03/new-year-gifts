import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { extname, join, normalize } from "node:path";

const TYPES: Readonly<Record<string, string>> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

/** The first of these files that exists. */
const readFirst = ([file = "", ...others]: readonly string[]): Promise<Buffer> =>
  readFile(file).catch((error: unknown) => {
    if (others.length === 0) throw error;
    return readFirst(others);
  });

/** Serves built sites under the same path they have online, on a free local port. */
export async function serveBuild(folders: readonly string[], base: string) {
  const server = createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
    const inside = normalize(path.startsWith(base) ? path.slice(base.length) : path);
    const file = inside.endsWith("/") ? `${inside}index.html` : inside;
    readFirst(folders.map((folder) => join(folder, file))).then(
      (body) => {
        response.writeHead(200, {
          "content-type": TYPES[extname(file)] ?? "application/octet-stream",
        });
        response.end(body);
      },
      () => {
        response.writeHead(404);
        response.end();
      },
    );
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as AddressInfo;
  return { url: `http://127.0.0.1:${port}${base}`, close: () => server.close() };
}
