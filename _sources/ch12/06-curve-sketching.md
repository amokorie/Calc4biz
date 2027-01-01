# 12.6 Curve Sketching

In January 2021, prices in the United States were 1.4% higher than one year before. In July 2022, they were 8.5% higher. Two years later the number was down to 2.9%. Shoppers saw the change on every shelf of the supermarket.

A long table of numbers does not show this story well. One good picture does: a rise, a top, a fast fall, and then an almost flat line. This section shows how to draw such a picture from a formula. You need only a few important points and the signs of two derivatives.

<!-- photo -->
```{figure} figures/photos/supermarket.jpg
:alt: An aisle in a supermarket with full shelves of household products on both sides

An aisle in a supermarket in New Orleans. Photo: [Infrogmation of New Orleans](https://commons.wikimedia.org/wiki/File:Langenstein%27s_Supermarket_Uptown_New_Orleans,_Center_aisle,_March_2021_01.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
```
<!-- /photo -->

**Contents**

- 12.6.1 What a good sketch shows
- 12.6.2 Asymptotes
- 12.6.3 The procedure
- 12.6.4 A polynomial
- 12.6.5 A quotient
- 12.6.6 An exponential function
- 12.6.7 An average cost
- 12.6.8 Step-by-step calculations
- 12.6.9 Use Python
- 12.6.10 Explore real data: inflation
- 12.6.11 Exercises
- 12.6.12 Summary

```{admonition} Objectives for this section
**You will understand:**

- how the signs of $f'$ and $f''$ together give the shape of a graph;
- what an asymptote says about the long run.

**You will be able to:**

- find intercepts and asymptotes;
- put the information about $f'$ and $f''$ into one table;
- sketch polynomials, quotients and exponential functions by hand;
- check a sketch with a calculator or with Python.
```

## 12.6.1 What a good sketch shows

A sketch does not need many points. It needs the right ones: where the graph crosses the axes, where it turns, where its bend changes, and what it does far to the left and to the right. Between these points there are only four possible pieces.

| | $f'' > 0$ (concave up) | $f'' < 0$ (concave down) |
|---|---|---|
| $f' > 0$ (rising) | rises faster and faster | rises more and more slowly |
| $f' < 0$ (falling) | falls more and more slowly | falls faster and faster |

Look at Figure 12.5 again. It shows these four pieces.

## 12.6.2 Asymptotes

An **asymptote** is a line that the graph comes close to. You found these limits in Sections 11.1 and 11.2.

```{admonition} Definition 12.6.1 (Asymptotes)
- The line $x = a$ is a **vertical asymptote** if $f(x)$ grows without limit, up or down, as $x$ approaches $a$ from the left or from the right.
- The line $y = L$ is a **horizontal asymptote** if $\displaystyle\lim_{x \to \infty} f(x) = L$ or $\displaystyle\lim_{x \to -\infty} f(x) = L$.
```

**How to find them.** For a quotient, look for numbers where the bottom is 0 and the top is not 0. They give vertical asymptotes. For horizontal asymptotes, divide the top and the bottom by the highest power of $x$ in the bottom.

**Example 12.6.1.** Find the asymptotes of $f(x) = \dfrac{2x}{x - 1}$.

*Solution.* The bottom is 0 at $x = 1$, and the top is 2 there. So $x = 1$ is a vertical asymptote. For large $x$,

$$\frac{2x}{x - 1} = \frac{2}{1 - \frac1x} \to \frac{2}{1 - 0} = 2.$$

So $y = 2$ is a horizontal asymptote, on both sides.

**Quick Check 1.** Find the asymptotes of $f(x) = \dfrac{5x + 1}{x + 3}$.

```{admonition} Answer to Quick Check 1
:class: dropdown
Vertical: $x = -3$ (the top is $-14$ there). Horizontal: $y = 5$.
```

## 12.6.3 The procedure

```{admonition} Method 12.6.2 (Sketch a graph)
1. **Domain and intercepts.** Which $x$ are allowed? Find $f(0)$, and solve $f(x) = 0$ if it is easy.
2. **Asymptotes** and the behavior far to the left and right.
3. **First derivative.** Find the critical numbers.
4. **Second derivative.** Find where $f''(x) = 0$ or does not exist.
5. **One table.** Put all these numbers in order. Between them, write the signs of $f'$ and $f''$ and the shape.
6. **Plot and connect.** Draw the asymptotes and the important points. Then connect them with the shapes from the table.
```

