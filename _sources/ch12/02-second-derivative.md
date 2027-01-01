# 12.2 The Second Derivative

In 1990, there were about 2 mobile phone subscriptions for every 100 people in the United States. Ten years later there were 39, and in 2010 there were 92. The number went up every single year in between.

But "up" is not the whole story. At first the growth became faster each year. Later it became slower, because most people already had a phone. For a phone company, the moment when growth begins to slow down is very important: it is time to change the plan. This section finds that moment with the derivative *of the derivative*.

<!-- photo -->
```{figure} figures/photos/smartphones.jpg
:alt: Three people stand on the platform of a railway station and look at their smartphones

People with smartphones at a railway station. Photo: [Rawpixel.com](https://commons.wikimedia.org/wiki/File:Smartphone_use_at_railway_station.jpg), [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
```
<!-- /photo -->

**Contents**

- 12.2.1 Faster or slower?
- 12.2.2 Second and higher derivatives
- 12.2.3 Concavity
- 12.2.4 Inflection points
- 12.2.5 The point of diminishing returns
- 12.2.6 The Second-Derivative Test
- 12.2.7 Step-by-step calculations
- 12.2.8 Use Python
- 12.2.9 Explore real data: mobile phones
- 12.2.10 Exercises
- 12.2.11 Summary

```{admonition} Objectives for this section
**You will understand:**

- what the second derivative says about growth;
- how the graph bends when the second derivative is positive or negative;
- what the point of diminishing returns means for a business.

**You will be able to:**

- find second and higher derivatives;
- find the intervals of concavity and the inflection points;
- use the Second-Derivative Test for local extrema.
```

## 12.2.1 Faster or slower?

The first derivative says if a quantity goes up or down. The second derivative says if the *rate* goes up or down. Together there are four cases.

![Four small graphs. Rising and bending up, rising and bending down, falling and bending up, falling and bending down, each with the signs of the two derivatives](figures/fig_12_5_shapes.png)

*Figure 12.5. The sign of $f'$ gives the direction. The sign of $f''$ gives the bend.*

| $f'$ | $f''$ | In words | Example |
|---|---|---|---|
| $+$ | $+$ | Rising faster and faster | Early sales of a new phone |
| $+$ | $-$ | Rising, but more and more slowly | Sales when most people have one |
| $-$ | $+$ | Falling, but more and more slowly | Hot coffee that cools |
| $-$ | $-$ | Falling faster and faster | A stone that falls from a roof |

## 12.2.2 Second and higher derivatives

```{admonition} Definition 12.2.1 (Second derivative)
The **second derivative** of $f$ is the derivative of $f'$. We write

$$f''(x) \quad \text{or} \quad \frac{d^2y}{dx^2}.$$

The third derivative is $f'''(x)$. From the fourth one on, we write $f^{(4)}(x)$, $f^{(5)}(x)$, and so on.
```

**Example 12.2.1.** Find all derivatives of $f(x) = x^4 - 5x^2 + 3x - 7$ up to the fourth one.

*Solution.* Differentiate again and again.

$$\begin{aligned} f'(x) &= 4x^3 - 10x + 3 \\ f''(x) &= 12x^2 - 10 \\ f'''(x) &= 24x \\ f^{(4)}(x) &= 24 \end{aligned}$$

**Example 12.2.2.** Find $f''(x)$: (a) $f(x) = \ln x$ (b) $f(x) = e^{3x}$ (c) $f(x) = (x^2 + 1)^3$

*Solution.*

(a) $f'(x) = x^{-1}$, so $f''(x) = -x^{-2} = -\dfrac{1}{x^2}$.

(b) $f'(x) = 3e^{3x}$, so $f''(x) = 9e^{3x}$.

(c) $f'(x) = 3(x^2 + 1)^2 \cdot 2x = 6x(x^2 + 1)^2$. This is a product, so

$$\begin{aligned} f''(x) &= 6x \cdot 2(x^2 + 1)(2x) + (x^2 + 1)^2 \cdot 6 \\ &= \enclose{box}{6(x^2 + 1)} \cdot 4x^2 + \enclose{box}{6(x^2 + 1)} \cdot (x^2 + 1) \\ &= 6(x^2 + 1)(5x^2 + 1). \end{aligned}$$

