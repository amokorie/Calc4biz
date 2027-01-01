# 11.5 Techniques for Finding Derivatives

A small company roasts coffee and sells it in bags. It now sells 200 bags per week. The owner asks a simple question: *If we roast one more bag, how much more do we earn?* And then: *How many bags are best?*

With the definition of the derivative, each answer takes half a page. In this section you will learn a few short rules. With them, the same answer takes one line.

<!-- photo -->
```{figure} figures/photos/coffee-roaster.jpg
:alt: A coffee roasting machine with a large funnel on top, next to bags of green coffee beans

A coffee roaster with bags of beans. Photo: [Aaron Gustafson](https://commons.wikimedia.org/wiki/File:Coffee_Roaster_(27317205).jpg), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/).
```
<!-- /photo -->

**Contents**

- 11.5.1 Algebra you need: write it as a power
- 11.5.2 The constant rule and the power rule
- 11.5.3 A number times a function
- 11.5.4 Sums and differences
- 11.5.5 Marginal cost, revenue and profit
- 11.5.6 Step-by-step calculations
- 11.5.7 Use Python
- 11.5.8 Explore real data: how fast does the population grow?
- 11.5.9 Exercises
- 11.5.10 Summary

```{admonition} Objectives for this section
**You will understand:**

- why the power rule brings the exponent down;
- why a derivative works term by term;
- why marginal cost is close to the cost of one more item.

**You will be able to:**

- write roots and fractions as powers;
- differentiate any sum of powers of $x$;
- find and explain marginal cost, marginal revenue and marginal profit;
- find where a tangent line is horizontal.
```

## 11.5.1 Algebra you need: write it as a power

The main rule of this section works for powers $x^n$. Many expressions do not look like powers, but they are.

| Law | Example |
|---|---|
| $\dfrac{1}{x^n} = x^{-n}$ | $\dfrac{1}{x^3} = x^{-3}$ |
| $\sqrt x = x^{1/2}$ | $6\sqrt x = 6x^{1/2}$ |
| $\sqrt[n]{x^m} = x^{m/n}$ | $\sqrt[3]{x^2} = x^{2/3}$ |
| $x^m \cdot x^n = x^{m + n}$ | $x \cdot \sqrt x = x^{1} \cdot x^{1/2} = x^{3/2}$ |
| $\dfrac{x^m}{x^n} = x^{m - n}$ | $\dfrac{x^5}{x^2} = x^3$ |

You also need to subtract 1 from a fraction or from a negative number:

$$\frac12 - 1 = -\frac12, \qquad \frac23 - 1 = -\frac13, \qquad -3 - 1 = -4.$$

```{admonition} Common Mistakes
:class: warning
**Moving a number with the power.** $\dfrac{5}{x^2} = 5x^{-2}$, and $\dfrac{1}{5x^2} = \dfrac15 x^{-2}$. The 5 does not get the exponent.

**Subtracting in the wrong direction.** $-3 - 1$ is $-4$, not $-2$.
```

**Quick Check 1.** Write as powers of $x$: (a) $\dfrac{4}{x}$, (b) $\sqrt[3]{x}$, (c) $\dfrac{1}{\sqrt x}$.

```{admonition} Answer to Quick Check 1
:class: dropdown
(a) $4x^{-1}$. (b) $x^{1/3}$. (c) $x^{-1/2}$.
```

## 11.5.2 The constant rule and the power rule

The graph of a constant function such as $y = 7$ is a horizontal line. Its slope is 0 everywhere.

```{admonition} Rule 11.5.1 (Constant rule)
If $k$ is a number, then $\dfrac{d}{dx}(k) = 0$.
```

In Section 11.4 we used the definition for several powers. Put the results in a table and look for a pattern.

| Function | As a power | Derivative (Section 11.4) | As a power |
|---|---|---|---|
| $x^2$ | $x^2$ | $2x$ | $2x^{1}$ |
| $x^3$ | $x^3$ | $3x^2$ | $3x^{2}$ |
| $\dfrac1x$ | $x^{-1}$ | $-\dfrac{1}{x^2}$ | $-1x^{-2}$ |
| $\sqrt x$ | $x^{1/2}$ | $\dfrac{1}{2\sqrt x}$ | $\displaystyle \frac12 x^{-1/2}$ |

