# 11.2 One-Sided Limits and Limits Involving Infinity

A student club wants to print T-shirts. The printing shop asks for \$400 to prepare the screens, and then \$5 for each shirt. (These prices are made up.) If the club orders 10 shirts, each one costs \$45 on average. If it orders 100 shirts, each one costs \$9.

What happens to the cost per shirt when the order gets very large? Does it go down to zero? And why is a very small order so expensive? Both questions are about limits that involve **infinity**.

<!-- photo -->
```{figure} figures/photos/screen-printing.jpg
:alt: A screen printing press with several arms and a white shirt on one of its boards, in a workshop with shelves of ink

A press for printing on shirts. Preparing the screens costs the same for 10 shirts or for 10,000. Photo: [Romain Salomon](https://commons.wikimedia.org/wiki/File:Screen_Printing_machine.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
```
<!-- /photo -->

**Contents**

- 11.2.1 One side at a time
- 11.2.2 Functions with more than one formula
- 11.2.3 Infinite limits and vertical asymptotes
- 11.2.4 Limits at infinity
- 11.2.5 Horizontal asymptotes of rational functions
- 11.2.6 Average cost in the long run
- 11.2.7 Step-by-step calculations
- 11.2.8 Use Python
- 11.2.9 Explore real data: who uses the internet?
- 11.2.10 Exercises
- 11.2.11 Summary

```{admonition} Objectives for this section
**You will understand:**

- that a two-sided limit exists only when the two one-sided limits agree;
- that $\infty$ describes growth without bound, and is not a number;
- what a horizontal asymptote says about the long run.

**You will be able to:**

- find one-sided limits from a graph and from a formula;
- find vertical asymptotes, and tell them apart from holes;
- find limits at infinity of rational functions;
- interpret a long-run limit in a business model, with units.
```

## 11.2.1 One side at a time

In Section 11.1 the delivery price was \$5 just below 1 pound and \$8 just above it. The limit did not exist, but each side had a clear answer. One-sided limits let us say so.

```{admonition} Definition 11.2.1 (One-sided limits)
**Left-hand limit:** $\displaystyle\lim_{x \to a^-} f(x) = L$ means that $f(x)$ approaches $L$ when $x$ approaches $a$ with $x < a$.

**Right-hand limit:** $\displaystyle\lim_{x \to a^+} f(x) = L$ means that $f(x)$ approaches $L$ when $x$ approaches $a$ with $x > a$.
```

The small $-$ and $+$ name a side. They do not change the sign of $a$.

```{admonition} Rule 11.2.2 (Two sides make one limit)
$\displaystyle\lim_{x \to a} f(x) = L$ exactly when $\displaystyle\lim_{x \to a^-} f(x) = L$ and $\displaystyle\lim_{x \to a^+} f(x) = L$.

If the two one-sided limits are different, then $\displaystyle\lim_{x \to a} f(x)$ does not exist.
```

**Example 11.2.1 (Read the sides from a graph).** Use Figure 11.6 to find $\displaystyle\lim_{x \to 2^-} f(x)$, $\displaystyle\lim_{x \to 2^+} f(x)$, $\displaystyle\lim_{x \to 2} f(x)$ and $f(2)$.

![The graph of f rises to an open circle at (2, 3), and then starts again at a filled dot at (2, 4) and falls](figures/fig_11_6_jump.png)

*Figure 11.6. The function $f$ jumps at $x = 2$.*

*Solution.* Follow the graph with your finger toward $x = 2$.

- From the left, the height approaches 3, so $\displaystyle\lim_{x \to 2^-} f(x) = 3$.
- From the right, the height approaches 4, so $\displaystyle\lim_{x \to 2^+} f(x) = 4$.
- Since $3 \neq 4$, $\displaystyle\lim_{x \to 2} f(x)$ does not exist.
- The filled dot gives $f(2) = 4$.

**Example 11.2.2 (Only one side makes sense).** Find $\displaystyle\lim_{x \to 3^+} \sqrt{x - 3}$. What about the left side?

*Solution.* On the right of 3, $x - 3$ is a small positive number, so $\displaystyle\lim_{x \to 3^+} \sqrt{x - 3} = 0$. On the left of 3, $x - 3$ is negative and has no real square root. There is no left-hand limit.

## 11.2.2 Functions with more than one formula

A **piecewise function** uses different formulas on different intervals. To find a limit at the point where the formula changes, use the left formula for the left side and the right formula for the right side.

**Example 11.2.3 (Overtime pay).** A worker earns \$20 per hour for the first 40 hours in a week, and \$30 per hour after that. (These wages are made up.) The weekly pay for $h$ hours, in dollars, is

$$W(h) = \begin{cases} 20h & \text{if } 0 \le h \le 40 \\ 800 + 30(h - 40) & \text{if } h > 40. \end{cases}$$

Find $\displaystyle\lim_{h \to 40} W(h)$.

*Solution.* Work on each side.

$$\lim_{h \to 40^-} W(h) = 20(40) = 800, \qquad \lim_{h \to 40^+} W(h) = 800 + 30(40 - 40) = 800.$$

Both sides give 800, so $\displaystyle\lim_{h \to 40} W(h) = 800$ dollars. The *rate* of pay changes at 40 hours, but the *pay* does not jump.

