# 13.1 Antiderivatives

In 2010, the world had about 7.0 billion people. The number grew by about 86 million in the next year. Fifteen years later there were 8.2 billion people, and the growth was slower: about 74 million in one year.

If you know the population today and the *rate* at which it changes, can you find the population in ten years? Until now, you started with a function and found its derivative. Here you go backwards. You start with the derivative, and you look for the function.

<!-- photo -->
```{figure} figures/photos/crowd.jpg
:alt: A street with trees between tall buildings, completely filled with people on foot

A crowded street in the center of São Paulo, Brazil. Photo: [Wilfredo Rodríguez](https://commons.wikimedia.org/wiki/File:Crowded_pedestrian_street_in_the_centre_of_S%C3%A3o_Paulo.jpg), [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
```
<!-- /photo -->

**Contents**

- 13.1.1 Backwards from the derivative
- 13.1.2 The indefinite integral
- 13.1.3 The power rule for antiderivatives
- 13.1.4 Sums, constants, exponentials and $\displaystyle \frac1x$
- 13.1.5 Finding the constant
- 13.1.6 From marginal cost to cost
- 13.1.7 Step-by-step calculations
- 13.1.8 Use Python
- 13.1.9 Explore real data: the world population
- 13.1.10 Exercises
- 13.1.11 Summary

```{admonition} Objectives for this section
**You will understand:**

- what an antiderivative is, and why there are many of them;
- what the constant $C$ means in an application.

**You will be able to:**

- find antiderivatives of powers, exponentials and $\displaystyle \frac1x$;
- check an antiderivative by differentiating;
- use one known value to find $C$;
- find a cost from a marginal cost, and a revenue from a marginal revenue.
```

## 13.1.1 Backwards from the derivative

Which function has the derivative $2x$? One answer is $x^2$. But $x^2 + 5$ and $x^2 - 3$ also have the derivative $2x$, because the derivative of a constant is 0.

```{admonition} Definition 13.1.1 (Antiderivative)
A function $F$ is an **antiderivative** of $f$ if $F'(x) = f(x)$.
```

```{admonition} Rule 13.1.2 (All antiderivatives)
If $F$ is one antiderivative of $f$ on an interval, then every antiderivative of $f$ there has the form $F(x) + C$, where $C$ is a constant.
```

![Four parabolas with the same shape, one above the other. At x = 1 the four tangent lines are parallel](figures/fig_13_1_family.png)

*Figure 13.1. Four antiderivatives of $f(x) = 2x$. At each $x$ they all have the same slope.*

<!-- live -->
**Interactive figure for Section 13.1: One derivative, many antiderivatives.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/13-1.html" title="Interactive figure: One derivative, many antiderivatives" loading="lazy"></iframe>

<a href="../_static/interactive/13-1.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** Which $C$ moves the curve through the gold point $(3, 5)$?

```{admonition} Answer
:class: dropdown
$C = 2$, because $9 - 6 + C = 5$.
```
<!-- /live -->

**Example 13.1.1.** Is $F(x) = x^3 - 4x + 7$ an antiderivative of $f(x) = 3x^2 - 4$?

*Solution.* Differentiate: $F'(x) = 3x^2 - 4 = f(x)$. Yes.

This check always works. You never need to be unsure about an antiderivative.

## 13.1.2 The indefinite integral

```{admonition} Definition 13.1.3 (Indefinite integral)
The **indefinite integral** of $f$ is the family of all its antiderivatives:

$$\int f(x)\,dx = F(x) + C, \quad \text{where } F'(x) = f(x).$$

The sign $\displaystyle \int$ is the **integral sign**, $f(x)$ is the **integrand**, and $dx$ says that the variable is $x$.
```

So $\displaystyle\int 2x\,dx = x^2 + C$. Read it: "the integral of $2x$, with respect to $x$, is $x^2$ plus a constant."

## 13.1.3 The power rule for antiderivatives

The derivative multiplies by the exponent and then lowers it by 1. Go backwards, in the opposite order: *raise* the exponent by 1, and then *divide* by the new exponent.

```{admonition} Rule 13.1.4 (Power rule)
For every number $n \neq -1$,

$$\int x^n\,dx = \frac{x^{n+1}}{n + 1} + C.$$
```

