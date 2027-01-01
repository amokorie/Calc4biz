# 12.1 Local Extrema

In 2005, Americans bought 1.28 million newly built houses. It was a record. Six years later they bought only about 0.31 million. Builders, banks and workers who expected the rise to go on lost a lot of money.

The important moments in this story are the **turning points**: the top, where a rise becomes a fall, and the bottom, where a fall becomes a rise. At both points something special happens to the derivative. This section shows how to find turning points and how to tell a top from a bottom.

<!-- photo -->
```{figure} figures/photos/new-house.jpg
:alt: A two-story house under construction, with wooden frames for the walls and stacks of lumber in front

A new house under construction in Michigan. Photo: [Dwight Burdette](https://commons.wikimedia.org/wiki/File:New_house_under_construction_Pittsfield_Township_Michigan.JPG), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
```
<!-- /photo -->

**Contents**

- 12.1.1 Tops, bottoms and the derivative
- 12.1.2 Increasing and decreasing functions
- 12.1.3 Critical numbers
- 12.1.4 Sign charts
- 12.1.5 The First-Derivative Test
- 12.1.6 Special cases
- 12.1.7 The turning point of a profit
- 12.1.8 Step-by-step calculations
- 12.1.9 Use Python
- 12.1.10 Explore real data: new houses
- 12.1.11 Exercises
- 12.1.12 Summary

```{admonition} Objectives for this section
**You will understand:**

- how the sign of the derivative shows where a function rises and falls;
- why a turning point can be only at a critical number;
- why not every critical number is a turning point.

**You will be able to:**

- find critical numbers;
- make a sign chart for $f'(x)$;
- use the First-Derivative Test to find local maxima and local minima;
- find and explain the turning point of a cost or a profit.
```

## 12.1.1 Tops, bottoms and the derivative

![A curve that rises to a top at (1, 5), falls to a bottom at (3, 1), and rises again. The tangent lines at the top and the bottom are horizontal](figures/fig_12_1_turning.png)

*Figure 12.1. The graph of $f(x) = x^3 - 6x^2 + 9x + 1$. Green: rising. Red: falling.*

<!-- live -->
**Interactive figure for Section 12.1: The sign of the derivative.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/12-1.html" title="Interactive figure: The sign of the derivative" loading="lazy"></iframe>

<a href="../_static/interactive/12-1.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** Move the point through $x = 3$. How does the sign of $f'(x)$ change, and what does the graph do?

```{admonition} Answer
:class: dropdown
The sign changes from minus to plus. The graph falls and then rises, so there is a local minimum at $x = 3$.
```
<!-- /live -->

Follow the curve from left to right. It rises, turns at $x = 1$, falls, turns at $x = 3$, and rises again. At both turning points the tangent line is horizontal, so the derivative is 0.

```{admonition} Definition 12.1.1 (Local extrema)
A function $f$ has a **local maximum** at $c$ if $f(c)$ is the largest value of $f$ near $c$, on both sides. It has a **local minimum** at $c$ if $f(c)$ is the smallest value near $c$, on both sides.

A **local extremum** is a local maximum or a local minimum. The plural is *extrema*.
```

"Local" means "compared with the points nearby." In Figure 12.1 the local maximum is 5, but the function has larger values far to the right.

## 12.1.2 Increasing and decreasing functions

The derivative is the slope. A positive slope goes up, and a negative slope goes down.

```{admonition} Rule 12.1.2 (The sign of the derivative)
On an interval:

- if $f'(x) > 0$ for every $x$, then $f$ is **increasing**;
- if $f'(x) < 0$ for every $x$, then $f$ is **decreasing**;
- if $f'(x) = 0$ for every $x$, then $f$ is constant.
```

**Example 12.1.1.** Where is $f(x) = x^2 - 6x + 2$ increasing, and where is it decreasing?

*Solution.* $f'(x) = 2x - 6$. It is 0 at $x = 3$. For $x < 3$ it is negative, and for $x > 3$ it is positive. So $f$ is decreasing on $(-\infty, 3)$ and increasing on $(3, \infty)$.

**Quick Check 1.** The derivative of a cost function is $C'(x) = 0.2x + 5$ for $x \ge 0$. Is the cost ever decreasing?