In every row the exponent comes down to the front, and the new exponent is 1 less.

```{admonition} Rule 11.5.2 (Power rule)
For any real number $n$,

$$\frac{d}{dx}\left(x^n\right) = n x^{n - 1}.$$
```

**Example 11.5.1.** Find the derivative of (a) $x^8$, (b) $x$, (c) $\dfrac{1}{x^3}$, (d) $\sqrt[3]{x^2}$.

*Solution.*

- (a) $8x^7$
- (b) $x = x^1$, so the derivative is $1 \cdot x^0 = 1$. The line $y = x$ has slope 1.
- (c) $\dfrac{d}{dx}\left(x^{-3}\right) = -3x^{-4} = -\dfrac{3}{x^4}$
- (d) $\dfrac{d}{dx}\left(x^{2/3}\right) = \dfrac23 x^{-1/3} = \dfrac{2}{3\sqrt[3]{x}}$

**Why it works for whole numbers.** When you expand $(x + h)^n$, you get $x^n + n x^{n-1} h$ and then terms with $h^2$ or higher powers. Subtract $x^n$, divide by $h$, and let $h \to 0$. Only $n x^{n-1}$ is left. (For fractions and negative numbers the rule is also true, but the proof needs other tools.)

## 11.5.3 A number times a function

If every price in a shop doubles, then every price *change* doubles too.

```{admonition} Rule 11.5.3 (Constant multiple rule)
If $k$ is a number, then $\dfrac{d}{dx}\left(k \cdot f(x)\right) = k \cdot f'(x)$.
```

**Example 11.5.2.** Find the derivative of (a) $5x^4$, (b) $\dfrac{10}{x}$, (c) $8\sqrt x$, (d) $\dfrac{x^3}{6}$.

*Solution.*

- (a) $5 \cdot 4x^3 = 20x^3$
- (b) $\dfrac{d}{dx}\left(10x^{-1}\right) = -10x^{-2} = -\dfrac{10}{x^2}$
- (c) $\dfrac{d}{dx}\left(8x^{1/2}\right) = 4x^{-1/2} = \dfrac{4}{\sqrt x}$
- (d) $\dfrac{x^3}{6} = \dfrac16 x^3$, so the derivative is $\dfrac16 \cdot 3x^2 = \dfrac{x^2}{2}$

## 11.5.4 Sums and differences

```{admonition} Rule 11.5.4 (Sum and difference rule)
$$\frac{d}{dx}\left(f(x) + g(x)\right) = f'(x) + g'(x), \qquad \frac{d}{dx}\left(f(x) - g(x)\right) = f'(x) - g'(x).$$
```

So you can differentiate a sum **term by term**.

**Example 11.5.3.** Find $f'(x)$ for $f(x) = 3x^2 - 5x + 4$.

*Solution.* Term by term: $f'(x) = 3 \cdot 2x - 5 \cdot 1 + 0 = 6x - 5$. In Example 11.4.4 this took five lines.

**Example 11.5.4.** Find $\dfrac{dy}{dx}$ for $y = 2x^5 - \dfrac{6}{x^2} + 4\sqrt x - 9$.

*Solution.* Write each term as a power, and then use the rules.

$$y = 2x^5 - 6x^{-2} + 4x^{1/2} - 9$$

$$\frac{dy}{dx} = 10x^4 + 12x^{-3} + 2x^{-1/2} = 10x^4 + \frac{12}{x^3} + \frac{2}{\sqrt x}$$

Watch the second term: $-6 \cdot (-2) = +12$.

**Example 11.5.5 (Simplify first).** Find the derivative of $f(x) = \dfrac{x^3 + 4x}{x}$ for $x \neq 0$, and of $g(x) = x^2(3x + 1)$.

*Solution.* We have no rule for quotients or products yet. But we can simplify.

- $f(x) = \dfrac{x^3}{x} + \dfrac{4x}{x} = x^2 + 4$, so $f'(x) = 2x$.
- $g(x) = 3x^3 + x^2$, so $g'(x) = 9x^2 + 2x$.

**Example 11.5.6 (Horizontal tangent lines).** Where does the graph of $f(x) = x^3 - 12x + 5$ have a horizontal tangent line?

*Solution.* A horizontal line has slope 0. Solve $f'(x) = 0$:

$$3x^2 - 12 = 0 \;\Rightarrow\; x^2 = 4 \;\Rightarrow\; x = -2 \text{ or } x = 2.$$

The heights are $f(-2) = -8 + 24 + 5 = 21$ and $f(2) = 8 - 24 + 5 = -11$. The points are $(-2, 21)$ and $(2, -11)$.

![The graph of a cubic function with horizontal tangent lines at its high point (-2, 21) and its low point (2, -11)](figures/fig_11_15_cubic.png)

*Figure 11.15. The graph of $f(x) = x^3 - 12x + 5$ has two horizontal tangent lines.*

<!-- live -->
**Interactive figure for Section 11.5: A function and its derivative.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/11-5.html" title="Interactive figure: A function and its derivative" loading="lazy"></iframe>

<a href="../_static/interactive/11-5.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** Move the point from left to right. Where is the graph of $f'$ below the axis? What does $f$ do there?

```{admonition} Answer
:class: dropdown
$f'(x)$ is negative between $-2$ and 2. There the graph of $f$ falls.
```
<!-- /live -->

```{admonition} Common Mistakes
:class: warning
**Multiplying derivatives.** The derivative of $x^2(3x + 1)$ is *not* $2x \cdot 3 = 6x$. The rule for sums does not work for products.

**Keeping the constant.** The derivative of $+5$ is 0, so it disappears.

**Using the power rule on $2^x$.** In $x^n$ the *base* is $x$. In $2^x$ the *exponent* is $x$. That is a different kind of function (Section 11.8).
```

**Quick Check 2.** Find the derivative of $f(x) = 4x^3 - \dfrac{2}{x} + 7$.

```{admonition} Answer to Quick Check 2
:class: dropdown
$f(x) = 4x^3 - 2x^{-1} + 7$, so $f'(x) = 12x^2 + 2x^{-2} = 12x^2 + \dfrac{2}{x^2}$.
```

## 11.5.5 Marginal cost, revenue and profit

In business, "marginal" means "derivative."

| Function | Meaning | Its derivative |
|---|---|---|
| $C(x)$ | total cost of $x$ items | $C'(x)$, **marginal cost** |
| $R(x) = p \cdot x$ | revenue: price times number sold | $R'(x)$, **marginal revenue** |
| $P(x) = R(x) - C(x)$ | profit | $P'(x) = R'(x) - C'(x)$, **marginal profit** |

The units are dollars per item.

**Example 11.5.7 (The coffee company).** The cost of $x$ bags per week is $C(x) = 0.01x^2 + 6x + 500$ dollars. To sell $x$ bags, the price must be $p = 20 - 0.01x$ dollars per bag. (The numbers are made up.) Find the marginal cost, revenue and profit at $x = 200$, and explain them.

*Solution.* First find the revenue and the profit.

$$R(x) = p \cdot x = (20 - 0.01x)\,x = 20x - 0.01x^2$$

$$P(x) = R(x) - C(x) = 20x - 0.01x^2 - (0.01x^2 + 6x + 500) = -0.02x^2 + 14x - 500$$

Differentiate, and put $x = 200$:

| | Derivative | At $x = 200$ |
|---|---|---|
| Cost | $C'(x) = 0.02x + 6$ | $C'(200) = 10$ |
| Revenue | $R'(x) = 20 - 0.02x$ | $R'(200) = 16$ |
| Profit | $P'(x) = -0.04x + 14$ | $P'(200) = 6$ |

At 200 bags, one more bag costs about \$10 and brings in about \$16. So the profit rises by about \$6 per bag. It is good to roast more.

**Compare with one more bag.** The exact change in profit is

$$P(201) - P(200) = 1505.98 - 1500 = 5.98 \text{ dollars.}$$

The derivative gave 6. The difference is only 2 cents.

**How many bags are best?** As long as $P'(x)$ is positive, one more bag helps. It stops helping when $P'(x) = 0$:

$$-0.04x + 14 = 0 \;\Rightarrow\; x = 350 \text{ bags per week.}$$

![Left, a profit parabola with a horizontal tangent line at its top at x = 350. Right, the marginal profit as a falling line that crosses zero at x = 350](figures/fig_11_16_profit.png)

*Figure 11.16. Left: the profit. Right: the marginal profit. The profit is highest where the marginal profit is 0.*