*Algebra you need: write roots and fractions as powers first.* $\sqrt{x} = x^{1/2}$ and $\dfrac{1}{x^3} = x^{-3}$.

**Example 13.1.2.** Find: (a) $\displaystyle\int x^4\,dx$ (b) $\displaystyle\int \sqrt{x}\,dx$ (c) $\displaystyle\int \frac{1}{x^3}\,dx$ (d) $\displaystyle\int 6\,dx$

*Solution.*

(a) $\displaystyle\int x^4\,dx = \frac{x^5}{5} + C$

(b) $\displaystyle\int x^{1/2}\,dx = \frac{x^{3/2}}{3/2} + C = \frac23 x^{3/2} + C$

(c) $\displaystyle\int x^{-3}\,dx = \frac{x^{-2}}{-2} + C = -\frac{1}{2x^2} + C$

(d) $\displaystyle\int 6\,dx = 6x + C$, because the derivative of $6x$ is 6.

```{admonition} Common Mistakes
:class: warning
**Lowering the exponent.** That is the derivative. Here the exponent goes up.

**Dividing by the old exponent.** Divide by the *new* one. $\displaystyle \int x^4\,dx$ is $\displaystyle \frac{x^5}{5}$, not $\displaystyle \frac{x^5}{4}$.

**Going the wrong way with a negative exponent.** One more than $-3$ is $-2$, not $-4$.

**Forgetting $+ C$.** Without it, you have only one of the antiderivatives.
```

**Quick Check 1.** Find $\displaystyle\int x^7\,dx$, and check it.

```{admonition} Answer to Quick Check 1
:class: dropdown
$\dfrac{x^8}{8} + C$. Check: the derivative is $\dfrac{8x^7}{8} = x^7$.
```

## 13.1.4 Sums, constants, exponentials and $\displaystyle \frac1x$

```{admonition} Rule 13.1.5 (Constants and sums)
$$\int k \cdot f(x)\,dx = k \int f(x)\,dx, \qquad \int \big(f(x) \pm g(x)\big)\,dx = \int f(x)\,dx \pm \int g(x)\,dx$$
```

```{admonition} Rule 13.1.6 (Exponentials and $\displaystyle \frac1x$)
For every number $k \neq 0$,

$$\int e^x\,dx = e^x + C, \qquad \int e^{kx}\,dx = \frac{e^{kx}}{k} + C, \qquad \int \frac1x\,dx = \ln|x| + C.$$
```

The last rule closes the gap in the power rule: $\dfrac1x = x^{-1}$ is exactly the case $n = -1$. The absolute value makes the rule work for negative $x$ too.

**Example 13.1.3.** Find: (a) $\displaystyle\int (6x^2 - 10x + 4)\,dx$ (b) $\displaystyle\int \left(8e^{2x} - \frac5x\right)dx$

*Solution.*

(a) Work on each term. One $C$ at the end is enough.

$$6 \cdot \frac{x^3}{3} - 10 \cdot \frac{x^2}{2} + 4x + C = 2x^3 - 5x^2 + 4x + C$$

(b) $\displaystyle 8 \cdot \frac{e^{2x}}{2} - 5\ln|x| + C = 4e^{2x} - 5\ln|x| + C$

**There is no product rule or quotient rule here.** Rewrite the integrand first.

**Example 13.1.4.** Find: (a) $\displaystyle\int x(x + 3)\,dx$ (b) $\displaystyle\int \frac{x^3 + 2}{x^2}\,dx$

*Solution.*

(a) Multiply first: $\displaystyle\int (x^2 + 3x)\,dx = \frac{x^3}{3} + \frac{3x^2}{2} + C$.

(b) Divide each term first: $\displaystyle\int (x + 2x^{-2})\,dx = \frac{x^2}{2} - 2x^{-1} + C = \frac{x^2}{2} - \frac2x + C$.

```{admonition} Common Mistakes
:class: warning
**Integrating the factors one by one.** $\displaystyle \int x(x + 3)\,dx$ is *not* $\displaystyle \frac{x^2}{2}\left(\frac{x^2}{2} + 3x\right)$. Differentiate it, and you see that it is wrong.

**Multiplying by $k$ in $e^{kx}$.** The derivative multiplies by $k$. The antiderivative divides by $k$.
```