```{admonition} Answer to Quick Check 1
:class: dropdown
No. For $x \ge 0$, $C'(x) \ge 5$. It is always positive, so the cost always increases.
```

## 12.1.3 Critical numbers

A function can turn only where its derivative is 0 or does not exist. These numbers have a name.

```{admonition} Definition 12.1.3 (Critical number)
A **critical number** of $f$ is a number $c$ in the domain of $f$ where $f'(c) = 0$ or $f'(c)$ does not exist. The point $(c, f(c))$ is a **critical point**.
```

*Algebra you need: solve by factoring.* If a product is 0, one of its factors is 0. So write $f'(x)$ as a product.

**Example 12.1.2.** Find the critical numbers: (a) $f(x) = x^3 - 6x^2 + 9x + 1$ (b) $f(x) = x^{2/3}(x - 5)$ (c) $f(x) = x e^{-0.5x}$

*Solution.*

(a) $f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x - 1)(x - 3)$. It is 0 at $x = 1$ and $x = 3$.

(b) Multiply first: $f(x) = x^{5/3} - 5x^{2/3}$. Then

$$f'(x) = \frac53 x^{2/3} - \frac{10}{3} x^{-1/3} = \frac{5x - 10}{3x^{1/3}} = \frac{5(x - 2)}{3\sqrt[3]{x}}.$$

It is 0 where the top is 0: $x = 2$. It does not exist where the bottom is 0: $x = 0$. The number 0 is in the domain of $f$. So the critical numbers are 0 and 2.

(c) By the product rule, $f'(x) = e^{-0.5x} - 0.5x e^{-0.5x} = e^{-0.5x}(1 - 0.5x)$. An exponential is never 0. So $1 - 0.5x = 0$, and $x = 2$.

```{admonition} Common Mistakes
:class: warning
**Solving $f(x) = 0$.** That gives the points where the graph crosses the $x$-axis. For turning points, solve $f'(x) = 0$.

**Forgetting where $f'$ does not exist.** Look at the bottom of $f'(x)$ too.

**Dividing by $x$.** From $x^2 = 4x$ do not get only $x = 4$. Write $x^2 - 4x = x(x - 4) = 0$, so also $x = 0$.
```

## 12.1.4 Sign charts

The critical numbers cut the number line into intervals. In each interval, $f'(x)$ keeps the same sign. So one test number for each interval is enough.

```{admonition} Method 12.1.4 (Sign chart for $f'$)
1. Find $f'(x)$ and write it as a product.
2. Mark the critical numbers on a number line. Also mark numbers that are not in the domain.
3. Choose one test number in each interval, and find the sign of $f'$ there.
4. Write "increasing" for $+$ and "decreasing" for $-$.
```

**Example 12.1.3.** Make a sign chart for $f'(x) = 3(x - 1)(x - 3)$.

*Solution.* We need only the signs of the factors, not the exact values.

| Interval | $x < 1$ | $1 < x < 3$ | $x > 3$ |
|---|---|---|---|
| Test number | 0 | 2 | 4 |
| Sign of $x - 1$ | $-$ | $+$ | $+$ |
| Sign of $x - 3$ | $-$ | $-$ | $+$ |
| Sign of $f'(x)$ | $+$ | $-$ | $+$ |
| $f$ is | increasing | decreasing | increasing |

![A number line with the signs plus, minus, plus of the derivative, and arrows that go up, down and up. The numbers 1 and 3 are marked with 0](figures/fig_12_2_signs.png)

*Figure 12.2. The same sign chart on a number line. The arrows have the shape of the graph.*

## 12.1.5 The First-Derivative Test

```{admonition} Rule 12.1.5 (First-Derivative Test)
Let $c$ be a critical number, and let $f$ be continuous at $c$.

- If $f'$ changes from $+$ to $-$ at $c$, then $f$ has a **local maximum** at $c$.
- If $f'$ changes from $-$ to $+$ at $c$, then $f$ has a **local minimum** at $c$.
- If $f'$ has the same sign on both sides, then there is **no local extremum** at $c$.
```

**Example 12.1.4.** Find the local extrema of $f(x) = x^3 - 6x^2 + 9x + 1$.

*Solution.* From the sign chart, $f'$ changes from $+$ to $-$ at 1, and from $-$ to $+$ at 3. Now find the heights with $f$, not with $f'$:

- $f(1) = 1 - 6 + 9 + 1 = 5$. There is a local maximum of 5 at $x = 1$.
- $f(3) = 27 - 54 + 27 + 1 = 1$. There is a local minimum of 1 at $x = 3$.

**Example 12.1.5 (A quotient).** Find the local extrema of $f(x) = \dfrac{x}{x^2 + 4}$.

*Solution.* By the quotient rule,

$$f'(x) = \frac{(x^2 + 4)(1) - x(2x)}{(x^2 + 4)^2} = \frac{4 - x^2}{(x^2 + 4)^2} = \frac{(2 - x)(2 + x)}{(x^2 + 4)^2}.$$

The bottom is always positive, so only the top gives the sign. The critical numbers are $-2$ and 2.

| Interval | $x < -2$ | $-2 < x < 2$ | $x > 2$ |
|---|---|---|---|
| Test number | $-3$ | 0 | 3 |
| Sign of $f'(x)$ | $-$ | $+$ | $-$ |
| $f$ is | decreasing | increasing | decreasing |

There is a local minimum of $\displaystyle f(-2) = -\frac14$ at $x = -2$, and a local maximum of $\displaystyle f(2) = \frac14$ at $x = 2$.

```{admonition} Common Mistakes
:class: warning
**Giving only $x$.** "Where?" asks for $x$. "What is the local maximum?" asks for the value $f(c)$.

**Putting $c$ into $f'$ to find the height.** You always get 0. Put it into $f$.
```

**Quick Check 2.** A function has $f'(x) = (x + 1)(x - 5)$. Where does it have a local maximum?

```{admonition} Answer to Quick Check 2
:class: dropdown
At $x = -1$. For $x < -1$, $f'$ is positive. Between $-1$ and $5$ it is negative. The change is from $+$ to $-$.
```

## 12.1.6 Special cases

![Three graphs. The curve x cubed is flat at 0 but does not turn. The second curve has a sharp top at 0. The third one has two branches, with a top on the left and a bottom on the right](figures/fig_12_3_special.png)

*Figure 12.3. Left: flat, but no turn. Middle: a turn at a point without a derivative. Right: a gap at $x = 0$.*

**Case 1: a critical number without a turn.** For $f(x) = x^3$, $f'(x) = 3x^2$. The critical number is 0. But $f'$ is positive on both sides. The function rises, is flat for one moment, and rises again. There is no local extremum.

**Case 2: a turn where the derivative does not exist.** Look again at $f(x) = x^{2/3}(x - 5)$ with $f'(x) = \dfrac{5(x - 2)}{3\sqrt[3]{x}}$.

| Interval | $x < 0$ | $0 < x < 2$ | $x > 2$ |
|---|---|---|---|
| Sign of $x - 2$ | $-$ | $-$ | $+$ |
| Sign of $\sqrt[3]{x}$ | $-$ | $+$ | $+$ |
| Sign of $f'(x)$ | $+$ | $-$ | $+$ |

There is a local maximum of $f(0) = 0$ at $x = 0$. It is a cusp. There is a local minimum of $f(2) = -3\sqrt[3]{4} \approx -4.76$ at $x = 2$.

**Case 3: a number that is not in the domain.** For $f(x) = x + \dfrac4x$, $f'(x) = 1 - \dfrac{4}{x^2} = \dfrac{(x - 2)(x + 2)}{x^2}$. The critical numbers are $-2$ and 2. The number 0 is not critical, because $f(0)$ is not defined. But it must be on the sign chart.

| Interval | $x < -2$ | $-2 < x < 0$ | $0 < x < 2$ | $x > 2$ |
|---|---|---|---|---|
| Sign of $f'(x)$ | $+$ | $-$ | $-$ | $+$ |

There is a local maximum of $f(-2) = -4$ and a local minimum of $f(2) = 4$. Here the local maximum is *lower* than the local minimum. This is possible, because "local" compares only with points nearby.

**Quick Check 3.** The only critical number of $f$ is 6. You know that $f'(5) = 2$ and $f'(7) = 1$. Is there a local extremum at 6?

```{admonition} Answer to Quick Check 3
:class: dropdown
No. The derivative is positive on both sides, so the function does not turn.
```

