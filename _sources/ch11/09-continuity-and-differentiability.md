# 11.9 Continuity and Differentiability

A friend says: "I do not want a raise this year. It would put me in a higher tax bracket, and then I would take home less money." Many people believe this. Is it true?

The question is about a graph. Does the tax *jump* when the income passes the limit of a bracket? Or does the graph only become *steeper*? A jump would make your friend right. This section gives the words and the tests for both cases: **continuity** (no jump) and **differentiability** (no sudden change of the slope).

<!-- photo -->
```{figure} figures/photos/tax-form.jpg
:alt: The top half of a yellowed U.S. income tax form for the year 1941, with two amounts written in pencil

The top of a U.S. income tax form for 1941. Image: [U.S. Internal Revenue Service](https://commons.wikimedia.org/wiki/File:Form_1040,_1941.jpg), public domain.
```
<!-- /photo -->

**Contents**

- 11.9.1 Does a raise cost you money?
- 11.9.2 Continuity at a point
- 11.9.3 Holes, jumps and vertical asymptotes
- 11.9.4 Where is a function continuous?
- 11.9.5 Where a derivative does not exist
- 11.9.6 Which property is stronger?
- 11.9.7 Step-by-step calculations
- 11.9.8 Use Python
- 11.9.9 Explore real data: the minimum wage
- 11.9.10 Exercises
- 11.9.11 Summary

```{admonition} Objectives for this section
**You will understand:**

- what continuity means in a graph and in a real situation;
- three ways in which a derivative can fail at a point where the function is continuous;
- why every differentiable function is continuous, but not the other way.

**You will be able to:**

- test continuity at a point with three conditions;
- find the constant that makes a function continuous;
- find the points where a derivative does not exist.
```

## 11.9.1 Does a raise cost you money?

These are the first three federal income tax brackets for a single person in tax year 2026. The *taxable income* $x$ is the income after deductions.

| Taxable income | Rate on this part |
|---|---|
| \$0 to \$12,400 | 10% |
| \$12,400 to \$50,400 | 12% |
| \$50,400 to \$105,700 | 22% |

A higher rate is used only for the part of the income *above* the limit. So the tax $T(x)$, in dollars, is a piecewise function:

$$T(x) = \begin{cases} 0.10x & \text{if } 0 \le x \le 12{,}400 \\ 1240 + 0.12(x - 12{,}400) & \text{if } 12{,}400 < x \le 50{,}400 \\ 5800 + 0.22(x - 50{,}400) & \text{if } 50{,}400 < x \le 105{,}700 \end{cases}$$

![Two graphs. On top, the tax rises without a jump and becomes steeper at 12400 and at 50400 dollars. Below, the tax rate jumps from 0.10 to 0.12 and to 0.22](figures/fig_11_23_tax.png)

*Figure 11.23. The tax has no jump. Its derivative, the marginal tax rate, jumps at each limit.*

**Example 11.9.1 (The raise).** Your friend has a taxable income of \$50,000 and gets a raise of \$1,000. How much more tax does the friend pay?

*Solution.*

- Before: $T(50{,}000) = 1240 + 0.12(37{,}600) = 5752$ dollars.
- After: $T(51{,}000) = 5800 + 0.22(600) = 5932$ dollars.

The tax rises by $5932 - 5752 = 180$ dollars, and the friend keeps \$820 of the raise. The friend is wrong. Only the last \$600 is taxed at 22%.

## 11.9.2 Continuity at a point

A graph is continuous at a point if you can draw it through this point without lifting your pen. For a test, we need a definition with limits.

```{admonition} Definition 11.9.1 (Continuity at $x = c$)
A function $f$ is **continuous** at $x = c$ if all three conditions are true:

1. $f(c)$ is defined.
2. $\displaystyle\lim_{x \to c} f(x)$ exists.
3. $\displaystyle\lim_{x \to c} f(x) = f(c)$.

If one of them fails, $f$ is **discontinuous** at $c$.
```

**Example 11.9.2 (The tax at a limit).** Is $T(x)$ continuous at $x = 50{,}400$?