**Quick Check 2.** Find $\displaystyle\int 12e^{-3x}\,dx$.

```{admonition} Answer to Quick Check 2
:class: dropdown
$\dfrac{12e^{-3x}}{-3} + C = -4e^{-3x} + C$
```

## 13.1.5 Finding the constant

In an application, one known value tells you which antiderivative is the right one. It is called an **initial condition**.

```{admonition} Method 13.1.7 (Use an initial condition)
1. Find the antiderivative with $+ C$.
2. Put the known values into it.
3. Solve for $C$, and write the function.
```

**Example 13.1.5.** Find $f(x)$ if $f'(x) = 6x^2 - 4$ and $f(1) = 5$.

*Solution.* $f(x) = 2x^3 - 4x + C$. Then $f(1) = 2 - 4 + C = 5$, so $C = 7$. The function is $f(x) = 2x^3 - 4x + 7$.

**Example 13.1.6 (A new store).** After $t$ months, a store gains customers at the rate $N'(t) = 60 + 12\sqrt{t}$ customers per month. (The numbers are made up.) It opened with 100 customers. How many does it have after 9 months?

*Solution.* $\displaystyle N(t) = 60t + 12 \cdot \frac23 t^{3/2} + C = 60t + 8t^{3/2} + C$. At $t = 0$, $N(0) = C = 100$. So

$$N(9) = 60(9) + 8 \cdot 9^{3/2} + 100 = 540 + 216 + 100 = 856 \text{ customers.}$$

## 13.1.6 From marginal cost to cost

Marginal cost is the derivative of cost. So cost is an antiderivative of marginal cost. The constant is the **fixed cost**, the cost of making 0 items.

**Example 13.1.7 (Cost).** The marginal cost of $x$ lamps is $C'(x) = 0.06x^2 - 1.2x + 20$ dollars per lamp. The fixed cost is \$800. (The numbers are made up.) Find the cost of 50 lamps.

*Solution.* We use $K$ for the constant, because $C$ is already the cost.

$$C(x) = 0.02x^3 - 0.6x^2 + 20x + K, \quad C(0) = K = 800$$

$C(50) = 2500 - 1500 + 1000 + 800 = 2800$ dollars.

**Example 13.1.8 (Revenue and demand).** The marginal revenue is $R'(x) = 60 - 0.04x$ dollars per item. Find the revenue and the price $p$ at which $x$ items sell.

*Solution.* $R(x) = 60x - 0.02x^2 + K$. If nothing is sold, there is no revenue. So $R(0) = 0$ and $K = 0$. Because $R = x \cdot p$,

$$p = \frac{R(x)}{x} = 60 - 0.02x \text{ dollars.}$$

**Quick Check 3.** A marginal cost is $C'(x) = 5$ dollars per item, and the fixed cost is \$300. Find $C(x)$.

```{admonition} Answer to Quick Check 3
:class: dropdown
$C(x) = 5x + 300$ dollars.
```

## 13.1.7 Step-by-step calculations

**Step-by-step 1 (Powers).** Find $\displaystyle\int \left(3\sqrt{x} + \frac{8}{x^2}\right)dx$.

| Step | Work |
|---|---|
| 1. Write as powers. | $3x^{1/2} + 8x^{-2}$ |
| 2. Raise the exponents. | $\displaystyle \frac12 + 1 = \frac32$ and $-2 + 1 = -1$ |
| 3. Divide by the new exponents. | $3 \cdot \dfrac{x^{3/2}}{3/2} + 8 \cdot \dfrac{x^{-1}}{-1} + C$ |
| 4. Simplify. | $2x^{3/2} - \dfrac8x + C$ |
| **Check** | The derivative is $3x^{1/2} + 8x^{-2}$ |

**Step-by-step 2 (Rewrite first).** Find $\displaystyle\int \frac{4x^3 - 6x + 5}{x}\,dx$.

| Step | Work |
|---|---|
| 1. Divide each term by $x$. | $4x^2 - 6 + \dfrac5x$ |
| 2. Integrate each term. | $\dfrac{4x^3}{3}$, $-6x$ and $5\ln\lvert x\rvert$ |
| 3. Add $C$. | $\dfrac43x^3 - 6x + 5\ln\lvert x\rvert + C$ |
| **Check** | The derivative is $4x^2 - 6 + \dfrac5x$ |

