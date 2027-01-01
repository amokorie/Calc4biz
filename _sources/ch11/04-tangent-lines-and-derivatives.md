# 11.4 Tangent Lines and Derivatives

In January 2022 a gallon of regular gasoline cost \$3.32 on average in the United States. In June it cost \$4.93. In December it was back to \$3.21.

A driver sees one number on the pump. But a delivery company that buys fuel every week wants to know more: *Is the price rising or falling right now? How fast? When will it turn around?* The **derivative** answers questions like these at every moment.

<!-- photo -->
```{figure} figures/photos/gas-pump.jpg
:alt: The display of a gasoline pump. It shows a sale of 28.35 dollars and 14.180 gallons

A gasoline pump in Maryland. Photo: [Ck1media](https://commons.wikimedia.org/wiki/File:Gas_prices_at_pump.JPG), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
```
<!-- /photo -->

**Contents**

- 11.4.1 From secant lines to the tangent line
- 11.4.2 The equation of a tangent line
- 11.4.3 The derivative as a function
- 11.4.4 What the derivative says about a graph
- 11.4.5 Where a derivative does not exist
- 11.4.6 Estimate with a tangent line
- 11.4.7 Step-by-step calculations
- 11.4.8 Use Python
- 11.4.9 Explore real data: the price of gasoline
- 11.4.10 Exercises
- 11.4.11 Summary

```{admonition} Objectives for this section
**You will understand:**

- that the slope of the tangent line is the limit of slopes of secant lines;
- that the derivative is a new function, which gives a slope at each point;
- why a corner, a jump or a vertical tangent has no derivative.

**You will be able to:**

- find the slope and the equation of a tangent line;
- find a derivative with the definition;
- read the sign of a derivative from a graph;
- use a tangent line to estimate a value;
- explain a derivative with units.
```

## 11.4.1 From secant lines to the tangent line

In Section 11.3 we let the second point of a secant line move toward the first. The secant lines turned toward one line. That line has a name.

```{admonition} Definition 11.4.1 (Tangent line)
The **tangent line** to the graph of $f$ at the point $(a, f(a))$ is the line through this point with slope

$$m = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h},$$

if this limit exists. We also call $m$ the **slope of the graph** at that point.
```

You know this limit already. It is the instantaneous rate of change. So one number has three names:

| In a graph | In an application | In calculus |
|---|---|---|
| slope of the tangent line at $a$ | instantaneous rate of change at $a$ | derivative of $f$ at $a$, written $f'(a)$ |

We read $f'(a)$ as "f prime of a."

**Example 11.4.1.** Find the slope of the graph of $f(x) = x^2$ at $x = 1$.

*Solution.* Use the four steps of Section 11.3.

$$\lim_{h \to 0} \frac{(1 + h)^2 - 1}{h} = \lim_{h \to 0} \frac{2h + h^2}{h} = \lim_{h \to 0} \frac{\enclose{box}{h}\,(2 + h)}{\enclose{box}{h}} = \lim_{h \to 0} (2 + h) = 2.$$

So $f'(1) = 2$. Near $x = 1$, the graph rises 2 units for each unit to the right.

## 11.4.2 The equation of a tangent line

To write the equation of a line you need a point and a slope.

```{admonition} Rule 11.4.2 (Equation of the tangent line)
The tangent line to the graph of $f$ at $x = a$ is

$$y = f(a) + f'(a)(x - a).$$
```

This is the point-slope form $y - y_1 = m(x - x_1)$ with the point $(a, f(a))$ and the slope $f'(a)$.

**Example 11.4.2.** Find the equation of the tangent line to $f(x) = x^2$ at $x = 1$.

*Solution.* The point is $(1, f(1)) = (1, 1)$, and the slope is $f'(1) = 2$. So

$$y = 1 + 2(x - 1) = 2x - 1.$$

![The parabola y = x squared with its tangent line y = 2x minus 1, which touches it at the point (1, 1)](figures/fig_11_12_tangent.png)

*Figure 11.12. The graph of $y = x^2$ and its tangent line at $(1, 1)$.*