*Solution.*

1. $T(50{,}400) = 1240 + 0.12(38{,}000) = 5800$. It is defined.
2. From the left, the limit is $1240 + 0.12(38{,}000) = 5800$. From the right, it is $5800 + 0.22(0) = 5800$. Both sides agree, so the limit exists.
3. The limit and the value are both 5800.

Yes, $T$ is continuous there. One more dollar of income changes the tax only a little.

## 11.9.3 Holes, jumps and vertical asymptotes

Each condition can fail in its own way.

| Kind | What happens | Example |
|---|---|---|
| Hole | The limit exists, but $f(c)$ is missing or different | $\dfrac{x^2 - 4}{x - 2}$ at $x = 2$ |
| Jump | The left and right limits are different numbers | A shipping price that changes at 2 pounds |
| Vertical asymptote | The values grow without limit | $\dfrac{1}{x - 3}$ at $x = 3$ |

**Example 11.9.3 (A hole).** Show that $f(x) = \dfrac{x^2 - 4}{x - 2}$ is discontinuous at $x = 2$. Which value would fill the hole?

*Solution.* $f(2)$ is not defined, so condition 1 fails. The limit exists:

$$\lim_{x \to 2} \frac{x^2 - 4}{x - 2} = \lim_{x \to 2} \frac{\enclose{box}{(x - 2)}(x + 2)}{\enclose{box}{(x - 2)}} = \lim_{x \to 2} (x + 2) = 4$$

If we also define $f(2) = 4$, the function is continuous.

**Example 11.9.4 (A jump).** A shop charges \$6 to ship a package of up to 2 pounds, and \$9 for a heavier one (made up). Let $S(w)$ be the price for $w$ pounds. Is $S$ continuous at $w = 2$?

*Solution.* From the left, the limit is 6. From the right, it is 9. The limit does not exist, so condition 2 fails. $S$ jumps by \$3 at 2 pounds. Here a very small change of the weight *does* cost more money.

**Example 11.9.5 (Choose the constant).** Find $k$ so that $f$ is continuous at $x = 3$:

$$f(x) = \begin{cases} kx + 1 & \text{if } x \le 3 \\ x^2 - 2 & \text{if } x > 3 \end{cases}$$

*Solution.* The two sides must meet. From the left the limit is $3k + 1$, and from the right it is $3^2 - 2 = 7$. So $3k + 1 = 7$, and $k = 2$.

```{admonition} Common Mistakes
:class: warning
**Testing only $f(c)$.** A value can exist at a jump: $S(2) = 6$, but $S$ is discontinuous at 2. Always test the limit from both sides.

**Canceling and forgetting.** $\dfrac{x^2 - 4}{x - 2}$ and $x + 2$ are not the same function. The first one has a hole at $x = 2$.
```

**Quick Check 1.** Let

$$f(x) = \begin{cases} x + 5 & \text{if } x < 1 \\ 8 - 2x & \text{if } x \ge 1 \end{cases}.$$

Is $f$ continuous at $x = 1$?

```{admonition} Answer to Quick Check 1
:class: dropdown
Yes. The value is $f(1) = 6$. From the left the limit is $1 + 5 = 6$, and from the right it is $8 - 2 = 6$.
```

## 11.9.4 Where is a function continuous?

You do not need to test every point. Most functions of this course are continuous on their whole domain.

```{admonition} Rule 11.9.2 (Continuous functions)
| Function | Continuous |
|---|---|
| Polynomial | Everywhere |
| Rational function $\displaystyle \frac{p(x)}{q(x)}$ | Everywhere, except where $q(x) = 0$ |
| Even root $\sqrt{g(x)}$ | Where $g(x) \ge 0$ (at an end point, from one side) |
| Exponential function $a^x$ | Everywhere |
| Logarithm $\ln g(x)$ | Where $g(x) > 0$ |

In this table, $g$ is a polynomial.
```

So test only the points where a denominator is 0, or where a piecewise function changes its formula.