## 12.6.4 A polynomial

**Example 12.6.2.** Sketch $f(x) = x^4 - 4x^3$.

*Solution.*

1. All $x$ are allowed. $f(0) = 0$. From $x^3(x - 4) = 0$, the graph crosses the $x$-axis at 0 and 4.
2. A polynomial has no asymptotes. For large $x$ to the left and to the right, $x^4$ is the largest part, so the graph goes up on both sides.
3. $f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3)$. Critical numbers: 0 and 3.
4. $f''(x) = 12x^2 - 24x = 12x(x - 2)$. It is 0 at 0 and 2.
5. The numbers 0, 2 and 3 give four intervals.

| Interval | $x < 0$ | $0 < x < 2$ | $2 < x < 3$ | $x > 3$ |
|---|---|---|---|---|
| Sign of $f'$ | $-$ | $-$ | $-$ | $+$ |
| Sign of $f''$ | $+$ | $-$ | $+$ | $+$ |
| Shape | falling, concave up | falling, concave down | falling, concave up | rising, concave up |

6. The points: $f(0) = 0$ is an inflection point with a horizontal tangent. $f(2) = 16 - 32 = -16$ is an inflection point. $f(3) = 81 - 108 = -27$ is a local minimum.

![The graph of x to the fourth minus 4 x cubed. It falls, is flat at the origin, falls to its lowest point at (3, -27), and rises through (4, 0)](figures/fig_12_10_polynomial.png)

*Figure 12.10. The sketch of $f(x) = x^4 - 4x^3$. Each color is one column of the table. The white points are the inflection points.*

<!-- live -->
**Interactive figure for Section 12.6: Read f ′ and f ″ along a curve.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/12-6.html" title="Interactive figure: Read f ′ and f ″ along a curve" loading="lazy"></iframe>

<a href="../_static/interactive/12-6.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** Find $f'(x)$ and $f''(x)$ at $x = -0.5$ and at $x = 0.5$. What happens at $x = 0$?

```{admonition} Answer
:class: dropdown
$f'$ is negative on both sides, so there is no turn. $f''$ changes from 15 to $-9$, so $x = 0$ is an inflection point with a horizontal tangent line.
```
<!-- /live -->

```{admonition} Common Mistakes
:class: warning
**Drawing a turn at every critical number.** At $x = 0$ the graph is flat, but it goes on falling.

**Mixing up the two sign rows.** The first row says up or down. The second row says the bend.

**Forgetting the scale.** The $y$-axis of this graph needs to go down to $-27$. Find the heights before you draw the axes.
```

## 12.6.5 A quotient

**Example 12.6.3.** Sketch $f(x) = \dfrac{2x}{x - 1}$.

*Solution.*

1. All $x$ except 1. $f(0) = 0$, and this is the only intercept.
2. By Example 12.6.1, the asymptotes are $x = 1$ and $y = 2$.
3. By the quotient rule,

   $$f'(x) = \frac{(x - 1) \cdot 2 - 2x \cdot 1}{(x - 1)^2} = \frac{-2}{(x - 1)^2}.$$

   It is never 0, and it is always negative.
4. $f'(x) = -2(x - 1)^{-2}$, so $f''(x) = 4(x - 1)^{-3} = \dfrac{4}{(x - 1)^3}$. It is never 0.
5. The number 1 is not in the domain, but it belongs in the table.

| Interval | $x < 1$ | $x > 1$ |
|---|---|---|
| Sign of $f'$ | $-$ | $-$ |
| Sign of $f''$ | $-$ | $+$ |
| Shape | falling, concave down | falling, concave up |

6. There are no turning points and no inflection points. Two more points help: $f(2) = 4$ and $f(3) = 3$.

![The graph of the quotient has two branches. The left branch falls from the line y = 2 through the origin and down along x = 1. The right branch falls from high up along x = 1 to the line y = 2](figures/fig_12_11_quotient.png)

*Figure 12.11. The sketch of $f(x) = \dfrac{2x}{x - 1}$ with its asymptotes.*

The concavity changes at $x = 1$. But this is not an inflection point, because there is no point of the graph at $x = 1$.

**Quick Check 2.** A graph has $f' < 0$ and $f'' > 0$ for all $x > 5$. Describe its shape there.

```{admonition} Answer to Quick Check 2
:class: dropdown
It falls, but more and more slowly.
```

