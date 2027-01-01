# 13.5 The Fundamental Theorem of Calculus

In fiscal year 2015, the U.S. government spent 439 billion dollars more than it took in. This difference is called the **deficit**. In 2019, the deficit was 984 billion dollars. It grew in every year between.

The deficit is a rate: billions of dollars *per year*. How much was it in the five years together? Section 13.4 gives you an estimate with rectangles. In this section you will find such totals exactly, in two steps, and without any rectangles. The tool is the antiderivative. That areas and derivatives belong together is one of the most important discoveries in mathematics.

<!-- photo -->
```{figure} figures/photos/treasury.jpg
:alt: A large gray building with tall columns, seen from above. Behind it are trees and the tall white Washington Monument

The building of the U.S. Department of the Treasury in Washington, D.C. Photo: [MeanieHyaena](https://commons.wikimedia.org/wiki/File:Us-treasury-building.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
```
<!-- /photo -->

**Contents**

- 13.5.1 Why an antiderivative gives the area
- 13.5.2 The Fundamental Theorem
- 13.5.3 Definite integrals with substitution
- 13.5.4 Integral or area?
- 13.5.5 The total change
- 13.5.6 Step-by-step calculations
- 13.5.7 Use Python
- 13.5.8 Explore real data: the federal deficit
- 13.5.9 Exercises
- 13.5.10 Summary

```{admonition} Objectives for this section
**You will understand:**

- how areas and antiderivatives belong together;
- the difference between a definite integral and an area.

**You will be able to:**

- find definite integrals with the Fundamental Theorem;
- change the limits in a substitution;
- find the area between a graph and the $x$-axis;
- find the total change of a quantity from its rate.
```

## 13.5.1 Why an antiderivative gives the area

Let $A(x)$ be the area under the graph of $f$ from $a$ to $x$. If you move $x$ a little to the right, by $h$, the area grows by a thin strip.

![A curve with a shaded area from a to x, and a thin strip from x to x plus h in another color](figures/fig_13_8_strip.png)

*Figure 13.8. The new strip is almost a rectangle with height $f(x)$ and width $h$.*

The strip has the area $A(x + h) - A(x) \approx f(x) \cdot h$. Divide by $h$:

$$\frac{A(x + h) - A(x)}{h} \approx f(x).$$

The left side is the difference quotient from Section 11.4. For $h \to 0$ it becomes the derivative, and the strip becomes a perfect rectangle. So $A'(x) = f(x)$. **The area function is an antiderivative of $f$.**

## 13.5.2 The Fundamental Theorem

```{admonition} Theorem 13.5.1 (Fundamental Theorem of Calculus)
Let $f$ be continuous from $a$ to $b$, and let $F$ be any antiderivative of $f$. Then

$$\int_a^b f(x)\,dx = F(b) - F(a).$$

We write $F(b) - F(a)$ as $\Big[F(x)\Big]_a^b$.
```

There are two steps: find an antiderivative, and subtract its values. *Top limit first, minus bottom limit.*

**You do not need $+ C$.** It cancels: $\big(F(b) + C\big) - \big(F(a) + C\big) = F(b) - F(a)$.

**Example 13.5.1.** Find $\displaystyle\int_0^4 (x^2 + 1)\,dx$.

*Solution.*

$$\left[\frac{x^3}{3} + x\right]_0^4 = \left(\frac{64}{3} + 4\right) - 0 = \frac{76}{3} \approx 25.33$$

In Section 13.4.3, you needed 1,000 rectangles to come close to this number.

**Example 13.5.2.** Find: (a) $\displaystyle\int_1^4 \frac{12}{x}\,dx$ (b) $\displaystyle\int_0^2 e^{3x}\,dx$ (c) $\displaystyle\int_1^9 (3\sqrt{x} - 2)\,dx$

*Solution.*

(a) $\Big[12\ln|x|\Big]_1^4 = 12\ln 4 - 12\ln 1 = 12\ln 4 \approx 16.64$

(b) $\left[\dfrac{e^{3x}}{3}\right]_0^2 = \dfrac{e^6}{3} - \dfrac{e^0}{3} = \dfrac{e^6 - 1}{3} \approx 134.14$