**Example 11.2.4 (A price break).** A shop sells shirts for \$12 each. For orders of 50 or more, all the shirts cost \$10 each. (These prices are made up.) The bill for $x$ shirts is

$$B(x) = \begin{cases} 12x & \text{if } 0 \le x < 50 \\ 10x & \text{if } x \ge 50. \end{cases}$$

Find the one-sided limits at 50. What do they tell a customer?

*Solution.* A table shows the two sides.

| $x$ | 49.9 | 49.99 | 49.999 | 50 | 50.001 | 50.01 | 50.1 |
|---|---|---|---|---|---|---|---|
| $B(x)$ | 598.80 | 599.88 | 599.988 | – | 500.01 | 500.10 | 501.00 |

The left side approaches 600, and the right side approaches 500. The formulas give the same numbers. $\displaystyle\lim_{x \to 50^-} B(x) = 12(50) = 600$ and $\displaystyle\lim_{x \to 50^+} B(x) = 10(50) = 500$. The sides are different, so $\displaystyle\lim_{x \to 50} B(x)$ does not exist. The bill drops by about \$100 at 50 shirts. A customer who needs 45 shirts would pay $12(45) = 540$ dollars, and 50 shirts cost only \$500.

```{admonition} Common Mistakes
:class: warning
**Using the wrong formula.** For the left side, use the formula for $x < a$, even if the formula for $x = a$ is the other one.

**Reading $a^-$ as a negative number.** In $x \to 2^-$, $x$ is close to *positive* 2, such as 1.99.
```

**Quick Check 1.** Let

$$g(x) = \begin{cases} x^2 + 1 & \text{if } x < 1 \\ 3x & \text{if } x \ge 1 \end{cases}.$$

Find both one-sided limits at 1. Does $\displaystyle\lim_{x \to 1} g(x)$ exist?

```{admonition} Answer to Quick Check 1
:class: dropdown
From the left, $1^2 + 1 = 2$. From the right, $3(1) = 3$. They are different, so the limit does not exist.
```

## 11.2.3 Infinite limits and vertical asymptotes

Divide 1 by a very small positive number and you get a very large one: $\displaystyle \frac{1}{0.01} = 100$ and $\displaystyle \frac{1}{0.0001} = 10{,}000$. The closer the denominator is to 0, the larger the result.

![Left, the graph of 1 over x falls without bound on the left of 0 and rises without bound on the right of 0. Right, the graph of 1 over x squared rises without bound on both sides of 0](figures/fig_11_7_infinite.png)

*Figure 11.7. Left: $\displaystyle \frac1x$ goes to $-\infty$ on one side of 0 and to $\infty$ on the other. Right: $\displaystyle \frac{1}{x^2}$ goes to $\infty$ on both sides.*

<!-- live -->
**Interactive figure for Section 11.2: One side at a time, and far to the right.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/11-2.html" title="Interactive figure: One side at a time, and far to the right" loading="lazy"></iframe>

<a href="../_static/interactive/11-2.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** Set the distance to 0.01. What are the two heights? Then choose the average cost and move $x$ far to the right.

```{admonition} Answer
:class: dropdown
The heights are $-100$ and 100: one side falls without bound and the other rises. The average cost comes closer to 5 dollars.
```
<!-- /live -->

```{admonition} Definition 11.2.3 (Infinite limits and vertical asymptotes)
$\displaystyle\lim_{x \to a^+} f(x) = \infty$ means that $f(x)$ becomes larger than any number we choose when $x$ gets close enough to $a$ from the right. For $-\infty$, the values become less than any negative number we choose. The left side works in the same way.

If $f(x)$ goes to $\infty$ or $-\infty$ on at least one side of $a$, then the line $x = a$ is a **vertical asymptote** of the graph.
```

The symbol $\infty$ is not a number. When we write $\displaystyle \lim f(x) = \infty$, the limit still does not exist as a number. We say *how* it fails: the values grow without bound.

```{admonition} Method 11.2.4 (A nonzero number over zero)
When substitution gives $\displaystyle \frac{\text{nonzero}}{0}$, find the sign on each side.

1. Find the sign of the **numerator** near $a$.
2. Find the sign of the **denominator** for $x$ a little less than $a$, and for $x$ a little more than $a$.
3. Same signs give $\infty$. Different signs give $-\infty$.
```

**Example 11.2.5.** Find the one-sided limits of $f(x) = \dfrac{x + 2}{x - 3}$ at $x = 3$.

*Solution.* Substitution gives $\displaystyle \frac50$. Near 3 the numerator is close to 5, which is positive.

| Side | A test value | Sign of $x + 2$ | Sign of $x - 3$ | Limit |
|---|---|---|---|---|
| $x \to 3^-$ | 2.99 | $+$ | $-$ | $-\infty$ |
| $x \to 3^+$ | 3.01 | $+$ | $+$ | $\infty$ |

The line $x = 3$ is a vertical asymptote. In Section 11.1 we could only say that this limit does not exist. Now we can say what each side does.

**Example 11.2.6 (A hole or an asymptote?).** Describe the graph of $f(x) = \dfrac{x^2 - 4}{x^2 - x - 2}$ where its denominator is 0.

*Solution.* Factor first, with the common factor in a box:

