# 11.3 Rates of Change

In the first three months of 2020, people in the United States bought \$154.3 billion of goods online. In the next three months they bought \$205.4 billion. Stores were closed, many people stayed at home, and delivery vans were everywhere.

Online sales were growing before 2020 too. So the news is not that sales went *up*. The news is **how fast** they went up. This section shows how to measure "how fast," first over a period of time and then at one moment.

<!-- photo -->
```{figure} figures/photos/delivery.jpg
:alt: A delivery driver with a face mask at the wheel of a parcel van, with fields outside the window

A driver brings food boxes to families in 2020, when schools were closed. Photo: [U.S. Department of Agriculture](https://commons.wikimedia.org/wiki/File:UPS_driver_in_delivery_van.jpg), public domain.
```
<!-- /photo -->

**Contents**

- 11.3.1 Average rate of change
- 11.3.2 The slope of a secant line
- 11.3.3 Make the interval smaller
- 11.3.4 Algebra you need: powers of a sum
- 11.3.5 Instantaneous rate of change
- 11.3.6 One more item: marginal cost
- 11.3.7 Step-by-step calculations
- 11.3.8 Use Python
- 11.3.9 Explore real data: online shopping in 2020
- 11.3.10 Exercises
- 11.3.11 Summary

```{admonition} Objectives for this section
**You will understand:**

- that a rate of change compares two changes, and has units of "output per input";
- that an average rate is the slope of a secant line;
- that an instantaneous rate is a limit of average rates.

**You will be able to:**

- find an average rate of change from a table, a formula or a graph;
- write and simplify a difference quotient;
- find an instantaneous rate of change with a limit;
- explain a rate in words, with its sign and its units.
```

## 11.3.1 Average rate of change

```{admonition} Definition 11.3.1 (Average rate of change)
The **average rate of change** of $f$ from $x = a$ to $x = b$ is

$$\frac{\text{change in } f}{\text{change in } x} = \frac{f(b) - f(a)}{b - a}.$$

Its units are the units of $f$ **per** unit of $x$.
```

**Example 11.3.1 (From a table).** The table shows online sales in the United States, in billions of dollars. Find the average rate of change (a) from the first quarter of 2019 to the first quarter of 2020, and (b) from the first to the second quarter of 2020.

| Quarter | 2019 Q1 | 2020 Q1 | 2020 Q2 |
|---|---|---|---|
| Online sales (billions of dollars) | 128.7 | 154.3 | 205.4 |

*Solution.* (a) From 2019 Q1 to 2020 Q1 there are 4 quarters:

$$\frac{154.3 - 128.7}{4} = \frac{25.6}{4} = 6.4 \text{ billion dollars per quarter.}$$

(b) From 2020 Q1 to 2020 Q2 there is 1 quarter:

$$\frac{205.4 - 154.3}{1} = 51.1 \text{ billion dollars per quarter.}$$

In the spring of 2020, online sales grew about 8 times as fast as in the year before.

**Example 11.3.2 (From a formula).** The cost of $x$ shirts is $C(x) = 0.02x^2 + 5x + 400$ dollars. (This is the made-up function of Section 11.1.) Find the average rate of change of the cost from 50 to 100 shirts.

*Solution.* Find the two costs first.

$$C(50) = 0.02(2500) + 250 + 400 = 700, \qquad C(100) = 0.02(10{,}000) + 500 + 400 = 1100.$$

$$\frac{C(100) - C(50)}{100 - 50} = \frac{1100 - 700}{50} = \frac{400}{50} = 8 \text{ dollars per shirt.}$$

From 50 to 100 shirts, each additional shirt costs \$8 on average.

A rate can be negative or zero.

| Sign of the rate | What the quantity does from $a$ to $b$ |
|---|---|
| positive | it ends higher than it started |
| negative | it ends lower than it started |
| zero | it ends where it started |

```{admonition} Common Mistakes
:class: warning
**Mixing the order.** If you start with $b$ on top, start with $b$ on the bottom: $\displaystyle \frac{f(b) - f(a)}{b - a}$.

**Leaving out the units.** "The rate is 8" says nothing. "The cost rises by 8 dollars per shirt" says everything.

**Confusing average cost and average rate of change.** Average cost at 100 shirts is $\displaystyle \frac{C(100)}{100} = 11$ dollars per shirt. It shares the *whole* cost. The rate 8 looks only at the *additional* cost.
```

