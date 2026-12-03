# One Sentence, One Unpopular Truth — entry notes

## The entry (110 characters, exactly 1 sentence)

> Your inbox is not full of urgent work; it is full of other people's priorities wearing an urgent subject line.

Gate: /output/entry.txt must be UTF-8, 1–200 characters, not whitespace
only. This file is 111 bytes (110 characters + trailing newline). One
sentence (one terminal period; the semicolon joins two clauses of the
same sentence). No second sentence, no list.

## Drafts considered (12)

1. The algorithm does not know you better than you know yourself; it just remembers what you clicked at 1 a.m., when you were too tired to pretend to be anyone else.
2. Overtime is not proof that you work hard; it is proof the job was never designed to fit inside the hours it pays you for, so you pay the difference with your evenings.
3. Nobody checks their phone because they expect a message; they check it because a quiet screen feels like proof that nobody is thinking about them.
4. We call it a 'quick call' because 'a thirty-minute meeting with no agenda that will end in another meeting' would never get accepted by anyone.
5. Your inbox is not full of urgent work; it is full of other people's priorities wearing an urgent subject line. ← CHOSEN
6. Nobody misses the office; they miss the excuse the office gave them to leave the house and the people they liked seeing there.
7. We say 'let me check my calendar' when we mean 'no', because a calendar sounds kinder than a decision.
8. Nobody actually reads the terms and conditions; we scroll to the bottom, tick the box, and hand a stranger the keys to our entire digital life.
9. The password you reuse everywhere is not a secret; it is a countdown to the day one breach opens every door you own.
10. We do not forget passwords; we forget which version of ourselves created them, and the reset email is our only witness.
11. Every 'one more episode' is a small lie we tell at midnight, and the autoplay button is the friend who always believes us.
12. The 'unsubscribe' link is buried at the bottom in grey text because the company knows you will give up before you find it.

## Advisor verdicts

- **Groq (openai/gpt-oss-120b)** ranked #5 first: "hits a brutally honest, unpopular truth that most professionals feel but never name; instantly recognizable; no advice, no fluff; fresh phrasing." #7 second, #9 third. Flagged #8 and #12 as cliché, #9 (T&C) as meme/platitude, #2 as bordering on advice, #6 as "a lament rather than a hard truth". Suggested tightening #5 by swapping "wearing" for "dressed in" — rejected: "wearing" is the sharper, more idiomatic image.
- **OpenRouter (nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free)** burned its whole token budget on reasoning and returned empty content (known trap), but its visible reasoning trace ranked #10 first, #11 second, #5 third — so both advisors converge on #5 in the top 3, and Groq ranks it #1.

## Why #5 wins against the judge criteria (in order)

1. One brutally honest, slightly unpopular truth about work, single sentence: yes — it accuses the reader's inbox, and by extension the reader's day, of belonging to other people.
2. Rings true instantly: anyone with a job recognises their own inbox in it.
3. Says what people half know but rarely admit: they spend their days answering other people's priorities. Not a platitude, not advice.
4. Tight and repeatable: 110 characters, 20 words, plain words, no padding or explaining.
5. Fresh: the "priorities wearing a subject line" image is not a recycled slogan.

## Files

- `entry.txt` — the entry, nothing else (111 bytes with trailing newline).
- `main.ts` — writes `entry.txt` to `/output/entry.txt` (honours `MAKEFUN_OUTPUT_DIR` when set); deterministic.
- `README.md` — make.fun badges (required for submit) + "Why this line".
- `LICENSE` — MIT. `package.json` — type module.
- `.makefun/owner.json` — payout wallet claim file.
- `NOTES.md` — this file.
