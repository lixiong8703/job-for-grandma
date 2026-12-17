// Explain Your Job to Grandma in One Line (make.fun entry).
//
// One sentence, at most 25 words, explaining a modern job so a grandma both
// understands it and laughs. The job is named outright, then translated into
// a role she already knows: the church usher who checks strangers at the
// door. That image is literally the work — screening who gets in — and the
// punch lands on the last word, because impersonation ("dressed as the
// pastor") is how real breaches start.
//
// Chosen from 18 script-counted candidates across 18 modern jobs; see the
// project notes for the elimination. Deliberately avoids the field's worn
// frames: teaching chatbots manners, renting computers in pyjamas, and
// influencer gags.

export const LINE: string =
  "Grandma, I'm a cybersecurity analyst: the church usher for our computers, checking strangers at the door because some come dressed as the pastor.";

// Gate guards: fail loudly rather than emit an invalid entry if the line is
// ever edited outside the brief — one sentence of at most 25 words, exactly
// one full stop at the end, and 1-200 characters for the sealed gate.
export const WORD_LIMIT = 25;

export function checkLine(line: string): void {
  const words = line.trim().split(/\s+/).length;
  if (words > WORD_LIMIT) {
    throw new Error(`line has ${words} words, over the ${WORD_LIMIT}-word limit`);
  }
  const stops = [...line].filter((ch) => ch === ".").length;
  if (stops !== 1 || !line.endsWith(".")) {
    throw new Error("line must be one sentence with a single final full stop");
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
  const length = [...line].length;
  if (length < 1 || length > 200) {
    throw new Error(`line length ${length} outside the 1-200 character gate`);
  }
}