**Quick Check 1.** A phone was worth \$800 when it was new and \$440 after 3 years. (Made-up numbers.) Find the average rate of change of its value, with units.

```{admonition} Answer to Quick Check 1
:class: dropdown
$\dfrac{440 - 800}{3 - 0} = \dfrac{-360}{3} = -120$ dollars per year. The phone lost \$120 of its value per year, on average.
```

## 11.3.2 The slope of a secant line

A line through two points of a graph is called a **secant line**. Its slope is $\displaystyle \frac{f(b) - f(a)}{b - a}$. This is exactly the average rate of change.

**Example 11.3.3 (From a graph).** Figure 11.10 shows the daily revenue $R$, in hundreds of dollars, of a food truck that charges $x$ dollars for a sandwich. (The data are made up.) Find the average rate of change (a) from $x = 2$ to $x = 4$, (b) from $x = 4$ to $x = 8$, and (c) from $x = 2$ to $x = 6$.

![A curve rises from (0, 0) through (2, 12) to its top at (4, 16) and falls through (6, 12) to (8, 0). One secant line goes from (2, 12) to (4, 16) and another from (4, 16) to (8, 0)](figures/fig_11_10_secants.png)

*Figure 11.10. The revenue of the food truck, with two secant lines.*

*Solution.* Read the heights $R(2) = 12$, $R(4) = 16$, $R(6) = 12$ and $R(8) = 0$.

- (a) $\dfrac{16 - 12}{4 - 2} = \dfrac42 = 2$. The revenue rises by 2 hundred dollars per dollar of price.
- (b) $\dfrac{0 - 16}{8 - 4} = \dfrac{-16}{4} = -4$. It falls by 4 hundred dollars per dollar of price.
- (c) $\dfrac{12 - 12}{6 - 2} = 0$. The revenue at \$2 and at \$6 is the same.

Part (c) is a warning. An average rate of 0 does not mean that nothing happened. The revenue went up and came down again. An average rate only sees the two ends.

## 11.3.3 Make the interval smaller

The club has ordered 50 shirts. How fast is the cost rising *at* 50 shirts? One point has no change to measure. So take a second point close to 50, and move it closer.

| Interval | $[50, 60]$ | $[50, 51]$ | $[50, 50.1]$ | $[50, 50.01]$ |
|---|---|---|---|---|
| Average rate (dollars per shirt) | 7.20 | 7.02 | 7.002 | 7.0002 |

From the left side:

| Interval | $[40, 50]$ | $[49, 50]$ | $[49.9, 50]$ | $[49.99, 50]$ |
|---|---|---|---|---|
| Average rate (dollars per shirt) | 6.80 | 6.98 | 6.998 | 6.9998 |

(We cannot order 50.1 shirts. But the formula works for every number, and that lets us use limits.)

Both sides approach 7. We say that the cost rises at an **instantaneous rate** of \$7 per shirt at $x = 50$.

![The curve C with secant lines from x = 50 to three points that come closer. The secant lines turn toward the tangent line](figures/fig_11_11_shrink.png)

*Figure 11.11. The second point moves toward the first. The secant lines turn toward one line, the tangent line. (To make the picture clear, this curve bends more than the cost function.)*

<!-- live -->
**Interactive figure for Section 11.3: The average rate of change between two weeks.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/11-3.html" title="Interactive figure: The average rate of change between two weeks" loading="lazy"></iframe>

<a href="../_static/interactive/11-3.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** Set $a = 4$. Then move $b$ from 7 down to 4.1. Which number does the average rate approach?

```{admonition} Answer
:class: dropdown
The rates go from 1 to 3.9. They approach 4 thousand items per week.
```
<!-- /live -->

## 11.3.4 Algebra you need: powers of a sum

Next we use algebra in place of a table. If the second point is $h$ units from $a$, then it is at $a + h$. We need to expand powers of $a + h$.

| Expression | Expanded | Example with $a = 5$ |
|---|---|---|
| $(a + h)^2$ | $a^2 + 2ah + h^2$ | $(5 + h)^2 = 25 + 10h + h^2$ |
| $(a + h)^3$ | $a^3 + 3a^2h + 3ah^2 + h^3$ | $(5 + h)^3 = 125 + 75h + 15h^2 + h^3$ |

