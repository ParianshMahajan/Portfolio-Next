/**
 * One plate for every mark on the site: a dark tile, exactly as the previous
 * portfolio did it. Brand logos keep their real colours on it, which is what
 * makes the grid read as a set rather than a jumble.
 *
 * The only thing that varies is these marks, which ship as solid black
 * monochrome because no coloured original exists. They are inverted to white so
 * they sit on the same tile as everything else. The list is derived from the
 * measured mean luminance of each rasterised SVG, not from reading the markup.
 */
const MONOCHROME = new Set([
  "bun", "celery", "cloudflare", "concept-algorithms", "concept-cicd",
  "concept-data-structures", "concept-distributed", "concept-embeddings",
  "concept-load-balancing", "concept-microservices", "concept-oop", "concept-rag",
  "concept-rest", "concept-speech", "concept-systems", "django", "dynamodb", "electron",
  "firebase", "flask", "gemini", "github", "gmail", "godot", "graphql", "keras", "langchain",
  "leetcode", "linkedin", "mysql", "openai", "opencv", "php", "pytorch", "socketio", "sqlite",
  "tensorflow", "threejs", "vite"
]);

export const iconKey = (src: string) => src.split("/").pop()!.replace(".svg", "");

/** True when the mark is solid black and must be inverted to read on the tile. */
export const needsInvert = (src: string) => MONOCHROME.has(iconKey(src));
