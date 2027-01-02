# DC student funding finder

Shows Washington, DC students the grants, scholarships, paid internships and free college classes they may qualify for.

- `index.html`: the page, questions and matching
- `programs.js`: every program. Add new ones here.
- `test.js`: checks the data. Run `node test.js`.

## Add a program

1. Copy a line in `programs.js` and give it a new `id`.
2. Take the amount, dates and rules from the official page only.
3. Set `sure:1` if the dates are posted, or `sure:0` if they are a guess.
4. Write `ok(a)` so only students who may qualify see it.
5. Run `node test.js`.

Facts come from official program pages. Dates marked `sure:0` are guesses based on last year.