```{admonition} Common Mistakes
:class: warning
**Forgetting the middle term.** $(5 + h)^2$ is not $25 + h^2$. Test it with $h = 1$: $6^2 = 36$, but $25 + 1 = 26$.

**Replacing only one $x$.** To find $f(a + h)$, put $(a + h)$, with parentheses, in place of *every* $x$.
```

**Quick Check 2.** Let $f(x) = x^2 - 4x$. Write $f(3 + h)$ without parentheses.

```{admonition} Answer to Quick Check 2
:class: dropdown
$(3 + h)^2 - 4(3 + h) = 9 + 6h + h^2 - 12 - 4h = h^2 + 2h - 3$.
```

## 11.3.5 Instantaneous rate of change

The average rate of change from $a$ to $a + h$ is

$$\frac{f(a + h) - f(a)}{(a + h) - a} = \frac{f(a + h) - f(a)}{h}.$$

This fraction is called the **difference quotient**.

```{admonition} Definition 11.3.2 (Instantaneous rate of change)
The **instantaneous rate of change** of $f$ at $x = a$ is

$$\lim_{h \to 0} \frac{f(a + h) - f(a)}{h},$$

if this limit exists. It has the same units as an average rate: units of $f$ per unit of $x$.
```

Substituting $h = 0$ always gives $\displaystyle \frac00$. So this is a limit of the kind you met in Section 11.1: do the algebra, cancel the common factor, and substitute again. Here the common factor is always $h$.

```{admonition} Method 11.3.3 (Four steps to an instantaneous rate)
1. **Find** $f(a + h)$ and expand it.
2. **Subtract** $f(a)$. Every term without $h$ should disappear.
3. **Divide** by $h$: factor $h$ out of the numerator and cancel it.
4. **Take the limit**: put $h = 0$.
```

**Example 11.3.4.** Find the instantaneous rate of change of $f(x) = x^2 + 3x$ at $x = 2$.

*Solution.*

1. $f(2 + h) = (2 + h)^2 + 3(2 + h) = 4 + 4h + h^2 + 6 + 3h = 10 + 7h + h^2$
2. $f(2) = 4 + 6 = 10$, so $f(2 + h) - f(2) = 7h + h^2$
3. $\dfrac{7h + h^2}{h} = \dfrac{\enclose{box}{h}\,(7 + h)}{\enclose{box}{h}} = 7 + h$
4. $\displaystyle\lim_{h \to 0} (7 + h) = 7$

**Example 11.3.5 (The shirts again).** Find the instantaneous rate of change of $C(x) = 0.02x^2 + 5x + 400$ at $x = 50$.

*Solution.* Expand $C(50 + h)$:

$$\begin{aligned} C(50 + h) &= 0.02(2500 + 100h + h^2) + 250 + 5h + 400 \\ &= 50 + 2h + 0.02h^2 + 250 + 5h + 400 \\ &= 700 + 7h + 0.02h^2. \end{aligned}$$

Subtract $C(50) = 700$, divide by $h$ and take the limit:

$$\lim_{h \to 0} \frac{\enclose{box}{h}\,(7 + 0.02h)}{\enclose{box}{h}} = \lim_{h \to 0} (7 + 0.02h) = 7 \text{ dollars per shirt.}$$

This agrees with the tables. It is also the limit you found in Example 11.1.10, written with $x = 50 + h$.

**Example 11.3.6 (Speed).** A delivery van leaves a warehouse. After $t$ hours it is $s(t) = 10t^2 + 20t$ miles away, for $0 \le t \le 2$. (This is a made-up function.) Find its average speed for the first hour and its speed at $t = 1$.

*Solution.* The average speed is $\dfrac{s(1) - s(0)}{1 - 0} = \dfrac{30 - 0}{1} = 30$ miles per hour.

For the speed at $t = 1$, $s(1 + h) = 10(1 + 2h + h^2) + 20 + 20h = 30 + 40h + 10h^2$. So

$$\lim_{h \to 0} \frac{40h + 10h^2}{h} = \lim_{h \to 0} (40 + 10h) = 40 \text{ miles per hour.}$$

The speedometer shows an instantaneous rate. The travel time tells you an average rate.

**Quick Check 3.** Find the instantaneous rate of change of $f(x) = x^2 - 4x$ at $x = 3$. Use your answer to Quick Check 2.