## 12.6.6 An exponential function

**Example 12.6.4.** Sketch $f(x) = x^2 e^{-x}$.

*Solution.*

1. All $x$ are allowed. $f(0) = 0$ is the only intercept, because $e^{-x}$ is never 0. All other values are positive.
2. For large $x$ to the right, $e^{-x}$ goes to 0 faster than $x^2$ grows. So $y = 0$ is a horizontal asymptote on the right. To the left, the graph goes up without limit.
3. $f'(x) = 2x e^{-x} - x^2 e^{-x} = x(2 - x)e^{-x}$. Critical numbers: 0 and 2.
4. $f''(x) = (x^2 - 4x + 2)e^{-x}$. By the quadratic formula it is 0 at $x = 2 \pm \sqrt2$, about 0.59 and 3.41.
5. Four numbers give five intervals.

| Interval | $x < 0$ | $0$ to $0.59$ | $0.59$ to $2$ | $2$ to $3.41$ | $x > 3.41$ |
|---|---|---|---|---|---|
| Sign of $f'$ | $-$ | $+$ | $+$ | $-$ | $-$ |
| Sign of $f''$ | $+$ | $+$ | $-$ | $-$ | $+$ |

6. Local minimum $(0, 0)$, local maximum $(2, 4e^{-2})$, about $(2, 0.54)$. The inflection points are about $(0.59, 0.19)$ and $(3.41, 0.38)$.

![The graph falls to the origin, rises to a top at x = 2, and falls slowly toward the x-axis. Two inflection points are marked](figures/fig_12_12_exponential.png)

*Figure 12.12. The sketch of $f(x) = x^2 e^{-x}$. The white points are the inflection points.*

This shape, a fast rise and then a slow fall toward a line, is common in real data: the medicine in the blood, the sales of a new song, or the inflation in Section 12.6.10.

## 12.6.7 An average cost

**Example 12.6.5.** The cost of $x$ chairs is $C(x) = 0.1x^2 + 5x + 90$ dollars. (The numbers are made up.) Sketch the average cost for $x > 0$.

*Solution.*

1. $\bar C(x) = \dfrac{C(x)}{x} = 0.1x + 5 + \dfrac{90}{x}$, for $x > 0$. All values are positive, so there are no intercepts.
2. Near $x = 0$, $\dfrac{90}{x}$ grows without limit: $x = 0$ is a vertical asymptote. For large $x$, $\dfrac{90}{x}$ is almost 0. So the graph comes close to the line $y = 0.1x + 5$. A line like this one is called an **oblique asymptote**.
3. $\bar C'(x) = 0.1 - \dfrac{90}{x^2}$ is 0 when $x^2 = 900$, so $x = 30$.
4. $\bar C''(x) = \dfrac{180}{x^3}$ is always positive for $x > 0$.
5. The graph falls until 30 and rises after it. It is always concave up.
6. The lowest point is $\bar C(30) = 3 + 5 + 3 = 11$ dollars per chair.

![The average cost falls steeply, has its lowest point at (30, 11), and rises slowly toward a slanted dashed line](figures/fig_12_13_average.png)

*Figure 12.13. The average cost per chair. The dashed line is $y = 0.1x + 5$.*

**What it says.** For a few chairs, the fixed cost of \$90 makes each chair expensive. For many chairs, the fixed cost hardly matters, but the additional cost of each chair grows.

**Quick Check 3.** What is the horizontal asymptote of $\bar C(x) = 8 + \dfrac{400}{x}$? What does it mean?

```{admonition} Answer to Quick Check 3
:class: dropdown
$y = 8$. If the company makes very many items, the average cost comes close to \$8 per item.
```

## 12.6.8 Step-by-step calculations

**Step-by-step 1 (Polynomial).** Find what you need to sketch $f(x) = 3x^2 - x^3$.

| Step | Work |
|---|---|
| 1. Intercepts. | $x^2(3 - x) = 0$: $x = 0$ and $x = 3$ |
| 2. Far away. | Up on the left, down on the right |
| 3. First derivative. | $f'(x) = 6x - 3x^2 = 3x(2 - x)$, zero at 0 and 2 |
| 4. Second derivative. | $f''(x) = 6 - 6x$, zero at 1 |
| 5. Signs of $f'$. | $-$ before 0, $+$ between, $-$ after 2 |
| 6. Signs of $f''$. | $+$ before 1, $-$ after 1 |
| **Points** | Minimum $(0, 0)$, inflection point $(1, 2)$, maximum $(2, 4)$ |