**Example 11.9.6.** Where is each function continuous? (a) $\dfrac{x + 1}{x^2 - 9}$ (b) $\sqrt{x - 5}$ (c) $\ln(2x - 6)$

*Solution.*

(a) $x^2 - 9 = (x - 3)(x + 3) = 0$ at $x = 3$ and $x = -3$. The function is continuous everywhere, except at $3$ and $-3$.

(b) $x - 5 \ge 0$ gives $x \ge 5$.

(c) $2x - 6 > 0$ gives $x > 3$.

## 11.9.5 Where a derivative does not exist

The derivative $f'(c)$ is a limit of slopes. When this limit does not exist, the function has no derivative at $c$. The word for "has a derivative" is **differentiable**.

```{admonition} Rule 11.9.3 (No derivative)
The derivative $f'(c)$ does not exist if

1. $f$ is discontinuous at $c$; or
2. the graph has a **corner** at $c$: the slopes on the two sides are different numbers; or
3. the graph has a **cusp** at $c$: a sharp point, with slopes that go to $\infty$ on one side and to $-\infty$ on the other; or
4. the graph has a **vertical tangent** at $c$: the slopes go to $\infty$, or to $-\infty$, on both sides.
```

![Four small graphs. A jump, a corner like the letter V, a cusp with a sharp point at the bottom, and a curve that is vertical at one point](figures/fig_11_24_fail.png)

*Figure 11.24. Four ways to have no derivative at $x = 0$. Only the first graph is discontinuous.*

<!-- live -->
**Interactive figure for Section 11.9: Close the gap, then remove the corner.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/11-9.html" title="Interactive figure: Close the gap, then remove the corner" loading="lazy"></iframe>

<a href="../_static/interactive/11-9.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** Find the values of $c$ and $m$ for which $f$ has a derivative at $x = 2$.

```{admonition} Answer
:class: dropdown
$c = 3$ closes the gap, and $m = 2$ removes the corner. Then the graph is smooth at $x = 2$.
```
<!-- /live -->

**Example 11.9.7 (Find the kind).** Show that each function has no derivative at the given point.

(a) $f(x) = |x - 3|$ at $x = 3$

(b) $f(x) = x^{2/3}$ at $x = 0$

(c) $f(x) = \sqrt[3]{x}$ at $x = 0$

*Solution.*

(a) For $x > 3$, $f(x) = x - 3$ and the slope is 1. For $x < 3$, $f(x) = 3 - x$ and the slope is $-1$. The slopes are different, so there is a corner.

(b) $\displaystyle f'(x) = \frac23 x^{-1/3} = \dfrac{2}{3\sqrt[3]{x}}$. As $x \to 0^+$ it goes to $\infty$, and as $x \to 0^-$ it goes to $-\infty$. This is a cusp.

(c) $\displaystyle f'(x) = \frac13 x^{-2/3} = \dfrac{1}{3\sqrt[3]{x^2}}$. It goes to $\infty$ on both sides. This is a vertical tangent.

**Example 11.9.8 (The marginal tax rate).** Does $T'(50{,}400)$ exist?

*Solution.* On the left the slope is 0.12, and on the right it is 0.22. The slopes are different, so $T'(50{,}400)$ does not exist. The graph has a corner. The tax does not jump, but the **marginal tax rate** $T'(x)$ does.

**Quick Check 2.** Where does $f(x) = |2x + 6|$ have no derivative? What kind of point is it?

```{admonition} Answer to Quick Check 2
:class: dropdown
At $x = -3$, where $2x + 6 = 0$. The slopes are $-2$ and $2$, so it is a corner.
```

## 11.9.6 Which property is stronger?

```{admonition} Rule 11.9.4 (Differentiable means continuous)
If $f$ is differentiable at $c$, then $f$ is continuous at $c$.
```

The other direction is false. The tax function is continuous at \$50,400, but it is not differentiable there.

| At $x = c$ | Continuous? | Differentiable? |
|---|---|---|
| Smooth curve | Yes | Yes |
| Corner, cusp, vertical tangent | Yes | No |
| Hole, jump, vertical asymptote | No | No |

