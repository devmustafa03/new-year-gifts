import { mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

/** Wikimedia answers a client that it only knows by its address 10 times a minute. */
const PACE_MS = 6_500;
const TURNS = join(tmpdir(), "new-year-gifts-turns");

const isTaken = (error: unknown) => (error as NodeJS.ErrnoException).code === "EEXIST";

/**
 * Waits for a turn that no other program on this computer has, because several sites are made at
 * once and share one address. A turn is an empty file: whoever creates it has it.
 */
export async function takeTurn(folder = TURNS, pace = PACE_MS): Promise<number> {
  await mkdir(folder, { recursive: true });
  for (let turn = Math.ceil(Date.now() / pace); ; turn += 1) {
    try {
      await writeFile(join(folder, String(turn)), "", { flag: "wx" });
    } catch (error) {
      if (isTaken(error)) continue;
      throw error;
    }
    await sleep(turn * pace - Date.now());
    return turn;
  }
}
