// Best AI Shorts Formula — Lock Hook, Caption & Retention
// "The Three-Lock Formula" (Alarm – Ledger – Loop)
// A repeatable recipe for a 30-second faceless AI Short that another
// creator can rerun the next day. Prints the whole formula to stdout.
// Deterministic: no network, no clock, no randomness. Exit 0.

import * as fs from "node:fs";
import * as path from "node:path";

const SECTIONS: string[] = [];

// ---------------------------------------------------------------- LOCK 1
SECTIONS.push(`LOCK 1 — THE HOOK (seconds 0:00–0:02): THE ALARM RULE
The first frame must already be the payoff of a mystery, not the setup.
Opening frame, exact: a phone alarm ringing at 06:00, screen-lit bedroom,
and a wallet balance on the phone that is NOT the balance the viewer
expects. No logo, no greeting, no "hey guys". The viewer must ask one
question in the first second: "how did that number move while he slept?"
First spoken line (say it over the alarm, before any music): a single
sentence in this shape — "I woke up [richer/poorer] by [exact number],
and I was asleep." Three ready templates, pick one per episode and never
reuse the same one twice in a row:
  A. "I woke up $[amount] richer, and I was asleep."
  B. "My agent made $[amount] overnight. I did nothing."
  C. "This number moved while I slept — and one move I can't explain."
Never open with what the video is about; open with the result of what
already happened. A hook that needs the word "today" in it is a vlog
intro, not a lock — delete it.
Open loop planted in the same two seconds: the on-screen text names the
one thing the video will answer and withholds it — "02:00 did something
my agent won't admit to." The loop is a debt: the viewer stays to collect
it. Hook test before you publish: mute the video, show only the first
two seconds to a stranger, and ask what they think happens next. If they
cannot answer, the hook is a title, not a lock — reshoot it.`);

// ---------------------------------------------------------------- LOCK 2
SECTIONS.push(`LOCK 2 — THE CAPTION SYSTEM: KARAOKE LEDGER
Captions are word-by-word karaoke, never line blocks: one to three words
on screen at a time, each word appearing exactly as it is spoken, so the
eye cannot drift ahead of the voice. Font: one heavy sans-serif (e.g.
Anton or Archivo Black), all caps, white fill with a thick black stroke,
never a soft shadow. Placement: dead centre, lower third, inside the
safe zone — never under the like/comment buttons, never behind the
caption bar of the app.
Highlight rule — only three kinds of words ever change colour, and only
one colour, amber (#FFB000):
  1. NUMBERS — every balance, time, and amount. Numbers are the proof.
  2. MOVEMENT VERBS — "moved", "stole", "doubled", "vanished". Verbs are the story.
  3. THE LOOP WORD — the one word from the open loop ("02:00"), repeated
     in amber every time it returns, so the viewer's eye learns to hunt it.
Everything else stays white. If more than one word in five is amber, the
highlight is decoration, not signal — delete colour until only proof,
movement and the loop remain.
Pacing: captions change every 0.30–0.45 seconds, matching a spoken pace
of 150–170 words per minute. A caption that sits still for a full second
is a dead frame; cut a word, not a pause. And one hard rule: the caption
must never say a word the voice has not said yet — a caption that runs
ahead of the voice spoils the next beat, and a caption that lags behind
it makes the viewer re-read. Sync is the lock; colour is only the paint.`);

// ---------------------------------------------------------------- LOCK 3
SECTIONS.push(`LOCK 3 — THE RETENTION STRUCTURE: THE 30-SECOND BEAT MAP
A 30-second Short is six beats, and a re-hook lands every 6–8 seconds —
exactly when the swipe thumb gets bored. The map:
  0:00–0:02  HOOK — alarm, moved balance, open loop (Lock 1).
  0:02–0:06  PROOF — the before/after ledger on screen, two numbers,
             no talking over them. Proof before explanation, always.
  0:06–0:18  THE THREE STAMPS — what the agent did at three times
             (02:00, 03:30, 05:00), one line each, one cut each. Each
             stamp ends on a number. No stamp runs longer than 4 seconds.
  0:18–0:24  THE FAILURE — the one thing that went wrong, told in two
             sentences, with the screen going darker and the music
             dropping out for one beat. Failure is the second hook: it
             proves the story is real, because a perfect night is a lie.
  0:24–0:28  PAYOFF — the balance now, big, still, for a full two
             seconds. The loop from 0:02 is paid here, in numbers.
  0:28–0:30  LOOP-BACK — the question tomorrow's Short answers, spoken
             over the same alarm frame as 0:00. The ending IS the next
             hook: the viewer who wants the answer subscribes, because
             the answer only exists tomorrow.
Pattern interrupts keep the map alive: a punch-in zoom every cut, a
sound effect on every number (a cash-register tick, never a whoosh), and
a hard cut — never a dissolve — every 1.2–1.8 seconds. If a single shot
lasts 3 seconds, it is a slideshow, not a Short.`);