**Why does this matter?** In Chapter 12 we look for the highest profit and the lowest cost. They can occur where the derivative is 0, *or where it does not exist*. A corner can be the best point.

**Quick Check 3.** A function has $f'(4) = 7$. Is it continuous at $x = 4$?

```{admonition} Answer to Quick Check 3
:class: dropdown
Yes. The derivative exists at 4, so by Rule 11.9.4 the function is continuous there.
```

## 11.9.7 Step-by-step calculations

**Step-by-step 1 (Test continuity).** Let

$$g(x) = \begin{cases} x^2 + 1 & \text{if } x < 2 \\ 4 & \text{if } x = 2 \\ 3x - 1 & \text{if } x > 2 \end{cases}.$$

Is $g$ continuous at $x = 2$?

| Step | Work |
|---|---|
| 1. The value. | $g(2) = 4$ |
| 2. The limit from the left. | $2^2 + 1 = 5$ |
| 3. The limit from the right. | $3(2) - 1 = 5$ |
| 4. Does the limit exist? | Yes, $\displaystyle\lim_{x \to 2} g(x) = 5$ |
| 5. Compare the limit and the value. | $5 \neq 4$ |
| **Result** | $g$ is discontinuous at 2. There is a hole at height 5 |

**Step-by-step 2 (Find the constant).** Let

$$f(x) = \begin{cases} 2x + k & \text{if } x < 1 \\ 5x^2 & \text{if } x \ge 1 \end{cases}.$$

Find $k$ so that $f$ is continuous at 1. Is $f$ then differentiable at 1?

| Step | Work |
|---|---|
| 1. The limit from the left. | $2 + k$ |
| 2. The limit from the right, and the value. | $5$ |
| 3. Make them equal. | $2 + k = 5$, so $k = 3$ |
| 4. The slope from the left. | $2$ |
| 5. The slope from the right. | $10x$ at $x = 1$ is $10$ |
| **Result** | $k = 3$. The slopes are different, so $f$ is not differentiable at 1 |

**Step-by-step 3 (Overtime pay).** A worker earns \$18 per hour, and \$27 for each hour above 40 (made up). Write the weekly pay $W(h)$, and test it at $h = 40$.

| Step | Work |
|---|---|
| 1. Pay for $h \le 40$. | $W(h) = 18h$ |
| 2. Pay for $h > 40$. | $W(h) = 720 + 27(h - 40)$ |
| 3. Both limits at 40. | $18(40) = 720$ and $720 + 27(0) = 720$ |
| 4. The slopes. | $18$ on the left, $27$ on the right |
| **Result** | $W$ is continuous at 40, but it has a corner there |

**Step-by-step 4 (Smooth join).** Let

$$f(x) = \begin{cases} x^2 & \text{if } x \le 1 \\ ax + b & \text{if } x > 1 \end{cases}.$$

Find $a$ and $b$ so that $f$ is differentiable at 1.

| Step | Work |
|---|---|
| 1. The slopes must be equal. | $2x$ at $x = 1$ is $2$, so $a = 2$ |
| 2. The heights must be equal. | $1 = a + b$ |
| 3. Solve for $b$. | $b = 1 - 2 = -1$ |
| **Result** | $f(x) = 2x - 1$ for $x > 1$. This is the tangent line of $x^2$ at 1 |

### A trap in the TI-84

`nDeriv` measures the slope between two points very near $c$, one on each side. It does not test if a derivative exists.

1. Press <kbd>math</kbd> <kbd>8</kbd>.
2. Fill in `nDeriv(abs(X),X,0)` and press <kbd>enter</kbd>. The result is 0.