```{admonition} Answer to Quick Check 3
:class: dropdown
$f(3) = 9 - 12 = -3$, so $f(3 + h) - f(3) = h^2 + 2h$. Then $\displaystyle\lim_{h \to 0} \frac{\enclose{box}{h}\,(h + 2)}{\enclose{box}{h}} = 2$.
```

## 11.3.6 One more item: marginal cost

In business, the instantaneous rate of change of the cost is called the **marginal cost**. Managers use it to estimate the cost of one more item.

**Example 11.3.7.** Compare the instantaneous rate at 50 shirts with the true cost of shirt number 51.

*Solution.* $C(51) = 0.02(2601) + 255 + 400 = 707.02$, so shirt number 51 costs

$$C(51) - C(50) = 707.02 - 700 = 7.02 \text{ dollars.}$$

The instantaneous rate is \$7.00 per shirt. The two numbers differ by only 2 cents. The first one is an average rate on the interval $[50, 51]$, and the second one is its limit.

## 11.3.7 Step-by-step calculations

**Step-by-step 1 (Average rate from a table).** A shop had these weekly sales. (Made-up data.) Find the average rate of change from week 2 to week 6.

| Week | 2 | 4 | 6 |
|---|---|---|---|
| Sales (dollars) | 3400 | 3100 | 2600 |

| Step | Work |
|---|---|
| 1. Pick the two ends. | week 2: 3400, week 6: 2600 |
| 2. Change in sales. | $2600 - 3400 = -800$ dollars |
| 3. Change in time. | $6 - 2 = 4$ weeks |
| 4. Divide. | $\displaystyle \frac{-800}{4} = -200$ |
| **Average rate** | $-200$ dollars per week: sales fell by \$200 per week |

**Step-by-step 2 (Average rate from a formula).** Find the average rate of change of $f(x) = \sqrt{x}$ from $x = 9$ to $x = 25$.

| Step | Work |
|---|---|
| 1. $f(25)$ | $\sqrt{25} = 5$ |
| 2. $f(9)$ | $\sqrt9 = 3$ |
| 3. Change in $f$. | $5 - 3 = 2$ |
| 4. Change in $x$. | $25 - 9 = 16$ |
| **Average rate** | $\displaystyle \frac{2}{16} = \frac18 = 0.125$ |

**Step-by-step 3 (Instantaneous rate, revenue).** The revenue from $x$ items is $R(x) = 60x - 0.5x^2$ dollars (made up). Find the instantaneous rate at $x = 20$.

| Step | Work |
|---|---|
| 1. Replace $x$ by $20 + h$. | $60(20 + h) - 0.5(20 + h)^2$ |
| 2. Expand the square. | $1200 + 60h - 0.5(400 + 40h + h^2)$ |
| 3. Multiply by $-0.5$. | $1200 + 60h - 200 - 20h - 0.5h^2$ |
| 4. Collect terms. | $1000 + 40h - 0.5h^2$ |
| 5. Subtract $R(20) = 1000$. | $40h - 0.5h^2$ |
| 6. Factor and cancel $h$. | $\dfrac{\enclose{box}{h}\,(40 - 0.5h)}{\enclose{box}{h}} = 40 - 0.5h$ |
| 7. Put $h = 0$. | $40$ |
| **Rate** | \$40 per item |

**Step-by-step 4 (A fraction).** Find the instantaneous rate of change of $f(x) = \dfrac{120}{x}$ at $x = 4$.

| Step | Work |
|---|---|
| 1. Write the difference quotient. | $\displaystyle \dfrac{\frac{120}{4 + h} - 30}{h}$ |
| 2. One denominator in the numerator. | $\dfrac{120 - 30(4 + h)}{4 + h} = \dfrac{-30h}{4 + h}$ |
| 3. Divide by $h$. | $\dfrac{-30\,\enclose{box}{h}}{\enclose{box}{h}\,(4 + h)} = \dfrac{-30}{4 + h}$ |
| 4. Put $h = 0$. | $\dfrac{-30}{4} = -7.5$ |
| **Rate** | $-7.5$ units of $f$ per unit of $x$ |

### Check a rate with the TI-84

Check Example 11.3.5 with a very small $h$.