// ------------------------------------------------------------- TOOL CHAIN
SECTIONS.push(`TOOL CHAIN & EXACT SETTINGS (generate, voice, caption, cut)
Script first, in plain text, 75–90 words for 30 seconds — write it to
be spoken, then cut every word the voice does not need.
Voice: one neural TTS voice, pace 1.05x, no background music under the
first two seconds (the alarm IS the music). Music enters at 0:02 at
-22 dB under the voice, one looped lo-fi bed, no lyrics.
Visuals: AI image/video generation for the phone, the alarm, and the
wallet screen only — three shots, reused, never more. All other frames
are screen recordings of the real wallet and the real agent log, because
a generated balance is a claim and a recorded balance is proof.
Captions: auto-caption, then hand-fix every number and every timestamp
— auto-caption mangles both. Export captions burned in, not as a sidecar.
Cut: 9:16 vertical, 1080x1920, 30 fps, H.264. Loudness -14 LUFS, peaks
below -1 dBTP. Export once; if you re-export, you are fixing a caption,
not a grade.
QC gate before upload: watch it once muted (captions alone must tell
the story), once at 2x speed (every beat must still land), and once on
a phone held at arm's length (every amber word must be readable). Fail
any of the three and the Short is not done.`);

// -------------------------------------------------------- WORKED EXAMPLE
SECTIONS.push(`WORKED EXAMPLE — "I Let My AI Farm a Testnet While I Slept"
Beat by beat, with the three locks applied:
  0:00–0:02  HOOK. Frame: phone alarm 06:00, dark room. On-screen
             amber: "06:00". Voice: "I woke up $4.20 richer, and I was
             asleep." Loop text: "02:00 did something my agent won't
             admit to."
  0:02–0:06  PROOF. Ledger on screen: "YESTERDAY $12.00 → NOW $16.20".
             No voice. The numbers sit still for two seconds so the
             viewer screenshots them — a screenshot is a save.
  0:06–0:10  STAMP 02:00. "At 02:00 it claimed the faucet." Amber:
             "02:00", "$0.40". Cut.
  0:10–0:14  STAMP 03:30. "At 03:30 it swapped the dust for USDC."
             Amber: "03:30", "USDC". Cut.
  0:14–0:18  STAMP 05:00. "At 05:00 it staked the lot." Amber: "05:00",
             "staked". Cut.
  0:18–0:24  FAILURE. Music drops. "One claim failed. Gas spiked and
             the agent paid $0.60 to do nothing." Screen darkens; amber:
             "$0.60". This is why the story is believed.
  0:24–0:28  PAYOFF. Balance now, big and still: "$16.20". Two full
             seconds. Loop paid.
  0:28–0:30  LOOP-BACK. Same alarm frame as 0:00. Voice: "Tomorrow:
             does it survive the fee spike?" The question is tomorrow's
             hook, already planted.`);

// ------------------------------------------------------------- SERIES
SECTIONS.push(`CARRYING THE THREE LOCKS ACROSS A SERIES
A series is the same three locks with new numbers, never a new formula.
Hook: every episode opens on the same alarm frame at 06:00 — the frame
becomes a brand, and returning viewers recognise the Short in half a
second. The only thing that changes is the number and the loop word.
Caption: the same font, the same amber rules, the same placement in
every episode. A viewer who has seen one episode reads the next one
without learning anything new — familiarity is retention.
Retention: the loop-back question at 0:28 of episode N is the hook of
episode N+1, word for word. The balance is a running ledger across
episodes ("Day 1: $12.00 → Day 7: $16.20 → ..."), so skipping a day
costs the viewer the thread. End every episode on the same line shape:
"Tomorrow: [one question]?" — and answer it in the first six seconds
of the next one, before the new proof. That is the whole series
strategy: one alarm, one ledger, one unanswered question, carried
forward every single day.`);

const TITLE = "Best AI Shorts Formula — Lock Hook, Caption & Retention";
const FORMULA_NAME = "The Three-Lock Formula (Alarm – Ledger – Loop)";

const out: string[] = [];
out.push(TITLE);
out.push("=".repeat(TITLE.length));
out.push("");
out.push(`Formula: ${FORMULA_NAME}`);
out.push("Length: one 30-second faceless Short. Rerun it tomorrow with new numbers.");
out.push("");
for (const s of SECTIONS) {
  out.push(s);
  out.push("");
}
out.push("RULE OF THE FORMULA: if a second has no number, no movement, and no");
out.push("unanswered question in it, cut that second. The Short is 30 seconds");
out.push("long because the formula says so, not because the footage is.");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), out.join("\n") + "\n");

console.log(out.join("\n"));