$$f(x) = \frac{\enclose{box}{(x - 2)}(x + 2)}{\enclose{box}{(x - 2)}(x + 1)}.$$

The denominator is 0 at $x = 2$ and at $x = -1$.

- **At $x = 2$** the factor cancels: $\displaystyle\lim_{x \to 2} f(x) = \frac{2 + 2}{2 + 1} = \frac43$. The graph has a **hole** at $\displaystyle \left(2, \frac43\right)$.
- **At $x = -1$** the factor $x + 1$ does not cancel. The numerator $x + 2$ is close to 1, and $x + 1$ changes sign. So $\displaystyle\lim_{x \to -1^-} f(x) = -\infty$ and $\displaystyle\lim_{x \to -1^+} f(x) = \infty$. The line $x = -1$ is a **vertical asymptote**.

```{admonition} Common Mistakes
:class: warning
**Calling every zero of the denominator an asymptote.** Factor and cancel first. A factor that cancels completely gives a hole.

**Calculating with $\infty$.** Expressions such as $\infty - \infty$ and $\displaystyle \frac{\infty}{\infty}$ are not numbers. Like $\displaystyle \frac00$, they mean "not decided yet."
```

**Quick Check 2.** Find $\displaystyle\lim_{x \to 4^-} \frac{5}{x - 4}$ and $\displaystyle\lim_{x \to 4^+} \frac{5}{x - 4}$.

```{admonition} Answer to Quick Check 2
:class: dropdown
The numerator is positive. The denominator is negative on the left and positive on the right. The limits are $-\infty$ and $\infty$, and $x = 4$ is a vertical asymptote.
```

## 11.2.4 Limits at infinity

Now let $x$ itself grow. We write $x \to \infty$ when $x$ increases without bound, and $x \to -\infty$ when $x$ decreases without bound.

| $x$ | 10 | 100 | 1000 | 10,000 |
|---|---|---|---|---|
| $\dfrac1x$ | 0.1 | 0.01 | 0.001 | 0.0001 |

One dollar shared by more and more people leaves almost nothing for each person.

```{admonition} Rule 11.2.5 (A constant over a power)
For any number $c$ and any positive whole number $n$,

$$\lim_{x \to \infty} \frac{c}{x^n} = 0 \qquad \text{and} \qquad \lim_{x \to -\infty} \frac{c}{x^n} = 0.$$

The limit properties of Section 11.1 also hold for limits at infinity.
```

**Example 11.2.7.** Find $\displaystyle\lim_{x \to \infty} \left(3 + \frac5x - \frac{2}{x^2}\right)$.

*Solution.* The last two terms approach 0, so the limit is $3 + 0 - 0 = 3$.

```{admonition} Definition 11.2.6 (Horizontal asymptote)
If $\displaystyle\lim_{x \to \infty} f(x) = L$ or $\displaystyle\lim_{x \to -\infty} f(x) = L$, then the line $y = L$ is a **horizontal asymptote** of the graph of $f$.
```

## 11.2.5 Horizontal asymptotes of rational functions

For large $x$, both the numerator and the denominator of a rational function can be very large. We cannot decide $\displaystyle \frac{\infty}{\infty}$ by looking. But we can change the form.

```{admonition} Method 11.2.7 (Limit of a rational function at infinity)
Divide **every term** of the numerator and the denominator by the highest power of $x$ in the **denominator**. Then use Rule 11.2.5.
```

**Example 11.2.8 (Same degree).** Find $\displaystyle\lim_{x \to \infty} \frac{4x^2 - 3x + 1}{2x^2 + 5}$.

*Solution.* The highest power in the denominator is $x^2$.

$$\lim_{x \to \infty} \frac{\frac{4x^2}{x^2} - \frac{3x}{x^2} + \frac{1}{x^2}}{\frac{2x^2}{x^2} + \frac{5}{x^2}} = \lim_{x \to \infty} \frac{4 - \frac3x + \frac{1}{x^2}}{2 + \frac{5}{x^2}} = \frac{4 - 0 + 0}{2 + 0} = 2.$$

The line $y = 2$ is a horizontal asymptote. *Check:* at $x = 1000$ the fraction is about 1.9985.

**Example 11.2.9 (The denominator wins).** Find $\displaystyle\lim_{x \to \infty} \frac{6x + 1}{x^2 + 4}$.

*Solution.* Divide by $x^2$:

$$\lim_{x \to \infty} \frac{\frac6x + \frac{1}{x^2}}{1 + \frac{4}{x^2}} = \frac{0 + 0}{1 + 0} = 0.$$

**Example 11.2.10 (The numerator wins).** Find $\displaystyle\lim_{x \to \infty} \frac{x^3 + 2}{5x^2 - 1}$.

*Solution.* Divide by $x^2$:

$$\lim_{x \to \infty} \frac{x + \frac{2}{x^2}}{5 - \frac{1}{x^2}}.$$

The denominator approaches 5, and the numerator grows without bound. So the limit is $\infty$, and there is no horizontal asymptote.

| Compare the degrees | Limit at infinity | Horizontal asymptote |
|---|---|---|
| numerator lower | 0 | $y = 0$ |
| same degree | $\dfrac{\text{leading coefficient of the numerator}}{\text{leading coefficient of the denominator}}$ | $y =$ that number |
| numerator higher | $\infty$ or $-\infty$ | none |

