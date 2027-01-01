# 13.6 Applications of Integrals

Every year, the United States sells goods and services to other countries. These are its **exports**. It also buys from other countries. These are its **imports**. In 2025, the exports were about 3,341 billion dollars, and the imports were about 4,262 billion dollars.

If you draw both amounts for many years, you get two curves, with a gap between them. The gap is the trade deficit. What is the total of all these gaps? It is the *area between the two curves*. In this section you will use such areas to measure trade, profit, and the money that buyers and sellers gain in a market.

<!-- photo -->
```{figure} figures/photos/port.jpg
:alt: Tall cranes at the edge of the water at night, with a small ship in front of them

Cranes for loading ships at the Port of Oakland, California. Photo: [Tony Webster](https://commons.wikimedia.org/wiki/File:Port_of_Oakland_Cranes_(15389761152).jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
```
<!-- /photo -->

**Contents**

- 13.6.1 The area between two curves
- 13.6.2 When the curves cross
- 13.6.3 The total profit
- 13.6.4 What buyers save: consumers' surplus
- 13.6.5 What sellers gain: producers' surplus
- 13.6.6 Step-by-step calculations
- 13.6.7 Use Python
- 13.6.8 Explore real data: exports and imports
- 13.6.9 Exercises
- 13.6.10 Summary

```{admonition} Objectives for this section
**You will understand:**

- what the area between two rates means;
- why buyers and sellers both gain in a market.

**You will be able to:**

- find the area between two curves, also when they cross;
- find the best time to stop, and the total profit until then;
- find the consumers' surplus and the producers' surplus.
```

## 13.6.1 The area between two curves

Think of thin rectangles again. Between two curves, the height of a rectangle is the *top* value minus the *bottom* value.

```{admonition} Rule 13.6.1 (Area between two curves)
If $f(x) \ge g(x)$ from $x = a$ to $x = b$, then the area between the graphs is

$$\int_a^b \big(f(x) - g(x)\big)\,dx = \int_a^b (\text{top} - \text{bottom})\,dx.$$
```

This also works below the $x$-axis. The height "top minus bottom" is never negative.

**Example 13.6.1.** Find the area between $f(x) = x + 2$ and $g(x) = x^2$.

![A line and a parabola. The area between them from x = minus 1 to x = 2 is shaded, with one thin rectangle](figures/fig_13_11_between.png)

*Figure 13.11. The height of the thin rectangle is top minus bottom.*

*Solution.* First find where the graphs meet: $x^2 = x + 2$, so $x^2 - x - 2 = (x - 2)(x + 1) = 0$. They meet at $x = -1$ and $x = 2$. Between them the line is on top: at $x = 0$ it has the height 2, and the parabola has 0.

$$\int_{-1}^{2} (x + 2 - x^2)\,dx = \left[\frac{x^2}{2} + 2x - \frac{x^3}{3}\right]_{-1}^{2} = \frac{10}{3} - \left(-\frac76\right) = \frac92$$

```{admonition} Common Mistakes
:class: warning
**Bottom minus top.** Then you get $\displaystyle -\frac92$. A negative area tells you that you exchanged the curves.

**Forgetting parentheses.** Top minus bottom is $x + 2 - (x^2)$. If the bottom has more than one term, the minus sign belongs to all of them.

**Guessing the limits.** If the question gives no limits, solve $f(x) = g(x)$.
```

**Quick Check 1.** Find the area between $y = 4$ and $y = x^2$.

```{admonition} Answer to Quick Check 1
:class: dropdown
They meet at $x = -2$ and $x = 2$: $\displaystyle\int_{-2}^{2} (4 - x^2)\,dx = \frac{32}{3} \approx 10.67$.
```

## 13.6.2 When the curves cross

If the curves cross, the top and the bottom are exchanged. So split the integral at each crossing point.

**Example 13.6.2.** Find the area between $y = 2x$ and $y = x^2$ from $x = 0$ to $x = 3$.

*Solution.* $x^2 = 2x$ at $x = 0$ and $x = 2$. From 0 to 2 the line is on top. From 2 to 3 the parabola is on top.

$$\int_0^2 (2x - x^2)\,dx + \int_2^3 (x^2 - 2x)\,dx = \frac43 + \frac43 = \frac83$$

## 13.6.3 The total profit

If one curve is the rate at which money comes in, and the other is the rate at which money goes out, then the area between them is the total profit.