**Step-by-step 3 (Initial condition).** Find $f(x)$ if $f'(x) = 10e^{0.5x} - 2$ and $f(0) = 25$.

| Step | Work |
|---|---|
| 1. Integrate. | $f(x) = 10 \cdot \dfrac{e^{0.5x}}{0.5} - 2x + C$ |
| 2. Simplify. | $f(x) = 20e^{0.5x} - 2x + C$ |
| 3. Use $f(0) = 25$. | $20 \cdot 1 - 0 + C = 25$ |
| 4. Solve. | $C = 5$ |
| **Result** | $f(x) = 20e^{0.5x} - 2x + 5$ |

**Step-by-step 4 (Profit).** The marginal profit is $P'(x) = 40 - 0.1x$ dollars per item. With 100 items, the profit is \$2,000 (made up). Find the profit for 200 items.

| Step | Work |
|---|---|
| 1. Integrate. | $P(x) = 40x - 0.05x^2 + K$ |
| 2. Use $P(100) = 2000$. | $4000 - 500 + K = 2000$ |
| 3. Solve. | $K = -1500$ |
| 4. Find $P(200)$. | $8000 - 2000 - 1500 = 4500$ |
| **Meaning** | 200 items give a profit of \$4,500. With 0 items, the company loses \$1,500, its fixed cost |

### Check an antiderivative with the TI-84

The calculator cannot find an antiderivative with $+ C$. But it can check yours. Check Example 13.1.3 (a) at $x = 2$.

1. The integrand at 2 is $6(4) - 10(2) + 4 = 8$.
2. Press <kbd>math</kbd> <kbd>8</kbd> and fill in `nDeriv(2X³-5X²+4X,X,2)`.
3. Press <kbd>enter</kbd>. The result is close to 8. So the antiderivative is right at $x = 2$.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| `8.000002` | The calculator uses a small step | Round it to 8 |
| A very different number | A term is wrong | Check the terms one by one |
| The right number, but only at one $x$ | Luck: two different functions can agree at one point | Test a second value of $x$ |
| `ERROR: DOMAIN` | You tested $\ln(X)$ at $X \le 0$ | Choose a positive $x$ |
```

## 13.1.8 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_13.1_Python.ipynb <notebooks/Section_13.1_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (Integrate and check).** SymPy finds the antiderivative, and then `diff` checks it.

```python
from sympy import symbols, integrate, diff, simplify, sqrt

x = symbols("x", positive=True)
f = 3*sqrt(x) + 8/x**2                   # CHANGE the integrand

F = integrate(f, x)
print("antiderivative:", F, "+ C")
print("check, F'(x) - f(x) =", simplify(diff(F, x) - f))
```

*Result:*

```text
antiderivative: 2*x**(3/2) - 8/x + C
check, F'(x) - f(x) = 0
```

*Read it:* SymPy does not write $+ C$, so the block prints it. The difference 0 shows that the antiderivative is right.

**Python Example 2 (Find the constant).** This block solves Step-by-step 3.

```python
from sympy import symbols, integrate, solve, exp, Rational

x, C = symbols("x C")
rate = 10*exp(Rational(1, 2)*x) - 2      # CHANGE the derivative
x0, y0 = 0, 25                           # CHANGE the known point: f(x0) = y0

family = integrate(rate, x) + C
constant = solve(family.subs(x, x0) - y0, C)[0]
print("C =", constant)
print("f(x) =", family.subs(C, constant))
```

*Result:*

```text
C = 5
f(x) = -2*x + 20*exp(x/2) + 5
```

*Read it:* `solve` finds the $C$ that makes $f(0)$ equal to 25.

**Python Example 3 (The family of costs).** The same marginal cost can belong to companies with different fixed costs.

```python
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(0, 60, 200)
for fixed in [0, 400, 800, 1200]:                    # CHANGE the fixed costs
    cost = 0.02*x**3 - 0.6*x**2 + 20*x + fixed       # CHANGE the antiderivative
    plt.plot(x, cost, label=f"fixed cost {fixed}")