(c) $\Big[2x^{3/2} - 2x\Big]_1^9 = (54 - 18) - (2 - 2) = 36$

```{admonition} Common Mistakes
:class: warning
**Thinking that the value at 0 is always 0.** In (b), $e^0 = 1$, so the bottom limit gives $\displaystyle \frac13$. Always put it in.

**Losing a minus sign.** Write $F(a)$ in parentheses: $F(b) - \big(F(a)\big)$.

**Using $f$ instead of $F$.** $f(b) - f(a)$ is the change of the *rate*, not the total.
```

**Quick Check 1.** Find $\displaystyle\int_1^2 4x^3\,dx$.

```{admonition} Answer to Quick Check 1
:class: dropdown
$\Big[x^4\Big]_1^2 = 16 - 1 = 15$
```

## 13.5.3 Definite integrals with substitution

If you substitute, the limits must change too. The limits 0 and 2 below are values of $x$. The new ones must be values of $u$.

```{admonition} Method 13.5.2 (Change the limits)
1. Choose $u$, and find $du$, as in Section 13.2.
2. Put the old limits into $u$. This gives the new limits.
3. Integrate in $u$, and use the new limits. You do not go back to $x$.
```

**Example 13.5.3.** Find $\displaystyle\int_0^2 x(x^2 + 1)^3\,dx$.

*Solution.* Let $u = x^2 + 1$. Then $du = 2x\,dx$, so $\displaystyle x\,dx = \frac12\,du$.

New limits: $x = 0$ gives $u = 1$, and $x = 2$ gives $u = 5$.

$$\frac12\int_1^5 u^3\,du = \frac12\left[\frac{u^4}{4}\right]_1^5 = \frac{625 - 1}{8} = 78$$

*The other way:* go back to $x$ first, and keep the old limits: $\left[\dfrac{(x^2 + 1)^4}{8}\right]_0^2 = \dfrac{625}{8} - \dfrac18 = 78$.

Both ways are right. Just do not mix them.

```{admonition} Common Mistakes
:class: warning
**Old limits with the new variable.** $\displaystyle \frac12\Big[\frac{u^4}{4}\Big]_0^2 = 2$ is wrong. The numbers 0 and 2 belong to $x$, not to $u$.
```

**Quick Check 2.** For $\displaystyle\int_1^3 (2x - 1)^5\,dx$ with $u = 2x - 1$, what are the new limits?

```{admonition} Answer to Quick Check 2
:class: dropdown
$x = 1$ gives $u = 1$, and $x = 3$ gives $u = 5$.
```

## 13.5.4 Integral or area?

The definite integral counts area below the axis as minus. If you want the real *area*, split the integral where the graph crosses the axis.

```{admonition} Method 13.5.3 (Area between a graph and the $x$-axis)
1. Solve $f(x) = 0$ to find where the graph crosses the axis between $a$ and $b$.
2. Integrate each part separately.
3. Make every result positive, and add.
```

**Example 13.5.4.** For $f(x) = x^2 - 4$ from 0 to 3, find (a) the definite integral (b) the area between the graph and the $x$-axis.

![The curve x squared minus 4 from 0 to 3. The part from 0 to 2 below the axis and the part from 2 to 3 above the axis are shaded in two colors](figures/fig_13_9_area.png)

*Figure 13.9. A large part below the axis and a small part above it.*

<!-- live -->
**Interactive figure for Section 13.5: The integral from 0 to b.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/13-5.html" title="Interactive figure: The integral from 0 to b" loading="lazy"></iframe>

<a href="../_static/interactive/13-5.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** For which $b > 0$ is the integral 0? Is the area 0 there?

```{admonition} Answer
:class: dropdown
At $b = 4$. The integral is $4 - 4 = 0$, but the total area is $4 + 4 = 8$.
```
<!-- /live -->

*Solution.* An antiderivative is $F(x) = \dfrac{x^3}{3} - 4x$.

(a) $F(3) - F(0) = (9 - 12) - 0 = -3$.

(b) $x^2 - 4 = 0$ at $x = 2$. Split there:

- from 0 to 2: $F(2) - F(0) = \dfrac83 - 8 = -\dfrac{16}{3}$, so the area is $\dfrac{16}{3}$;
- from 2 to 3: $F(3) - F(2) = -3 + \dfrac{16}{3} = \dfrac73$.