## 12.1.7 The turning point of a profit

**Example 12.1.6 (How many candles?).** A company sells $x$ candles per month at a price of $p = 50 - 0.05x$ dollars. The cost is $C(x) = 10x + 3500$ dollars. (The numbers are made up.) Find the local maximum of the profit.

*Solution.* The revenue is $R(x) = x \cdot p = 50x - 0.05x^2$. The profit is

$$P(x) = R(x) - C(x) = -0.05x^2 + 40x - 3500.$$

$P'(x) = -0.1x + 40$ is 0 at $x = 400$. For $x < 400$ it is positive, and for $x > 400$ it is negative. So there is a local maximum at $x = 400$:

$$P(400) = -8000 + 16{,}000 - 3500 = 4500 \text{ dollars.}$$

The company should sell 400 candles per month, at $p = 50 - 0.05(400) = 30$ dollars each.

**Marginal thinking.** $P'(x) = R'(x) - C'(x)$. At the turning point it is 0, so

$$R'(x) = C'(x): \quad \text{marginal revenue} = \text{marginal cost.}$$

Before this point, one more candle brings in more than it costs. After it, one more candle costs more than it brings in.

## 12.1.8 Step-by-step calculations

**Step-by-step 1 (Polynomial).** Find the local extrema of $f(x) = 2x^3 - 3x^2 - 12x + 5$.

| Step | Work |
|---|---|
| 1. Differentiate. | $f'(x) = 6x^2 - 6x - 12$ |
| 2. Factor. | $6(x^2 - x - 2) = 6(x + 1)(x - 2)$ |
| 3. Critical numbers. | $x = -1$ and $x = 2$ |
| 4. Test numbers. | $f'(-2) = 24$, $f'(0) = -12$, $f'(3) = 24$ |
| 5. Signs. | $+$, $-$, $+$ |
| 6. Heights. | $f(-1) = 12$, $f(2) = -15$ |
| **Result** | Local maximum of 12 at $x = -1$, local minimum of $-15$ at $x = 2$ |

**Step-by-step 2 (A critical number without a turn).** Find the local extrema of $f(x) = x^4 - 4x^3$.

| Step | Work |
|---|---|
| 1. Differentiate. | $f'(x) = 4x^3 - 12x^2$ |
| 2. Factor. | $4x^2(x - 3)$ |
| 3. Critical numbers. | $x = 0$ and $x = 3$ |
| 4. Test numbers. | $f'(-1) = -16$, $f'(1) = -8$, $f'(4) = 64$ |
| 5. Signs. | $-$, $-$, $+$ |
| 6. Height. | $f(3) = 81 - 108 = -27$ |
| **Result** | Local minimum of $-27$ at $x = 3$, and no extremum at $x = 0$ |

**Step-by-step 3 (Exponential).** Find the local extrema of $f(x) = x^2 e^{-x}$.

| Step | Work |
|---|---|
| 1. Product rule. | $f'(x) = 2x e^{-x} - x^2 e^{-x}$ |
| 2. Factor. | $x(2 - x)e^{-x}$ |
| 3. Critical numbers. | $x = 0$ and $x = 2$, because $e^{-x}$ is never 0 |
| 4. Signs at $-1$, $1$ and $3$. | $-$, $+$, $-$ |
| 5. Heights. | $f(0) = 0$, $f(2) = 4e^{-2} \approx 0.541$ |
| **Result** | Local minimum of 0 at $x = 0$, local maximum of about 0.541 at $x = 2$ |

**Step-by-step 4 (Average cost).** The cost of $x$ toys is $C(x) = 0.02x^2 + 10x + 800$ dollars (made up). When is the average cost lowest, for $x > 0$?

| Step | Work |
|---|---|
| 1. Average cost. | $\bar C(x) = 0.02x + 10 + \dfrac{800}{x}$ |
| 2. Differentiate. | $\bar C'(x) = 0.02 - \dfrac{800}{x^2}$ |
| 3. Set it equal to 0. | $x^2 = \dfrac{800}{0.02} = 40{,}000$, so $x = 200$ |
| 4. Signs at 100 and 300. | $-0.06$ and about $0.011$: from $-$ to $+$ |
| 5. Height. | $\bar C(200) = 4 + 10 + 4 = 18$ |
| **Meaning** | At 200 toys the average cost has its local minimum, \$18 per toy |