print("Cost of 50 lamps with fixed cost 800:", round(0.02*50**3 - 0.6*50**2 + 20*50 + 800, 2))
plt.xlabel("x (lamps)")
plt.ylabel("cost (dollars)")
plt.legend()
plt.show()
```

*Result:*

```text
Cost of 50 lamps with fixed cost 800: 2800.0
```

![Python graph of four cost curves with the same shape. Each one is 400 dollars higher than the one before](figures/python/py_13_1_3.png)

*Read it:* the curves are parallel in the up direction. The fixed cost moves the curve, but it does not change the slope.

**Try it.** In Python Example 2, change the known point to $f(0) = 30$. What is $C$ now?

```{admonition} Answer to Try it
:class: dropdown
$C = 10$. The whole graph moves up by 5.
```

## 13.1.9 Explore real data: the world population

The table shows the world population in the middle of each year.

| Year | 2010 | 2013 | 2016 | 2019 | 2022 | 2025 |
|---|---|---|---|---|---|---|
| $t$ | 0 | 3 | 6 | 9 | 12 | 15 |
| Population (millions) | 7001 | 7265 | 7528 | 7777 | 7989 | 8216 |

**Example 13.1.9 (From the rate to the population).** A line fitted to the yearly growth from 2010 to 2025 gives the rate

$$P'(t) = 91.4 - 1.38t \quad \text{million people per year.}$$

In 2010, the population was 7,001 million. Find $P(t)$, and compare $P(15)$ with the data.

*Solution.* Integrate: $P(t) = 91.4t - 1.38 \cdot \dfrac{t^2}{2} + C = 91.4t - 0.69t^2 + C$. The initial condition $P(0) = 7001$ gives $C = 7001$:

$$P(t) = 7001 + 91.4t - 0.69t^2.$$

$P(15) = 7001 + 1371 - 155.25 \approx 8217$ million. The table says 8,216 million.

**What the model does and does not say.** The model used only the rate and *one* population, the one of 2010. Still, it is never more than about 10 million people away from the data. This is close to 0.1%. But the real rate is not a perfect line. It was lowest between 2020 and 2022, during the COVID-19 pandemic. And the rate depends on births and deaths in the future, which nobody knows exactly.

**Python Example 4 (Rebuild the population from its rate).** This block fits the rate, integrates it, and compares the result with the data.

```python
import numpy as np
import matplotlib.pyplot as plt

# World population in millions, 2010 to 2025 (SP.POP.TOTL, World Bank)
people = np.array([
    7001.0, 7086.8, 7176.6, 7265.5, 7353.6, 7441.2, 7528.4, 7614.0,
    7696.3, 7777.3, 7853.9, 7919.9, 7989.4, 8064.1, 8142.1, 8216.4])
t = np.arange(16)                        # 0 = 2010

growth = np.diff(people)                 # millions per year
middle = t[:-1] + 0.5                    # each growth belongs to the middle of its year
rate = np.poly1d(np.polyfit(middle, growth, 1))
print(f"rate: P'(t) = {rate[0]:.1f} + ({rate[1]:.2f}) t")

P = rate.integ(k=people[0])              # antiderivative with P(0) = the 2010 population
print(f"P(15) = {P(15):.0f}, data {people[15]:.0f}")
print(f"largest difference: {np.abs(P(t) - people).max():.0f} million")