1. Press <kbd>y=</kbd>. For `Y1` type `.02X²+5X+400`.
2. Press <kbd>2nd</kbd> <kbd>mode</kbd> to go back to the home screen.
3. Type `(Y1(50.01)-Y1(50))/.01`. To get `Y1`, press <kbd>vars</kbd>, move right to **Y-VARS**, and press <kbd>1</kbd> <kbd>1</kbd>. Press <kbd>enter</kbd>.

The result is 7.0002, which is close to 7.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| A very large number such as `-69299.93` | Missing parentheses: only the second value was divided by 0.01 | Put the whole numerator in parentheses |
| 0 | $h$ is too small, and both values are rounded to the same number | Use $h = 0.01$ or $0.001$ |
| `ERROR: UNDEFINED` or a wrong value | `Y1` is empty or holds an old function | Check <kbd>y=</kbd> |
| The right size, but the wrong sign | The two values are in the wrong order | Take the value at $a + h$ first |
```

## 11.3.8 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_11.3_Python.ipynb <notebooks/Section_11.3_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (Make the interval smaller).** This block makes the two tables of Section 11.3.3.

```python
import pandas as pd

def C(x):
    return 0.02 * x**2 + 5 * x + 400     # CHANGE the function here

a = 50                                   # CHANGE the point

def average_rate(a, b):                  # from a to b
    return (C(b) - C(a)) / (b - a)

table = pd.DataFrame({
    "h":          [10, 1, 0.1, 0.01],
    "right side": [average_rate(a, a + h) for h in [10, 1, 0.1, 0.01]],
    "left side":  [average_rate(a - h, a) for h in [10, 1, 0.1, 0.01]],
})
print(table.round(5).to_string(index=False))
```

*Result:*

```text
    h  right side  left side
10.00      7.2000     6.8000
 1.00      7.0200     6.9800
 0.10      7.0020     6.9980
 0.01      7.0002     6.9998
```

*Read it:* go down the table, and $h$ gets smaller. Both sides approach 7. The function `average_rate` is Definition 11.3.1.

**Python Example 2 (The four steps with algebra).** The `sympy` tool can expand, simplify and take the limit.

```python
from sympy import symbols, expand, simplify, limit

x, h = symbols("x h")

f = x**2 + 3*x                           # CHANGE the function here
a = 2                                    # CHANGE the point

step1 = expand(f.subs(x, a + h))         # put a + h in place of x
step2 = expand(step1 - f.subs(x, a))     # subtract f(a)
step3 = simplify(step2 / h)              # divide by h
step4 = limit(step3, h, 0)               # let h go to 0

print("f(a + h)        =", step1)
print("f(a + h) - f(a) =", step2)
print("divided by h    =", step3)
print("limit           =", step4)
```

*Result:*

```text
f(a + h)        = h**2 + 7*h + 10
f(a + h) - f(a) = h**2 + 7*h
divided by h    = h + 7
limit           = 7
```

*Read it:* these are the four steps of Example 11.3.4. Use this block to check your homework, step by step. Python may write the terms in a different order.

**Python Example 3 (Watch the secant lines turn).** This block draws the curve of Example 11.3.4 with three secant lines.

```python
import numpy as np
import matplotlib.pyplot as plt

def f(x):
    return x**2 + 3 * x                  # CHANGE the function here

a = 2                                    # CHANGE the point
x = np.linspace(a - 1, a + 3.5, 200)
plt.plot(x, f(x), color="navy", linewidth=3, label="f")

lines = [(3, "gold"), (1.5, "orange"), (0.01, "firebrick")]      # CHANGE the values of h
for h, color in lines:
    slope = (f(a + h) - f(a)) / h
    plt.plot(x, f(a) + slope * (x - a), color=color, label=f"h = {h}, slope = {slope:.2f}")