**Step-by-step 2 (Quotient).** Find what you need to sketch $f(x) = \dfrac{3x}{x + 2}$.

| Step | Work |
|---|---|
| 1. Domain and intercept. | $x \neq -2$, intercept $(0, 0)$ |
| 2. Asymptotes. | $x = -2$ and $y = 3$ |
| 3. First derivative. | $f'(x) = \dfrac{6}{(x + 2)^2}$, always positive |
| 4. Second derivative. | $f''(x) = -\dfrac{12}{(x + 2)^3}$ |
| 5. Signs of $f''$. | $+$ for $x < -2$, $-$ for $x > -2$ |
| **Shape** | Left of $-2$: rising, concave up. Right of $-2$: rising, concave down |

**Step-by-step 3 (Exponential).** Find what you need to sketch $f(x) = x e^{-0.5x}$.

| Step | Work |
|---|---|
| 1. Intercept. | $(0, 0)$ |
| 2. Asymptote. | $y = 0$ on the right |
| 3. First derivative. | $f'(x) = (1 - 0.5x)e^{-0.5x}$, zero at 2 |
| 4. Second derivative. | $f''(x) = (0.25x - 1)e^{-0.5x}$, zero at 4 |
| 5. Signs. | $f'$: $+$ then $-$. $f''$: $-$ then $+$ |
| **Points** | Maximum $(2, 2e^{-1})$, about $(2, 0.74)$. Inflection point $(4, 4e^{-2})$, about $(4, 0.54)$ |

**Step-by-step 4 (A bell shape).** Find what you need to sketch $f(x) = \dfrac{12}{x^2 + 3}$.

| Step | Work |
|---|---|
| 1. Domain and intercept. | All $x$, because $x^2 + 3 > 0$. $f(0) = 4$ |
| 2. Asymptote. | $y = 0$ on both sides |
| 3. First derivative. | $f'(x) = \dfrac{-24x}{(x^2 + 3)^2}$, zero at 0 |
| 4. Second derivative. | $f''(x) = \dfrac{72(x^2 - 1)}{(x^2 + 3)^3}$, zero at $-1$ and 1 |
| 5. Signs. | $f'$: $+$ then $-$. $f''$: $+$, $-$, $+$ |
| **Points** | Maximum $(0, 4)$, inflection points $(-1, 3)$ and $(1, 3)$ |

### Check a sketch with the TI-84

Check Step-by-step 1.

1. Press <kbd>y=</kbd> and enter `3X²-X³` in `Y1`.
2. Press <kbd>window</kbd>. Set `Xmin=-2`, `Xmax=4`, `Ymin=-10`, `Ymax=10`. Your important points must fit in the window.
3. Press <kbd>graph</kbd> and compare the shape with your sketch.
4. Press <kbd>2nd</kbd> <kbd>graph</kbd> for a table of values. Check the heights 0, 2 and 4.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| Only a piece of the graph | The window does not fit | Choose the window from your important points |
| A vertical line at an asymptote | The calculator connects the two branches | It is not part of the graph. Draw the asymptote as a dashed line |
| A wrong curve for a quotient | Parentheses are missing: `2X/X-1` | Enter `2X/(X-1)` |
| `ERROR` in the table | The number is not in the domain | This is right. Leave a gap in your sketch |
```

## 12.6.9 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_12.6_Python.ipynb <notebooks/Section_12.6_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (All the important numbers).** This block collects the information for Example 12.6.2.

```python
from sympy import symbols, diff, factor, solve

x = symbols("x", real=True)
f = x**4 - 4*x**3                        # CHANGE the function

first, second = factor(diff(f, x)), factor(diff(f, x, 2))
print("f'(x)  =", first)
print("f''(x) =", second)
print("crosses the x-axis at", solve(f, x))
for c in solve(first, x):
    print(f"flat point:          ({c}, {f.subs(x, c)})")
for c in solve(second, x):
    print(f"f'' = 0, check sign: ({c}, {f.subs(x, c)})")
```

*Result:*

```text
f'(x)  = 4*x**2*(x - 3)
f''(x) = 12*x*(x - 2)
crosses the x-axis at [0, 4]
flat point:          (0, 0)
flat point:          (3, -27)
f'' = 0, check sign: (0, 0)
f'' = 0, check sign: (2, -16)
```

*Read it:* these are steps 1, 3 and 4 of the procedure. The signs between the numbers are still your work, or the work of the next block.

**Python Example 2 (The table of signs).** This block does step 5 for any list of important numbers.

```python
from sympy import symbols, diff