fig, (top, bottom) = plt.subplots(2, 1, figsize=(8, 7), sharex=True)
top.plot(2010 + middle, growth, "o", color="gray")
top.plot(2010 + t, rate(t), color="firebrick")
top.set_ylabel("rate (millions per year)")
bottom.plot(2010 + t, people, "o", color="gray")
bottom.plot(2010 + t, P(t), color="navy")
bottom.set_ylabel("population (millions)")
plt.show()
```

*Result:*

```text
rate: P'(t) = 91.4 + (-1.38) t
P(15) = 8216, data 8216
largest difference: 10 million
```

![Two Python graphs. On top, the yearly growth with a falling line. Below, the population with a curve that rises and bends slightly down](figures/python/py_13_1_4.png)

*Read it:* the points on top are far from the line in some years. But below, the curve fits very well. Adding up the rate makes small ups and downs smooth.

*Data source:* World Bank, World Development Indicators, [Population, total (SP.POP.TOTL)](https://data.worldbank.org/indicator/SP.POP.TOTL?locations=1W), accessed December 28, 2026. The numbers are rounded. The model is our own.

## 13.1.10 Exercises

### Quick Check

1. Is $F(x) = x^4 + 9$ an antiderivative of $f(x) = 4x^3$?
2. True or false: a function has only one antiderivative.
3. Which rule do you need for $\displaystyle\int x^{-1}\,dx$?

### Basic Practice

Find the indefinite integral.

4. $\displaystyle\int (5x^4 - 6x^2 + 3)\,dx$
5. $\displaystyle\int 9\sqrt{x}\,dx$
6. $\displaystyle\int \frac{10}{x^6}\,dx$
7. $\displaystyle\int \left(6e^{3x} + \frac4x\right)dx$
8. $\displaystyle\int (x + 2)(x - 5)\,dx$
9. $\displaystyle\int \frac{x^2 + 7x}{x}\,dx$

Find the function.

10. $f'(x) = 3x^2 + 2x$ and $f(2) = 20$
11. $f'(x) = 8e^{4x}$ and $f(0) = 1$
12. $f'(x) = \dfrac6x$ and $f(1) = 10$

### Applications

*The situations and numbers in Exercises 13 to 16 are made up.*

13. **Cost.** The marginal cost of $x$ shirts is $C'(x) = 8 + 0.02x$ dollars per shirt. The fixed cost is \$500. Find $C(x)$ and $C(100)$.
14. **Demand.** The marginal revenue from $x$ bags is $R'(x) = 90 - 0.6x$ dollars per bag. Find the revenue and the price at which 50 bags sell.
15. **A stone.** A stone falls from a bridge that is 144 feet high. Its velocity after $t$ seconds is $v(t) = -32t$ feet per second. Find its height $s(t)$. When does it hit the water?
16. **Followers.** A channel gains followers at the rate $f'(t) = 200e^{0.1t}$ per week. It starts with 500 followers. How many does it have after 10 weeks?

### Conceptual Understanding

17. Why does an indefinite integral need $+ C$, but a derivative does not?
18. What does the constant mean in a cost function that comes from a marginal cost?
19. A student writes $\displaystyle\int x^2 \cdot e^x\,dx = \frac{x^3}{3} \cdot e^x + C$. Show that this is wrong.

### Explore with tables and graphs

20. **Table.** $F$ is an antiderivative of $f(x) = 2x$. Find $C$ in $F(x) = x^2 + C$, and fill in the empty cells.

    | $x$ | 0 | 1 | 2 | 3 |
    |---|---|---|---|---|
    | $F(x)$ | | 5 | | |

21. **Graph.** Which of the curves A, B and C is an antiderivative of the line $f$? Look at where $f$ is 0.

    ![Two graphs. On the left, a rising line f that is 0 at x = 2. On the right, three curves: A has its lowest point at 2, B has its highest point at 2, and C has its lowest point at 0](figures/fig_13_2_which.png)

    *Figure 13.2. The graphs for Exercise 21.*

22. **Real data.** Use $P(t)$ from Example 13.1.9 to find $P(20)$, the population in 2030. In which year would $P'(t)$ be 0? Should you trust this year?
23. **Draw.** Sketch $f(x) = 3$ and two different antiderivatives of it.

### Challenge

24. $f''(x) = 12x - 6$, $f'(1) = 4$ and $f(1) = 3$. Find $f(x)$.
25. Show that $F(x) = x \ln x - x$ is an antiderivative of $\ln x$ for $x > 0$.

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** Yes. $F'(x) = 4x^3$.

**2.** False. You can add any constant.

**3.** $\displaystyle\int \frac1x\,dx = \ln|x| + C$. The power rule does not work for $n = -1$, because it would divide by 0.
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** $x^5 - 2x^3 + 3x + C$

**5.** $\displaystyle 9 \cdot \frac23 x^{3/2} + C = 6x^{3/2} + C$

**6.** $\displaystyle\int 10x^{-6}\,dx = \frac{10x^{-5}}{-5} + C = -\frac{2}{x^5} + C$

**7.** $2e^{3x} + 4\ln|x| + C$

**8.** $\displaystyle\int (x^2 - 3x - 10)\,dx = \frac{x^3}{3} - \frac{3x^2}{2} - 10x + C$

**9.** $\displaystyle\int (x + 7)\,dx = \frac{x^2}{2} + 7x + C$

**10.** $f(x) = x^3 + x^2 + C$ and $f(2) = 12 + C = 20$, so $C = 8$: $f(x) = x^3 + x^2 + 8$.

**11.** $f(x) = 2e^{4x} + C$ and $f(0) = 2 + C = 1$, so $f(x) = 2e^{4x} - 1$.

**12.** $f(x) = 6\ln|x| + C$ and $f(1) = C = 10$, so $f(x) = 6\ln|x| + 10$.
```