plt.plot(a, f(a), "o", color="navy", markersize=9)
plt.xlabel("x")
plt.ylabel("y")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
```

*Result:*

![Python graph of a curve with three lines through the point (2, 10). The slopes in the legend are 10.00, 8.50 and 7.01](figures/python/py_11_3_3.png)

*Read it:* when $h$ gets smaller, the slope goes from 10 to 8.5 to 7.01. For $h = 0.01$ the line just touches the curve. Section 11.4 studies this line.

**Try it.** In Python Example 2, change the function to `60*x - x**2/2` and change `a` to 20. Do you get the answer of Step-by-step 3?

```{admonition} Answer to Try it
:class: dropdown
Yes. The limit is 40. We wrote `x**2/2` and not `0.5*x**2`, so that Python keeps exact fractions.
```

## 11.3.9 Explore real data: online shopping in 2020

Here are the online sales from the opening, with one value for every quarter. Let $q$ be the number of quarters after the first quarter of 2020.

| Quarter | 2019 Q1 | Q2 | Q3 | Q4 | 2020 Q1 | Q2 | Q3 | Q4 | 2021 Q1 |
|---|---|---|---|---|---|---|---|---|---|
| $q$ | $-4$ | $-3$ | $-2$ | $-1$ | 0 | 1 | 2 | 3 | 4 |
| $S(q)$ (billions of dollars) | 128.7 | 133.9 | 142.1 | 147.9 | 154.3 | 205.4 | 208.3 | 213.1 | 223.8 |

**Example 11.3.8 (Two sides of one moment).** Estimate the rate of change of $S$ at $q = 0$ from each side. What do you see?

*Solution.* The smallest window in the table is one quarter.

$$\text{Left side: } \frac{S(0) - S(-1)}{1} = \frac{154.3 - 147.9}{1} = 6.4$$

$$\text{Right side: } \frac{S(1) - S(0)}{1} = \frac{205.4 - 154.3}{1} = 51.1$$

Both are in billions of dollars per quarter. The two sides do not agree. Before the first quarter of 2020, sales grew by about 6 billion dollars per quarter. After it, they jumped by about 51. One number cannot describe the rate at $q = 0$.

Then the growth became slower again. From $q = 1$ to $q = 4$ the average rate was $\displaystyle \frac{223.8 - 205.4}{3} \approx 6.1$ billion dollars per quarter, almost the same as before. But the *level* of the sales stayed high.

**What the rate does and does not say.** Data come one quarter at a time, so we cannot make the window smaller. With data we can only *estimate* an instantaneous rate. And when something sudden happens, there may be no single rate at all.

**Python Example 4 (Rates from data).** This block computes the change in each quarter and draws two graphs.

```python
import pandas as pd
import matplotlib.pyplot as plt

# U.S. online retail sales, billions of dollars, seasonally adjusted (ECOMSA, from FRED)
data = pd.DataFrame({
    "quarter": ["2019 Q1", "2019 Q2", "2019 Q3", "2019 Q4", "2020 Q1",
                "2020 Q2", "2020 Q3", "2020 Q4", "2021 Q1"],
    "sales": [128.7, 133.9, 142.1, 147.9, 154.3, 205.4, 208.3, 213.1, 223.8],
})
data["rate"] = data["sales"].diff().round(1)       # the change from the quarter before
print(data.to_string(index=False))

fastest = data.loc[data["rate"].idxmax()]
print("Fastest growth:", fastest["rate"], "billion dollars per quarter, in", fastest["quarter"])