```{admonition} Common Mistakes
:class: warning
**Forgetting the parentheses in $R - C$.** Subtract the *whole* cost, so every sign in $C(x)$ changes.

**Using the price as the marginal revenue.** The price at 200 bags is \$18, but $R'(200) = 16$. To sell one more bag, the company must lower the price of all the bags a little.
```

**Quick Check 3.** A profit function has $P'(500) = -3$ dollars per item. Should the company make more or fewer items?

```{admonition} Answer to Quick Check 3
:class: dropdown
Fewer. At 500 items, one more item lowers the profit by about \$3.
```

## 11.5.6 Step-by-step calculations

**Step-by-step 1 (A polynomial).** Find $f'(x)$ for $f(x) = 6x^4 - 2x^3 + 9x - 15$.

| Step | Work |
|---|---|
| 1. First term. | $6 \cdot 4x^3 = 24x^3$ |
| 2. Second term. | $-2 \cdot 3x^2 = -6x^2$ |
| 3. Third term. | $9 \cdot 1 = 9$ |
| 4. Constant term. | $0$ |
| **Derivative** | $f'(x) = 24x^3 - 6x^2 + 9$ |

**Step-by-step 2 (Roots and fractions).** Find $\dfrac{dy}{dx}$ for $y = 12\sqrt[3]{x} + \dfrac{5}{x^4}$.

| Step | Work |
|---|---|
| 1. Write as powers. | $y = 12x^{1/3} + 5x^{-4}$ |
| 2. First term: multiply. | $\displaystyle 12 \cdot \frac13 = 4$ |
| 3. First term: subtract 1. | $\displaystyle \frac13 - 1 = -\frac23$, so the term is $4x^{-2/3}$ |
| 4. Second term: multiply. | $5 \cdot (-4) = -20$ |
| 5. Second term: subtract 1. | $-4 - 1 = -5$, so the term is $-20x^{-5}$ |
| 6. Write without negative exponents. | $\dfrac{4}{\sqrt[3]{x^2}} - \dfrac{20}{x^5}$ |
| **Derivative** | $\dfrac{dy}{dx} = \dfrac{4}{\sqrt[3]{x^2}} - \dfrac{20}{x^5}$ |

**Step-by-step 3 (A tangent line).** Find the tangent line to $f(x) = x^3 - 4x + 1$ at $x = 2$.

| Step | Work |
|---|---|
| 1. Height. | $f(2) = 8 - 8 + 1 = 1$ |
| 2. Derivative. | $f'(x) = 3x^2 - 4$ |
| 3. Slope. | $f'(2) = 12 - 4 = 8$ |
| 4. Line. | $y = 1 + 8(x - 2)$ |
| **Tangent line** | $y = 8x - 15$ |

**Step-by-step 4 (Marginal profit from a demand function).** A shop sells $x$ chairs per month at the price $p = 90 - 0.5x$ dollars. The cost is $C(x) = 30x + 400$ dollars. (Made-up numbers.) Find $P'(40)$, and the number of chairs where $P'(x) = 0$.

| Step | Work |
|---|---|
| 1. Revenue. | $R(x) = (90 - 0.5x)x = 90x - 0.5x^2$ |
| 2. Profit. | $P(x) = 90x - 0.5x^2 - 30x - 400 = -0.5x^2 + 60x - 400$ |
| 3. Derivative. | $P'(x) = -x + 60$ |
| 4. Put $x = 40$. | $P'(40) = 20$ dollars per chair |
| 5. Set $P'(x) = 0$. | $-x + 60 = 0$, so $x = 60$ |
| **Result** | At 40 chairs, one more chair adds about \$20. The marginal profit is 0 at 60 chairs |

### Check a derivative with the TI-84

Compare your derivative with the calculator at one or two points. Check Step-by-step 1 at $x = 1$.