**The units.** If $s(t)$ is a distance in feet after $t$ seconds, $s'(t)$ is the *velocity* in feet per second, and $s''(t)$ is the *acceleration* in feet per second, per second.

```{admonition} Common Mistakes
:class: warning
**Forgetting a rule the second time.** In part (c), $f'(x)$ is a product, so $f''(x)$ needs the product rule.

**Reading $f''$ as a power.** $f''(x)$ means "differentiate twice." It is not $(f'(x))^2$.
```

**Quick Check 1.** Find $f''(x)$ for $f(x) = 2x^3 - 8x^2 + 5$.

```{admonition} Answer to Quick Check 1
:class: dropdown
$f'(x) = 6x^2 - 16x$, so $f''(x) = 12x - 16$.
```

## 12.2.3 Concavity

```{admonition} Definition 12.2.2 (Concave up and concave down)
A graph is **concave up** on an interval if its slope increases from left to right. It bends upward, like a cup, and lies above its tangent lines.

It is **concave down** if its slope decreases. It bends downward, like a cap, and lies below its tangent lines.
```

The slope $f'$ increases exactly where *its* derivative $f''$ is positive. This gives a test.

```{admonition} Rule 12.2.3 (Test for concavity)
On an interval:

- if $f''(x) > 0$ for every $x$, then $f$ is concave **up**;
- if $f''(x) < 0$ for every $x$, then $f$ is concave **down**.
```

**Example 12.2.3.** Find the concavity of $f(x) = x^3 - 6x^2 + 9x + 1$, the function of Section 12.1.

*Solution.* $f'(x) = 3x^2 - 12x + 9$ and $f''(x) = 6x - 12 = 6(x - 2)$. It is 0 at $x = 2$.

| Interval | $x < 2$ | $x > 2$ |
|---|---|---|
| Test number | 0 | 3 |
| Sign of $f''(x)$ | $-$ | $+$ |
| $f$ is concave | down | up |

Look at Figure 12.1 again: the top is in the part that is concave down, and the bottom is in the part that is concave up.

**Quick Check 2.** A company's profit is still rising, but by less each month. What are the signs of $P'$ and $P''$?

```{admonition} Answer to Quick Check 2
:class: dropdown
$P' > 0$, because the profit rises. $P'' < 0$, because the rate falls.
```

## 12.2.4 Inflection points

```{admonition} Definition 12.2.4 (Inflection point)
An **inflection point** is a point on the graph where the function is continuous and the concavity changes, from up to down or from down to up.
```

```{admonition} Method 12.2.5 (Find the inflection points)
1. Find $f''(x)$.
2. Find the numbers where $f''(x) = 0$ or $f''(x)$ does not exist.
3. Make a sign chart for $f''$.
4. Keep the numbers in the domain where the sign *changes*. Find the heights with $f$.
```

**Example 12.2.4.** Find the inflection point of $f(x) = x^3 - 6x^2 + 9x + 1$.

*Solution.* By Example 12.2.3, $f''$ changes its sign at $x = 2$. The height is $f(2) = 8 - 24 + 18 + 1 = 3$. The inflection point is $(2, 3)$.

**Example 12.2.5 (A zero without a change).** Does $f(x) = x^4$ have an inflection point?

*Solution.* $f''(x) = 12x^2$ is 0 at $x = 0$. But it is positive on both sides. The graph is concave up everywhere, so there is no inflection point.

```{admonition} Common Mistakes
:class: warning
**Stopping at $f''(x) = 0$.** It is only a candidate. Test the signs on both sides.

**Using the wrong function for the height.** Put $x$ into $f$, not into $f'$ or $f''$.
```

## 12.2.5 The point of diminishing returns

**Example 12.2.6 (Advertising).** A company spends $x$ thousand dollars on advertising. Its sales are

$$S(x) = -0.5x^3 + 9x^2 + 20 \quad \text{thousand dollars, for } 0 \le x \le 12.$$