<!-- live -->
**Interactive figure for Section 11.4: From a secant line to the tangent line.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/11-4.html" title="Interactive figure: From a secant line to the tangent line" loading="lazy"></iframe>

<a href="../_static/interactive/11-4.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** Choose Function 1 and set $x = 1$. Move $h$ from 2 to 0.01. Which slope do the secant lines approach?

```{admonition} Answer
:class: dropdown
The slopes are 4, 3, 2.5, 2.1 and 2.01. They approach 2, the slope of the tangent line.
```
<!-- /live -->

```{admonition} Common Mistakes
:class: warning
**Using the slope as the height.** The point on the graph is $(a, f(a))$. Its height is $f(a)$, not $f'(a)$.

**Leaving $x$ in the slope.** The slope of one tangent line is one *number*. Put $x = a$ into the derivative before you write the line.
```

**Quick Check 1.** For a function $g$, $g(3) = 5$ and $g'(3) = -2$. Write the equation of the tangent line at $x = 3$.

```{admonition} Answer to Quick Check 1
:class: dropdown
$y = 5 + (-2)(x - 3) = -2x + 11$.
```

## 11.4.3 The derivative as a function

We could repeat the four steps at $x = 1$, at $x = 2$, at $x = 5$ and so on. It is better to do the work once, with $x$ in place of the number.

```{admonition} Definition 11.4.3 (Derivative)
The **derivative** of $f$ is the function

$$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}.$$

Its domain is all $x$ for which this limit exists. If $f'(a)$ exists, then $f$ is **differentiable** at $a$. To find a derivative is to **differentiate**.
```

There are several ways to write a derivative. All of these mean the same for $y = f(x)$:

$$f'(x), \qquad y', \qquad \frac{dy}{dx}, \qquad \frac{d}{dx}\,f(x).$$

The notation $\displaystyle \frac{dy}{dx}$ reminds us of "change in $y$ over change in $x$." It also shows the units: units of $y$ per unit of $x$. It is one symbol, and not a fraction.

**Example 11.4.3.** Find the derivative of $f(x) = x^2$. Then find the slopes at $x = -1$, $0$, $1$ and $3$.

*Solution.* In the limit, $x$ stays fixed and only $h$ moves.

1. $f(x + h) = (x + h)^2 = x^2 + 2xh + h^2$
2. $f(x + h) - f(x) = 2xh + h^2$
3. $\dfrac{2xh + h^2}{h} = \dfrac{\enclose{box}{h}\,(2x + h)}{\enclose{box}{h}} = 2x + h$
4. $\displaystyle\lim_{h \to 0} (2x + h) = 2x$

So $f'(x) = 2x$. One formula gives all the slopes:

| $x$ | $-1$ | 0 | 1 | 3 |
|---|---|---|---|---|
| Slope $f'(x) = 2x$ | $-2$ | 0 | 2 | 6 |

**Example 11.4.4.** Find $f'(x)$ for $f(x) = 3x^2 - 5x + 4$.

*Solution.*

$$\begin{aligned} f(x + h) &= 3(x^2 + 2xh + h^2) - 5(x + h) + 4 \\ &= 3x^2 + 6xh + 3h^2 - 5x - 5h + 4. \end{aligned}$$

Subtract $f(x) = 3x^2 - 5x + 4$. The terms without $h$ disappear:

$$f(x + h) - f(x) = 6xh + 3h^2 - 5h.$$

Divide by $h$ and take the limit:

$$f'(x) = \lim_{h \to 0} \frac{\enclose{box}{h}\,(6x + 3h - 5)}{\enclose{box}{h}} = \lim_{h \to 0} (6x + 3h - 5) = 6x - 5.$$

```{admonition} Common Mistakes
:class: warning
**Dropping the parentheses.** Subtract *all* of $f(x)$: $-(3x^2 - 5x + 4) = -3x^2 + 5x - 4$.

**A check.** After step 2, every term must have a factor $h$. If one does not, look for a sign error.
```

**Quick Check 2.** Find the derivative of $f(x) = 7x + 2$ with the definition. Why is the answer no surprise?