**Quick Check 3.** Find $\displaystyle\lim_{x \to \infty} \frac{7x - 2}{3x + 10}$.

```{admonition} Answer to Quick Check 3
:class: dropdown
The degrees are the same, so the limit is $\displaystyle \frac73$. With the method: $\displaystyle \dfrac{7 - \frac2x}{3 + \frac{10}{x}} \to \dfrac{7 - 0}{3 + 0} = \dfrac73$.
```

## 11.2.6 Average cost in the long run

**Example 11.2.11 (The shirts from the opening).** The cost of $x$ shirts is $C(x) = 400 + 5x$ dollars. The **average cost** is the cost per shirt:

$$\bar C(x) = \frac{C(x)}{x} = \frac{400 + 5x}{x} \quad \text{dollars per shirt.}$$

Find $\displaystyle\lim_{x \to \infty} \bar C(x)$ and $\displaystyle\lim_{x \to 0^+} \bar C(x)$, and say what they mean.

*Solution.* Start with a table.

| $x$ (shirts) | 10 | 50 | 100 | 500 | 1000 | 10,000 |
|---|---|---|---|---|---|---|
| $\bar C(x)$ (dollars per shirt) | 45 | 13 | 9 | 5.80 | 5.40 | 5.04 |

For the long run, divide by $x$:

$$\lim_{x \to \infty} \frac{400 + 5x}{x} = \lim_{x \to \infty} \left(\frac{400}{x} + 5\right) = 0 + 5 = 5.$$

The average cost approaches \$5 per shirt, but it never gets there. The \$400 is shared by more and more shirts, and the \$5 for each shirt stays.

Near zero, the numerator is close to 400 and the denominator is small and positive, so $\displaystyle\lim_{x \to 0^+} \bar C(x) = \infty$. For a very small order, a few shirts must pay the whole \$400.

![The average cost falls steeply from a high value near x = 0 and levels off just above the dashed line at 5 dollars](figures/fig_11_8_average.png)

*Figure 11.8. Average cost. The dashed line is the horizontal asymptote $\bar C = 5$. The vertical axis is a vertical asymptote.*

**When is the average below \$6?** Solve $\displaystyle \frac{400}{x} + 5 < 6$. This gives $\displaystyle \frac{400}{x} < 1$, so $x > 400$ shirts.

## 11.2.7 Step-by-step calculations

**Step-by-step 1 (Piecewise function).** Find $\displaystyle\lim_{x \to 2} f(x)$ for

$$f(x) = \begin{cases} 3x - 1 & \text{if } x < 2 \\ x^2 + 1 & \text{if } x \ge 2 \end{cases}.$$

| Step | Work |
|---|---|
| 1. Choose the left formula ($x < 2$). | $3x - 1$ |
| 2. Find the left-hand limit. | $3(2) - 1 = 5$ |
| 3. Choose the right formula ($x \ge 2$). | $x^2 + 1$ |
| 4. Find the right-hand limit. | $2^2 + 1 = 5$ |
| 5. Compare. | $5 = 5$, so the limit exists. |
| **Limit** | 5 |

**Step-by-step 2 (Infinite limits).** Find both one-sided limits of $\dfrac{x - 7}{x - 4}$ at $x = 4$.

| Step | Work |
|---|---|
| 1. Substitute. | $\displaystyle \frac{4 - 7}{4 - 4} = \frac{-3}{0}$: a nonzero number over 0 |
| 2. Sign of the numerator near 4. | close to $-3$: negative |
| 3. Sign of the denominator on the left. | $3.99 - 4 = -0.01$: negative |
| 4. Left-hand limit. | negative over negative: $\infty$ |
| 5. Sign of the denominator on the right. | $4.01 - 4 = 0.01$: positive |
| 6. Right-hand limit. | negative over positive: $-\infty$ |
| 7. Check with numbers. | at 3.99 the value is 301, and at 4.01 it is $-299$ |
| **Result** | $\infty$ from the left, $-\infty$ from the right; vertical asymptote $x = 4$ |

**Step-by-step 3 (Limit at infinity).** Find $\displaystyle\lim_{x \to \infty} \frac{5x^2 - 2x + 8}{3x^2 + x}$.

| Step | Work |
|---|---|
| 1. Find the highest power in the denominator. | $x^2$ |
| 2. Divide every term by $x^2$. | $\displaystyle \dfrac{5 - \frac2x + \frac{8}{x^2}}{3 + \frac1x}$ |
| 3. Find what each small term approaches. | $\displaystyle \frac2x \to 0$, $\displaystyle \frac{8}{x^2} \to 0$, $\displaystyle \frac1x \to 0$ |
| 4. Put the limits together. | $\dfrac{5 - 0 + 0}{3 + 0} = \dfrac53$ |
| 5. Check at $x = 1000$. | about 1.6654, close to $\displaystyle \frac53 \approx 1.6667$ |
| **Limit** | $\displaystyle \frac53$ |

**Step-by-step 4 (All the asymptotes).** Find the holes and the asymptotes of $f(x) = \dfrac{2x^2 - 8}{x^2 - x - 6}$.