(The numbers are made up.) Where is the inflection point? What does it say?

*Solution.* $S'(x) = -1.5x^2 + 18x$ and $S''(x) = -3x + 18$. It is 0 at $x = 6$. Before 6 it is positive, and after 6 it is negative. The height is $S(6) = -108 + 324 + 20 = 236$. The inflection point is $(6, 236)$.

Up to \$6,000, each additional thousand dollars brings *more* new sales than the one before. After \$6,000, each additional thousand still brings new sales, but *less* than the one before.

![An S-shaped curve of sales. It is concave up on the left and concave down on the right. The point (6, 236) is marked, and the curve is steepest there](figures/fig_12_6_returns.png)

*Figure 12.6. The sales curve is steepest at the inflection point.*

<!-- live -->
**Interactive figure for Section 12.2: Sales, and how fast they grow.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/12-2.html" title="Interactive figure: Sales, and how fast they grow" loading="lazy"></iframe>

<a href="../_static/interactive/12-2.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** In which month do the sales grow fastest? What is $S''(t)$ there?

```{admonition} Answer
:class: dropdown
The rate $S'(t)$ is highest at $t = 3$, with 27 hundred items per month. There $S''(3) = 0$.
```
<!-- /live -->

```{admonition} Definition 12.2.6 (Point of diminishing returns)
If a function changes from concave up to concave down at an inflection point, while it is increasing, this point is called the **point of diminishing returns**. The rate $f'$ has a local maximum there.
```

**What it does not say.** It is not the point where you should stop. At $x = 6$, $S'(6) = -54 + 108 = 54$: one more thousand dollars of advertising brings in about 54 thousand dollars of sales. It is only the point where the *additional* benefit begins to shrink.

## 12.2.6 The Second-Derivative Test

At a local maximum the graph is usually concave down, like a cap. At a local minimum it is concave up, like a cup. So $f''$ can replace a sign chart for $f'$.

```{admonition} Rule 12.2.7 (Second-Derivative Test)
Let $f'(c) = 0$, and let $f''$ exist near $c$.

- If $f''(c) > 0$, then $f$ has a **local minimum** at $c$.
- If $f''(c) < 0$, then $f$ has a **local maximum** at $c$.
- If $f''(c) = 0$, the test gives **no answer**. Use the First-Derivative Test.
```

**Example 12.2.7.** Use the test for $f(x) = x^3 - 6x^2 + 9x + 1$.

*Solution.* The critical numbers are 1 and 3, and $f''(x) = 6x - 12$.

- $f''(1) = -6 < 0$: a local maximum at $x = 1$.
- $f''(3) = 6 > 0$: a local minimum at $x = 3$.

This agrees with Example 12.1.4.

**Example 12.2.8 (No answer).** For $x^4$, $-x^4$ and $x^3$, the critical number is 0, and the second derivative there is 0. But $x^4$ has a local minimum, $-x^4$ has a local maximum, and $x^3$ has neither. So $f''(c) = 0$ really says nothing.

| | First-Derivative Test | Second-Derivative Test |
|---|---|---|
| Works where $f'(c)$ does not exist | Yes | No |
| Always gives an answer | Yes | No, if $f''(c) = 0$ |
| Easy when | $f'$ is written as a product | $f''$ is easy to find |

**Quick Check 3.** $f'(2) = 0$ and $f''(2) = -7$. What is at $x = 2$?

```{admonition} Answer to Quick Check 3
:class: dropdown
A local maximum. The graph is flat and bends downward there.
```

## 12.2.7 Step-by-step calculations

**Step-by-step 1 (Inflection point).** Find the concavity and the inflection point of $f(x) = 2x^3 - 9x^2 + 12x$.

| Step | Work |
|---|---|
| 1. First derivative. | $f'(x) = 6x^2 - 18x + 12$ |
| 2. Second derivative. | $f''(x) = 12x - 18$ |
| 3. Set it equal to 0. | $x = \dfrac{18}{12} = 1.5$ |
| 4. Signs at 0 and 2. | $f''(0) = -18$, $f''(2) = 6$ |
| 5. Height. | $f(1.5) = 6.75 - 20.25 + 18 = 4.5$ |
| **Result** | Concave down for $x < 1.5$, concave up for $x > 1.5$, inflection point $(1.5, 4.5)$ |