But $|x|$ has a corner at 0, and *no* derivative there. The slopes $-1$ and $1$ cancel in the average.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| 0 for $\lvert x \rvert$ or for $x^{2/3}$ at 0 | `nDeriv` takes the average of both sides at a corner or cusp | Look at the graph, and find each side by hand |
| 100 for $\sqrt[3]{x}$ at 0 | The tangent is vertical, and the points are not at 0 | A very large value is a warning. Find the limit |
| 1 for $\displaystyle \frac{x^2 - 4}{x - 2}$ at 2 | The calculator never tries $x = 2$ itself | Find $f(2)$ first: `ERROR: DIVIDE BY 0` |
| A steep line at a jump | Some calculators join the two sides | Use the dot style, or read the formula |
```

## 11.9.8 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_11.9_Python.ipynb <notebooks/Section_11.9_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (Come closer from both sides).** This block tests the function $f$ of Step-by-step 2, with $k = 3$, at $x = 1$.

```python
def f(x):
    if x < 1:
        return 2*x + 3                   # CHANGE the left formula
    return 5*x**2                        # CHANGE the right formula

c = 1                                    # the point that we test
print("     h   left value  right value  left slope  right slope")
for h in [0.1, 0.01, 0.001, 0.0001]:
    left, right = f(c - h), f(c + h)
    left_slope = (f(c) - left) / h
    right_slope = (right - f(c)) / h
    print(f"{h:6.4f} {left:12.4f} {right:12.4f} {left_slope:11.4f} {right_slope:12.4f}")
print("Value at c:", f(c))
```

*Result:*

```text
     h   left value  right value  left slope  right slope
0.1000       4.8000       6.0500      2.0000      10.5000
0.0100       4.9800       5.1005      2.0000      10.0500
0.0010       4.9980       5.0100      2.0000      10.0050
0.0001       4.9998       5.0010      2.0000      10.0005
Value at c: 5
```

*Read it:* both values go to 5, and $f(1) = 5$, so the function is continuous. The slopes go to 2 and to 10, so there is a corner.

**Python Example 2 (Exact limits).** This block tests three functions of Figure 11.24 at 0. It finds the slope from the left and from the right.

```python
from sympy import symbols, limit, Abs, cbrt

h = symbols("h", real=True)

# For each function f, the slope from 0 to h is (f(h) - f(0)) / h
slopes = {
    "|x|       ": (Abs(h) / h, Abs(h) / h),
    "x^(2/3)   ": (cbrt(h**2) / h, cbrt(h**2) / h),
    "cube root ": (-cbrt(-h) / h, cbrt(h) / h),      # the left side needs -cbrt(-h)
}
for name, (left, right) in slopes.items():
    print(name, "left:", limit(left, h, 0, "-"), "  right:", limit(right, h, 0, "+"))
```

*Result:*

```text
|x|        left: -1   right: 1
x^(2/3)    left: -oo   right: oo
cube root  left: oo   right: oo
```

*Read it:* `oo` means $\infty$. Two different numbers show a corner, $-\infty$ and $\infty$ show a cusp, and $\infty$ twice shows a vertical tangent.

**Python Example 3 (The tax and the raise).** This block finds the tax and draws the top graph of Figure 11.23.

```python
import numpy as np
import matplotlib.pyplot as plt

# Tax year 2026, single person: start of each bracket, and its rate
starts = [0, 12400, 50400]
rates = [0.10, 0.12, 0.22]
last = 105700                            # the third bracket ends here

def tax(x):
    total = 0
    for i in range(3):
        end = starts[i + 1] if i < 2 else last
        part = min(max(x - starts[i], 0), end - starts[i])      # income in this bracket
        total = total + rates[i] * part
    return total

before, after = 50000, 51000             # CHANGE the two incomes (up to 105,700)
more_tax = tax(after) - tax(before)
print("Tax before:", round(tax(before), 2), " Tax after:", round(tax(after), 2))
print("More tax:", round(more_tax, 2), " You keep:", round(after - before - more_tax, 2))