The area is $\dfrac{16}{3} + \dfrac73 = \dfrac{23}{3} \approx 7.67$.

## 13.5.5 The total change

```{admonition} Rule 13.5.4 (Total change)
If $F'(t)$ is the rate of change of a quantity $F$, then the total change from $t = a$ to $t = b$ is

$$\int_a^b F'(t)\,dt = F(b) - F(a).$$
```

You do not need to know $F(a)$ or $F(b)$ themselves. The rate is enough for the *change*.

**Example 13.5.5 (Cost).** The marginal cost of $x$ lamps is $C'(x) = 0.06x^2 - 1.2x + 20$ dollars per lamp (made up). The company makes 100 lamps instead of 50. How much more does this cost?

*Solution.*

$$\int_{50}^{100} (0.06x^2 - 1.2x + 20)\,dx = \Big[0.02x^3 - 0.6x^2 + 20x\Big]_{50}^{100} = 16{,}000 - 2000 = 14{,}000$$

It costs \$14,000 more. The fixed cost does not matter, because it is the same for 50 and for 100 lamps.

**Example 13.5.6 (Bike trips).** $t$ days after the start, people take trips with a new bike service at the rate $r(t) = 300e^{0.1t}$ trips per day (made up). How many trips do they take in the first 10 days?

*Solution.* $\displaystyle\int_0^{10} 300e^{0.1t}\,dt = \Big[3000e^{0.1t}\Big]_0^{10} = 3000e - 3000 \approx 5155$ trips.

**Quick Check 3.** The temperature changes at the rate $T'(t) = 6 - 2t$ degrees per hour. By how much does it change from $t = 0$ to $t = 4$?

```{admonition} Answer to Quick Check 3
:class: dropdown
$\Big[6t - t^2\Big]_0^4 = 24 - 16 = 8$ degrees warmer.
```

## 13.5.6 Step-by-step calculations

**Step-by-step 1 (Polynomial).** Find $\displaystyle\int_1^3 (6x^2 - 4x + 5)\,dx$.

| Step | Work |
|---|---|
| 1. Antiderivative. | $F(x) = 2x^3 - 2x^2 + 5x$ |
| 2. Top limit. | $F(3) = 54 - 18 + 15 = 51$ |
| 3. Bottom limit. | $F(1) = 2 - 2 + 5 = 5$ |
| 4. Subtract. | $51 - 5$ |
| **Result** | $46$ |

**Step-by-step 2 (Exponential).** Find $\displaystyle\int_0^5 40e^{-0.2t}\,dt$.

| Step | Work |
|---|---|
| 1. Antiderivative. | $\dfrac{40e^{-0.2t}}{-0.2} = -200e^{-0.2t}$ |
| 2. Top limit. | $-200e^{-1} \approx -73.576$ |
| 3. Bottom limit. | $-200e^0 = -200$ |
| 4. Subtract. | $-73.576 - (-200)$ |
| **Result** | About $126.42$ |

**Step-by-step 3 (Substitution).** Find $\displaystyle\int_0^3 \frac{x}{x^2 + 1}\,dx$.

| Step | Work |
|---|---|
| 1. Choose $u$. | $u = x^2 + 1$, so $\displaystyle x\,dx = \frac12\,du$ |
| 2. New limits. | $x = 0 \to u = 1$ and $x = 3 \to u = 10$ |
| 3. Integral in $u$. | $\displaystyle \dfrac12\displaystyle\int_1^{10} \dfrac1u\,du$ |
| 4. Integrate. | $\dfrac12(\ln 10 - \ln 1)$ |
| **Result** | $\displaystyle \frac12\ln 10 \approx 1.151$ |

**Step-by-step 4 (Area).** Find the area between $f(x) = 6x - 3x^2$ and the $x$-axis from 0 to 3.