**Step-by-step 2 (Exponential).** Find the inflection point of $f(x) = x e^{-x}$.

| Step | Work |
|---|---|
| 1. First derivative. | $f'(x) = e^{-x} - x e^{-x} = (1 - x)e^{-x}$ |
| 2. Second derivative. | $f''(x) = -e^{-x} - (1 - x)e^{-x}$ |
| 3. Factor. | $f''(x) = (x - 2)e^{-x}$ |
| 4. Set it equal to 0. | $x = 2$, because $e^{-x}$ is never 0 |
| 5. Signs at 1 and 3. | $-$ and $+$: the concavity changes |
| 6. Height. | $f(2) = 2e^{-2} \approx 0.271$ |
| **Result** | Inflection point $(2, 2e^{-2})$, about $(2, 0.271)$ |

**Step-by-step 3 (Second-Derivative Test).** Find the local extrema of $f(x) = x^4 - 8x^2 + 3$.

| Step | Work |
|---|---|
| 1. First derivative. | $f'(x) = 4x^3 - 16x = 4x(x - 2)(x + 2)$ |
| 2. Critical numbers. | $-2$, $0$ and $2$ |
| 3. Second derivative. | $f''(x) = 12x^2 - 16$ |
| 4. Test each one. | $f''(-2) = 32$, $f''(0) = -16$, $f''(2) = 32$ |
| 5. Heights. | $f(-2) = -13$, $f(0) = 3$, $f(2) = -13$ |
| **Result** | Local minima of $-13$ at $x = -2$ and $x = 2$, local maximum of 3 at $x = 0$ |

**Step-by-step 4 (Diminishing returns).** A farm uses $x$ tons of fertilizer. The harvest is $H(x) = -x^3 + 24x^2 + 100$ tons, for $0 \le x \le 16$ (made up). Find the point of diminishing returns.

| Step | Work |
|---|---|
| 1. First derivative. | $H'(x) = -3x^2 + 48x$ |
| 2. Second derivative. | $H''(x) = -6x + 48$ |
| 3. Set it equal to 0. | $x = 8$ |
| 4. Signs at 7 and 9. | $6$ and $-6$: from up to down |
| 5. Height and rate. | $H(8) = 1124$, $H'(8) = 192$ |
| **Meaning** | At 8 tons, one more ton of fertilizer adds the most, about 192 tons of harvest. After that, each additional ton adds less |

### Check a second derivative with the TI-84

Find $f'$ by hand, and let the calculator find the derivative of $f'$. Check $f''(2) = 6$ in Step-by-step 1.

1. Press <kbd>math</kbd> <kbd>8</kbd>.
2. Fill in `nDeriv(6X²-18X+12,X,2)` and press <kbd>enter</kbd>. The result is 6.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| 0 and not 6 | You entered $f$ and not $f'$. You see $f'(2) = 0$ | Enter the first derivative |
| A tiny number such as `1E-10` | It means $0.0000000001$. The calculator rounds | Read it as 0 |
| 12 and not 6 | You used $X = 2.5$, or a sign is wrong | Compare each term with your own work |
| `ERROR: SYNTAX` | The minus key was used for a negative number | Use <kbd>(−)</kbd> for a negative number |
```

## 12.2.8 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_12.2_Python.ipynb <notebooks/Section_12.2_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (One derivative after the other).** The function `diff(f, x, n)` differentiates $n$ times.

```python
from sympy import symbols, diff, factor

x = symbols("x")
f = (x**2 + 1)**3                        # CHANGE the function

for n in range(1, 5):                    # n = 1, 2, 3, 4
    print("derivative", n, "=", factor(diff(f, x, n)))
