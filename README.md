# Both Pencils Got 100%

Max looks at the top numbers. Dot counts how many pieces are missing. Both get every question right. Can you find the two edits that give them away?

[Play the puzzle](https://0xbonson.github.io/both-pencils-got-100/) · [Watch the 1:48 demo](https://0xbonson.github.io/both-pencils-got-100/demo.html) · [Download the offline game](https://github.com/0xbonson/both-pencils-got-100/raw/refs/heads/main/index.html)

For the offline demo, open [demo.html](demo.html) with Demo.mp4 in the same folder. For offline play, save [index.html](index.html) and open it in a modern browser. It works from disk. To host the game on a static site, only that file is needed. It contains the source code, vector drawings and fonts. The reading links in **For teachers** open external articles if you choose them.

![Both pencils scored four out of four](media/Cover.png)

## A quick playthrough

1. Edit question 1. Select the 1 in 1/5, replace it with 3 and choose Max. Max thinks 3/5 beats 2/3. Look at the bars.
2. Choose **Catch Dot**. Edit question 2. Replace the 5 in 2/5 with 3. Choose Dot. Dot thinks 2/3 beats 5/7.
3. Open **See both edits**. The larger sides are still left, right, right, left.
4. Try **Test yourself** or start a new quiz. In the quiz editor, select a digit and use the on-screen keypad or keys 1 through 9. Press Escape to close a dialog. **Hint** gives the position first and the replacement on a second press.

## Write a question for a friend

Choose **Write a question** at the top of the page. Leave Dot selected and enter 2, 5, 1, 3. This makes 2/5 and 1/3. The game checks that the two rules disagree and the chosen pencil is wrong. It rejects copies of the current quiz, including pairs with the sides reversed.

Choose **Pass to a friend**. The second player sees the fractions and blank bars. Tap the second piece of the first bar and the first piece of the second bar. Choose 2/5. The game redraws the same lengths in fifteenths and stripes the extra piece. Swap roles to try the other pencil. The shared screen needs no account or network connection.

![Two fifths covers one more fifteenth than one third](media/06-Proof.png)

## At a desk

Use [the English worksheet](Worksheet-EN.pdf) or [the Indonesian worksheet](Worksheet-ID.pdf). Give out only page one. Page two has answers and discussion prompts. **For teachers** prints the starting version of the current quiz and a matching key, including for a new quiz.

Max and Dot model two particular habits. A child's answer on its own does not identify a habit. Ask how they decided.

## Checks

Run `node verify.cjs` in this folder with a current Node.js installation. The game needs no installation. The verifier reads the calculation section of the local game file. It checks all single-digit fraction pairs, every possible one-digit edit to the opening quiz, all six follow-up examples and 1,000 generated quizzes. It expects 448 comparisons without ties, 336 on which both shortcuts succeed and 56 on which each shortcut alone fails. The opening quiz has 17 solutions, counted without regard to order.

There are 36 positive proper fractions written with single digits when 1/2 and 2/4 count as different spellings. Of 630 unordered pairs, 448 have no tie in value, top number or gap. Both shortcuts work for 336. Each fails alone on 56. These counts describe examples, not learners.

The question writer checks all 6,561 possible digit arrangements in the test, once per target. Before excluding repeats, 224 ordered arrangements fool exactly one pencil. The verifier independently checks each common denominator and the two shaded lengths.

Browser checks used Chrome at six viewport sizes from 320 to 1366 pixels wide. They covered touch emulation, language changes, keyboard entry, undo, wrong predictions, both successful edits, follow-ups and starting over. Physical devices, screen reader compatibility and student learning outcomes still need testing.

## Classroom pilot

[English sheets and scoring guide](Class-check-EN.pdf) · [Lembar tes dan pedoman penilaian](Class-check-ID.pdf)

This is a proposed test. No classroom results have been collected. These sets are for a pilot using only the opening quiz and its follow-up questions. Keep them out of practice.

- Set A. 3/5 vs 4/8 (Max misses), 2/4 vs 4/7 (Dot misses).
- Set B. 5/9 vs 4/6 (Max misses), 5/8 vs 2/4 (Dot misses).

Ask for the larger fraction and a reason each time. Score choices and reasons separately, each out of two. Give half the class A first and half B first. Save student-written questions and new quizzes until after both sheets. Record whether hints were needed during play. If a pair has already seen an example, replace it with a fresh one before testing. Use the same instructions on both sets. Report individual changes and errors, including cases with no improvement. A small pilot can inform design but cannot establish lasting learning.

## Credits and related work

The illustrations, questions and editing rules were made for this project. The game itself uses no model, accounts, analytics or external services. Subset fonts are Fraunces, DM Sans and Caveat. Their SIL Open Font License notices are embedded at the end of the HTML.

- [Nurwati and Nindiasari, comparing fractions in grade five](https://journal.unpas.ac.id/index.php/pendas/article/view/21681)
- [Is There a Gap or Congruency Effect?](https://doi.org/10.31577/sp.2020.02.794)
- [Incorrect Ways of Thinking About the Size of Fractions](https://doi.org/10.1007/s10763-022-10338-7)
- [Brown and Burton, Diagnostic Models for Procedural Bugs in Basic Mathematical Skills](https://doi.org/10.1207/s15516709cog0202_4)