| Step | Work |
|---|---|
| 1. Where is $f(x) = 0$? | $3x(2 - x) = 0$ at $x = 0$ and $x = 2$ |
| 2. Antiderivative. | $F(x) = 3x^2 - x^3$ |
| 3. From 0 to 2. | $F(2) - F(0) = 4 - 0 = 4$ |
| 4. From 2 to 3. | $F(3) - F(2) = 0 - 4 = -4$, so the area is 4 |
| **Result** | The area is $4 + 4 = 8$. (The integral from 0 to 3 is 0) |

### Check with the TI-84

1. Press <kbd>math</kbd> <kbd>9</kbd> for `fnInt(`.
2. Check Step-by-step 1: `fnInt(6X²-4X+5,X,1,3)` gives `46`.
3. For the *area* in Step-by-step 4, use the absolute value: `fnInt(abs(6X-3X²),X,0,3)` gives 8. You find `abs(` in <kbd>math</kbd> NUM.

On a test, the calculator is your check. The work with the antiderivative still earns the points.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| `0` or a small number for an area | Parts above and below cancel | Use `abs(` |
| A negative number for a total that must be positive | The limits are exchanged | Smaller limit first |
| `ERROR: DIVIDE BY 0` | The function is not continuous between the limits | The Fundamental Theorem does not work there |
| 46 on the calculator, but not on your paper | Often a sign in $F(a)$ | Put $F(a)$ in parentheses |
```

## 13.5.7 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_13.5_Python.ipynb <notebooks/Section_13.5_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (The theorem in two steps).** The block shows $F$, $F(b)$ and $F(a)$. Then it checks the result with many thin rectangles.

```python
import numpy as np
from sympy import symbols, integrate, lambdify

x = symbols("x")
f = 6*x**2 - 4*x + 5                     # CHANGE the function
a, b = 1, 3                              # CHANGE the limits

F = integrate(f, x)
print("F(x) =", F)
print("F(b) =", F.subs(x, b), " F(a) =", F.subs(x, a))
print("integral =", F.subs(x, b) - F.subs(x, a))

width = (b - a) / 100000
middles = a + width * (np.arange(100000) + 0.5)
print("100,000 rectangles:", round(lambdify(x, f)(middles).sum() * width, 6))
```

*Result:*

```text
F(x) = 2*x**3 - 2*x**2 + 5*x
F(b) = 51  F(a) = 5
integral = 46
100,000 rectangles: 46.0
```

*Read it:* two values of $F$ do the same work as 100,000 rectangles.

**Python Example 2 (New limits).** This block does a substitution in both variables, and shows that the results are equal.

```python
from sympy import symbols, integrate, Rational

x, u = symbols("x u")
inside = x**2 + 1                        # CHANGE u
low, high = 0, 2                         # CHANGE the limits for x

in_x = integrate(x * (x**2 + 1)**3, (x, low, high))              # CHANGE the integrand
new_low, new_high = inside.subs(x, low), inside.subs(x, high)
in_u = integrate(Rational(1, 2) * u**3, (u, new_low, new_high))  # CHANGE the integrand in u

print("new limits:", new_low, "and", new_high)
print("in x:", in_x, "  in u:", in_u)
```

*Result:*

```text
new limits: 1 and 5
in x: 78   in u: 78
```

*Read it:* SymPy takes the limits in the form `(variable, low, high)`.

**Python Example 3 (Integral and area).** `np.abs` makes every height positive. The graph shows both kinds of parts.

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.integrate import quad

def f(x):
    return x**2 - 4                      # CHANGE the function

a, b = 0, 3                              # CHANGE the limits
crossing = [2]                           # CHANGE: where f(x) = 0 between a and b

print("integral:", round(quad(f, a, b)[0], 3))
print("area:    ", round(quad(lambda x: np.abs(f(x)), a, b, points=crossing)[0], 3))

x = np.linspace(a, b, 400)
plt.plot(x, f(x), color="black")
plt.fill_between(x, f(x), where=f(x) >= 0, color="steelblue", alpha=0.5, label="plus")
plt.fill_between(x, f(x), where=f(x) <= 0, color="firebrick", alpha=0.5, label="minus")
plt.axhline(0, color="gray")
plt.legend()
plt.show()
```

*Result:*

```text
integral: -3.0
area:     7.667
```

![Python graph of the curve. The part below the axis is red and the part above the axis is blue](figures/python/py_13_5_3.png)