```

*Result:*

```text
derivative 1 = 6*x*(x**2 + 1)**2
derivative 2 = 6*(x**2 + 1)*(5*x**2 + 1)
derivative 3 = 24*x*(5*x**2 + 3)
derivative 4 = 72*(5*x**2 + 1)
```

*Read it:* the second line agrees with Example 12.2.2 (c).

**Python Example 2 (Describe the graph).** This block reads the signs of both derivatives and prints the description of Section 12.2.1.

```python
from sympy import symbols, diff

x = symbols("x")
f = x**3 - 6*x**2 + 9*x + 1              # CHANGE the function

first, second = diff(f, x), diff(f, x, 2)
for a in [0, 1, 1.5, 2, 2.5, 3, 4]:      # CHANGE the values of x
    s, b = first.subs(x, a), second.subs(x, a)
    direction = "rising" if s > 0 else "falling" if s < 0 else "flat"
    bend = "concave up" if b > 0 else "concave down" if b < 0 else "f'' = 0"
    print(f"x = {float(a):3.1f}   {direction:8} {bend}")
```

*Result:*

```text
x = 0.0   rising   concave down
x = 1.0   flat     concave down
x = 1.5   falling  concave down
x = 2.0   falling  f'' = 0
x = 2.5   falling  concave up
x = 3.0   flat     concave up
x = 4.0   rising   concave up
```

*Read it:* the lines with "flat" are the critical numbers. "Flat" and "concave down" together give a local maximum. This is the Second-Derivative Test.

**Python Example 3 (Each additional thousand dollars).** This block shows the diminishing returns of Example 12.2.6.

```python
import numpy as np
import matplotlib.pyplot as plt

def sales(x):
    return -0.5*x**3 + 9*x**2 + 20       # CHANGE the sales function

x = np.arange(0, 13)                     # 0, 1, ..., 12 thousand dollars
added = np.diff(sales(x))                # new sales from each additional thousand
for start, more in zip(x[:-1], added):
    print(f"from {start:2d} to {start + 1:2d} thousand: {more:5.1f} thousand in new sales")

