---
title: "Turtle fractals"
short: "fractals"
code: "#08"
area: sw
stars: 1
when: "1C 2025"
order: 25.12
course: "Programming Paradigms"
summary: "A fractal generator in Clojure: from a few text rules it builds thousands of instructions, and a virtual turtle follows them to draw plants, snowflakes and other shapes as SVG."
wins: ["A whole plant from just two rules", "Functional programming, no mutable state", "From 1 to 6,263 symbols in five steps"]
problem: "Read a file describing an L-system (an angle, a starting string and replacement rules), apply the rules as many times as requested and draw the result as an SVG image. All of it with functional programming."
solution: "A Clojure program that chains functions: one reads the file, another expands the string, another walks through it like a turtle that moves and turns, and the last one writes the SVG. None of them modifies data: each one takes a value and returns a new one."
stack: ["Clojure", "Leiningen", "SVG"]
team: ["Martino Nervi", "Francisco Serrano"]
---

## How it works

1. **Rules write the instructions.** It starts from a short text and replaces its letters over and over, until it becomes very long. This is called an *L-system*, and a biologist, Aristid Lindenmayer, came up with it to model how plants grow.
2. **A turtle draws them.** It's a cursor that reads the text letter by letter: one tells it to move, another to turn, and it leaves a line behind.
3. **The result is a fractal.** Since the same rule was applied everywhere, each branch looks like the whole plant.

## From two rules to a plant

The plant comes from a four-line file: the angle, the starting string and two rules.

```
25
X
X F+[[X]-X]-F[-FX]+X
F FF
```

In each iteration, the program replaces every `X` and every `F` with what its rule says. It starts with a single symbol and reaches 6,263 in five iterations. With a different file, the same program draws a Koch snowflake or the dragon curve.

## What the turtle understands

| Symbol | Action |
|---|---|
| `F` `G` | Moves forward, drawing |
| `f` `g` | Moves forward without drawing |
| `+` `-` | Turns one way or the other |
| `[` | Saves its position and direction |
| `]` | Goes back to the last saved state |

The brackets are what make branches possible: the turtle remembers where it was, draws one branch and comes back to continue with the other.

## How it's built

- **Pure functions:** only reading the file and saving the image touch anything external. Everything else depends only on its parameters.
- **A turtle that never overwrites its data:** its position, its angle and the stack of saved places are never modified. Each step computes the new values and passes them to the next one, with `loop` and `recur`.
- **Lazy iterations:** the expansion is described as an infinite sequence, and Clojure computes only as far as requested.
- **Longer lines:** consecutive moves in the same direction are merged into a single line, which keeps the SVG lighter.