*Read it:* the numbers agree with Example 13.5.4: $-3$ and $\displaystyle \frac{23}{3} \approx 7.667$.

**Try it.** In Python Example 1, change the function to `12/x` and the limits to 1 and 4. Why does the result look strange?

```{admonition} Answer to Try it
:class: dropdown
SymPy gives the exact value `12*log(4)`. In SymPy, `log` means $\ln$. The rectangles show the decimal: 16.635532.
```

## 13.5.8 Explore real data: the federal deficit

The table shows the U.S. federal deficit in billions of dollars. A fiscal year starts on October 1 of the year before. So fiscal year 2015 went from October 2014 to September 2015.

| Fiscal year | 2015 | 2016 | 2017 | 2018 | 2019 |
|---|---|---|---|---|---|
| Deficit (billions of dollars) | 439 | 587 | 666 | 779 | 984 |

**Example 13.5.7 (Five years together).** Let $t$ be the number of years since the start of fiscal year 2015. A line fitted to these five years gives the rate

$$D(t) = 371 + 128t \quad \text{billion dollars per year.}$$

(a) Find the total deficit of the five years. (b) What does the model say for the next five years, 2020 to 2024?

*Solution.*

(a) $\displaystyle\int_0^5 (371 + 128t)\,dt = \Big[371t + 64t^2\Big]_0^5 = 1855 + 1600 = 3455$ billion dollars. The sum of the table is also 3,455.

(b) $\displaystyle\Big[371t + 64t^2\Big]_5^{10} = (3710 + 6400) - 3455 = 6655$ billion dollars.

**What the model does and does not say.** The real deficits of 2020 to 2024 were 3,132, 2,772, 1,375, 1,695 and 1,833 billion dollars. Together this is 10,807 billion, about 4,150 billion more than the model says. In 2020 the COVID-19 pandemic began. The government spent much more, and many people paid less in taxes. A line from quiet years cannot know this. The integral was right, but the *rate* was wrong. A total can only be as good as the rate that you put in.

**Python Example 4 (The model and what really happened).** This block fits the line to the first five years, integrates it, and compares.

```python
import numpy as np
import matplotlib.pyplot as plt

# U.S. federal deficit, billions of dollars, fiscal years 2015 to 2024 (FYFSD, FRED)
deficit = np.array([439, 587, 666, 779, 984, 3132, 2772, 1375, 1695, 1833])
middle = np.arange(10) + 0.5             # the middle of each fiscal year

D = np.poly1d(np.polyfit(middle[:5], deficit[:5], 1))    # fitted to 2015-2019 only
F = D.integ()                            # antiderivative
print(f"D(t) = {D[0]:.0f} + {D[1]:.0f} t")
print(f"2015-2019: model {F(5) - F(0):.0f}, data {deficit[:5].sum()}")
print(f"2020-2024: model {F(10) - F(5):.0f}, data {deficit[5:].sum()}")

t = np.linspace(0, 10, 50)
plt.bar(middle, deficit, width=0.95, color="lightsteelblue")
plt.plot(t, D(t), color="firebrick", linewidth=2.5)
plt.xticks(middle, range(2015, 2025))
plt.ylabel("deficit (billion dollars per year)")
plt.show()
```

*Result:*

```text
D(t) = 371 + 128 t
2015-2019: model 3455, data 3455
2020-2024: model 6660, data 10807
```

![Python bar graph of the deficits from 2015 to 2024 with the fitted line. The bars of 2020 and 2021 are far above the line](figures/python/py_13_5_4.png)

*Read it:* the bars are rectangles with width 1 year, so their area is the total deficit. The area under the line is the total of the model. The block does not round the line, so its second total is 6,660 and not 6,655.