| Step | Work |
|---|---|
| 1. Factor the numerator. | $2(x^2 - 4) = 2(x - 2)(x + 2)$ |
| 2. Factor the denominator. | $(x - 3)(x + 2)$ |
| 3. Cancel the common factor. | $\dfrac{2(x - 2)\,\enclose{box}{(x + 2)}}{(x - 3)\,\enclose{box}{(x + 2)}} = \dfrac{2(x - 2)}{x - 3}$ for $x \neq -2$ |
| 4. Hole at $x = -2$. | height $\dfrac{2(-4)}{-5} = \dfrac85$ |
| 5. Vertical asymptote. | $x = 3$, because $x - 3$ stays in the denominator and the numerator is $2 \neq 0$ there |
| 6. Signs at 3. | left: $\displaystyle \frac{+}{-}$, so $-\infty$; right: $\displaystyle \frac{+}{+}$, so $\infty$ |
| 7. Horizontal asymptote. | same degree: $\displaystyle y = \frac21 = 2$ |
| **Result** | hole $\displaystyle \left(-2, \frac85\right)$, vertical asymptote $x = 3$, horizontal asymptote $y = 2$ |

### Check a limit at infinity with the TI-84

Check Step-by-step 3 with a table.

1. Press <kbd>y=</kbd>. For `Y1` type `(5X²-2X+8)/(3X²+X)`. Use the <kbd>X,T,θ,n</kbd> key for `X` and the <kbd>x<sup>2</sup></kbd> key for the square.
2. Press <kbd>2nd</kbd> <kbd>window</kbd> (**TBLSET**). Beside `Indpnt`, choose **Ask**.
3. Press <kbd>2nd</kbd> <kbd>graph</kbd> (**TABLE**). Type `100`, `1000` and `10000`, with <kbd>enter</kbd> after each one.

The values are about 1.6548, 1.6654 and 1.6665. They approach $\displaystyle \frac53$.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| `ERROR` in the table | $x$ is at a hole or a vertical asymptote | Use values close to it, one on each side |
| A value such as `2E-5` | This is scientific notation: $2 \times 10^{-5} = 0.00002$ | Read it as a number close to 0 |
| Values near the wrong number | Missing parentheses around the numerator or the denominator | Put each one in parentheses |
| The graph looks like a flat line | The window is too wide to show the values near the asymptote | Press <kbd>zoom</kbd> <kbd>6</kbd>, or use the table |
```

## 11.2.8 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_11.2_Python.ipynb <notebooks/Section_11.2_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (One side at a time).** This block makes a table for the price break of Example 11.2.4.

```python
import pandas as pd

def B(x):
    if x < 50:                           # CHANGE the rule here
        return 12 * x
    else:
        return 10 * x

a = 50                                   # CHANGE the number x approaches

points = [a - 0.1, a - 0.01, a - 0.001, a + 0.001, a + 0.01, a + 0.1]
table = pd.DataFrame([points, [B(x) for x in points]], index=["x", "B(x)"])
print(table.round(3).to_string(header=False))
```

*Result:*

```text
x      49.9   49.99   49.999   50.001   50.01   50.1
B(x)  598.8  599.88  599.988  500.010  500.10  501.0
```

*Read it:* the first three columns are on the left of 50, and their values approach 600. The last three are on the right, and their values approach 500. The words `if` and `else` choose the formula, just like the two lines of a piecewise function.

**Python Example 2 (Limits with infinity).** This block checks several answers from this section. In `sympy`, `oo` (two small letters o) means $\infty$.

```python
from sympy import symbols, limit, oo

x = symbols("x")

problems = [                             # CHANGE: (function, number x approaches, side)
    ((x + 2) / (x - 3), 3, "-"),
    ((x + 2) / (x - 3), 3, "+"),
    ((4*x**2 - 3*x + 1) / (2*x**2 + 5), oo, "-"),
    ((6*x + 1) / (x**2 + 4), oo, "-"),
    ((x**3 + 2) / (5*x**2 - 1), oo, "-"),
]

for f, a, side in problems:
    name = str(a) if a == oo else str(a) + side
    print(f"x -> {name}:  limit of {f} is {limit(f, x, a, side)}")
```

*Result:*

```text
x -> 3-:  limit of (x + 2)/(x - 3) is -oo
x -> 3+:  limit of (x + 2)/(x - 3) is oo
x -> oo:  limit of (4*x**2 - 3*x + 1)/(2*x**2 + 5) is 2
x -> oo:  limit of (6*x + 1)/(x**2 + 4) is 0
x -> oo:  limit of (x**3 + 2)/(5*x**2 - 1) is oo
```

*Read it:* the first two lines are Example 11.2.5, and the other three are Examples 11.2.8 to 11.2.10. For $x \to \infty$ there is only one side, so the sign in the last column does not matter.

**Python Example 3 (A graph with its asymptotes).** This block draws the function of Step-by-step 4.

```python
import numpy as np
import matplotlib.pyplot as plt

def f(x):
    return (2*x**2 - 8) / (x**2 - x - 6)       # CHANGE the function here

vertical = 3                             # CHANGE the vertical asymptote x = 3
horizontal = 2                           # CHANGE the horizontal asymptote y = 2