1. Your formula gives $f'(1) = 24 - 6 + 9 = 27$.
2. Press <kbd>math</kbd> <kbd>8</kbd>. Fill in `nDeriv(6X^4-2X^3+9X-15,X,1)` and press <kbd>enter</kbd>.
3. The result is about 27.00002. The two values agree.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| 27.00002 and not 27 | `nDeriv(` uses a small $h$ | This is normal. Round the result |
| A wrong value for `X^1/3` | The calculator reads this as $\displaystyle \frac{x^1}{3}$ | Type `X^(1/3)` |
| A wrong value for `X^-2` | The subtraction key was used for the sign | Use the <kbd>(-)</kbd> key |
| The values agree at $x = 1$ but not at $x = 2$ | An exponent is wrong. At $x = 1$, all powers are 1 | Always check at a second point such as $x = 2$ |
```

## 11.5.7 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_11.5_Python.ipynb <notebooks/Section_11.5_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (Check your derivatives).** The command `diff` finds a derivative. This block checks several answers of this section.

```python
from sympy import symbols, diff, sqrt, cbrt

x = symbols("x", positive=True)

functions = [                            # CHANGE the functions here
    2*x**5 - 6/x**2 + 4*sqrt(x) - 9,
    6*x**4 - 2*x**3 + 9*x - 15,
    12*cbrt(x) + 5/x**4,
]

for f in functions:
    print("f(x)  =", f)
    print("f'(x) =", diff(f, x))
    print()
```

*Result:*

```text
f(x)  = 4*sqrt(x) + 2*x**5 - 9 - 6/x**2
f'(x) = 10*x**4 + 12/x**3 + 2/sqrt(x)

f(x)  = 6*x**4 - 2*x**3 + 9*x - 15
f'(x) = 24*x**3 - 6*x**2 + 9

f(x)  = 12*x**(1/3) + 5/x**4
f'(x) = -20/x**5 + 4/x**(2/3)
```

*Read it:* Python writes `x**(2/3)` for $x^{2/3}$. Compare each line with Example 11.5.4 and with Step-by-step 1 and 2. The terms may be in a different order.

**Python Example 2 (Marginal profit).** This block repeats Example 11.5.7.

```python
from sympy import symbols, diff, expand, solve

x = symbols("x")

price = 20 - x/100                       # CHANGE the price of one bag
cost = x**2/100 + 6*x + 500              # CHANGE the cost
now = 200                                # CHANGE the number of bags now

revenue = expand(price * x)
profit = expand(revenue - cost)
marginal = diff(profit, x)

print("Profit          P(x)  =", profit)
print("Marginal profit P'(x) =", marginal)
print("At", now, "bags:", float(marginal.subs(x, now)), "dollars per bag")
extra = profit.subs(x, now + 1) - profit.subs(x, now)
print("One more bag really adds", float(extra), "dollars")
print("P'(x) = 0 at x =", solve(marginal, x)[0])
```

*Result:*

```text
Profit          P(x)  = -x**2/50 + 14*x - 500
Marginal profit P'(x) = 14 - x/25
At 200 bags: 6.0 dollars per bag
One more bag really adds 5.98 dollars
P'(x) = 0 at x = 350
```

*Read it:* we wrote `x/100` for $0.01x$, so that Python keeps exact fractions: $\displaystyle \frac{x}{25}$ is $0.04x$. The marginal profit 6.0 and the real change 5.98 are almost the same.

**Python Example 3 (A function and its derivative).** This block draws the two graphs of Example 11.5.6, one above the other.

```python
import numpy as np
import matplotlib.pyplot as plt

def f(x):
    return x**3 - 12*x + 5               # CHANGE the function here

def slope(x):
    return 3*x**2 - 12                   # CHANGE its derivative

x = np.linspace(-4, 4, 200)
fig, (top, bottom) = plt.subplots(2, 1, figsize=(7, 7), sharex=True)
top.plot(x, f(x), color="navy")
top.set_ylabel("f(x)")
bottom.plot(x, slope(x), color="firebrick")
bottom.axhline(0, color="black", linewidth=1)
bottom.set_ylabel("f'(x)")
bottom.set_xlabel("x")
for graph in (top, bottom):
    graph.axvline(-2, linestyle="--", color="gray")      # CHANGE: where the derivative is 0
    graph.axvline(2, linestyle="--", color="gray")       # CHANGE: where the derivative is 0
    graph.grid(alpha=0.3)
