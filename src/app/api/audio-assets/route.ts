import { access } from "node:fs/promises";
import { join } from "node:path";

async function existsInPublic(...segments: string[]) {
  try {
    await access(join(process.cwd(), "public", ...segments));
    return true;
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      return false;
    }
    throw error;
  }
}

export async function GET() {
  const [bgm, navigation, action] = await Promise.all([
    existsInPublic("audio", "bgm-loop.mp3"),
    existsInPublic("sfx", "click-nav.mp3"),
    existsInPublic("sfx", "click-action.mp3"),
  ]);

  return Response.json(
    { bgm, navigation, action },
    { headers: { "Cache-Control": "no-store" } },
  );
}