fig, (top, bottom) = plt.subplots(2, 1, figsize=(8, 6))
top.plot(data["quarter"], data["sales"], "o-", color="navy")
top.set_ylabel("sales (billions)")
bottom.bar(data["quarter"], data["rate"], color="firebrick")
bottom.set_ylabel("change per quarter")
plt.tight_layout()
plt.show()
```

*Result:*

```text
quarter  sales  rate
2019 Q1  128.7   NaN
2019 Q2  133.9   5.2
2019 Q3  142.1   8.2
2019 Q4  147.9   5.8
2020 Q1  154.3   6.4
2020 Q2  205.4  51.1
2020 Q3  208.3   2.9
2020 Q4  213.1   4.8
2021 Q1  223.8  10.7
Fastest growth: 51.1 billion dollars per quarter, in 2020 Q2
```

![Two Python graphs. The top one shows sales with a sharp jump in the second quarter of 2020. The bottom one shows bars for the change per quarter, with one very tall bar at the same quarter](figures/python/py_11_3_4.png)

*Read it:* `NaN` in the first row means "no value," because there is no earlier quarter in the table. The top graph shows *how much*, and the bottom graph shows *how fast*.

*Data source:* U.S. Census Bureau, E-Commerce Retail Sales (ECOMSA), seasonally adjusted, from [FRED, Federal Reserve Bank of St. Louis](https://fred.stlouisfed.org/series/ECOMSA), accessed December 28, 2026. We changed millions to billions and rounded to one decimal.

## 11.3.10 Exercises

### Quick Check

1. The average rate of change of $f$ from $x = 1$ to $x = 5$ is 3, and $f(1) = 2$. What is $f(5)$?
2. A cost is measured in dollars and the output in tons. What are the units of the rate of change of the cost?
3. True or false: if the average rate of change from $a$ to $b$ is 0, then $f$ is constant between $a$ and $b$.

### Basic Practice

Find the average rate of change on the interval.

4. $f(x) = x^2 + 1$ from $x = 1$ to $x = 4$
5. $f(x) = 5x - 7$ from $x = 2$ to $x = 10$
6. $f(x) = \dfrac{12}{x}$ from $x = 2$ to $x = 6$
7. $f(x) = x^3$ from $x = 0$ to $x = 2$

Find the instantaneous rate of change with the four steps.

8. $f(x) = x^2$ at $x = 6$
9. $f(x) = 3x^2 - x$ at $x = 1$
10. $f(x) = 8 - 2x$ at $x = 5$
11. $f(x) = x^3$ at $x = 2$
12. $f(x) = \dfrac{6}{x}$ at $x = 3$

### Applications

*The situations and numbers in Exercises 13 to 17 are made up.*

13. **Savings.** An account holds \$1,250 in month 3 and \$1,790 in month 9. Find the average rate of change, with units.
14. **Profit.** The profit from $x$ hundred phone cases is $P(x) = -2x^2 + 40x - 50$ dollars. Find the average rate of change from $x = 5$ to $x = 10$, and explain it.
15. **Profit at one point.** For the function in Exercise 14, find the instantaneous rate of change at $x = 5$. Is the profit rising or falling there?
16. **Marginal cost.** The cost of $x$ chairs is $C(x) = 0.1x^2 + 12x + 500$ dollars. Find the instantaneous rate at $x = 40$. Compare it with the true cost of chair number 41.
17. **Medicine.** A patient has $M(t) = 200 - 30t$ milligrams of a medicine in the body after $t$ hours, for $0 \le t \le 6$. Find the instantaneous rate of change at $t = 2$ and at $t = 5$. What do you notice?

### Conceptual Understanding

18. Explain the difference between an average rate and an instantaneous rate, for a train trip.
19. Why can you not find an instantaneous rate by putting $h = 0$ in the difference quotient at the start?
20. A town's population grew by 300 people per year on average from 2010 to 2020. Did it grow in every year? Explain.

### Explore with tables and graphs

21. **Table.** Use Python or a calculator to find the average rate of change of $f(x) = 2^x$ from 3 to $3 + h$, for $h = 0.1$, $0.01$ and $0.001$. Give three decimal places. Estimate the instantaneous rate at $x = 3$ to two decimal places.
22. **Graph.** Use Figure 11.10. Find the average rate of change from $x = 0$ to $x = 4$ and from $x = 0$ to $x = 8$.
23. **Real data.** Use the table in Section 11.3.9. Find the average rate of change of online sales from 2020 Q2 to 2020 Q4, and from 2019 Q1 to 2021 Q1.
24. **Draw.** Sketch the graph of a function that rises fast from $x = 0$ to $x = 2$, and rises slowly from $x = 2$ to $x = 6$. Draw the two secant lines. Which one is steeper?

### Challenge

25. Show that the instantaneous rate of change of $f(x) = x^2$ at any point $x = a$ is $2a$.
26. The average rate of change of $f(x) = x^2 + kx$ from $x = 1$ to $x = 3$ is 10. Find $k$.

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** The change is $3 \cdot 4 = 12$, so $f(5) = 2 + 12 = 14$.

**2.** Dollars per ton.

**3.** False. The function can go up and come back down. See Example 11.3.3(c).
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** $\displaystyle \frac{17 - 2}{3} = 5$

**5.** $\displaystyle \frac{43 - 3}{8} = 5$. For a line, every average rate is equal to the slope.

**6.** $\displaystyle \frac{2 - 6}{4} = -1$

**7.** $\displaystyle \frac{8 - 0}{2} = 4$

**8.** $\dfrac{36 + 12h + h^2 - 36}{h} = 12 + h \to 12$

**9.** $f(1 + h) = 3 + 6h + 3h^2 - 1 - h = 2 + 5h + 3h^2$ and $f(1) = 2$. Then $5 + 3h \to 5$.

**10.** $f(5 + h) = -2 - 2h$ and $f(5) = -2$. Then $\displaystyle \frac{-2h}{h} = -2$. The rate of a line is its slope everywhere.

**11.** $\dfrac{8 + 12h + 6h^2 + h^3 - 8}{h} = 12 + 6h + h^2 \to 12$

**12.** $\displaystyle \dfrac{\frac{6}{3 + h} - 2}{h} = \dfrac{-2h}{h(3 + h)} = \dfrac{-2}{3 + h} \to -\dfrac23$
```