plt.show()
```

*Result:*

![Two Python graphs. The cubic function has a high point at x = -2 and a low point at x = 2. Its derivative is a parabola that crosses zero at the same two places](figures/python/py_11_5_3.png)

*Read it:* follow a dashed line from top to bottom. Where the graph of $f$ is flat, the derivative is 0. Between the dashed lines, $f$ falls and the derivative is negative.

**Try it.** In Python Example 2, change the cost to `x**2/100 + 8*x + 500`. Each bag now costs \$2 more. How many bags are best?

```{admonition} Answer to Try it
:class: dropdown
The marginal profit is now $-0.04x + 12$, and it is 0 at $x = 300$. When a bag costs more, it is best to roast fewer bags.
```

## 11.5.8 Explore real data: how fast does the population grow?

The table shows the population of the United States, in millions. Let $t$ be the number of years after 1960.

| Year | 1960 | 1970 | 1980 | 1990 | 2000 | 2010 | 2020 | 2025 |
|---|---|---|---|---|---|---|---|---|
| $t$ | 0 | 10 | 20 | 30 | 40 | 50 | 60 | 65 |
| Population (millions) | 180.8 | 205.1 | 227.7 | 250.2 | 282.4 | 309.8 | 331.8 | 341.9 |

**Example 11.5.8 (A rate from a model).** A computer fitted this model to all the yearly values from 1960 to 2025:

$$N(t) = 0.0031t^2 + 2.36t + 180.5 \quad \text{million people.}$$

Find $N'(t)$, and explain $N'(10)$ and $N'(60)$.

*Solution.* Term by term, $N'(t) = 0.0062t + 2.36$ million people per year.

- $N'(10) = 0.062 + 2.36 \approx 2.42$. In 1970 the population was growing by about 2.42 million people per year.
- $N'(60) = 0.372 + 2.36 \approx 2.73$. For 2020 the model says about 2.73 million people per year.

**Test the model.** From 2020 to 2025, the real average rate was

$$\frac{341.9 - 331.8}{5} \approx 2.02 \text{ million people per year.}$$

This is lower than the model says. The model fits the *population* well over 65 years, but it does not show that the *growth* was slower in recent years. A model can be good for a value and weaker for a rate.

**Python Example 4 (Model the population and its growth).** This block fits the model and compares its derivative with the real yearly changes.

```python
import numpy as np
import matplotlib.pyplot as plt

# U.S. population, thousands of people, each year from 1960 to 2025 (B230RC0A052NBEA, FRED)
people = [
    180760, 183742, 186590, 189300, 191927, 194347, 196599, 198752, 200745, 202736, 205089,
    207692, 209924, 211939, 213898, 215981, 218086, 220289, 222629, 225106, 227726, 230008,
    232218, 234333, 236394, 238506, 240683, 242843, 245061, 247387, 250181, 253530, 256922,
    260282, 263455, 266588, 269714, 272958, 276154, 279328, 282398, 285225, 287955, 290626,
    293262, 295993, 298818, 301696, 304543, 307240, 309839, 312295, 314725, 317099, 319601,
    322113, 324609, 326860, 328794, 330513, 331840, 332503, 334350, 337087, 340095, 341944
]
N = np.array(people) / 1000              # millions
t = np.arange(len(N))                    # 0 = 1960

a, b, c = np.polyfit(t, N, 2)
print(f"N(t)  = {a:.4f} t^2 + {b:.2f} t + {c:.1f}")
print(f"N'(t) = {2*a:.4f} t + {b:.2f}")

change = np.diff(N)                      # the real change from one year to the next
year = 1970                              # CHANGE the year
k = year - 1960
print(f"{year}: model {2*a*k + b:.2f}, real change in the next year {change[k]:.2f} (million people per year)")