*Data source:* U.S. Office of Management and Budget and U.S. Department of the Treasury, through FRED, Federal Reserve Bank of St. Louis, [Federal Surplus or Deficit (FYFSD)](https://fred.stlouisfed.org/series/FYFSD), accessed December 28, 2026. The numbers are rounded. The model is our own.

## 13.5.9 Exercises

### Quick Check

1. $F$ is an antiderivative of $f$, $F(2) = 3$ and $F(5) = 10$. Find $\displaystyle\int_2^5 f(x)\,dx$.
2. Why do you not need $+ C$ in a definite integral?
3. True or false: after a substitution, you can use the old limits for $u$.

### Basic Practice

Find the definite integral.

4. $\displaystyle\int_0^2 3x^2\,dx$
5. $\displaystyle\int_1^4 (2x + 1)\,dx$
6. $\displaystyle\int_1^4 \frac{6}{\sqrt{x}}\,dx$
7. $\displaystyle\int_0^1 e^{2x}\,dx$
8. $\displaystyle\int_1^e \frac5x\,dx$
9. $\displaystyle\int_{-1}^2 (x^2 - x)\,dx$
10. $\displaystyle\int_0^1 x(x^2 + 1)^2\,dx$
11. $\displaystyle\int_0^1 3x^2e^{x^3}\,dx$
12. $\displaystyle\int_0^4 \frac{1}{2x + 1}\,dx$

### Applications

*The situations and numbers in Exercises 13 to 16 are made up.*

13. **Cost.** The marginal cost is $C'(x) = 50 - 0.1x + 0.0003x^2$ dollars per item. How much more does it cost to make 200 items than 100 items?
14. **Sales.** After an ad, a store sells at the rate $S'(t) = 500e^{-0.25t}$ items per day. How many items does it sell in the first 4 days?
15. **A leak.** Water leaks out at the rate $r(t) = \dfrac{12}{t + 1}$ liters per hour. How much is lost in the first 5 hours?
16. **A city.** A city grows at the rate $P'(t) = 2 + 0.6\sqrt{t}$ thousand people per year. By how much does it grow from $t = 4$ to $t = 9$?

### Conceptual Understanding

17. Explain in your own words why the area function $A(x)$ has the derivative $f(x)$.
18. A student writes $\displaystyle\int_{-1}^{1} \frac{1}{x^2}\,dx = \left[-\frac1x\right]_{-1}^{1} = -2$. How can you see that this is wrong, and what is the reason?
19. You know the rate at which a company gains customers, from $t = 0$ to $t = 10$. Can you find the number of customers at $t = 10$? What else do you need?

### Explore with tables and graphs

20. **Table.** $F$ is an antiderivative of $f$. Use the table to find $\displaystyle\int_1^3 f(x)\,dx$, $\displaystyle\int_2^4 f(x)\,dx$ and $\displaystyle\int_4^1 f(x)\,dx$.

    | $x$ | 1 | 2 | 3 | 4 |
    |---|---|---|---|---|
    | $F(x)$ | 2 | 5 | 4 | 9 |

21. **Graph.** The graph shows $f(x) = x^2 - 4x + 3$ from 0 to 3. Find the definite integral, and find the area between the graph and the $x$-axis.

    ![Graph of f from 0 to 3. The curve starts at 3, crosses the axis at 1, has its lowest point at (2, minus 1) and comes back to the axis at 3](figures/fig_13_10_parabola.png)

    *Figure 13.10. The graph for Exercise 21.*

22. **Real data.** Use $D(t)$ from Example 13.5.7 to find the total deficit of the fiscal years 2016, 2017 and 2018. Compare it with the table.
23. **Draw.** Sketch $f(t) = 2t$ for $0 \le t \le 3$. Shade the area from 0 to $x$. Find $A(x)$, and sketch it below the first graph.

### Challenge

24. Find the number $b > 0$ with $\displaystyle\int_0^b (2x + 1)\,dx = 12$.
25. Let $\displaystyle A(x) = \displaystyle\int_1^x (t^3 + 2)\,dt$. Find a formula for $A(x)$, and show that $A'(x) = x^3 + 2$.

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** $10 - 3 = 7$

**2.** It is in $F(b)$ and in $F(a)$, so it cancels when you subtract.

**3.** False. The old limits are values of $x$. Put them into $u$ to get the new ones.
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** $\big[x^3\big]_0^2 = 8$

**5.** $\big[x^2 + x\big]_1^4 = 20 - 2 = 18$

**6.** $\big[12\sqrt{x}\big]_1^4 = 24 - 12 = 12$

**7.** $\displaystyle \left[\frac{e^{2x}}{2}\right]_0^1 = \frac{e^2 - 1}{2} \approx 3.19$

**8.** $\big[5\ln|x|\big]_1^e = 5 - 0 = 5$

**9.** $\displaystyle \left[\frac{x^3}{3} - \frac{x^2}{2}\right]_{-1}^2 = \frac23 - \left(-\frac56\right) = \frac32$

**10.** $u = x^2 + 1$, limits 1 and 2: $\displaystyle \frac12\left[\frac{u^3}{3}\right]_1^2 = \frac{8 - 1}{6} = \frac76$

**11.** $u = x^3$, limits 0 and 1: $\big[e^u\big]_0^1 = e - 1 \approx 1.72$

**12.** $u = 2x + 1$, limits 1 and 9: $\displaystyle \frac12\ln 9 = \ln 3 \approx 1.10$
```

```{admonition} Solutions to Applications (13 to 16)
:class: dropdown
**13.** $\big[50x - 0.05x^2 + 0.0001x^3\big]_{100}^{200} = 8800 - 4600 = 4200$ dollars

**14.** $\big[-2000e^{-0.25t}\big]_0^4 = 2000 - 2000e^{-1} \approx 1264$ items

**15.** $\big[12\ln(t + 1)\big]_0^5 = 12\ln 6 \approx 21.5$ liters

**16.** $\big[2t + 0.4t^{3/2}\big]_4^9 = 28.8 - 11.2 = 17.6$ thousand people
```

```{admonition} Solutions to Conceptual Understanding (17 to 19)
:class: dropdown
**17.** If $x$ grows by a small $h$, the area grows by a strip with height about $f(x)$ and width $h$. So the area grows at the rate $\displaystyle \frac{f(x) \cdot h}{h} = f(x)$.

**18.** $\displaystyle \frac{1}{x^2}$ is always positive, so the result cannot be negative. The function is not continuous at $x = 0$, between the limits. So the Fundamental Theorem does not work here.

**19.** You can find only the *change* from 0 to 10. You also need the number of customers at one time, for example at $t = 0$.
```

```{admonition} Solutions to Explore with tables and graphs (20 to 23)
:class: dropdown
**20.** $4 - 2 = 2$, $\;9 - 5 = 4$ and $2 - 9 = -7$.

**21.** $\displaystyle F(x) = \frac{x^3}{3} - 2x^2 + 3x$, with $F(0) = 0$, $\displaystyle F(1) = \frac43$ and $F(3) = 0$. The integral is 0. The area is $\displaystyle \frac43 + \frac43 = \frac83$.

**22.** These are the years from $t = 1$ to $t = 4$: $\big[371t + 64t^2\big]_1^4 = 2508 - 435 = 2073$ billion dollars. The table gives $587 + 666 + 779 = 2032$ billion, about 2% less.

**23.** The area is a triangle: $\displaystyle A(x) = \frac12 \cdot x \cdot 2x = x^2$. Its graph is a parabola from $(0, 0)$ to $(3, 9)$, and its slope is $2x$, the height of the first graph.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** $b^2 + b = 12$, so $(b + 4)(b - 3) = 0$. Because $b > 0$, $b = 3$.

**25.** $\displaystyle A(x) = \left[\frac{t^4}{4} + 2t\right]_1^x = \frac{x^4}{4} + 2x - \frac94$. Then $A'(x) = x^3 + 2$, the function inside the integral.
```

## 13.5.10 Summary

The **Fundamental Theorem of Calculus** says $\displaystyle \int_a^b f(x)\,dx = F(b) - F(a)$, where $F$ is any antiderivative of $f$. The constant $C$ cancels. In a substitution, change the limits, or go back to $x$ first, but do not mix the two ways. The integral of a rate is the **total change**. For the *area* between a graph and the axis, split the integral at the zeros and make every part positive. The function must be continuous between the limits.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for a classmate: *Why can two numbers, $F(a)$ and $F(b)$, replace thousands of rectangles?* Use the words **antiderivative**, **strip** and **total change**.
```

**Looking ahead.** In Section 13.6 you will use definite integrals for areas *between* two curves. With them you can measure the total profit, the trade deficit, and the money that buyers save in a market.

*Parallel reading:* E-text, Section 13.5 (The Fundamental Theorem of Calculus).