**Example 13.6.3 (When to stop).** After $t$ years, a machine earns money at the rate $E(t) = 120 - 3t^2$ thousand dollars per year. The repairs cost $K(t) = 20 + t^2$ thousand dollars per year. (The numbers are made up.) When should the company stop using it? What is the total profit until then?

![A falling curve for earnings and a rising curve for repairs. They meet at t = 5, and the area between them is shaded](figures/fig_13_12_machine.png)

*Figure 13.12. The profit per year is the gap between the curves. After 5 years there is no gap left.*

*Solution.* It is worth using the machine as long as it earns more than it costs. Stop when both rates are equal:

$$120 - 3t^2 = 20 + t^2 \quad\Rightarrow\quad 100 = 4t^2 \quad\Rightarrow\quad t = 5 \text{ years.}$$

$$\int_0^5 \big((120 - 3t^2) - (20 + t^2)\big)\,dt = \int_0^5 (100 - 4t^2)\,dt = \left[100t - \frac{4t^3}{3}\right]_0^5 = \frac{1000}{3} \approx 333.3$$

The total profit is about \$333,300.

This is the rule from Section 12.3 in a new form: at the best point, *marginal revenue equals marginal cost*.

**Quick Check 2.** Why is it wrong to use the machine for 6 years, although it still earns money in year 6?

```{admonition} Answer to Quick Check 2
:class: dropdown
After $t = 5$ the repairs cost more than the machine earns. Each extra day makes the total profit smaller.
```

## 13.6.4 What buyers save: consumers' surplus

A concert ticket costs \$64. One fan would pay \$90 for it, and another one \$70. The first fan "saves" \$26, and the second one saves \$6. If you add this for *all* buyers, you get the **consumers' surplus**.

The demand function $D(x)$ gives the price at which $x$ items sell. The supply function $S(x)$ gives the price at which the sellers offer $x$ items. The curves meet at the **equilibrium** $(x_0, p_0)$. There, the buyers want exactly as many items as the sellers offer.

```{admonition} Definition 13.6.2 (Surplus)
Let $(x_0, p_0)$ be the equilibrium.

$$\text{Consumers' surplus} = \int_0^{x_0} \big(D(x) - p_0\big)\,dx$$

$$\text{Producers' surplus} = \int_0^{x_0} \big(p_0 - S(x)\big)\,dx$$
```

![A falling demand curve and a rising supply line. They meet at (6, 64). The area above the price line and below the demand is one color. The area below the price line and above the supply is another color](figures/fig_13_13_surplus.png)

*Figure 13.13. The market of Example 13.6.4. The buyers gain the upper area, and the sellers gain the lower one.*

<!-- live -->
**Interactive figure for Section 13.6: What buyers and sellers gain.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/13-6.html" title="Interactive figure: What buyers and sellers gain" loading="lazy"></iframe>

<a href="../_static/interactive/13-6.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** Move $x$ from 6 to 14. When is the gain of buyers and sellers together the largest?

```{admonition} Answer
:class: dropdown
At $x = 10$, where demand and supply are equal. Together they gain 200 thousand dollars.
```
<!-- /live -->

**Example 13.6.4 (Consumers).** For $x$ thousand tickets, the demand is $D(x) = 100 - x^2$ dollars, and the supply is $S(x) = 4x + 40$ dollars. (The numbers are made up.) Find the equilibrium and the consumers' surplus.

*Solution.* $100 - x^2 = 4x + 40$ gives $x^2 + 4x - 60 = (x - 6)(x + 10) = 0$. Only $x_0 = 6$ makes sense. The price is $p_0 = 4(6) + 40 = 64$ dollars.

$$\int_0^6 (100 - x^2 - 64)\,dx = \left[36x - \frac{x^3}{3}\right]_0^6 = 216 - 72 = 144$$

**The unit:** the height is in dollars per ticket, and the width is in thousand tickets. So the consumers' surplus is 144 thousand dollars.

## 13.6.5 What sellers gain: producers' surplus

Some sellers would offer a ticket for only \$45. They get \$64. This extra money is their gain.

**Example 13.6.5 (Producers).** Find the producers' surplus in the market of Example 13.6.4.

*Solution.*

$$\int_0^6 \big(64 - (4x + 40)\big)\,dx = \int_0^6 (24 - 4x)\,dx = \Big[24x - 2x^2\Big]_0^6 = 144 - 72 = 72$$