### Find a turning point with the TI-84

Find the local maximum of Step-by-step 1.

1. Press <kbd>y=</kbd> and enter `2X³-3X²-12X+5` in `Y1`.
2. Press <kbd>window</kbd>. Set `Xmin=-4`, `Xmax=4`, `Ymin=-20`, `Ymax=20`. Press <kbd>graph</kbd>.
3. Press <kbd>2nd</kbd> <kbd>trace</kbd> and choose `4:maximum`.
4. Move left of the top and press <kbd>enter</kbd>. Move right of the top and press <kbd>enter</kbd>. Press <kbd>enter</kbd> again.
5. Read the result: $x \approx -1$ and $y = 12$.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| `X=-.9999994` | The calculator searches with small steps | Round, and check $f'(-1) = 0$ by hand |
| A point at the edge of your bounds, not a top | The top is not between the two bounds | Choose one bound on each side of the top |
| No curve, or only a steep line | The window is too small | Change `Ymin` and `Ymax` |
| Only one of two turning points | The other one is outside the window | Find all critical numbers by hand first |
```

## 12.1.9 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_12.1_Python.ipynb <notebooks/Section_12.1_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (Critical numbers).** This block finds the critical numbers for Step-by-step 1.

```python
from sympy import symbols, diff, factor, solve

x = symbols("x", real=True)
f = 2*x**3 - 3*x**2 - 12*x + 5           # CHANGE the function

slope = diff(f, x)
print("f'(x) =", factor(slope))
for c in solve(slope, x):
    print("critical number:", c, "  height f(c):", f.subs(x, c))
```

*Result:*

```text
f'(x) = 6*(x - 2)*(x + 1)
critical number: -1   height f(c): 12
critical number: 2   height f(c): -15
```

*Read it:* `factor` writes the derivative as a product, and `solve` finds where it is 0. The heights come from $f$, not from $f'$.

**Python Example 2 (A sign chart).** This block tests one number in each interval, as in Method 12.1.4.

```python
from sympy import symbols, diff, solve

x = symbols("x", real=True)
f = x**4 - 4*x**3                        # CHANGE the function

slope = diff(f, x)
c = sorted(solve(slope, x))              # critical numbers, from left to right
tests = [c[0] - 1] + [(a + b) / 2 for a, b in zip(c[:-1], c[1:])] + [c[-1] + 1]

signs = []
for number in tests:
    value = slope.subs(x, number)
    signs.append("+" if value > 0 else "-")
    print(f"test number {float(number):5.2f}:  f' = {float(value):7.2f}   sign {signs[-1]}")

names = {"+-": "local maximum", "-+": "local minimum"}
for i, number in enumerate(c):
    print("x =", number, "->", names.get(signs[i] + signs[i + 1], "no extremum"))
```

*Result:*

```text
test number -1.00:  f' =  -16.00   sign -
test number  1.50:  f' =  -13.50   sign -
test number  4.00:  f' =   64.00   sign +
x = 0 -> no extremum
x = 3 -> local minimum
```

*Read it:* the last two lines are the First-Derivative Test. At 0 the sign does not change, so there is no extremum.

**Python Example 3 (Color the rise and the fall).** This block draws the profit of Example 12.1.6. The color shows the sign of $P'(x)$.

```python
import numpy as np
import matplotlib.pyplot as plt

def profit(x):
    return -0.05*x**2 + 40*x - 3500      # CHANGE the profit

def marginal(x):
    return -0.1*x + 40                   # CHANGE its derivative

x = np.arange(0, 801)
rising = marginal(x) > 0
best = x[np.argmax(profit(x))]
print("Largest profit in the list:", round(profit(best), 2), "dollars at x =", best)

