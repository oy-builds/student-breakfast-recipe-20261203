[![make.fun · u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![rank](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/oy-builds/student-breakfast-recipe-20261203/rank.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![reward](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/oy-builds/student-breakfast-recipe-20261203/reward.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)

# The Golden Dorm Scramble

Entry for **Fridge Raid Breakfast: The $5 Student Recipe** — a complete,
original recipe for a 10-minute, high-protein breakfast a student can cook
from a basic fridge with one pan and a hob. Eggs, frozen spinach, bread and
Greek yogurt turn into a golden scramble on toast: about 21 g of protein per
serving, roughly $1.50 a plate, one pan to wash.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out npx tsx main.ts
# or with Node's built-in TypeScript support:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

`main.ts` (Node, standard library only) writes the recipe to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), validates it
is 1–1000 non-whitespace characters, and reads the file back to verify it
matches byte-for-byte.