The sellers gain 72 thousand dollars more than the lowest prices they would accept.

*Check with geometry:* $S$ is a line, so the area is a triangle: $\displaystyle \frac12 \cdot 6 \cdot 24 = 72$.

```{admonition} Common Mistakes
:class: warning
**Integrating $D(x)$ alone.** $\displaystyle \int_0^{x_0} D(x)\,dx$ is all the money the buyers *would* pay. Subtract what they really pay, $x_0 \cdot p_0$.

**Using $p_0$ as a limit.** The limits are values of $x$: from 0 to $x_0$.

**Mixing up the two.** Consumers: demand minus price. Producers: price minus supply.
```

**Quick Check 3.** The price in a market is above the equilibrium because of a new rule. Do the buyers gain more or less?

```{admonition} Answer to Quick Check 3
:class: dropdown
Less. The area between the demand curve and the price line gets smaller.
```

## 13.6.6 Step-by-step calculations

**Step-by-step 1 (Area between curves).** Find the area between $y = 6 - x^2$ and $y = x$.

| Step | Work |
|---|---|
| 1. Where do they meet? | $6 - x^2 = x$, so $(x + 3)(x - 2) = 0$: $x = -3$ and $x = 2$ |
| 2. What is on top? | At $x = 0$: $6 > 0$, so $y = 6 - x^2$ |
| 3. Integral. | $\displaystyle\int_{-3}^2 (6 - x^2 - x)\,dx = \left[6x - \frac{x^3}{3} - \frac{x^2}{2}\right]_{-3}^2$ |
| 4. Limits. | $\dfrac{22}{3} - \left(-\dfrac{27}{2}\right)$ |
| **Result** | $\dfrac{125}{6} \approx 20.83$ |