x = symbols("x", real=True)
f = x**4 - 4*x**3                        # CHANGE the function
numbers = [0, 2, 3]                      # CHANGE the important numbers, in order

first, second = diff(f, x), diff(f, x, 2)
tests = [numbers[0] - 1] + [(a + b) / 2 for a, b in zip(numbers[:-1], numbers[1:])]
tests = tests + [numbers[-1] + 1]        # one test number for each interval
for t in tests:
    s1 = "rising " if first.subs(x, t) > 0 else "falling"
    s2 = "concave up" if second.subs(x, t) > 0 else "concave down"
    print(f"near x = {t:4.1f}:  {s1}  {s2}")
```

*Result:*

```text
near x = -1.0:  falling  concave up
near x =  1.0:  falling  concave down
near x =  2.5:  falling  concave up
near x =  4.0:  rising   concave up
```

*Read it:* compare the four lines with the last row of the table in Example 12.6.2.

**Python Example 3 (Draw with asymptotes).** This block draws Example 12.6.3 and leaves a gap at the vertical asymptote.

```python
import numpy as np
import matplotlib.pyplot as plt

def f(x):
    return 2*x / (x - 1)                 # CHANGE the function

gap = 1                                  # CHANGE the vertical asymptote
level = 2                                # CHANGE the horizontal asymptote

left = np.linspace(gap - 6, gap - 0.05, 400)
right = np.linspace(gap + 0.05, gap + 6, 400)
plt.plot(left, f(left), color="navy")
plt.plot(right, f(right), color="navy")
plt.axvline(gap, linestyle="--", color="firebrick")
plt.axhline(level, linestyle="--", color="firebrick")
plt.ylim(-10, 14)                        # CHANGE the window
plt.xlabel("x")
plt.ylabel("f(x)")
plt.show()
```

*Result:*

![Python graph of the two branches of the quotient, with dashed lines at x = 1 and y = 2](figures/python/py_12_6_3.png)

*Read it:* the two branches are drawn separately. So Python does not connect them with a false line.

**Try it.** In Python Example 3, change the function to `3*x / (x + 2)`. Which other two lines must change?

```{admonition} Answer to Try it
:class: dropdown
`gap = -2` and `level = 3`, the asymptotes from Step-by-step 2.
```

## 12.6.10 Explore real data: inflation

**Inflation** is the rate at which prices rise. The table shows how much higher U.S. consumer prices were than one year before.

| Month | Jan 2021 | Jul 2021 | Jan 2022 | Jul 2022 | Jan 2023 | Jul 2023 | Jan 2024 | Jul 2024 |
|---|---|---|---|---|---|---|---|---|
| $t$ (years) | 0 | 0.5 | 1 | 1.5 | 2 | 2.5 | 3 | 3.5 |
| Inflation (%) | 1.4 | 5.2 | 7.6 | 8.5 | 6.3 | 3.3 | 3.1 | 2.9 |

The shape is like Figure 12.12: a fast rise, and then a slow fall toward a line. A computer fitted this model:

$$I(t) = 1.62 + 35.9t^2 e^{-1.73t} \quad \text{percent, for } t \ge 0.$$

**Example 12.6.6 (Sketch the inflation).** Find what you need to sketch $I(t)$, and explain it.

*Solution.*

1. $I(0) = 1.62$.
2. For large $t$, the second part goes to 0. So $y = 1.62$ is a horizontal asymptote.
3. By the product rule, $I'(t) = 35.9t e^{-1.73t}(2 - 1.73t)$. It is 0 at $t = 0$ and at $t = \dfrac{2}{1.73} \approx 1.16$. The sign changes from $+$ to $-$: a local maximum. $I(1.16) \approx 8.1$ percent, near March 2022.
4. $I''(t) = 35.9e^{-1.73t}(2.9929t^2 - 6.92t + 2)$. By the quadratic formula it is 0 at $t \approx 0.34$ and $t \approx 1.97$.

| Interval | $0$ to $0.34$ | $0.34$ to $1.16$ | $1.16$ to $1.97$ | $t > 1.97$ |
|---|---|---|---|---|
| Sign of $I'$ | $+$ | $+$ | $-$ | $-$ |
| Sign of $I''$ | $+$ | $-$ | $-$ | $+$ |
| Inflation is | rising faster and faster | rising more slowly | falling faster and faster | falling more slowly |

Inflation rose fastest around May 2021, and it fell fastest around the end of 2022.

**What the model does and does not say.** The model shows the shape, but it is up to about 1.3 percentage points away from the data. Its top is a little too early and too low: in the monthly data, the highest value is 9.0% in June 2022. It also says that inflation goes back to 1.62% and stays there. No formula can promise this.

**A common mistake in the news.** After 2022, *inflation* fell. But *prices* did not fall. Inflation is the rate of change of prices, and it was still positive. So prices went on rising, only more slowly.

**Python Example 4 (Fit and sketch).** This block fits the model and marks the important points.

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.optimize import curve_fit

# U.S. inflation in percent: January, April, July, October, 2021 to 2024 (CPIAUCSL, FRED)
inflation = np.array([1.4, 4.1, 5.2, 6.2, 7.6, 8.2, 8.5, 7.8,
                      6.3, 5.0, 3.3, 3.3, 3.1, 3.4, 2.9, 2.6])
t = np.arange(16) / 4                    # years after January 2021

def model(t, c, A, k):
    return c + A * t**2 * np.exp(-k * t)

(c, A, k), _ = curve_fit(model, t, inflation, p0=(2, 20, 1.5))      # p0 = first guess
print(f"I(t) = {c:.2f} + {A:.1f} t^2 e^(-{k:.2f} t)")
top = 2 / k
bends = [(2 - 2**0.5) / k, (2 + 2**0.5) / k]
print(f"maximum at t = {top:.2f}, about {model(top, c, A, k):.1f} percent")
print(f"inflection points at t = {bends[0]:.2f} and t = {bends[1]:.2f}")

s = np.linspace(0, 5, 300)
plt.plot(2021 + t, inflation, "o", color="gray", label="data")
plt.plot(2021 + s, model(s, c, A, k), color="navy", label="model")
plt.plot(2021 + top, model(top, c, A, k), "s", color="firebrick", label="maximum")
for b in bends:
    plt.plot(2021 + b, model(b, c, A, k), "^", color="seagreen", markersize=10)
plt.axhline(c, linestyle="--", color="black", linewidth=1)
plt.ylabel("inflation (percent)")
plt.legend()
plt.show()
```