```{admonition} Solutions to Applications (13 to 17)
:class: dropdown
**13.** $\displaystyle \frac{1790 - 1250}{9 - 3} = \frac{540}{6} = 90$ dollars per month.

**14.** $P(10) = -200 + 400 - 50 = 150$ and $P(5) = -50 + 200 - 50 = 100$. The rate is $\displaystyle \frac{150 - 100}{5} = 10$. From 500 to 1,000 cases, the profit rises by \$10 per hundred cases on average.

**15.** $P(5 + h) = -2(25 + 10h + h^2) + 200 + 40h - 50 = 100 + 20h - 2h^2$. Then $20 - 2h \to 20$ dollars per hundred cases. The rate is positive, so the profit is rising.

**16.** $C(40 + h) = 1140 + 20h + 0.1h^2$, so the rate is \$20 per chair. $C(41) - C(40) = 1160.10 - 1140 = 20.10$ dollars. The estimate is 10 cents too low.

**17.** At both times the rate is $-30$ milligrams per hour. The function is linear, so its rate is the same everywhere.
```

```{admonition} Solutions to Conceptual Understanding (18 to 20)
:class: dropdown
**18.** *Sample answer.* The average rate is the whole distance divided by the whole time. The instantaneous rate is the speed at one moment, such as the number that the driver sees.

**19.** You get $\displaystyle \frac{f(a) - f(a)}{0} = \frac00$, which is not a number. First cancel $h$. Then you can put $h = 0$.

**20.** We cannot know. The average uses only the populations in 2010 and 2020. The town could have lost people in some years.
```

```{admonition} Solutions to Explore with tables and graphs (21 to 24)
:class: dropdown
**21.** The values are 5.742, 5.564 and 5.547. The instantaneous rate is about 5.55. (In Section 11.8 you will find it exactly: $8 \ln 2$.)

**22.** From 0 to 4: $\displaystyle \frac{16 - 0}{4} = 4$ hundred dollars per dollar of price. From 0 to 8: $\displaystyle \frac{0 - 0}{8} = 0$.

**23.** $\displaystyle \frac{213.1 - 205.4}{2} = 3.85$ billion dollars per quarter. $\displaystyle \frac{223.8 - 128.7}{8} \approx 11.9$ billion dollars per quarter.

**24.** Answers vary. The secant line on $[0, 2]$ is steeper.
```

```{admonition} Solutions to Challenge (25 and 26)
:class: dropdown
**25.** $\dfrac{(a + h)^2 - a^2}{h} = \dfrac{2ah + h^2}{h} = 2a + h$, and $\displaystyle\lim_{h \to 0} (2a + h) = 2a$.

**26.** $f(3) = 9 + 3k$ and $f(1) = 1 + k$. The rate is $\displaystyle \frac{8 + 2k}{2} = 4 + k$. Set $4 + k = 10$, so $k = 6$.
```

## 11.3.11 Summary

A **rate of change** compares a change in the output with a change in the input, and its units are "output per input." The **average rate of change** from $a$ to $b$ is $\displaystyle \frac{f(b) - f(a)}{b - a}$. It is the slope of the **secant line**, and it sees only the two ends of the interval. When the interval shrinks to one point, the average rates approach the **instantaneous rate of change**, $\displaystyle \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$. To find it, expand $f(a + h)$, subtract $f(a)$, cancel $h$, and then put $h = 0$. In business, the instantaneous rate of the cost is the **marginal cost**, and it estimates the cost of one more item.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for a manager: *Our cost is \$7 per additional shirt at 50 shirts. Why is that different from our average cost per shirt?* Use the words **additional**, **total** and **rate**.
```

**Looking ahead.** The instantaneous rate has a name of its own and a picture of its own. In Section 11.4 it becomes the **derivative**, and it is the slope of the **tangent line**.

*Parallel reading:* E-text, Section 11.3 (Rates of Change).