```{admonition} Answer to Quick Check 2
:class: dropdown
$f(x + h) - f(x) = 7x + 7h + 2 - 7x - 2 = 7h$, and $\displaystyle \frac{7h}{h} = 7$. So $f'(x) = 7$. The graph is a line with slope 7, and its slope is the same everywhere.
```

## 11.4.4 What the derivative says about a graph

| Sign of $f'(a)$ | Tangent line at $a$ | Graph near $a$ |
|---|---|---|
| $f'(a) > 0$ | rises to the right | rising |
| $f'(a) < 0$ | falls to the right | falling |
| $f'(a) = 0$ | horizontal | flat at that point |

**Example 11.4.5 (Read slopes from a graph).** Figure 11.13 shows a function $f$ with three tangent lines. Find $f'(1)$, $f'(3)$ and $f'(5)$.

![A curve that opens downward with its top at (3, 5). The tangent line at x = 1 rises, the one at x = 3 is horizontal, and the one at x = 5 falls](figures/fig_11_13_signs.png)

*Figure 11.13. The sign of the slope changes at the top.*

*Solution.* Choose two easy points on each tangent line.

- At $x = 1$ the line goes through $(1, 3)$ and $(2, 5)$: $f'(1) = \dfrac{5 - 3}{2 - 1} = 2$.
- At $x = 3$ the line is horizontal: $f'(3) = 0$.
- At $x = 5$ the line goes through $(4, 5)$ and $(5, 3)$: $f'(5) = \dfrac{3 - 5}{5 - 4} = -2$.

Do not confuse $f(3) = 5$, the *height* at $x = 3$, with $f'(3) = 0$, the *slope* at $x = 3$.

## 11.4.5 Where a derivative does not exist

A derivative is a limit, and a limit can fail to exist.

![Three graphs. The first has a corner at x = 2, the second has a jump at x = 2, and the third has a vertical tangent line at x = 2](figures/fig_11_14_fail.png)

*Figure 11.14. Three functions with no derivative at $x = 2$.*

| At $x = a$ the graph has | Why the slope fails |
|---|---|
| a **corner** | the slopes from the left and from the right are different |
| a **jump** or a **hole** | there is no connected graph for a line to touch |
| a **vertical tangent** | the slopes of the secant lines grow without bound |

**Example 11.4.6 (A corner).** In Section 11.2, a worker earned \$20 per hour up to 40 hours, and \$30 per hour after that. Does the weekly pay $W$ have a derivative at $h = 40$?

*Solution.* On the left, the pay rises by \$20 per hour. On the right, it rises by \$30 per hour. The one-sided limits of the average rates are 20 and 30. They are different, so $W'(40)$ does not exist. The graph of $W$ is connected, but it has a corner. Section 11.9 looks at this more closely.

## 11.4.6 Estimate with a tangent line

Near the point of contact, the tangent line and the graph are almost the same. So the line gives quick estimates.

```{admonition} Rule 11.4.4 (Estimate with the derivative)
For a small change $h$,

$$f(a + h) \approx f(a) + f'(a) \cdot h.$$
```

**Example 11.4.7 (A cost from one rate).** A company makes 200 desks per month at a total cost of \$24,000. At this level the marginal cost is $C'(200) = 75$ dollars per desk. (These numbers are made up.) Estimate the cost of 204 desks.

*Solution.* Here $a = 200$ and $h = 4$:

$$C(204) \approx C(200) + C'(200) \cdot 4 = 24{,}000 + 75(4) = 24{,}300 \text{ dollars.}$$

We did not need a formula for $C$. The value and the rate at one point were enough.

**Quick Check 3.** A town has $P(5) = 18{,}000$ people, and $P'(5) = -120$ people per year. Estimate the number of people half a year later.

```{admonition} Answer to Quick Check 3
:class: dropdown
$P(5.5) \approx 18{,}000 + (-120)(0.5) = 17{,}940$ people.
```

## 11.4.7 Step-by-step calculations

**Step-by-step 1 (A tangent line).** Find the tangent line to $f(x) = x^2 - 3x$ at $x = 4$.