plt.plot(x[rising], profit(x[rising]), ".", color="green", label="P' > 0")
plt.plot(x[~rising], profit(x[~rising]), ".", color="firebrick", label="P' < 0 or P' = 0")
plt.axhline(0, color="black", linewidth=1)
plt.xlabel("x (candles)")
plt.ylabel("profit (dollars)")
plt.legend()
plt.show()
```

*Result:*

```text
Largest profit in the list: 4500.0 dollars at x = 400
```

![Python graph of the profit. The left half is green and rises, the right half is red and falls. The top is at 400 candles](figures/python/py_12_1_3.png)

*Read it:* the color changes exactly at the top. Below the black line, the company loses money.

**Try it.** In Python Example 2, change the function to $x^4 - 8x^2$. How many local extrema does it have?

```{admonition} Answer to Try it
:class: dropdown
Three: local minima at $x = -2$ and $x = 2$, and a local maximum at $x = 0$.
```

## 12.1.10 Explore real data: new houses

The table shows how many new one-family houses were sold in the United States each year.

| Year | 2003 | 2004 | 2005 | 2006 | 2007 | 2008 | 2009 | 2010 | 2011 | 2012 |
|---|---|---|---|---|---|---|---|---|---|---|
| $t$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| Houses (thousands) | 1086 | 1203 | 1283 | 1051 | 776 | 485 | 375 | 323 | 306 | 368 |

**Example 12.1.7 (The top and the bottom).** A computer fitted this model to the ten years:

$$H(t) = 7.86t^3 - 103t^2 + 214t + 1106 \quad \text{thousand houses per year.}$$

Find the turning points of the model, and compare them with the data.

*Solution.* $H'(t) = 23.58t^2 - 206t + 214$. This does not factor with nice numbers, so use the quadratic formula:

$$t = \frac{206 \pm \sqrt{206^2 - 4(23.58)(214)}}{2(23.58)} \approx \frac{206 \pm 149.17}{47.16}$$

So $t \approx 1.2$ and $t \approx 7.5$.

| Interval | $0 < t < 1.2$ | $1.2 < t < 7.5$ | $7.5 < t < 9$ |
|---|---|---|---|
| Test number | 1 | 5 | 8 |
| $H'(t)$ | 31.58 | $-226.5$ | 75.12 |
| Sales | rising | falling | rising |

The model has its local maximum at $t \approx 1.2$, early in 2004, and its local minimum at $t \approx 7.5$, in 2010. In the data the highest year is 2005 and the lowest one is 2011.

**What the model does and does not say.** The model shows the shape: up, down, up. It is about a year early at both turning points, and its values are up to about 100 thousand houses away from the data. A cubic is only a simple shape. It knows nothing about the reasons: easy loans before 2006, and then a financial crisis. Do not use it after 2012.

**Python Example 4 (Fit a cubic and find its turning points).** This block does the whole example.

```python
import numpy as np
import matplotlib.pyplot as plt

# New one-family houses sold in the U.S., thousands per year, 2003 to 2012 (HSN1FA, FRED)
houses = np.array([1086, 1203, 1283, 1051, 776, 485, 375, 323, 306, 368])
t = np.arange(10)                        # 0 = 2003

model = np.poly1d(np.polyfit(t, houses, 3))          # the best cubic
slope = model.deriv()                                # its derivative
for c in sorted(slope.roots.real):
    kind = "local maximum" if slope(c - 0.1) > 0 else "local minimum"
    print(f"{kind} at t = {c:.2f}, year {2003 + c:.1f}, about {model(c):.0f} thousand houses")
print("Data: highest year", 2003 + houses.argmax(), " lowest year", 2003 + houses.argmin())