left = np.linspace(-12, vertical - 0.05, 400)      # stop just before the asymptote
right = np.linspace(vertical + 0.05, 18, 400)      # start again just after it

plt.plot(left, f(left), color="navy")
plt.plot(right, f(right), color="navy")
plt.axvline(vertical, linestyle="--", color="firebrick", label=f"x = {vertical}")
plt.axhline(horizontal, linestyle="--", color="green", label=f"y = {horizontal}")
plt.ylim(-10, 14)
plt.xlabel("x")
plt.ylabel("f(x)")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
```

*Result:*

![Python graph with two branches, a vertical dashed line at x = 3 and a horizontal dashed line at y = 2](figures/python/py_11_2_3.png)

*Read it:* the two branches never cross $x = 3$, and both ends get close to $y = 2$. The graph does not show the hole at $x = -2$. You find a hole with algebra.

**Try it.** In Python Example 1, change `12 * x` to `9 * x`. What are the one-sided limits now?

```{admonition} Answer to Try it
:class: dropdown
The left values approach $9(50) = 450$. The right values still approach 500. The limit still does not exist.
```

## 11.2.9 Explore real data: who uses the internet?

In 1995, about 9% of people in the United States used the internet. In 2024 it was about 95%. What does a model say about the long run?

| Year | 1995 | 2000 | 2005 | 2010 | 2015 | 2020 | 2024 |
|---|---|---|---|---|---|---|---|
| $t$ (years after 1995) | 0 | 5 | 10 | 15 | 20 | 25 | 29 |
| Users (percent of people) | 9.2 | 43.1 | 68.0 | 71.7 | 74.6 | 90.3 | 94.7 |

**Example 11.2.12 (Test a model with its limit).** A computer fitted this model to all the yearly values from 1995 to 2024:

$$I(t) = \frac{122t + 67}{t + 10.2} \quad \text{percent.}$$

Find $\displaystyle\lim_{t \to \infty} I(t)$. Is the model reasonable in the long run?

*Solution.* The degrees are the same, so the limit is $\displaystyle \frac{122}{1} = 122$ percent. That is impossible, because no more than 100% of people can use the internet. The model follows the data for 1995 to 2024, but it is wrong in the long run.

When does it stop making sense? Set $I(t) = 100$:

$$122t + 67 = 100(t + 10.2) \;\Rightarrow\; 22t = 953 \;\Rightarrow\; t \approx 43.3.$$

So the model passes 100% about 43 years after 1995, near 2038.

**What the limit does and does not say.** A limit at infinity is a statement about the *formula*. It is a good test for a model: ask what the formula says in the long run, and compare it with what is possible.

**Python Example 4 (Fit the model and find its limit).** This block fits the model to all 30 values and draws it.

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.optimize import curve_fit

# Internet users, United States, percent of people, 1995 to 2024 (World Bank)
users = [9.2, 16.4, 21.6, 30.1, 35.8, 43.1, 49.1, 58.8, 61.7, 64.8,
         68.0, 68.9, 75.0, 74.0, 71.0, 71.7, 69.7, 74.7, 71.4, 73.0,
         74.6, 85.5, 87.3, 88.5, 89.4, 90.3, 91.3, 92.7, 93.5, 94.7]
t = np.arange(len(users))                # 0, 1, 2, ... years after 1995
last_t = 60                              # CHANGE how far to draw the model

def model(t, a, b, c):
    return (a * t + b) / (t + c)

a, b, c = curve_fit(model, t, users, p0=[100, 30, 5])[0]
print(f"I(t) = ({a:.1f} t + {b:.1f}) / (t + {c:.1f})")
print(f"Limit in the long run: {a:.1f} percent")
print(f"Model for 2024: {model(29, a, b, c):.1f} percent.  Data for 2024: {users[29]} percent")

s = np.linspace(0, last_t, 300)
plt.plot(t, users, "o", color="navy", label="data")
plt.plot(s, model(s, a, b, c), color="firebrick", label="model")
plt.axhline(100, linestyle="--", color="gray", label="100 percent")
plt.xlabel("t (years after 1995)")
plt.ylabel("internet users (percent)")
plt.legend()
plt.show()
```

*Result:*

```text
I(t) = (121.8 t + 67.2) / (t + 10.2)
Limit in the long run: 121.8 percent
Model for 2024: 91.7 percent.  Data for 2024: 94.7 percent
```

![Python graph of the internet data with a model that keeps rising and crosses the dashed line at 100 percent](figures/python/py_11_2_4.png)

*Read it:* in Example 11.2.12 the three numbers are rounded to 122, 67 and 10.2. The curve crosses the line at 100 percent, so we cannot use it for the far future.