| Step | Work |
|---|---|
| 1. Find the point. | $f(4) = 16 - 12 = 4$, so the point is $(4, 4)$ |
| 2. Expand $f(4 + h)$. | $16 + 8h + h^2 - 12 - 3h = 4 + 5h + h^2$ |
| 3. Subtract $f(4)$. | $5h + h^2$ |
| 4. Divide by $h$. | $\dfrac{\enclose{box}{h}\,(5 + h)}{\enclose{box}{h}} = 5 + h$ |
| 5. Let $h \to 0$. | $f'(4) = 5$ |
| 6. Write the line. | $y = 4 + 5(x - 4)$ |
| **Tangent line** | $y = 5x - 16$ |

**Step-by-step 2 (A derivative with a cube).** Find $f'(x)$ for $f(x) = x^3$.

| Step | Work |
|---|---|
| 1. Expand $(x + h)^3$. | $x^3 + 3x^2h + 3xh^2 + h^3$ |
| 2. Subtract $x^3$. | $3x^2h + 3xh^2 + h^3$ |
| 3. Factor and cancel $h$. | $\dfrac{\enclose{box}{h}\,(3x^2 + 3xh + h^2)}{\enclose{box}{h}} = 3x^2 + 3xh + h^2$ |
| 4. Let $h \to 0$. | $3x^2 + 0 + 0$ |
| **Derivative** | $f'(x) = 3x^2$ |

**Step-by-step 3 (A fraction).** Find $f'(x)$ for $f(x) = \dfrac1x$.

| Step | Work |
|---|---|
| 1. Write the difference. | $\dfrac{1}{x + h} - \dfrac1x$ |
| 2. Use one denominator. | $\dfrac{x - (x + h)}{x(x + h)} = \dfrac{-h}{x(x + h)}$ |
| 3. Divide by $h$. | $\dfrac{-\enclose{box}{h}}{\enclose{box}{h}\,x(x + h)} = \dfrac{-1}{x(x + h)}$ |
| 4. Let $h \to 0$. | $\dfrac{-1}{x \cdot x}$ |
| **Derivative** | $f'(x) = -\dfrac{1}{x^2}$ |

**Step-by-step 4 (A square root).** Find $f'(x)$ for $f(x) = \sqrt x$.

| Step | Work |
|---|---|
| 1. Write the difference quotient. | $\dfrac{\sqrt{x + h} - \sqrt x}{h}$ |
| 2. Multiply by $\sqrt{x + h} + \sqrt x$, top and bottom. | $\dfrac{(x + h) - x}{h(\sqrt{x + h} + \sqrt x)}$ |
| 3. Simplify and cancel $h$. | $\dfrac{\enclose{box}{h}}{\enclose{box}{h}\,(\sqrt{x + h} + \sqrt x)} = \dfrac{1}{\sqrt{x + h} + \sqrt x}$ |
| 4. Let $h \to 0$. | $\dfrac{1}{\sqrt x + \sqrt x}$ |
| **Derivative** | $f'(x) = \dfrac{1}{2\sqrt x}$, for $x > 0$ |

### Check a derivative with the TI-84

The calculator can estimate the derivative *at one point*. Check Step-by-step 1.

1. Press <kbd>math</kbd> and then <kbd>8</kbd> for `nDeriv(`.
2. Fill in the template so that it reads $\displaystyle \frac{d}{dX}(X^2 - 3X)\big|_{X = 4}$. On an older model, type `nDeriv(X²-3X,X,4)`.
3. Press <kbd>enter</kbd>. The result is 5.