s = np.linspace(0, 9, 200)
plt.plot(2003 + t, houses, "o", color="navy", label="data")
plt.plot(2003 + s, model(s), color="firebrick", label="cubic model")
plt.ylabel("new houses sold (thousands)")
plt.legend()
plt.show()
```

*Result:*

```text
local maximum at t = 1.21, year 2004.2, about 1228 thousand houses
local minimum at t = 7.53, year 2010.5, about 234 thousand houses
Data: highest year 2005  lowest year 2011
```

![Python graph of ten dots and a cubic curve. The dots rise to 2005, fall to 2011 and rise again. The curve has the same shape](figures/python/py_12_1_4.png)

*Read it:* the block uses the First-Derivative Test: if the slope just before the point is positive, the point is a maximum.

*Data source:* U.S. Census Bureau and U.S. Department of Housing and Urban Development, [New One Family Houses Sold (HSN1FA)](https://fred.stlouisfed.org/series/HSN1FA), yearly, from FRED, Federal Reserve Bank of St. Louis, accessed December 28, 2026. The model is our own.

## 12.1.11 Exercises

### Quick Check

1. If $f'(x) < 0$ on an interval, what does the graph of $f$ do there?
2. True or false: every critical number gives a local extremum.
3. The only critical number of $f$ is 5, and $f$ is continuous. You know that $f'(4) = 3$ and $f'(6) = -2$. What is at $x = 5$?

### Basic Practice

4. Where is $f(x) = x^2 - 8x + 3$ increasing, and where is it decreasing?

Find all local extrema. Give $x$ and the value.

5. $f(x) = x^3 - 27x$
6. $f(x) = 2x^3 + 3x^2 - 36x$
7. $f(x) = x^4 - 8x^2$
8. $f(x) = (x - 1)^3 + 4$
9. $f(x) = x^{2/3}$
10. $f(x) = x + \dfrac9x$
11. $f(x) = x^2 - 8 \ln x$, for $x > 0$
12. $f(x) = x e^{-x}$

### Applications

*The situations and numbers in Exercises 13 to 16 are made up.*

13. **Profit.** The profit from $x$ backpacks is $P(x) = -0.02x^2 + 24x - 2200$ dollars. Find its local maximum, and explain it.
14. **Average cost.** The average cost of $x$ chairs is $\bar C(x) = 0.05x + 12 + \dfrac{500}{x}$ dollars per chair, for $x > 0$. For which $x$ is it lowest?
15. **Medicine.** $t$ hours after a pill, the blood has $m(t) = \dfrac{20t}{t^2 + 4}$ milligrams of medicine per liter. When is the amount highest, for $t \ge 0$? How high is it?
16. **Price.** At a price of $p$ dollars, a museum has $400e^{-0.05p}$ visitors per day. Find the price with the highest revenue $R(p) = 400p e^{-0.05p}$.

### Conceptual Understanding

17. Explain the difference: "$f'(c) = 0$" and "$f$ has a local extremum at $c$."
18. Can a local maximum be lower than a local minimum? Give an example from this section.
19. At 100 items, the marginal profit is \$4 per item. Is the company at the turning point of its profit? What should it do?

### Explore with tables and graphs

20. **Table.** The critical numbers of a continuous function are 1 and 4. Use the table to find the local extrema.

    | $x$ | 0 | 2 | 5 |
    |---|---|---|---|
    | $f'(x)$ | 5 | $-3$ | 2 |

21. **Graph.** This is the graph of the *derivative* $f'$, not of $f$. Where does $f$ have a local maximum, and where a local minimum?

    ![Graph of a derivative. The curve is above the axis for x less than -1, below it between -1 and 3, and above it for x greater than 3](figures/fig_12_4_derivative.png)

    *Figure 12.4. The graph of $f'$.*

22. **Real data.** Use the model of Example 12.1.7. Find $H'(5)$ and explain it. Compare it with the real average rate from 2007 to 2009.
23. **Draw.** Sketch a function with a local maximum at $x = 1$ and a local minimum at $x = 4$.

### Challenge

24. Find $a$ and $b$ so that $f(x) = x^3 + ax^2 + bx$ has the critical numbers 1 and 3.
25. Use the derivative to show that the turning point of $f(x) = ax^2 + bx + c$, with $a \neq 0$, is at $x = -\dfrac{b}{2a}$.

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** It falls from left to right. $f$ is decreasing.

**2.** False. $f(x) = x^3$ has the critical number 0, but no local extremum.

**3.** A local maximum. $f'$ changes from $+$ to $-$.
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** $f'(x) = 2x - 8$. Decreasing for $x < 4$, increasing for $x > 4$.

**5.** $f'(x) = 3(x - 3)(x + 3)$. Local maximum of 54 at $x = -3$, local minimum of $-54$ at $x = 3$.

**6.** $f'(x) = 6(x + 3)(x - 2)$. Local maximum of 81 at $x = -3$, local minimum of $-44$ at $x = 2$.

**7.** $f'(x) = 4x(x - 2)(x + 2)$. Local minima of $-16$ at $x = -2$ and $x = 2$, local maximum of 0 at $x = 0$.

**8.** $f'(x) = 3(x - 1)^2$. It is positive on both sides of 1. There is no local extremum.

**9.** $f'(x) = \dfrac{2}{3\sqrt[3]{x}}$ does not exist at 0. It changes from $-$ to $+$. Local minimum of 0 at $x = 0$.

**10.** $f'(x) = \dfrac{(x - 3)(x + 3)}{x^2}$. Local maximum of $-6$ at $x = -3$, local minimum of 6 at $x = 3$.

**11.** $f'(x) = 2x - \dfrac8x = \dfrac{2(x - 2)(x + 2)}{x}$. For $x > 0$ there is a local minimum of $4 - 8 \ln 2 \approx -1.545$ at $x = 2$.

**12.** $f'(x) = (1 - x)e^{-x}$. Local maximum of $e^{-1} \approx 0.368$ at $x = 1$.
```

