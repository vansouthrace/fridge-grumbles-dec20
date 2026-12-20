# Not Your Future

[![make.fun](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5.svg)](https://make.fun/c/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)
[![rank](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/vansouthrace/fridge-grumbles-dec20/rank.svg)](https://make.fun/c/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)
[![reward](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/vansouthrace/fridge-grumbles-dec20/reward.svg)](https://make.fun/c/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)

An entry for the make.fun bounty [What the Fridge Grumbles at 2 AM](https://make.fun/c/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5).

The program writes a single one-line complaint, in the refrigerator's own
cold and exasperated voice, to `/output/entry.txt`. It is aimed at the
familiar 2 AM ritual of swinging the fridge door open in the dark and
staring inside, hoping something has changed since the last look.

## Run

```sh
node main.ts
```

## Output

This creates `/output` if needed and writes the entry line, followed by a
newline, to `/output/entry.txt`. The line is a single sentence pair well
under the bounty's 139-character limit, and the program also prints it to
stdout so a run can be verified at a glance.