To see the tangent line, graph the function in `Y1`, press <kbd>2nd</kbd> <kbd>prgm</kbd> (**DRAW**), choose **5:Tangent(**, type `4` and press <kbd>enter</kbd>.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| A value such as `5.000001` | `nDeriv(` uses a small $h$, not a limit | Round, and compare with your algebra |
| A number for $\lvert x \rvert$ at $x = 0$ | `nDeriv(` uses one point on each side, and it does not see the corner | Look at the graph. The derivative does not exist there |
| `ERROR: ARGUMENT` | One of the three inputs is missing | Give the function, the variable and the number |
| No tangent line on the screen | The point is outside the window | Change <kbd>window</kbd> so that you can see $x = 4$ and $y = 4$ |
```

## 11.4.8 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_11.4_Python.ipynb <notebooks/Section_11.4_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (The derivative from its definition).** This block finds five derivatives of this section with the limit.

```python
from sympy import symbols, limit, simplify, sqrt

x, h = symbols("x h", positive=True)

functions = [x**2, 3*x**2 - 5*x + 4, x**3, 1/x, sqrt(x)]      # CHANGE the functions here

for f in functions:
    quotient = simplify((f.subs(x, x + h) - f) / h)
    print("f(x) =", f, "   f'(x) =", limit(quotient, h, 0))
```

*Result:*

```text
f(x) = x**2    f'(x) = 2*x
f(x) = 3*x**2 - 5*x + 4    f'(x) = 6*x - 5
f(x) = x**3    f'(x) = 3*x**2
f(x) = 1/x    f'(x) = -1/x**2
f(x) = sqrt(x)    f'(x) = 1/(2*sqrt(x))
```

*Read it:* the lines agree with Examples 11.4.3 and 11.4.4 and with Step-by-step 2 to 4. The word `positive=True` tells Python that $x > 0$, so that $\sqrt x$ makes sense.

**Python Example 2 (Draw a tangent line).** This block finds the tangent line of Step-by-step 1 and draws it.

```python
import numpy as np
import matplotlib.pyplot as plt
from sympy import symbols, diff, expand, lambdify

x = symbols("x")
f = x**2 - 3*x                           # CHANGE the function here
a = 4                                    # CHANGE the point of contact

slope = diff(f, x).subs(x, a)            # diff finds the derivative
line = expand(f.subs(x, a) + slope * (x - a))
print("Slope at x =", a, "is", slope)
print("Tangent line: y =", line)

s = np.linspace(a - 4, a + 3, 200)
plt.plot(s, lambdify(x, f)(s), color="navy", label="f")
plt.plot(s, lambdify(x, line)(s), color="firebrick", label="tangent line")
plt.plot(a, f.subs(x, a), "o", color="black")
plt.xlabel("x")
plt.ylabel("y")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
```

*Result:*

```text
Slope at x = 4 is 5
Tangent line: y = 5*x - 16
```

![Python graph of a parabola with a tangent line that touches it at the point (4, 4)](figures/python/py_11_4_2.png)

*Read it:* the line touches the curve at $(4, 4)$. The command `diff` gives the derivative in one step. In Section 11.5 you will learn rules that do the same.

**Python Example 3 (Look closer).** Near the point of contact, the curve looks like its tangent line. This block compares them.

```python
import pandas as pd

def f(x):
    return x**2 - 3 * x                  # CHANGE the function here

def line(x):
    return 5 * x - 16                    # CHANGE its tangent line

a = 4                                    # CHANGE the point of contact

steps = [1, 0.5, 0.1, 0.01]
table = pd.DataFrame({
    "x":          [a + h for h in steps],
    "curve":      [f(a + h) for h in steps],
    "line":       [line(a + h) for h in steps],
    "difference": [f(a + h) - line(a + h) for h in steps],
})
print(table.round(4).to_string(index=False))
```

*Result:*

```text
   x   curve  line  difference
5.00 10.0000  9.00      1.0000
4.50  6.7500  6.50      0.2500
4.10  4.5100  4.50      0.0100
4.01  4.0501  4.05      0.0001
```

*Read it:* when the distance from $x = 4$ becomes 10 times smaller, the difference becomes 100 times smaller. That is why tangent lines give good estimates.

**Try it.** In Python Example 2, change `a` to 1.5. What is the slope? What does the tangent line look like?

```{admonition} Answer to Try it
:class: dropdown
The slope is 0, and the line is $y = -2.25$. It is horizontal, because $x = 1.5$ is at the bottom of the parabola.
```

## 11.4.9 Explore real data: the price of gasoline

The table shows the average U.S. price of a gallon of regular gasoline in 2022. Let $t$ be the number of months after January 2022.

| Month | Jan | Mar | May | Jun | Jul | Sep | Dec |
|---|---|---|---|---|---|---|---|
| $t$ | 0 | 2 | 4 | 5 | 6 | 8 | 11 |
| Price (dollars) | 3.32 | 4.22 | 4.44 | 4.93 | 4.56 | 3.70 | 3.21 |

**Example 11.4.8 (A rate that changes sign).** A computer fitted this model to all 12 months:

$$G(t) = -0.04t^2 + 0.42t + 3.34 \quad \text{dollars per gallon.}$$

Find $G'(t)$ with the definition. Then find and explain $G'(2)$ and $G'(8)$. When is $G'(t) = 0$?

*Solution.* First expand $G(t + h)$ and subtract $G(t)$:

$$G(t + h) - G(t) = -0.04(2th + h^2) + 0.42h.$$

Divide by $h$ and let $h \to 0$:

$$G'(t) = \lim_{h \to 0} (-0.08t - 0.04h + 0.42) = -0.08t + 0.42.$$

- $G'(2) = -0.16 + 0.42 = 0.26$. In March 2022 the price was *rising* by about 26 cents per month.
- $G'(8) = -0.64 + 0.42 = -0.22$. In September it was *falling* by about 22 cents per month.
- $-0.08t + 0.42 = 0$ gives $t = 5.25$. The model turns around in June, and the highest monthly price in the data was also in June.

**What the model does and does not say.** The model is a smooth curve, and real prices jump. In June the real price was \$4.93, but $G(5) = 4.44$ dollars. A model is useful for the general direction, not for the exact price in one month.

**Python Example 4 (Fit the model and its derivative).** This block fits the parabola and draws the price and the rate, one above the other.

```python
import numpy as np
import matplotlib.pyplot as plt

# Average price of regular gasoline, U.S., dollars per gallon, each month of 2022 (GASREGM, FRED)
price = [3.315, 3.517, 4.222, 4.109, 4.444, 4.929, 4.559, 3.975, 3.700, 3.815, 3.685, 3.210]
t = np.arange(12)                        # 0 = January, 11 = December

a, b, c = np.polyfit(t, price, 2)        # the best parabola a t^2 + b t + c
print(f"G(t)  = {a:.2f} t^2 + {b:.2f} t + {c:.2f}")
print(f"G'(t) = {2*a:.2f} t + {b:.2f}")

for month in [2, 8]:                     # CHANGE the months
    print(f"t = {month}: the rate is {2*a*month + b:.2f} dollars per month")

s = np.linspace(0, 11, 200)
fig, (top, bottom) = plt.subplots(2, 1, figsize=(8, 6), sharex=True)
top.plot(t, price, "o", color="navy")
top.plot(s, a*s**2 + b*s + c, color="firebrick")
top.set_ylabel("price ($)")
bottom.plot(s, 2*a*s + b, color="green")
bottom.axhline(0, color="black", linewidth=1)
bottom.set_ylabel("rate ($ per month)")
bottom.set_xlabel("t (months after January 2022)")
plt.show()
```

*Result:*

```text
G(t)  = -0.04 t^2 + 0.42 t + 3.34
G'(t) = -0.08 t + 0.42
t = 2: the rate is 0.26 dollars per month
t = 8: the rate is -0.22 dollars per month
```

![Two Python graphs. The top one shows gasoline prices with a parabola. The bottom one shows the rate as a falling line that crosses zero near t = 5](figures/python/py_11_4_4.png)

*Read it:* where the green line is above 0, the red curve rises. Where it is below 0, the red curve falls. It crosses 0 at the top of the red curve.

*Data source:* U.S. Energy Information Administration, US Regular All Formulations Gas Price (GASREGM), monthly, from [FRED, Federal Reserve Bank of St. Louis](https://fred.stlouisfed.org/series/GASREGM), accessed December 28, 2026. The table is rounded to cents. The model is our own.

## 11.4.10 Exercises

### Quick Check

1. What is the slope of the tangent line at $x = 2$ if $f(2) = 7$ and $f'(2) = -3$?
2. True or false: if $f'(4) = 0$, then $f(4) = 0$.
3. The cost $C(x)$ is in dollars and $x$ is in tons. What are the units of $\dfrac{dC}{dx}$?

### Basic Practice

Use the definition to find the derivative.

4. $f(x) = 4x - 9$
5. $f(x) = x^2 + 6x$
6. $f(x) = 5 - 2x^2$
7. $f(x) = 2x^2 - 3x + 1$
8. $f(x) = \dfrac3x$

Find the equation of the tangent line.

9. $f(x) = x^2$ at $x = 3$
10. $f(x) = x^2 + 6x$ at $x = -1$
11. $f(x) = \dfrac1x$ at $x = 2$
12. $f(x) = \sqrt x$ at $x = 9$

### Applications

*The situations and numbers in Exercises 13 to 16 are made up.*

13. **Marginal revenue.** The revenue from $x$ lamps is $R(x) = 80x - 0.2x^2$ dollars. Find $R'(x)$ with the definition. Then find and explain $R'(50)$.
14. **Estimate a cost.** For a bakery, $C(300) = 1450$ dollars and $C'(300) = 3.20$ dollars per loaf. Estimate $C(305)$.
15. **A cooling cup.** The temperature of a cup of tea after $t$ minutes is $T(t)$, in degrees Fahrenheit. Explain $T(10) = 140$ and $T'(10) = -2.5$ in one sentence each. Estimate the temperature at 12 minutes.
16. **Downloads.** After $t$ days, an app has $D(t) = 3t^2 + 40t$ downloads. Find $D'(t)$ with the definition. How many downloads per day are there at $t = 10$?

### Conceptual Understanding

17. Explain the difference between $f(5)$ and $f'(5)$, for a function $f$ that gives the price of a stock after $x$ days.
18. A classmate wrote the tangent line to $y = x^2$ at $x = 3$ as $y = 9 + 2x(x - 3)$. What is wrong?
19. The graph of $f(x) = \lvert x \rvert$ has a corner at $x = 0$. Find the slope on each side, and explain why $f'(0)$ does not exist.

### Explore with tables and graphs

20. **Graph.** Use Figure 11.13. Where is $f'(x)$ positive? Where is it negative? Is $f'(2)$ larger or smaller than $f'(1)$?
21. **Table.** Use Python or a calculator to find $\dfrac{\sqrt{4 + h} - 2}{h}$ for $h = 0.1$, $0.01$ and $0.001$, to four decimal places. Compare with $f'(4)$ from Step-by-step 4.
22. **Real data.** Use the model $G$ of Example 11.4.8. Find $G'(0)$ and $G'(10)$, and explain them.
23. **Draw.** Sketch the graph of a function with $f(2) = 1$, $f'(2) = 0$, $f'(x) < 0$ for $x < 2$, and $f'(x) > 0$ for $x > 2$.

### Challenge

24. At which point does the graph of $f(x) = x^2 - 6x + 10$ have a horizontal tangent line? Use the definition to find $f'(x)$ first.
25. The tangent line to $y = x^2$ at $x = a$ goes through the point $(0, -9)$. Find the two possible values of $a$.

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** The slope is $f'(2) = -3$.

**2.** False. $f'(4) = 0$ says that the tangent line is horizontal. The height $f(4)$ can be any number.

**3.** Dollars per ton.
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** $\displaystyle \frac{4h}{h} = 4$, so $f'(x) = 4$.

**5.** $\displaystyle \frac{2xh + h^2 + 6h}{h} = 2x + h + 6$, so $f'(x) = 2x + 6$.

**6.** $\displaystyle \frac{-4xh - 2h^2}{h} = -4x - 2h$, so $f'(x) = -4x$.

**7.** $\displaystyle \frac{4xh + 2h^2 - 3h}{h} = 4x + 2h - 3$, so $f'(x) = 4x - 3$.

**8.** $\displaystyle \dfrac{\frac{3}{x + h} - \frac3x}{h} = \dfrac{-3}{x(x + h)}$, so $f'(x) = -\dfrac{3}{x^2}$.

**9.** $f(3) = 9$ and $f'(3) = 6$: $y = 9 + 6(x - 3) = 6x - 9$.

**10.** $f(-1) = -5$ and $f'(-1) = 4$: $y = -5 + 4(x + 1) = 4x - 1$.

**11.** $\displaystyle f(2) = \frac12$ and $\displaystyle f'(2) = -\frac14$: $\displaystyle y = \frac12 - \frac14(x - 2) = -\frac14 x + 1$.

**12.** $f(9) = 3$ and $\displaystyle f'(9) = \frac16$: $\displaystyle y = 3 + \frac16(x - 9) = \frac16 x + \frac32$.
```

```{admonition} Solutions to Applications (13 to 16)
:class: dropdown
**13.** $\displaystyle \frac{80h - 0.4xh - 0.2h^2}{h} = 80 - 0.4x - 0.2h$, so $R'(x) = 80 - 0.4x$. $R'(50) = 60$ dollars per lamp. At 50 lamps, one more lamp adds about \$60 to the revenue.

**14.** $C(305) \approx 1450 + 3.20(5) = 1466$ dollars.

**15.** After 10 minutes the tea is at 140 degrees. At that moment it is cooling by 2.5 degrees per minute. $T(12) \approx 140 - 2.5(2) = 135$ degrees.

**16.** $\displaystyle \frac{6th + 3h^2 + 40h}{h} = 6t + 3h + 40$, so $D'(t) = 6t + 40$. At $t = 10$: 100 downloads per day.
```

```{admonition} Solutions to Conceptual Understanding (17 to 19)
:class: dropdown
**17.** $f(5)$ is the price after 5 days, in dollars. $f'(5)$ is how fast the price is changing at that moment, in dollars per day.

**18.** The slope must be a number. At $x = 3$ it is $2(3) = 6$, so the line is $y = 9 + 6(x - 3)$.

**19.** On the left the slope is $-1$, and on the right it is 1. The one-sided limits are different, so the limit does not exist.
```

```{admonition} Solutions to Explore with tables and graphs (20 to 23)
:class: dropdown
**20.** Positive for $x < 3$ and negative for $x > 3$. $f'(2)$ is smaller than $f'(1)$, because the graph becomes flatter near the top.

**21.** The values are 0.2485, 0.2498 and 0.2500. $\displaystyle f'(4) = \frac{1}{2\sqrt4} = 0.25$.

**22.** $G'(0) = 0.42$: in January the price was rising by about 42 cents per month. $G'(10) = -0.38$: in November it was falling by about 38 cents per month.

**23.** Answers vary. The graph falls to the point $(2, 1)$, is flat there, and then rises.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** $f'(x) = 2x - 6$. It is 0 at $x = 3$, and $f(3) = 9 - 18 + 10 = 1$. The point is $(3, 1)$.

**25.** The tangent line is $y = a^2 + 2a(x - a) = 2ax - a^2$. At $x = 0$ it has height $-a^2$. Set $-a^2 = -9$, so $a = 3$ or $a = -3$.
```

## 11.4.11 Summary

The **tangent line** at a point is the limit of secant lines. Its slope is the **derivative** $f'(a)$, which is also the instantaneous rate of change. With $x$ in place of $a$, the derivative $\displaystyle f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$ is a new function that gives the slope at every point. We also write it as $\displaystyle \frac{dy}{dx}$. A positive derivative means a rising graph, a negative one means a falling graph, and zero means a horizontal tangent line. There is no derivative at a corner, a jump, a hole or a vertical tangent. The tangent line $y = f(a) + f'(a)(x - a)$ also gives good estimates near $a$.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for the owner of a delivery company: *The price of fuel is high, but its derivative is negative. Is that good news?* Use the words **price**, **rate** and **per month**.
```

**Looking ahead.** The definition works, but it is slow. Section 11.5 gives short rules for the same derivatives.

*Parallel reading:* E-text, Section 11.4 (Tangent Lines and Derivatives).