```{admonition} Solutions to Applications (13 to 16)
:class: dropdown
**13.** $C(x) = 8x + 0.01x^2 + 500$. $C(100) = 800 + 100 + 500 = 1400$ dollars.

**14.** $R(x) = 90x - 0.3x^2$, because $R(0) = 0$. The price is $p = 90 - 0.3x$, and for $x = 50$ it is 75 dollars.

**15.** $s(t) = -16t^2 + 144$ feet. $s(t) = 0$ gives $t^2 = 9$, so it hits the water after 3 seconds.

**16.** $f(t) = 2000e^{0.1t} + C$ and $f(0) = 2000 + C = 500$, so $C = -1500$. $f(10) = 2000e - 1500 \approx 3937$ followers.
```

```{admonition} Solutions to Conceptual Understanding (17 to 19)
:class: dropdown
**17.** The derivative of a constant is 0. So the derivative "forgets" the constant, and going backwards cannot find it. All values of $C$ are possible.

**18.** It is the fixed cost, the cost of making 0 items.

**19.** By the product rule, the derivative of $\displaystyle \frac{x^3}{3}e^x$ is $\displaystyle x^2e^x + \frac{x^3}{3}e^x$. This is not $x^2e^x$.
```

```{admonition} Solutions to Explore with tables and graphs (20 to 23)
:class: dropdown
**20.** $F(1) = 1 + C = 5$, so $C = 4$. The values are $F(0) = 4$, $F(2) = 8$ and $F(3) = 13$.

**21.** Curve A. The line is negative before 2 and positive after 2. So the antiderivative falls until 2 and then rises: its lowest point is at 2.

**22.** $P(20) = 7001 + 1828 - 276 = 8553$ million, about 8.55 billion. $P'(t) = 0$ gives $t = \dfrac{91.4}{1.38} \approx 66.2$, about the year 2076. Do not trust it much. The model comes from 15 years of data, and 2076 is far outside them.

**23.** $f$ is a horizontal line at height 3. The antiderivatives are parallel lines with slope 3, such as $y = 3x$ and $y = 3x + 2$.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** $f'(x) = 6x^2 - 6x + C$ and $f'(1) = C = 4$. Then $f(x) = 2x^3 - 3x^2 + 4x + K$ and $f(1) = 3 + K = 3$, so $K = 0$: $f(x) = 2x^3 - 3x^2 + 4x$.

**25.** By the product rule, $F'(x) = 1 \cdot \ln x + x \cdot \dfrac1x - 1 = \ln x + 1 - 1 = \ln x$.
```

## 13.1.11 Summary

An **antiderivative** of $f$ is a function $F$ with $F'(x) = f(x)$. All antiderivatives together are the **indefinite integral** $\displaystyle \int f(x)\,dx = F(x) + C$. For a power, raise the exponent by 1 and divide by the new exponent. For $e^{kx}$, divide by $k$. For $\displaystyle \frac1x$, use $\ln|x|$. There is no product rule, so rewrite first. One known value, the **initial condition**, gives $C$. For a cost function, the constant is the fixed cost.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for a classmate: *I know how fast the world population grows. Why is this not enough to know the population?* Use the words **antiderivative**, **constant** and **initial condition**.
```

**Looking ahead.** The rules here work for simple functions. Section 13.2 shows how to go backwards through the chain rule.

*Parallel reading:* E-text, Section 13.1 (Antiderivatives).
