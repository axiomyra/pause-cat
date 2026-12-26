# Pause Cat

A cat you can only see while it moves. Pause it and it is gone.

Made by [Axiomyra](https://www.axiomyra.workers.dev) with Claude. Plain JavaScript, nothing to install.

## Try it

Run a small web server in this folder, then open the address it shows:

```
python -m http.server 8000
```

Type a word to hide it, then send the link to a friend.

## How it works

Every square is random: light or dark, like a coin toss. The squares inside the shape come from one random sheet that slides up. The squares outside come from another sheet that slides down.

One still picture is only random squares, so a screenshot shows nothing. Your eyes compare one picture with the next, notice which squares move together, and see the shape. This is a known effect in the science of seeing: shape from motion.

- `moving.js`: the trick, about 20 lines.
- `shapes.js`: draws the cat and the letters.
- `test.js`: run `node test.js`. It checks that one picture shows nothing and two pictures show the shape.

**Not for real secrets.** A screen recording still shows the word, and the word is stored in the link.

## Licence

Code: MIT, see `LICENSE`. Fonts: Big Shoulders and Bricolage Grotesque, SIL Open Font License, see `fonts/`.