plt.bar(x[:-1] + 0.5, added, color="lightsteelblue", edgecolor="navy")
plt.axvline(6, linestyle="--", color="firebrick")
plt.xlabel("advertising (thousand dollars)")
plt.ylabel("new sales (thousand dollars)")
plt.show()
```

*Result:*

```text
from  0 to  1 thousand:   8.5 thousand in new sales
from  1 to  2 thousand:  23.5 thousand in new sales
from  2 to  3 thousand:  35.5 thousand in new sales
from  3 to  4 thousand:  44.5 thousand in new sales
from  4 to  5 thousand:  50.5 thousand in new sales
from  5 to  6 thousand:  53.5 thousand in new sales
from  6 to  7 thousand:  53.5 thousand in new sales
from  7 to  8 thousand:  50.5 thousand in new sales
from  8 to  9 thousand:  44.5 thousand in new sales
from  9 to 10 thousand:  35.5 thousand in new sales
from 10 to 11 thousand:  23.5 thousand in new sales
from 11 to 12 thousand:   8.5 thousand in new sales
```

![Python bar chart of the new sales from each additional thousand dollars. The bars grow up to 6 and shrink after 6](figures/python/py_12_2_3.png)

*Read it:* the bars grow until 6 and shrink after 6. All bars are positive, so the sales always rise.

**Try it.** In Python Example 2, change the function to $x^4$ and look at the line for $x = 0$. Is there an inflection point?

```{admonition} Answer to Try it
:class: dropdown
No. At 0 the block prints "f'' = 0", but $x^4$ is concave up on both sides.
```

## 12.2.9 Explore real data: mobile phones

The table shows the mobile phone subscriptions for every 100 people in the United States.

| Year | 1990 | 1994 | 1998 | 2002 | 2006 | 2010 |
|---|---|---|---|---|---|---|
| $t$ | 0 | 4 | 8 | 12 | 16 | 20 |
| Subscriptions per 100 people | 2.1 | 9.1 | 25.1 | 49.4 | 76.9 | 91.7 |
| Change in the last 4 years | | 7.0 | 16.0 | 24.3 | 27.5 | 14.8 |

Look at the last row. The changes grow at first, and then they shrink. So there is an inflection point.

**Example 12.2.9 (When did the growth begin to slow down?).** A computer fitted an S-shaped model, called a *logistic* model, to the years from 1990 to 2010:

$$S(t) = \frac{101.8}{1 + 29.1e^{-0.279t}}$$

For a logistic model $\dfrac{L}{1 + Ae^{-kt}}$, the inflection point is always at half of the limit $L$. Find it.

*Solution.* Half of 101.8 is 50.9. The model has this value when the bottom is 2:

$$29.1e^{-0.279t} = 1, \quad \text{so} \quad e^{0.279t} = 29.1 \quad \text{and} \quad t = \frac{\ln 29.1}{0.279} \approx 12.1.$$

The inflection point is at $t \approx 12.1$, in 2002. Until then the number of subscriptions grew faster and faster. After it, the growth became slower.

**What the model does and does not say.** In the data the growth was fast from 1999 to 2006, and no single year is "the" turning point. The model also has a limit of 101.8. But in 2025 there were 114.3 subscriptions for every 100 people, because many people have more than one. A model is good for the years that made it, and weaker for later years.

**Python Example 4 (Fit the S-curve).** This block fits the model and draws the yearly change.

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.optimize import curve_fit

# Mobile subscriptions per 100 people, U.S., 1990 to 2010 (IT.CEL.SETS.P2, World Bank)
phones = np.array([
    2.1, 2.9, 4.2, 6.1, 9.1, 12.6, 16.3, 20.2, 25.1, 30.9, 38.9,
    45.2, 49.4, 55.4, 63.1, 68.9, 76.9, 82.6, 85.7, 89.0, 91.7])
t = np.arange(21)                        # 0 = 1990

def logistic(t, L, A, k):
    return L / (1 + A * np.exp(-k * t))

(L, A, k), _ = curve_fit(logistic, t, phones, p0=(100, 30, 0.3))     # p0 = first guess
print(f"S(t) = {L:.1f} / (1 + {A:.1f} e^(-{k:.3f} t))")
turn = np.log(A) / k
print(f"Inflection point: t = {turn:.1f}, year {1990 + turn:.0f}, {L / 2:.1f} per 100 people")

change = np.diff(phones)                 # the change from one year to the next
print("Three largest yearly changes end in:", np.sort(1991 + np.argsort(change)[-3:]))

s = np.linspace(0, 20, 200)
fig, (top, bottom) = plt.subplots(2, 1, figsize=(8, 7), sharex=True)
top.plot(1990 + t, phones, "o", color="navy")
top.plot(1990 + s, logistic(s, L, A, k), color="firebrick")
top.set_ylabel("per 100 people")
bottom.bar(1991 + np.arange(20), change, color="lightsteelblue", edgecolor="navy")
bottom.axvline(1990 + turn, linestyle="--", color="firebrick")
bottom.set_ylabel("change in one year")
plt.show()
```

*Result:*

```text
S(t) = 101.8 / (1 + 29.1 e^(-0.279 t))
Inflection point: t = 12.1, year 2002, 50.9 per 100 people
Three largest yearly changes end in: [2000 2004 2006]
```

![Two Python graphs. On top, the data and an S-shaped curve. Below, bars for the yearly changes, which rise until about 2000 and fall after 2006](figures/python/py_12_2_4.png)

*Read it:* on top, the curve is concave up before the dashed year and concave down after it. Below, the bars show the first derivative. They are high from about 1999 to 2007, on both sides of the dashed line. The low bar for 2002 shows that real data jump up and down. The model shows only the general shape.