*Result:*

```text
I(t) = 1.62 + 35.9 t^2 e^(-1.73 t)
maximum at t = 1.15, about 8.1 percent
inflection points at t = 0.34 and t = 1.97
```

![Python graph of the inflation data and the model. The curve rises to a top in 2022 and falls toward a dashed line. Two green triangles mark the inflection points](figures/python/py_12_6_4.png)

*Read it:* the maximum is at 1.15 here and at 1.16 in Example 12.6.6, because we worked with the rounded number 1.73. The triangles are the inflection points. Between them the curve is concave down. The dashed line is the asymptote.

*Data source:* U.S. Bureau of Labor Statistics, [Consumer Price Index for All Urban Consumers, seasonally adjusted (CPIAUCSL)](https://fred.stlouisfed.org/series/CPIAUCSL), from FRED, Federal Reserve Bank of St. Louis, accessed December 28, 2026. We calculated the change from one year before. The numbers in the news use prices without the seasonal adjustment and can be slightly different. The model is our own.

## 12.6.11 Exercises

### Quick Check

1. On an interval, $f' > 0$ and $f'' < 0$. Describe the shape of the graph.
2. Find the vertical and the horizontal asymptote of $f(x) = \dfrac{4x}{x - 7}$.
3. True or false: a graph can never cross its horizontal asymptote.

### Basic Practice

For Exercises 4 to 9, find the intercepts, asymptotes, local extrema and inflection points. Then sketch the graph.

4. $f(x) = x^2 - 6x + 5$
5. $f(x) = x^3 - 3x$
6. $f(x) = x^3 - 6x^2 + 12x$
7. $f(x) = x^4 - 2x^2$
8. $f(x) = \dfrac{x}{x + 1}$
9. $f(x) = x e^{-x}$

Find the asymptotes.

10. $f(x) = \dfrac{6x - 5}{2x + 8}$
11. $f(x) = \dfrac{x}{x^2 - 9}$
12. $f(x) = 3 + 5e^{-x}$

### Applications

*The situations and numbers in Exercises 13 to 16 are made up.*

13. **Average cost.** The average cost of $x$ bags is $\bar C(x) = 0.2x + 4 + \dfrac{80}{x}$ dollars per bag, for $x > 0$. Find the lowest point and the asymptotes, and sketch the graph.
14. **A new song.** $t$ weeks after its release, a song is played $N(t) = 100t e^{-0.25t}$ thousand times per week. When is it most popular? When does the number fall fastest?
15. **Learning.** After $t$ weeks, a new worker can make $W(t) = 50 - 40e^{-0.2t}$ items per hour. Find $W(0)$ and the horizontal asymptote. Is the graph concave up or concave down? Explain it.
16. **Pollution.** To remove $x$ percent of the pollution from a lake costs $C(x) = \dfrac{12x}{100 - x}$ million dollars, for $0 \le x < 100$. Find $C(50)$, $C(90)$ and the vertical asymptote. What does it mean?

### Conceptual Understanding

17. Why must a number that is not in the domain also be in the sign table?
18. Describe in words a graph with $f(2) = 5$, $f'(2) = 0$ and $f''(2) = -3$ near $x = 2$.
19. A reporter writes: "Inflation fell from 8.5% to 2.9%, so things are cheaper now." What is wrong?

### Explore with tables and graphs

20. **Table.** Use the table to sketch a possible graph with $f(1) = 6$, $f(3) = 4$ and $f(5) = 2$.

    | Interval | $x < 1$ | $1 < x < 3$ | $3 < x < 5$ | $x > 5$ |
    |---|---|---|---|---|
    | Sign of $f'$ | $+$ | $-$ | $-$ | $+$ |
    | Sign of $f''$ | $-$ | $-$ | $+$ | $+$ |

21. **Graph.** Read the graph. Give the asymptotes, the intervals where the function rises, and the local minimum.

    ![Graph with a vertical dashed line at x = 0. The left branch rises to a top at (-2, -4) and falls. The right branch falls to a bottom at (2, 4) and rises](figures/fig_12_14_read.png)

    *Figure 12.14. The graph for Exercise 21.*

22. **Real data.** Use the model of Example 12.6.6. Find $I'(1)$ and $I'(2)$, and explain the signs. ($e^{-1.73} \approx 0.1773$ and $e^{-3.46} \approx 0.0314$)
23. **Draw.** Sketch a graph with the vertical asymptote $x = 2$ and the horizontal asymptote $y = 1$ that is falling on both sides of $x = 2$.

### Challenge

24. The graph of $f(x) = x^3 + ax^2 + bx$ has the inflection point $(1, 2)$. Find $a$ and $b$.
25. Show that $f(x) = x^3 + cx$ has no turning points if $c > 0$, and two turning points if $c < 0$.

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** It rises, but more and more slowly.

**2.** Vertical: $x = 7$. Horizontal: $y = 4$.

**3.** False. A horizontal asymptote describes only what happens far away. For example, $f(x) = x e^{-x}$ crosses $y = 0$ at the origin.
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** Intercepts: $(0, 5)$, $(1, 0)$ and $(5, 0)$. $f'(x) = 2x - 6$: minimum $(3, -4)$. $f''(x) = 2$: concave up everywhere, no inflection point.

**5.** $x(x^2 - 3) = 0$: $x = 0$ and $x = \pm\sqrt3 \approx \pm 1.73$. $f'(x) = 3(x - 1)(x + 1)$: maximum $(-1, 2)$, minimum $(1, -2)$. $f''(x) = 6x$: inflection point $(0, 0)$.

**6.** Intercept $(0, 0)$ only. $f'(x) = 3(x - 2)^2$ is never negative: no extrema. $f''(x) = 6x - 12$: inflection point $(2, 8)$ with a horizontal tangent.

**7.** $x^2(x^2 - 2) = 0$: $x = 0$ and $x = \pm\sqrt2 \approx \pm 1.41$. $f'(x) = 4x(x - 1)(x + 1)$: maximum $(0, 0)$, minima $(-1, -1)$ and $(1, -1)$. $f''(x) = 12x^2 - 4$: inflection points at $x = \pm\dfrac{1}{\sqrt3} \approx \pm 0.58$, with height $-\dfrac59$.

**8.** Intercept $(0, 0)$. Asymptotes $x = -1$ and $y = 1$. $f'(x) = \dfrac{1}{(x + 1)^2} > 0$: always rising. $f''(x) = -\dfrac{2}{(x + 1)^3}$: concave up for $x < -1$, concave down for $x > -1$. No inflection point.

**9.** Intercept $(0, 0)$. Asymptote $y = 0$ on the right. $f'(x) = (1 - x)e^{-x}$: maximum $(1, e^{-1})$, about $(1, 0.37)$. $f''(x) = (x - 2)e^{-x}$: inflection point $(2, 2e^{-2})$, about $(2, 0.27)$.

**10.** Vertical: $x = -4$. Horizontal: $y = \dfrac62 = 3$.

**11.** Vertical: $x = -3$ and $x = 3$. Horizontal: $y = 0$.

**12.** Horizontal: $y = 3$ on the right. No vertical asymptote.
```

```{admonition} Solutions to Applications (13 to 16)
:class: dropdown
**13.** $\bar C'(x) = 0.2 - \dfrac{80}{x^2} = 0$ at $x = 20$. Lowest point: $\bar C(20) = 4 + 4 + 4 = 12$ dollars per bag. Vertical asymptote $x = 0$, oblique asymptote $y = 0.2x + 4$. Always concave up.

**14.** $N'(t) = 100e^{-0.25t}(1 - 0.25t) = 0$ at $t = 4$ weeks: the maximum, about 147 thousand times per week. $N''(t) = 100e^{-0.25t}(0.0625t - 0.5) = 0$ at $t = 8$. After 8 weeks the number falls fastest.

**15.** $W(0) = 10$ items per hour. The asymptote is $y = 50$. $W''(t) = -1.6e^{-0.2t} < 0$: concave down. The worker gets better, but more and more slowly, and comes close to 50 items per hour.

**16.** $C(50) = 12$ and $C(90) = 108$ million dollars. The vertical asymptote is $x = 100$. Each additional percent costs more, and it is impossible to pay for removing all of the pollution.
```

```{admonition} Solutions to Conceptual Understanding (17 to 19)
:class: dropdown
**17.** The signs of $f'$ and $f''$ can change there. For $\dfrac{2x}{x - 1}$, the concavity changes at $x = 1$.

**18.** At $(2, 5)$ the graph is flat and concave down. It is a local maximum of 5.

**19.** Inflation is the rate of change of prices. It is still positive, so prices are still rising, only more slowly. Things are more expensive than before.
```

```{admonition} Solutions to Explore with tables and graphs (20 to 23)
:class: dropdown
**20.** The graph rises to a local maximum at $(1, 6)$, falls through the inflection point $(3, 4)$ to a local minimum at $(5, 2)$, and rises again.

**21.** Vertical asymptote $x = 0$. There is also an oblique asymptote, $y = x$. The function rises for $x < -2$ and for $x > 2$. The local minimum is $(2, 4)$.

**22.** $I'(1) = 35.9(0.1773)(0.27) \approx 1.72$: after one year, inflation was rising by about 1.7 percentage points per year. $I'(2) = 35.9(2)(0.0314)(-1.46) \approx -3.29$: after two years it was falling by about 3.3 percentage points per year.

**23.** Answers vary. One example is $y = 1 + \dfrac{1}{x - 2}$.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** $f''(x) = 6x + 2a = 0$ at $x = 1$ gives $a = -3$. Then $f(1) = 1 - 3 + b = 2$ gives $b = 4$.

**25.** $f'(x) = 3x^2 + c$. If $c > 0$, it is always positive, and the graph never turns. If $c < 0$, it is 0 at $x = \pm\sqrt{-\dfrac{c}{3}}$, and the sign changes at both numbers.
```

## 12.6.12 Summary

A good sketch shows the **intercepts**, the **asymptotes**, the **turning points** and the **inflection points**. Vertical asymptotes come from a bottom that is 0. Horizontal asymptotes come from limits far to the right and left. Put the important numbers of $f'$ and $f''$ into **one table**: the sign of $f'$ gives rising or falling, and the sign of $f''$ gives the bend. Then plot the points and connect them with the shapes.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for a friend who says: *"Inflation is falling, so why is my shopping not getting cheaper?"* Use the words **rate**, **positive** and **rising more slowly**.
```

**Looking ahead.** This is the end of Chapter 12. Until now you started with a function and found its rate. In Section 13.1 you will go the other way: you know the rate, and you look for the function.

*Parallel reading:* E-text, Section 12.6 (Curve Sketching).