**Step-by-step 2 (Consumers' surplus).** The demand is $D(x) = 80e^{-0.05x}$ dollars, and 10 thousand items are sold (made up).

| Step | Work |
|---|---|
| 1. Price. | $p_0 = 80e^{-0.5} \approx 48.52$ dollars |
| 2. Area under the demand. | $\Big[-1600e^{-0.05x}\Big]_0^{10} = 1600 - 1600e^{-0.5} \approx 629.55$ |
| 3. What the buyers pay. | $10 \cdot 80e^{-0.5} \approx 485.22$ |
| 4. Subtract. | $629.55 - 485.22$ |
| **Result** | About 144.33 thousand dollars |

**Step-by-step 3 (Producers' surplus).** The supply is $S(x) = 10 + 3\sqrt{x}$ dollars, and 25 thousand items are sold (made up).

| Step | Work |
|---|---|
| 1. Price. | $p_0 = 10 + 3\sqrt{25} = 25$ dollars |
| 2. Price minus supply. | $25 - (10 + 3\sqrt{x}) = 15 - 3\sqrt{x}$ |
| 3. Integrate. | $\Big[15x - 2x^{3/2}\Big]_0^{25}$ |
| 4. Limits. | $375 - 250$ |
| **Result** | 125 thousand dollars |

**Step-by-step 4 (Total profit).** A shop's revenue comes in at the rate $60 - 2t$, and its cost goes out at the rate $12 + 2t$, both in thousand dollars per month (made up). When should it close, and what is the profit until then?

| Step | Work |
|---|---|
| 1. Equal rates. | $60 - 2t = 12 + 2t$, so $t = 12$ |
| 2. Top minus bottom. | $48 - 4t$ |
| 3. Integrate. | $\Big[48t - 2t^2\Big]_0^{12}$ |
| 4. Limits. | $576 - 288$ |
| **Result** | Close after 12 months, with a profit of 288 thousand dollars |

### Areas and crossing points with the TI-84

Check Step-by-step 1.

1. Press <kbd>y=</kbd>. Enter `Y₁=6-X²` and `Y₂=X`. Press <kbd>zoom</kbd> <kbd>6</kbd>.
2. Press <kbd>2nd</kbd> <kbd>trace</kbd> <kbd>5</kbd> (`intersect`). Press <kbd>enter</kbd> <kbd>enter</kbd>, move close to one crossing point, and press <kbd>enter</kbd>. Do it again for the other point.
3. Go back to the home screen. Press <kbd>math</kbd> <kbd>9</kbd> and fill in `fnInt(6-X²-X,X,-3,2)`. The result is `20.83333333`.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| `-20.83333333` | Bottom minus top | Exchange the functions |
| `intersect` always gives the same point | The cursor was close to that point | Move it closer to the other one |
| `ERROR: NO SIGN CHNG` | The curves do not meet in the window | Change the window |
| A result that is too small | The curves cross between the limits | Use `abs(` around the difference |
```

## 13.6.7 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_13.6_Python.ipynb <notebooks/Section_13.6_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (Area between two curves).** The block finds the crossing points, and then adds the areas between them.

```python
from sympy import symbols, solve, integrate, Abs

x = symbols("x", real=True)
f = 6 - x**2                             # CHANGE the first curve
g = x                                    # CHANGE the second curve

points = sorted(solve(f - g, x))
print("the curves meet at", points)

area = 0
for left, right in zip(points[:-1], points[1:]):
    area = area + Abs(integrate(f - g, (x, left, right)))
print("area =", area, "=", round(float(area), 3))
```

*Result:*

```text
the curves meet at [-3, 2]
area = 125/6 = 20.833
```

*Read it:* `Abs` makes each part positive. So you do not need to know which curve is on top.

**Python Example 2 (A market).** This block finds the equilibrium and both kinds of surplus.

```python
from sympy import symbols, solve, integrate

x = symbols("x", positive=True)          # only positive numbers of items
D = 100 - x**2                           # CHANGE the demand
S = 4*x + 40                             # CHANGE the supply

x0 = solve(D - S, x)[0]
p0 = D.subs(x, x0)
consumers = integrate(D - p0, (x, 0, x0))
producers = integrate(p0 - S, (x, 0, x0))
print("equilibrium: x0 =", x0, " p0 =", p0)
print("consumers' surplus:", consumers)
print("producers' surplus:", producers)
```

*Result:*

```text
equilibrium: x0 = 6  p0 = 64
consumers' surplus: 144
producers' surplus: 72
```

*Read it:* the numbers agree with Examples 13.6.4 and 13.6.5. The unit is thousand dollars.

**Python Example 3 (Draw the market).** `fill_between` with two curves shades the area between them.

```python
import numpy as np
import matplotlib.pyplot as plt

def D(x):
    return 100 - x**2                    # CHANGE the demand

def S(x):
    return 4*x + 40                      # CHANGE the supply

x0, p0 = 6, 64                           # CHANGE the equilibrium
print("demand and supply at x0:", D(x0), S(x0))

x = np.linspace(0, 9, 200)
s = np.linspace(0, x0, 200)
plt.plot(x, D(x), color="navy", label="demand")
plt.plot(x, S(x), color="firebrick", label="supply")
plt.fill_between(s, D(s), p0, color="steelblue", alpha=0.5, label="consumers' surplus")
plt.fill_between(s, p0, S(s), color="salmon", alpha=0.5, label="producers' surplus")
plt.xlabel("tickets (thousands)")
plt.ylabel("price (dollars)")
plt.legend()
plt.show()
```

*Result:*

```text
demand and supply at x0: 64 64
```

![Python graph of a market. The area for the consumers is above the price line, and the area for the producers is below it](figures/python/py_13_6_3.png)

*Read it:* the first line of the result is a check. If the two numbers are not equal, your equilibrium is wrong.

**Try it.** In Python Example 2, change the supply to `4*x + 28`. What happens to the price and to the consumers' surplus?

```{admonition} Answer to Try it
:class: dropdown
The sellers now offer every ticket for \$12 less. SymPy gives $x_0 = -2 + 2\sqrt{19} \approx 6.72$, and the price falls to about \$54.87. The consumers' surplus grows from 144 to about 202 thousand dollars.
```

## 13.6.8 Explore real data: exports and imports

The table shows the exports and imports of the United States, in billions of dollars per year.

| Year | 2015 | 2017 | 2019 | 2021 | 2023 | 2025 |
|---|---|---|---|---|---|---|
| Exports | 2271 | 2388 | 2539 | 2569 | 3078 | 3341 |
| Imports | 2795 | 2932 | 3117 | 3410 | 3841 | 4262 |

**Example 13.6.6 (The total gap).** Let $t$ be the number of years since the start of 2015. Two lines fitted to all the years from 2015 to 2025 give the rates

$$M(t) = 2497 + 159t \;\text{ (imports)}, \qquad E(t) = 2052 + 113t \;\text{ (exports)}$$

in billion dollars per year. Find the total trade deficit of the 11 years.

*Solution.* The imports are on top. The gap is $M(t) - E(t) = 445 + 46t$.

$$\int_0^{11} (445 + 46t)\,dt = \Big[445t + 23t^2\Big]_0^{11} = 4895 + 2783 = 7678 \text{ billion dollars}$$

If you add the gaps of the 11 years in the data, you get about 7,685 billion dollars. That is almost 7.7 trillion dollars.

**What the model does and does not say.** The *total* fits very well. But single years do not. In 2020, during the COVID-19 pandemic, both lines are more than 500 billion dollars too high. When you subtract them, a large part of this mistake cancels. The gap also does not tell you if trade is good or bad for the country. The buyers of the imports got goods for their money, and they have a consumers' surplus too. This is not in the graph.

**Python Example 4 (Two rates and the area between them).** The block fits both lines, integrates the gap, and compares it with the data.

```python
import numpy as np
import matplotlib.pyplot as plt

# U.S. exports and imports, billions of dollars per year, 2015 to 2025 (EXPGS, IMPGS, FRED)
exports = np.array([2271, 2236, 2388, 2538, 2539, 2164, 2569, 3037, 3078, 3219, 3341])
imports = np.array([2795, 2739, 2932, 3131, 3117, 2782, 3410, 3955, 3841, 4101, 4262])
middle = np.arange(11) + 0.5             # the middle of each year, 0 = start of 2015

E = np.poly1d(np.polyfit(middle, exports, 1))
M = np.poly1d(np.polyfit(middle, imports, 1))
print(f"exports: {E[0]:.0f} + {E[1]:.0f} t,  imports: {M[0]:.0f} + {M[1]:.0f} t")

gap = (M - E).integ()                    # antiderivative of the gap
print(f"total gap: model {gap(11) - gap(0):.0f}, data {(imports - exports).sum()}")

t = np.linspace(0, 11, 100)
plt.plot(2015 + middle, imports, "o", color="firebrick", label="imports")
plt.plot(2015 + middle, exports, "o", color="navy", label="exports")
plt.fill_between(2015 + t, M(t), E(t), color="lightsteelblue", alpha=0.6)
plt.ylabel("billion dollars per year")
plt.legend()
plt.show()
```

*Result:*

```text
exports: 2052 + 113 t,  imports: 2497 + 159 t
total gap: model 7685, data 7685
```

![Python graph with two rows of points, imports above exports. The area between the two fitted lines is shaded and gets wider](figures/python/py_13_6_4.png)

*Read it:* the shaded area gets wider, so the deficit per year is growing. With lines that are not rounded, the model and the data have the same total. This is always so when you fit a line with a constant term to data at equal steps, and integrate over all the years.

*Data sources:* U.S. Bureau of Economic Analysis, through FRED, Federal Reserve Bank of St. Louis, [Exports of Goods and Services (EXPGS)](https://fred.stlouisfed.org/series/EXPGS) and [Imports of Goods and Services (IMPGS)](https://fred.stlouisfed.org/series/IMPGS), accessed December 28, 2026. Each number is the average of the four quarters of the year, rounded. The model is our own.

## 13.6.9 Exercises

### Quick Check

1. The graph of $f$ is above the graph of $g$ from $a$ to $b$. Which integral gives the area between them?
2. What do the demand and the supply have in common at the equilibrium?
3. Is the consumers' surplus the area above or below the line $p = p_0$?

### Basic Practice

Find the area between the graphs.

4. $y = x + 3$ and $y = 1$ from $x = 0$ to $x = 4$
5. $y = x$ and $y = x^2$
6. $y = e^x$ and $y = 1$ from $x = 0$ to $x = 1$
7. $y = x$ and $y = x^2 - 2x$
8. $y = \sqrt{x}$ and $y = \dfrac{x}{2}$
9. $y = 2 - x^2$ and $y = x^2$
10. $y = 7 - x$ and $y = \dfrac6x$
11. $y = x^3$ and $y = x$ from $x = -1$ to $x = 1$
12. $y = x^2$ and $y = 1$ from $x = 0$ to $x = 2$

### Applications

*The situations and numbers in Exercises 13 to 16 are made up.*

13. **Consumers.** The demand for $x$ bikes is $D(x) = 600 - 2x$ dollars. The price is \$400. Find $x_0$ and the consumers' surplus.
14. **Producers.** The supply of $x$ thousand lamps is $S(x) = 10 + 0.1x^2$ dollars, and 10 thousand lamps are sold. Find $p_0$ and the producers' surplus.
15. **A market.** The demand for $x$ thousand books is $D(x) = 75 - x^2$ dollars, and the supply is $S(x) = 2x + 12$ dollars. Find the equilibrium and both kinds of surplus.
16. **A mine.** After $t$ years, a mine earns $80 - t^2$ million dollars per year, and it costs $2t^2 + 5$ million dollars per year. When should it close? What is the total profit until then?

### Conceptual Understanding

17. Both graphs are below the $x$-axis. Explain why "top minus bottom" still gives a positive area.
18. A student finds the area $-4.5$. What probably happened, and what is the right area?
19. The price in a market falls. What happens to the consumers' surplus? Explain it with a picture.

### Explore with tables and graphs

20. **Table.** The table shows two rates, in thousand dollars per month. Estimate the total profit from $t = 0$ to $t = 6$ with the average of the left and the right sum.

    | $t$ (months) | 0 | 2 | 4 | 6 |
    |---|---|---|---|---|
    | Revenue | 10 | 12 | 14 | 14 |
    | Cost | 4 | 5 | 8 | 10 |

21. **Graph.** Read the equilibrium from the graph. Find both kinds of surplus with geometry.

    ![A falling demand line from 14 and a rising supply line from 2. They meet at (4, 6)](figures/fig_13_14_lines.png)

    *Figure 13.14. The market for Exercise 21. $x$ is in thousands and the price is in dollars.*

22. **Real data.** Use $M(t) - E(t) = 445 + 46t$ from Example 13.6.6 to find the total gap of the years 2023, 2024 and 2025. In the data, the gaps of these years are 763, 882 and 921 billion dollars. Compare.
23. **Draw.** Sketch the demand $D(x) = 10 - x$ and the supply $S(x) = x$. Shade both kinds of surplus, and find them.

### Challenge

24. The area between $y = x^2$ and the line $y = c^2$ is 36, with $c > 0$. Find $c$.
25. **A price limit.** In Exercise 15, a new law says that a book may cost at most \$22. Find the number of books the sellers now offer. Find both kinds of surplus for this number of books. How much do buyers and sellers lose together?

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** $\displaystyle\int_a^b \big(f(x) - g(x)\big)\,dx$

**2.** The price is the same for the same number of items: $D(x_0) = S(x_0) = p_0$.

**3.** Above the line $p = p_0$, and below the demand curve.
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** $\displaystyle \int_0^4 (x + 2)\,dx = 8 + 8 = 16$

**5.** They meet at 0 and 1: $\displaystyle \int_0^1 (x - x^2)\,dx = \frac16$

**6.** $\displaystyle \int_0^1 (e^x - 1)\,dx = e - 2 \approx 0.72$

**7.** They meet at 0 and 3: $\displaystyle \int_0^3 (3x - x^2)\,dx = 13.5 - 9 = 4.5$

**8.** They meet at 0 and 4: $\displaystyle \left[\frac23x^{3/2} - \frac{x^2}{4}\right]_0^4 = \frac{16}{3} - 4 = \frac43$

**9.** They meet at $-1$ and 1: $\displaystyle \int_{-1}^1 (2 - 2x^2)\,dx = \frac83$

**10.** $\displaystyle 7 - x = \frac6x$ gives $x^2 - 7x + 6 = 0$, so $x = 1$ and $x = 6$: $\displaystyle \left[7x - \frac{x^2}{2} - 6\ln x\right]_1^6 = 17.5 - 6\ln 6 \approx 6.75$

**11.** They cross at 0. Each part is $\displaystyle \frac14$: the area is $\displaystyle \frac12$.

**12.** They cross at 1: $\displaystyle \int_0^1 (1 - x^2)\,dx + \int_1^2 (x^2 - 1)\,dx = \frac23 + \frac43 = 2$
```

```{admonition} Solutions to Applications (13 to 16)
:class: dropdown
**13.** $600 - 2x = 400$ gives $x_0 = 100$. $\displaystyle \int_0^{100} (200 - 2x)\,dx = 20{,}000 - 10{,}000 = 10{,}000$ dollars.

**14.** $p_0 = 10 + 0.1(100) = 20$ dollars. $\displaystyle \int_0^{10} (10 - 0.1x^2)\,dx = 100 - \frac{100}{3} \approx 66.7$ thousand dollars.

**15.** $75 - x^2 = 2x + 12$ gives $x^2 + 2x - 63 = (x - 7)(x + 9) = 0$, so $x_0 = 7$ and $p_0 = 26$ dollars. Consumers: $\displaystyle \int_0^7 (49 - x^2)\,dx = 343 - \frac{343}{3} \approx 228.7$ thousand dollars. Producers: $\displaystyle \int_0^7 (14 - 2x)\,dx = 98 - 49 = 49$ thousand dollars.

**16.** $80 - t^2 = 2t^2 + 5$ gives $t = 5$ years. $\displaystyle \int_0^5 (75 - 3t^2)\,dt = 375 - 125 = 250$ million dollars.
```

```{admonition} Solutions to Conceptual Understanding (17 to 19)
:class: dropdown
**17.** The top value is still larger than the bottom value. For example, $-2 - (-5) = 3$. The difference of the heights is positive.

**18.** The student probably used bottom minus top. If the curves do not cross between the limits, the area is $4.5$.

**19.** It grows. The price line moves down, so the area between the demand curve and the line gets higher and also wider. More people buy, and everyone pays less.
```

```{admonition} Solutions to Explore with tables and graphs (20 to 23)
:class: dropdown
**20.** The gaps are 6, 7, 6 and 4. Left: $(6 + 7 + 6) \cdot 2 = 38$. Right: $(7 + 6 + 4) \cdot 2 = 34$. The average is 36 thousand dollars.

**21.** $x_0 = 4$ and $p_0 = 6$. Consumers: $\displaystyle \frac12 \cdot 4 \cdot 8 = 16$ thousand dollars. Producers: $\displaystyle \frac12 \cdot 4 \cdot 4 = 8$ thousand dollars.

**22.** 2023 to 2025 go from $t = 8$ to $t = 11$: $\big[445t + 23t^2\big]_8^{11} = 7678 - 5032 = 2646$ billion dollars. The data give $763 + 882 + 921 = 2566$ billion. The model is about 3% too high.

**23.** They meet at $(5, 5)$. Both are triangles with area $\displaystyle \frac12 \cdot 5 \cdot 5 = 12.5$.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** $\displaystyle\int_{-c}^{c} (c^2 - x^2)\,dx = 2c^3 - \frac{2c^3}{3} = \frac{4c^3}{3} = 36$, so $c^3 = 27$ and $c = 3$.

**25.** $2x + 12 = 22$ gives $x = 5$, so 5 thousand books. Consumers: $\displaystyle \int_0^5 (75 - x^2 - 22)\,dx = 265 - \frac{125}{3} \approx 223.3$. Producers: $\displaystyle \int_0^5 (22 - 2x - 12)\,dx = 50 - 25 = 25$. Together about 248.3 thousand dollars. Before, it was $228.7 + 49 = 277.7$. So together they lose about 29.3 thousand dollars, because 2,000 useful sales do not happen.
```

## 13.6.10 Summary

The area between two curves is $\displaystyle \int_a^b (\text{top} - \text{bottom})\,dx$. Find the limits by solving $f(x) = g(x)$, and split the integral if the curves cross. For a rate of income and a rate of cost, this area is the **total profit**. It is largest if you stop when the two rates are equal. In a market with the equilibrium $(x_0, p_0)$, the **consumers' surplus** is $\displaystyle \int_0^{x_0} (D(x) - p_0)\,dx$, and the **producers' surplus** is $\displaystyle \int_0^{x_0} (p_0 - S(x))\,dx$. Always write the unit: height unit times width unit.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for a classmate: *You bought something for less than you were ready to pay. How can you see this in a graph?* Use the words **demand**, **equilibrium** and **consumers' surplus**.
```

**Looking back.** This is the last section of the course. You started with a limit. From the limit came the derivative, which tells you how fast something changes. From the derivative came the best price, the best size and the best time. And with the integral you went back again, from the rate to the total. You can use these ideas for every quantity that changes.

*Parallel reading:* E-text, Section 13.6 (Applications of Integrals).