*Data source:* World Bank, World Development Indicators, [Mobile cellular subscriptions per 100 people (IT.CEL.SETS.P2)](https://data.worldbank.org/indicator/IT.CEL.SETS.P2?locations=US), from the International Telecommunication Union, accessed December 28, 2026. The table is rounded. The model is our own.

## 12.2.10 Exercises

### Quick Check

1. If $f''(x) > 0$ on an interval, how does the graph bend?
2. True or false: if $f''(c) = 0$, then there is an inflection point at $c$.
3. $f'(2) = 0$ and $f''(2) = 5$. What is at $x = 2$?

### Basic Practice

Find $f''(x)$.

4. $f(x) = 3x^4 - 2x^3 + x$
5. $f(x) = e^{-2x}$
6. $f(x) = \dfrac1x$
7. $f(x) = x \ln x$

Find the intervals of concavity and the inflection points.

8. $f(x) = x^3 + 3x^2 - 5$
9. $f(x) = x^4 - 6x^2$

Use the Second-Derivative Test to find the local extrema.

10. $f(x) = x^3 - 3x^2 - 9x + 2$
11. $f(x) = x + \dfrac{16}{x}$, for $x > 0$
12. $f(x) = x^2 e^{-x}$

### Applications

*The situations and numbers in Exercises 13, 14 and 16 are made up.*

13. **Advertising.** With $x$ thousand dollars of advertising, a gym has $S(x) = -0.2x^3 + 6x^2 + 40$ new members, for $0 \le x \le 20$. Find the point of diminishing returns, and explain it.
14. **A flu.** After $t$ days, $N(t) = -t^3 + 15t^2$ people in a town have had the flu, for $0 \le t \le 10$. On which day does it spread fastest? How many new cases per day are there then?
15. **A ball.** A ball thrown up at 64 feet per second has the height $s(t) = -16t^2 + 64t$ feet after $t$ seconds. Find the velocity and the acceleration. When is the ball highest, and how high is it?
16. **Marginal cost.** The cost of $x$ desks is $C(x) = 0.001x^3 - 0.6x^2 + 150x + 2000$ dollars. For which $x$ is the *marginal* cost lowest? What is it there?

### Conceptual Understanding

17. A newspaper writes: "Unemployment is still rising, but more slowly." What are the signs of the first and the second derivative?
18. A manager says: "We are at the point of diminishing returns, so we should stop advertising." Is this right?
19. For $f(x) = x^4$ the Second-Derivative Test gives no answer at 0. How can you find out what happens there?

### Explore with tables and graphs

20. **Table.** The table gives the slope of a function. About where is the inflection point? Does the concavity change from up to down, or from down to up?

    | $x$ | 1 | 2 | 3 | 4 | 5 |
    |---|---|---|---|---|---|
    | $f'(x)$ | 2 | 5 | 7 | 6 | 3 |

21. **Graph.** Use Figure 12.6. Where is the curve steepest? Is the slope larger at $x = 4$ or at $x = 9$? Check with $S'(x)$.
22. **Real data.** For a logistic model, the largest rate is $\dfrac{L \cdot k}{4}$. Find it for the model of Example 12.2.9. Compare it with the average rate from 2002 to 2006 in the table.
23. **Draw.** Sketch a curve that is always rising and always concave down.

### Challenge

24. Show that a parabola $f(x) = ax^2 + bx + c$, with $a \neq 0$, never has an inflection point.
25. Find $a$ so that $f(x) = x^3 + ax^2$ has an inflection point at $x = 2$.

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** Upward, like a cup. It is concave up.

**2.** False. The sign of $f''$ must also change. For $x^4$ it does not.

**3.** A local minimum.
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** $f'(x) = 12x^3 - 6x^2 + 1$, $f''(x) = 36x^2 - 12x$

**5.** $f'(x) = -2e^{-2x}$, $f''(x) = 4e^{-2x}$

**6.** $f'(x) = -x^{-2}$, $f''(x) = 2x^{-3} = \dfrac{2}{x^3}$

**7.** $f'(x) = 1 + \ln x$, $f''(x) = \dfrac1x$

**8.** $f''(x) = 6x + 6$. Concave down for $x < -1$, concave up for $x > -1$. Inflection point $(-1, -3)$.

**9.** $f''(x) = 12x^2 - 12 = 12(x - 1)(x + 1)$. Concave up for $x < -1$ and for $x > 1$, concave down for $-1 < x < 1$. Inflection points $(-1, -5)$ and $(1, -5)$.

**10.** $f'(x) = 3(x - 3)(x + 1)$, $f''(x) = 6x - 6$. $f''(-1) = -12$: local maximum of 7 at $x = -1$. $f''(3) = 12$: local minimum of $-25$ at $x = 3$.

**11.** $f'(x) = 1 - \dfrac{16}{x^2}$ is 0 at $x = 4$. $f''(x) = \dfrac{32}{x^3}$ and $f''(4) = 0.5$: local minimum of 8 at $x = 4$.

**12.** $f'(x) = (2x - x^2)e^{-x}$ is 0 at 0 and 2. $f''(x) = (x^2 - 4x + 2)e^{-x}$. $f''(0) = 2$: local minimum of 0 at $x = 0$. $f''(2) = -2e^{-2} < 0$: local maximum of $4e^{-2} \approx 0.541$ at $x = 2$.
```

```{admonition} Solutions to Applications (13 to 16)
:class: dropdown
**13.** $S''(x) = -1.2x + 12 = 0$ at $x = 10$, and the sign changes from $+$ to $-$. The point is $(10, 440)$. Up to \$10,000, each additional thousand dollars brings more new members than the one before. After that it brings fewer.

**14.** $N'(t) = -3t^2 + 30t$ and $N''(t) = -6t + 30 = 0$ at $t = 5$, from $+$ to $-$. It spreads fastest on day 5, with $N'(5) = 75$ new cases per day.

**15.** $s'(t) = -32t + 64$ feet per second and $s''(t) = -32$ feet per second, per second. The velocity is 0 at $t = 2$ seconds. $s'' < 0$, so this is a maximum: $s(2) = 64$ feet.

**16.** The marginal cost is $C'(x) = 0.003x^2 - 1.2x + 150$. Its derivative is $C''(x) = 0.006x - 1.2 = 0$ at $x = 200$, from $-$ to $+$. The lowest marginal cost is $C'(200) = 30$ dollars per desk.
```

```{admonition} Solutions to Conceptual Understanding (17 to 19)
:class: dropdown
**17.** The first derivative is positive (still rising). The second derivative is negative (more slowly).

**18.** Not in general. At this point, more advertising still brings new sales. The additional benefit only begins to shrink. The company should compare the additional benefit with the additional cost.

**19.** Use the First-Derivative Test. $f'(x) = 4x^3$ changes from $-$ to $+$ at 0, so there is a local minimum.
```

```{admonition} Solutions to Explore with tables and graphs (20 to 23)
:class: dropdown
**20.** Near $x = 3$, where the slope is largest. The slope grows before it and shrinks after it, so the change is from up to down.

**21.** At $x = 6$. $S'(4) = 48$ and $S'(9) = 40.5$, so the slope is larger at 4.

**22.** $\displaystyle \frac{101.8 \cdot 0.279}{4} \approx 7.10$ subscriptions per 100 people, per year. From 2002 to 2006 the average rate was $\displaystyle \frac{76.9 - 49.4}{4} \approx 6.88$, a little less.

**23.** Answers vary. One example is $y = \ln x$.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** $f''(x) = 2a$ is a constant and not 0. Its sign never changes, so the concavity never changes.

**25.** $f''(x) = 6x + 2a$. At $x = 2$: $12 + 2a = 0$, so $a = -6$. The sign of $6x - 12$ changes at 2.
```

## 12.2.11 Summary

The **second derivative** is the derivative of the derivative. Where $f''(x) > 0$, the graph is **concave up** and the rate increases. Where $f''(x) < 0$, it is **concave down** and the rate decreases. At an **inflection point** the concavity changes, so $f''$ must change its sign. If growth changes from faster to slower, it is the **point of diminishing returns**. The **Second-Derivative Test** uses $f''$ at a critical number: positive means a local minimum, negative means a local maximum, and 0 gives no answer.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for the boss of a phone company in 2002: *Our sales are still growing, and this is why we must change our plan now.* Use the words **rate**, **slower** and **inflection point**.
```

**Looking ahead.** You can now find turning points. Section 12.3 uses them to answer the most important question in business: what is the *best* choice?

*Parallel reading:* E-text, Section 12.2 (The Second Derivative).