x = np.arange(0, 105701, 100)
plt.plot(x, [tax(v) for v in x], color="navy")
plt.xlabel("taxable income (dollars)")
plt.ylabel("tax (dollars)")
plt.show()
```

*Result:*

```text
Tax before: 5752.0  Tax after: 5932.0
More tax: 180.0  You keep: 820.0
```

![Python graph of the tax. It rises without a jump and becomes steeper at 12400 and at 50400 dollars](figures/python/py_11_9_3.png)

*Read it:* the graph has corners but no jumps. A raise never lowers what you keep after this tax.

**Try it.** In Python Example 3, change the two incomes to 12,000 and 13,000. How much of the raise do you keep?

```{admonition} Answer to Try it
:class: dropdown
\$888. The tax rises by $0.10(400) + 0.12(600) = 112$ dollars.
```

## 11.9.9 Explore real data: the minimum wage

The federal minimum wage changes only when a new law changes it. Between two changes it is constant. Its graph is a **step function**.

| New wage starts | Oct 1996 | Sep 1997 | Jul 2007 | Jul 2008 | Jul 2009 |
|---|---|---|---|---|---|
| Dollars per hour | 4.75 | 5.15 | 5.85 | 6.55 | 7.25 |

**Example 11.9.9 (A function with jumps).** Let $w(t)$ be the wage at time $t$. Is $w$ continuous in July 2009? What is $w'(t)$ between the changes?

*Solution.* From the left, the limit is 6.55. From the right, it is 7.25. They are different, so $w$ is discontinuous. The wage jumped by $7.25 - 6.55 = 0.70$ dollars per hour.

Between two changes $w$ is constant, so $w'(t) = 0$. At a jump, $w'(t)$ does not exist.

**What the derivative does and does not say.** A derivative of 0 since July 2009 says that the *number* did not change. It does not say that the wage buys the same amount. Prices rose in these years, so \$7.25 buys less than in 2009. Also, many states have a higher minimum wage of their own.

**Python Example 4 (Find the jumps).** This block finds every jump and draws the steps.

```python
import pandas as pd
import matplotlib.pyplot as plt

# Federal minimum wage, dollars per hour: month of each change (FEDMINNFRWG, FRED)
wage = pd.Series({
    "1995-01": 4.25, "1996-10": 4.75, "1997-09": 5.15,
    "2007-07": 5.85, "2008-07": 6.55, "2009-07": 7.25, "2026-11": 7.25,
})
wage.index = pd.to_datetime(wage.index)

for old, new in zip(wage.index[:-1], wage.index[1:]):
    jump = wage[new] - wage[old]
    if jump > 0:
        percent = 100 * jump / wage[old]
        print(f"{new:%b %Y}: jump {jump:.2f} dollars, {percent:.1f} percent")