plt.bar(1960 + t[:-1], change, color="lightsteelblue", label="real change in one year")
plt.plot(1960 + t, 2*a*t + b, color="firebrick", label="derivative of the model")
plt.xlabel("year")
plt.ylabel("million people per year")
plt.legend()
plt.show()
```

*Result:*

```text
N(t)  = 0.0031 t^2 + 2.36 t + 180.5
N'(t) = 0.0062 t + 2.36
1970: model 2.42, real change in the next year 2.60 (million people per year)
```

![Python graph. Blue bars show the change in population for each year. A red line, the derivative of the model, rises slowly through the bars](figures/python/py_11_5_4.png)

*Read it:* the red line shows the general growth, and the bars show each year. The bars go up and down, and the shortest bar is for the change from 2020 to 2021.

*Data source:* U.S. Bureau of Economic Analysis, Population (B230RC0A052NBEA), yearly, from [FRED, Federal Reserve Bank of St. Louis](https://fred.stlouisfed.org/series/B230RC0A052NBEA), accessed December 28, 2026. The table is rounded to 0.1 million. The model is our own.

## 11.5.9 Exercises

### Quick Check

1. What is the derivative of $f(x) = 12$?
2. True or false: the derivative of $x^{-2}$ is $-2x^{-1}$.
3. The marginal cost at 100 items is \$8 per item. About how much does item number 101 cost?

### Basic Practice

Find the derivative.

4. $f(x) = 7x^3 - 4x^2 + x - 6$
5. $f(x) = \dfrac{x^4}{2} + 3x$
6. $y = \dfrac{9}{x^2}$
7. $y = 10\sqrt x - x$
8. $f(x) = x^{5/2} + 2x^{-1}$
9. $f(x) = (x + 3)(x - 5)$
10. $f(x) = \dfrac{2x^3 - 8x^2}{x}$
11. Find the tangent line to $f(x) = x^2 + \dfrac4x$ at $x = 2$.
12. Where does $f(x) = 2x^3 - 9x^2 + 12x$ have a horizontal tangent line? Give the values of $x$.

### Applications

*The situations and numbers in Exercises 13 to 16 are made up.*

13. **Marginal cost.** The cost of $x$ bicycles is $C(x) = 2000 + 150x - 0.3x^2$ dollars, for $0 \le x \le 200$. Find $C'(100)$ and explain it. Compare it with the exact cost of bicycle number 101.
14. **Marginal profit.** A phone case sells at the price $p = 25 - 0.02x$ dollars. The cost is $C(x) = 5x + 1500$ dollars. Find $P(x)$, $P'(300)$, and the number $x$ where $P'(x) = 0$.
15. **Advertising.** With $x$ thousand dollars of advertising, a shop sells $S(x) = 40\sqrt x + 100$ items per week. Find $S'(4)$ and $S'(25)$. What do the two numbers say about more advertising?
16. **A reservoir.** The water in a small reservoir after $t$ hours is $V(t) = 900 - 60t + t^2$ thousand gallons, for $0 \le t \le 30$. How fast is the water changing at $t = 10$?

### Conceptual Understanding

17. Two companies have the cost functions $C(x) = 5x + 100$ and $K(x) = 5x + 9000$. What can you say about their marginal costs? Why?
18. A classmate says: "The derivative of $\dfrac{1}{x^4}$ is $\dfrac{1}{4x^3}$." Find the mistake, and give the correct derivative.
19. The marginal revenue is \$12 per item and the marginal cost is \$15 per item. Is it a good idea to make one more item? Explain.

### Explore with tables and graphs

20. **Table.** For the coffee company, complete the table. For which $x$ is the change from one more bag closest to $P'(x)$?

    | $x$ (bags) | 100 | 200 | 300 |
    |---|---|---|---|
    | $P'(x)$ | | | |
    | $P(x + 1) - P(x)$ | | | |

21. **Graph.** Use the right side of Figure 11.16. Is the marginal profit positive or negative at 400 bags? What does it mean for the company?
22. **Real data.** Use $N'(t)$ from Example 11.5.8 for the year 2000. Compare it with the real average rate from 1995 (266.6 million people) to 2005 (296.0 million people).
23. **Match.** Here are three functions: $f(x) = x^2$, $g(x) = x^3$ and $k(x) = \sqrt x$. Which one has a derivative that is never negative, and equal to 0 only at $x = 0$?

### Challenge

24. Find $a$ and $b$ so that the parabola $y = ax^2 + bx$ goes through the point $(1, 5)$ with slope 8 at that point.
25. The coffee company of Example 11.5.7 rents a larger room, and its fixed cost rises from \$500 to \$800. Does the best number of bags change? Explain with the derivative.

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** 0.

**2.** False. $-2 - 1 = -3$, so the derivative is $-2x^{-3}$.

**3.** About \$8.
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** $f'(x) = 21x^2 - 8x + 1$

**5.** $f'(x) = 2x^3 + 3$

**6.** $y = 9x^{-2}$, so $\dfrac{dy}{dx} = -18x^{-3} = -\dfrac{18}{x^3}$

**7.** $y = 10x^{1/2} - x$, so $\dfrac{dy}{dx} = 5x^{-1/2} - 1 = \dfrac{5}{\sqrt x} - 1$

**8.** $f'(x) = \dfrac52 x^{3/2} - 2x^{-2} = \dfrac52 x^{3/2} - \dfrac{2}{x^2}$

**9.** $f(x) = x^2 - 2x - 15$, so $f'(x) = 2x - 2$

**10.** $f(x) = 2x^2 - 8x$ for $x \neq 0$, so $f'(x) = 4x - 8$

**11.** $f(2) = 4 + 2 = 6$. $f'(x) = 2x - \dfrac{4}{x^2}$, so $f'(2) = 4 - 1 = 3$. The line is $y = 6 + 3(x - 2) = 3x$.

**12.** $f'(x) = 6x^2 - 18x + 12 = 6(x - 1)(x - 2)$. The tangent line is horizontal at $x = 1$ and at $x = 2$.
```