*Data source:* World Bank, [Individuals using the Internet (% of population), United States](https://data.worldbank.org/indicator/IT.NET.USER.ZS?locations=US), series IT.NET.USER.ZS, from the International Telecommunication Union, accessed December 28, 2026. Values are rounded to one decimal. The model is our own.

## 11.2.10 Exercises

### Quick Check

1. True or false: if $\displaystyle\lim_{x \to 5^-} f(x) = 2$ and $\displaystyle\lim_{x \to 5^+} f(x) = 2$, then $\displaystyle\lim_{x \to 5} f(x) = 2$.
2. True or false: if $\displaystyle\lim_{x \to 1} f(x) = \infty$, then the limit exists.
3. Which line is the horizontal asymptote of $y = \dfrac{3x}{x + 8}$?

### Basic Practice

4. Let

   $$f(x) = \begin{cases} 4 - x & \text{if } x \le 1 \\ 2x + 3 & \text{if } x > 1 \end{cases}.$$

   Find $\displaystyle\lim_{x \to 1^-} f(x)$, $\displaystyle\lim_{x \to 1^+} f(x)$ and $\displaystyle\lim_{x \to 1} f(x)$.
5. Let

   $$g(x) = \begin{cases} x^2 - 2 & \text{if } x < 3 \\ 10 - x & \text{if } x \ge 3 \end{cases}.$$

   Find $\displaystyle\lim_{x \to 3} g(x)$, if it exists.
6. Find $\displaystyle\lim_{x \to 6^-} \frac{x}{x - 6}$ and $\displaystyle\lim_{x \to 6^+} \frac{x}{x - 6}$.
7. Find $\displaystyle\lim_{x \to -2} \frac{3}{(x + 2)^2}$.
8. Find $\displaystyle\lim_{x \to \infty} \frac{8x + 3}{2x - 5}$.
9. Find $\displaystyle\lim_{x \to \infty} \frac{x + 12}{x^2 + 1}$.
10. Find $\displaystyle\lim_{x \to -\infty} \frac{6x^2 - x}{4x^2 + 9}$.
11. Find $\displaystyle\lim_{x \to \infty} \frac{2x^3 - 7}{x^2 + 3x}$.
12. Find the holes and all the asymptotes of $f(x) = \dfrac{x^2 - 9}{x^2 - 2x - 3}$.

### Applications

*The situations and numbers in Exercises 13 to 16 are made up.*

13. **Average cost.** A bakery pays \$900 per week for its kitchen, and \$2.50 for each cake. Write $\bar C(x)$ for $x$ cakes per week. Find $\displaystyle\lim_{x \to \infty} \bar C(x)$ and explain it, with units.
14. **Parking.** A garage charges \$6 for up to 2 hours, and \$10 for more than 2 and up to 4 hours. Let $P(t)$ be the price for $t$ hours. Find the one-sided limits at $t = 2$ and $P(2)$.
15. **Learning.** After $n$ days of practice, a new worker packs $N(n) = \dfrac{60n + 20}{n + 4}$ boxes per hour. Find $N(1)$ and $\displaystyle\lim_{n \to \infty} N(n)$. What does the limit mean?
16. **Cleaning a river.** Removing $p$ percent of the pollution costs $K(p) = \dfrac{30p}{100 - p}$ thousand dollars, for $0 \le p < 100$. Find $K(50)$, $K(90)$ and $\displaystyle\lim_{p \to 100^-} K(p)$. What does the limit tell the city?

### Conceptual Understanding

17. Explain why $\infty$ is not a number, in your own words. Use the function $\displaystyle \frac{1}{x^2}$ in your answer.
18. A classmate says: "The denominator of $\displaystyle \frac{x - 1}{x^2 - 1}$ is 0 at $x = 1$, so $x = 1$ is a vertical asymptote." What is wrong?
19. Can a graph cross its horizontal asymptote? Look at $y = \dfrac{6x + 1}{x^2 + 4}$, with asymptote $y = 0$. Find where it crosses.

### Explore with tables and graphs

20. **Table.** Use Python or a calculator to complete the table to four decimal places. What is the limit as $x \to \infty$?

    | $x$ | 10 | 100 | 1000 |
    |---|---|---|---|
    | $\dfrac{3x^2 + 1}{x^2 + 2x}$ | | | |

21. **Graph.** Use Figure 11.9 to find (a) $\displaystyle\lim_{x \to 1^-} h(x)$, (b) $\displaystyle\lim_{x \to 1^+} h(x)$, (c) $\displaystyle\lim_{x \to \infty} h(x)$, and (d) the equations of both asymptotes.

    ![The graph of h has two branches. On the left of x = 1 it falls without bound. On the right it comes down from above. Both ends approach the line y = 3](figures/fig_11_9_exercise.png)

    *Figure 11.9. The function $h$ for Exercise 21, with its asymptotes as dashed lines.*

22. **Draw.** Sketch the graph of a function with $\displaystyle\lim_{x \to 2^-} f(x) = 1$, $\displaystyle\lim_{x \to 2^+} f(x) = 3$, and $\displaystyle\lim_{x \to \infty} f(x) = 0$.
23. **Real data.** Use the model $I(t)$ of Example 11.2.12 to find $I(5)$ and $I(20)$, to one decimal place. Compare them with the data for 2000 and 2015.

### Challenge

24. Find the number $k$ that makes $\displaystyle\lim_{x \to 2} f(x)$ exist:

    $$f(x) = \begin{cases} kx + 1 & \text{if } x < 2 \\ x^2 + 3 & \text{if } x \ge 2 \end{cases}$$
25. An average cost function is $\bar C(x) = \dfrac{1200 + 8x}{x}$. The company wants the average cost to be within \$0.50 of its long-run value. How many items must it make?

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** True. Both sides agree (Rule 11.2.2).

**2.** False. The symbol $\infty$ says that the values grow without bound. There is no number that they approach.

**3.** $y = 3$. The degrees are the same, and the leading coefficients are 3 and 1.
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** Left: $4 - 1 = 3$. Right: $2(1) + 3 = 5$. The limit at 1 does not exist.

**5.** Left: $3^2 - 2 = 7$. Right: $10 - 3 = 7$. The limit is 7.

**6.** The numerator is close to 6, which is positive. Left: the denominator is negative, so $-\infty$. Right: it is positive, so $\infty$.

**7.** The numerator is positive, and $(x + 2)^2$ is positive on both sides. The limit is $\infty$.

**8.** Same degree: $\displaystyle \frac82 = 4$.

**9.** The denominator has the higher degree: 0.

**10.** Same degree: $\displaystyle \frac64 = \frac32$.

**11.** Divide by $x^2$: $\displaystyle \dfrac{2x - \frac{7}{x^2}}{1 + \frac3x}$. The numerator grows without bound, so the limit is $\infty$.

**12.** $\dfrac{\enclose{box}{(x - 3)}(x + 3)}{\enclose{box}{(x - 3)}(x + 1)}$. Hole at $x = 3$ with height $\displaystyle \frac64 = \frac32$. Vertical asymptote $x = -1$. Horizontal asymptote $y = 1$.
```

```{admonition} Solutions to Applications (13 to 16)
:class: dropdown
**13.** $\bar C(x) = \dfrac{900 + 2.50x}{x} = \dfrac{900}{x} + 2.50$. The limit is \$2.50 per cake. When the bakery makes very many cakes, the kitchen adds almost nothing to the cost of each one.

**14.** $\displaystyle\lim_{t \to 2^-} P(t) = 6$ dollars, $\displaystyle\lim_{t \to 2^+} P(t) = 10$ dollars, and $P(2) = 6$ dollars.

**15.** $\displaystyle N(1) = \frac{80}{5} = 16$ boxes per hour. The limit is $\displaystyle \frac{60}{1} = 60$ boxes per hour. With a lot of practice, the worker gets close to 60 boxes per hour, but does not pass it.

**16.** $\displaystyle K(50) = \frac{1500}{50} = 30$ and $\displaystyle K(90) = \frac{2700}{10} = 270$, in thousands of dollars. Near 100 the numerator is close to 3000 and the denominator is small and positive, so the limit is $\infty$. In this model, no budget is large enough to remove all the pollution.
```

```{admonition} Solutions to Conceptual Understanding (17 to 19)
:class: dropdown
**17.** *Sample answer.* No value of $\displaystyle \frac{1}{x^2}$ is equal to $\infty$. For any number you name, $x$ close to 0 gives a larger value. The symbol describes growth that never stops.

**18.** Factor first: $\dfrac{\enclose{box}{(x - 1)}}{\enclose{box}{(x - 1)}(x + 1)} = \dfrac{1}{x + 1}$. The factor cancels, so there is a hole at $x = 1$ with height $\displaystyle \frac12$. The vertical asymptote is $x = -1$.

**19.** Yes. The fraction is 0 when $6x + 1 = 0$, so the graph crosses $y = 0$ at $\displaystyle x = -\frac16$. An asymptote describes the far ends of the graph, not the middle.
```

```{admonition} Solutions to Explore with tables and graphs (20 to 23)
:class: dropdown
**20.** The values are 2.5083, 2.9413 and 2.9940. The limit is 3.

**21.** (a) $-\infty$. (b) $\infty$. (c) 3. (d) $x = 1$ and $y = 3$.

**22.** Answers vary. The graph must approach the height 1 on the left of $x = 2$, start again near the height 3 on the right, and get close to the $x$-axis far to the right.

**23.** $\displaystyle I(5) = \frac{677}{15.2} \approx 44.5$ percent, and the data value is 43.1. $\displaystyle I(20) = \frac{2507}{30.2} \approx 83.0$ percent, and the data value is 74.6. The model is close in 2000 and about 8 points too high in 2015.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** Left: $2k + 1$. Right: $2^2 + 3 = 7$. The sides must agree: $2k + 1 = 7$, so $k = 3$.

**25.** The long-run value is \$8. Solve $\displaystyle \frac{1200}{x} \le 0.50$, which gives $x \ge 2400$ items.
```

## 11.2.11 Summary

A **one-sided limit** looks at $x$ on one side of $a$ only. The two-sided limit exists exactly when both sides approach the same number. For a **piecewise function**, use the formula that belongs to each side. When substitution gives a nonzero number over 0, find the signs: the values go to $\infty$ or $-\infty$, and $x = a$ is a **vertical asymptote**. If the factor cancels, there is a **hole** instead. A **limit at infinity** describes the long run. For a rational function, divide every term by the highest power of $x$ in the denominator. If the limit is a number $L$, then $y = L$ is a **horizontal asymptote**.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for a friend who sells handmade candles: *Why does the average cost go down when you make more, and why does it not go down to zero?* Use the words **fixed cost**, **share** and **limit**.
```

**Looking ahead.** Average cost compares a total with a number of items. Section 11.3 compares two *changes*, and this gives a rate of change.

*Parallel reading:* E-text, Section 11.2 (One-Sided Limits and Limits Involving Infinity).