plt.step(wage.index, wage, where="post", color="navy")
plt.ylabel("dollars per hour")
plt.ylim(0, 8)
plt.show()
```

*Result:*

```text
Oct 1996: jump 0.50 dollars, 11.8 percent
Sep 1997: jump 0.40 dollars, 8.4 percent
Jul 2007: jump 0.70 dollars, 13.6 percent
Jul 2008: jump 0.70 dollars, 12.0 percent
Jul 2009: jump 0.70 dollars, 10.7 percent
```

![Python graph of steps. The wage rises in five jumps from 4.25 to 7.25 dollars and is flat after 2009](figures/python/py_11_9_4.png)

*Read it:* the graph is flat between the jumps. The vertical lines only show the jumps. They are not a part of the function.

*Data sources:* U.S. Department of Labor, [Federal Minimum Hourly Wage for Nonfarm Workers (FEDMINNFRWG)](https://fred.stlouisfed.org/series/FEDMINNFRWG), monthly, from FRED, Federal Reserve Bank of St. Louis. Tax brackets: Internal Revenue Service, [tax inflation adjustments for tax year 2026](https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill). Both accessed December 28, 2026. The tax examples show only how brackets work. They are not tax advice.

## 11.9.10 Exercises

### Quick Check

1. Name the three conditions for continuity at $x = c$.
2. True or false: every continuous function has a derivative at every point.
3. True or false: if $f'(2) = 0$, then $f$ is continuous at $x = 2$.

### Basic Practice

Where is the function continuous?

4. $f(x) = \dfrac{x + 2}{x - 6}$
5. $f(x) = \dfrac{x^2 - 1}{x^2 + 3x + 2}$. Which point is a hole, and which one is a vertical asymptote?
6. $f(x) = \sqrt{x - 4}$
7. $f(x) = \ln(x + 1)$

Test continuity and differentiability at the point where the formula changes.

8. Test this function:

   $$f(x) = \begin{cases} x + 3 & \text{if } x < 1 \\ 5 - x & \text{if } x \ge 1 \end{cases}$$
9. Test this function:

   $$f(x) = \begin{cases} 2x & \text{if } x \le 3 \\ x + 4 & \text{if } x > 3 \end{cases}$$

Solve.

10. Find $k$ so that $f$ is continuous:

    $$f(x) = \begin{cases} kx^2 & \text{if } x \le 2 \\ x + 6 & \text{if } x > 2 \end{cases}.$$
11. Where does $f(x) = |2x - 8|$ have no derivative?
12. Find $f'(x)$ for $f(x) = \sqrt[3]{x - 1}$. Where does the derivative not exist, and what kind of point is it?

### Applications

*The situations and numbers in Exercises 13 to 15 are made up. Exercise 16 uses the 2026 brackets of Section 11.9.1.*

13. **Parking.** A garage charges \$4 for the first hour or less, and \$3 for each additional hour or part of an hour. Is the price continuous at 1 hour? What does this mean for a driver who comes back after 61 minutes?
14. **Overtime.** A nurse earns \$40 per hour, and \$60 for each hour above 40. Find the pay for 45 hours. Is the pay continuous at 40 hours? Does it have a derivative there?
15. **A discount.** A box costs \$5. If you buy *more than* 100 boxes, *every* box costs \$4. Let $C(x)$ be the cost of $x$ boxes. Is $C$ continuous at $x = 100$? Compare the cost of 100 and 101 boxes.
16. **Tax.** Find the tax on a taxable income of \$60,000. Then find the marginal rate and the average rate, $\dfrac{T(x)}{x}$. Why are they different?

### Conceptual Understanding

17. Explain to a coworker, without formulas, why a raise into a higher tax bracket does not lower the money that they keep after this tax.
18. Give one real quantity that changes continuously and one that jumps.
19. A calculator says that the derivative of $|x|$ at 0 is 0. Explain why this is wrong.

### Explore with tables and graphs

20. **Graph.** Use Figure 11.24. Which of the four functions are continuous at $x = 0$?
21. **Table.** The table gives values of a function near $x = 2$. Does it look continuous there? Explain.

    | $x$ | 1.9 | 1.99 | 2 | 2.01 | 2.1 |
    |---|---|---|---|---|---|
    | $f(x)$ | 4.9 | 4.99 | 7 | 5.01 | 5.1 |

22. **Real data.** The minimum wage jumped by 0.70 dollars in 2007, in 2008 and in 2009. Find each jump in percent. Why are the percents different?
23. **Draw.** Sketch a function that is continuous everywhere, but has no derivative at $x = 2$.

### Challenge

24. Find $a$ and $b$ so that $f$ is differentiable at 2:

    $$f(x) = \begin{cases} x^2 + 1 & \text{if } x \le 2 \\ ax + b & \text{if } x > 2 \end{cases}.$$
25. Does $f(x) = x \cdot |x|$ have a derivative at $x = 0$? Use the slope $\dfrac{f(h) - f(0)}{h}$.

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** $f(c)$ is defined, the limit at $c$ exists, and the limit is equal to $f(c)$.

**2.** False. A continuous function can have a corner, a cusp or a vertical tangent.

**3.** True. The derivative exists (it is 0), so the function is continuous.
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** Everywhere, except at $x = 6$.

**5.** $\dfrac{(x - 1)(x + 1)}{(x + 1)(x + 2)}$ is continuous everywhere, except at $x = -1$ (a hole, the limit is $-2$) and $x = -2$ (a vertical asymptote).

**6.** For $x \ge 4$.

**7.** For $x > -1$.

**8.** Both sides give 4, and $f(1) = 4$: continuous. The slopes are 1 and $-1$: not differentiable, a corner.

**9.** The left side gives 6 and the right side gives 7: a jump. $f$ is discontinuous, so it is also not differentiable.

**10.** $4k = 8$, so $k = 2$.

**11.** At $x = 4$. The slopes are $-2$ and $2$, a corner.

**12.** $f'(x) = \dfrac{1}{3\sqrt[3]{(x - 1)^2}}$. It does not exist at $x = 1$. It goes to $\infty$ on both sides, so there is a vertical tangent.
```