```{admonition} Solutions to Applications (13 to 16)
:class: dropdown
**13.** $P'(x) = -0.04x + 24 = 0$ at $x = 600$, and the sign changes from $+$ to $-$. $P(600) = 5000$. With 600 backpacks, the profit is highest: \$5,000.

**14.** $\bar C'(x) = 0.05 - \dfrac{500}{x^2} = 0$ gives $x^2 = 10{,}000$, so $x = 100$ chairs. The sign changes from $-$ to $+$. The average cost is $\bar C(100) = 22$ dollars per chair.

**15.** $m'(t) = \dfrac{20(4 - t^2)}{(t^2 + 4)^2}$. It is 0 at $t = 2$ and changes from $+$ to $-$. After 2 hours there are $m(2) = 5$ milligrams per liter.

**16.** $R'(p) = 400e^{-0.05p}(1 - 0.05p) = 0$ at $p = 20$ dollars, from $+$ to $-$. The revenue is $8000e^{-1} \approx 2943$ dollars per day.
```

```{admonition} Solutions to Conceptual Understanding (17 to 19)
:class: dropdown
**17.** $f'(c) = 0$ says only that the graph is flat at $c$. For a local extremum, the graph must also turn: $f'$ must change its sign.

**18.** Yes. $\displaystyle f(x) = x + \frac4x$ has the local maximum $-4$ and the local minimum 4.

**19.** No. At the turning point the marginal profit is 0. One more item adds about \$4, so the company should make more.
```

```{admonition} Solutions to Explore with tables and graphs (20 to 23)
:class: dropdown
**20.** At 1 the sign changes from $+$ to $-$: a local maximum. At 4 it changes from $-$ to $+$: a local minimum.

**21.** Local maximum at $x = -1$, where $f'$ goes from above the axis to below it. Local minimum at $x = 3$, where it goes from below to above.

**22.** $H'(5) = -226.5$. In 2008, sales were falling by about 227 thousand houses per year. The real average rate was $\dfrac{375 - 776}{2} = -200.5$ thousand houses per year, a little less.

**23.** Answers vary. The graph rises to $x = 1$, falls to $x = 4$, and then rises.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** $f'(x) = 3x^2 + 2ax + b$ must be $3(x - 1)(x - 3) = 3x^2 - 12x + 9$. So $2a = -12$, $a = -6$, and $b = 9$.

**25.** $f'(x) = 2ax + b = 0$ gives $x = -\dfrac{b}{2a}$. The derivative is a line with slope $2a \neq 0$, so its sign changes there.
```

## 12.1.12 Summary

Where $f'(x) > 0$, a function is **increasing**, and where $f'(x) < 0$, it is **decreasing**. It can turn only at a **critical number**: a number in the domain where $f'$ is 0 or does not exist. A **sign chart** shows the sign of $f'$ between the critical numbers. The **First-Derivative Test** reads it: from $+$ to $-$ is a local maximum, from $-$ to $+$ is a local minimum, and no change means no extremum. At the turning point of a profit, marginal revenue is equal to marginal cost.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for the owner of the candle company: *Why is it a mistake to sell as many candles as possible?* Use the words **turning point**, **marginal cost** and **marginal revenue**.
```

**Looking ahead.** Between a bottom and a top, growth is first fast and then slow. Section 12.2 uses the derivative of the derivative to find the moment when growth begins to slow down.

*Parallel reading:* E-text, Section 12.1 (Local Extrema).