```{admonition} Solutions to Applications (13 to 16)
:class: dropdown
**13.** $C'(x) = 150 - 0.6x$, so $C'(100) = 90$ dollars per bicycle. At 100 bicycles, one more costs about \$90. The exact cost is $C(101) - C(100) = 14{,}089.70 - 14{,}000 = 89.70$ dollars.

**14.** $P(x) = 25x - 0.02x^2 - 5x - 1500 = -0.02x^2 + 20x - 1500$. $P'(x) = -0.04x + 20$, so $P'(300) = 8$ dollars per case. $P'(x) = 0$ at $x = 500$ cases.

**15.** $S'(x) = \dfrac{20}{\sqrt x}$, so $S'(4) = 10$ and $S'(25) = 4$ items per week for each additional thousand dollars. More advertising still helps, but each additional thousand dollars helps less.

**16.** $V'(t) = -60 + 2t$, so $V'(10) = -40$. The water is falling by 40 thousand gallons per hour.
```

```{admonition} Solutions to Conceptual Understanding (17 to 19)
:class: dropdown
**17.** Both are \$5 per item. The fixed cost is a constant, and its derivative is 0.

**18.** The classmate used the power rule on the denominator only. Write $x^{-4}$ first. The derivative is $-4x^{-5} = -\dfrac{4}{x^5}$.

**19.** No. The marginal profit is $12 - 15 = -3$ dollars per item, so one more item lowers the profit by about \$3.
```

```{admonition} Solutions to Explore with tables and graphs (20 to 23)
:class: dropdown
**20.** $P'(x)$: 10, 6, 2. $P(x + 1) - P(x)$: 9.98, 5.98, 1.98. The difference is 2 cents every time, so all three are equally close.

**21.** Negative: $P'(400) = -2$. At 400 bags, one more bag lowers the profit by about \$2. The company should make fewer.

**22.** $N'(40) = 0.248 + 2.36 \approx 2.61$ million people per year. The real average rate was $\displaystyle \frac{296.0 - 266.6}{10} = 2.94$ million people per year, so the model is too low there.

**23.** $g(x) = x^3$. Its derivative $3x^2$ is 0 only at $x = 0$ and positive everywhere else.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** The point gives $a + b = 5$. The slope gives $2a + b = 8$. Subtract: $a = 3$, and then $b = 2$.

**25.** No. The profit becomes $-0.02x^2 + 14x - 800$, and its derivative is still $-0.04x + 14$. The best number is still 350 bags. The company earns \$300 less, but a constant does not change the derivative.
```

## 11.5.10 Summary

To find derivatives quickly, first write every term as a **power** of $x$. Then use the **power rule**: $\displaystyle \frac{d}{dx}(x^n) = nx^{n-1}$. A number in front stays in front, a constant term disappears, and a sum is differentiated term by term. Products and quotients must be simplified first, or wait for Section 11.6. In business, the derivative is called **marginal**: marginal cost $C'(x)$, marginal revenue $R'(x)$ and marginal profit $P'(x)$. Each one estimates the effect of one more item, in dollars per item.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for the coffee company: *You should roast more than 200 bags per week, but not more than 350.* Use the words **one more bag**, **marginal profit** and **zero**.
```

**Looking ahead.** Revenue is a price times a number of items. What if both change at the same time? Section 11.6 gives the rules for products and quotients.

*Parallel reading:* E-text, Section 11.5 (Techniques for Finding Derivatives).