```{admonition} Solutions to Applications (13 to 16)
:class: dropdown
**13.** No. The price is \$4 up to 1 hour, and just after 1 hour it is \$7. The driver pays \$3 more for one minute.

**14.** $40(40) + 60(5) = 1900$ dollars. The pay is continuous at 40 hours: both sides give \$1,600. It has no derivative there, because the slopes are 40 and 60.

**15.** No. From the left the limit is \$500, and from the right it is \$400. 100 boxes cost \$500, and 101 boxes cost only \$404. If you need 100 boxes, buy 101.

**16.** $T(60{,}000) = 5800 + 0.22(9600) = 7912$ dollars. The marginal rate is 22%. The average rate is $\dfrac{7912}{60{,}000} \approx 0.132$, or 13.2%. The 22% is used only for the part above \$50,400.
```

```{admonition} Solutions to Conceptual Understanding (17 to 19)
:class: dropdown
**17.** *Sample answer.* The higher rate is only for the new dollars above the limit. The dollars below it are taxed as before. From each new dollar you still keep a part, so you have more in total.

**18.** *Sample answer.* The water in a tank changes continuously. The price of a movie ticket jumps.

**19.** The calculator finds the slope between two points, one on each side of 0. The two sides cancel. The slope is $-1$ on the left and $1$ on the right, so the limit does not exist.
```

```{admonition} Solutions to Explore with tables and graphs (20 to 23)
:class: dropdown
**20.** The corner, the cusp and the vertical tangent. Only the jump is discontinuous.

**21.** No. From both sides the values come close to 5, but $f(2) = 7$. The limit and the value are different.

**22.** 2007: $\dfrac{0.70}{5.15} \approx 13.6\%$. 2008: $\dfrac{0.70}{5.85} \approx 12.0\%$. 2009: $\dfrac{0.70}{6.55} \approx 10.7\%$. The jump is the same, but the wage before the jump is larger each time.

**23.** Answers vary. One example is a graph like the letter V with its corner at $x = 2$.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** The slopes: $2x$ at 2 is 4, so $a = 4$. The heights: $2^2 + 1 = 5 = 4(2) + b$, so $b = -3$.

**25.** Yes. The slope is $\dfrac{h \cdot |h|}{h} = |h|$, and it goes to 0 from both sides. So $f'(0) = 0$. A formula with $|x|$ does not always have a corner.
```

## 11.9.11 Summary

A function is **continuous** at $c$ if $f(c)$ is defined, the limit exists, and both are equal. It fails at a hole, a jump or a vertical asymptote. Polynomials and exponential functions are continuous everywhere, so test only the points where a denominator is 0 or a formula changes. A function is **differentiable** at $c$ if $f'(c)$ exists. It fails at every discontinuity, and also at a **corner**, a **cusp** or a **vertical tangent**. Differentiable functions are always continuous, but continuous functions are not always differentiable. The income tax is continuous, and its marginal rate jumps.

```{admonition} Say it out loud
:class: note
Prepare a 60-second answer for the friend who does not want a raise: *You will not lose money in a higher bracket.* Use the words **jump**, **steeper** and **only the part above**.
```

**Looking ahead.** Chapter 11 is complete: you can find the derivative of almost every function in this course. Chapter 12 uses derivatives to find where a function rises and falls, and where it has its highest and lowest values.

*Parallel reading:* E-text, Section 11.9 (Continuity and Differentiability).
