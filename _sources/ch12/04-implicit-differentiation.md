# 12.4 Implicit Differentiation

```{note}
**Extra section.** This section is not part of a module, and it is not on the Practices, the Tests or the Final. Read it if you want to know more, or if another course needs it.
```

When many people look for work, companies have few open jobs. When few people look for work, there are many open jobs. For the United States from 2010 to 2019, the two rates followed one equation quite well: $u^{0.7}\,v = 11.7$. Here $u$ is the unemployment rate and $v$ is the rate of open jobs, both in percent.

In this equation, $u$ and $v$ are mixed. No side says "$v =$". How fast does $v$ fall when $u$ rises by one point? You can answer this *without* solving the equation first. The method is called **implicit differentiation**.

<!-- photo -->
```{figure} figures/photos/job-fair.jpg
:alt: Many people at a job fair, next to a sign with the workshops of the day

A job fair in Delaware in 2011. Photo: [Office of Senator Chris Coons](https://commons.wikimedia.org/wiki/File:Sen._Coons_Job_Fair.jpg), public domain.
```
<!-- /photo -->

**Contents**

- 12.4.1 Explicit and implicit
- 12.4.2 The method
- 12.4.3 Tangent lines
- 12.4.4 When you cannot solve for $y$
- 12.4.5 Implicit equations in business
- 12.4.6 Step-by-step calculations
- 12.4.7 Use Python
- 12.4.8 Explore real data: open jobs and unemployment
- 12.4.9 Exercises
- 12.4.10 Summary

```{admonition} Objectives for this section
**You will understand:**

- the difference between an explicit and an implicit equation;
- why the derivative of $y^2$ is $\displaystyle 2y \cdot \frac{dy}{dx}$, and not only $2y$.

**You will be able to:**

- find $\displaystyle \frac{dy}{dx}$ from an equation with $x$ and $y$ mixed;
- find the tangent line to a curve that is not a function;
- find how a price or an input must change when the other quantity changes.
```

## 12.4.1 Explicit and implicit

$y = 3x^2 + 1$ is **explicit**: $y$ stands alone on one side. The equation $x^2 + y^2 = 25$ is **implicit**: $x$ and $y$ are mixed.

![A circle with radius 5. The point (3, 4) is on the upper half and the point (3, minus 4) is on the lower half. Each has its tangent line](figures/fig_12_15_circle.png)

*Figure 12.15. The circle $x^2 + y^2 = 25$. For $x = 3$ there are two points, and each has its own slope.*

The circle is not the graph of one function, because $x = 3$ gives both $y = 4$ and $y = -4$. But near the point $(3, 4)$, a small piece of the circle *is* the graph of a function. So it has a slope there.

## 12.4.2 The method

The idea: $y$ depends on $x$, although we do not know the formula. So treat $y$ as an *inside function*, and use the chain rule from Section 11.7.

$$\frac{d}{dx}\,x^2 = 2x \qquad\text{but}\qquad \frac{d}{dx}\,y^2 = 2y \cdot \frac{dy}{dx}$$

```{admonition} Rule 12.4.1 (Implicit differentiation)
1. Differentiate both sides with respect to $x$. Every time you differentiate a term with $y$, multiply by $\displaystyle \frac{dy}{dx}$.
2. Bring all terms with $\displaystyle \frac{dy}{dx}$ to one side, and the rest to the other side.
3. Factor out $\displaystyle \frac{dy}{dx}$, and divide.
```

**Example 12.4.1 (A circle).** Find $\displaystyle \frac{dy}{dx}$ for $x^2 + y^2 = 25$, and the slope at $(3, 4)$.

*Solution.*

$$2x + 2y\,\frac{dy}{dx} = 0 \quad\Rightarrow\quad 2y\,\frac{dy}{dx} = -2x \quad\Rightarrow\quad \frac{dy}{dx} = -\frac{x}{y}$$

At $(3, 4)$ the slope is $\displaystyle -\frac34$.

*Check with the explicit form:* the upper half is $y = \sqrt{25 - x^2}$. Its derivative is $\dfrac{-x}{\sqrt{25 - x^2}}$, and at $x = 3$ this is $\displaystyle -\frac34$. The implicit way is shorter, and it also works for the lower half.

**Example 12.4.2 (A product).** Find $\displaystyle \frac{dy}{dx}$ for $xy + y^3 = 10$, and the slope at $(1, 2)$.

*Solution.* $xy$ is a product, so use the product rule: its derivative is $\displaystyle 1 \cdot y + x \cdot \frac{dy}{dx}$.

$$y + x\,\frac{dy}{dx} + 3y^2\,\frac{dy}{dx} = 0 \quad\Rightarrow\quad (x + 3y^2)\,\frac{dy}{dx} = -y \quad\Rightarrow\quad \frac{dy}{dx} = -\frac{y}{x + 3y^2}$$

At $(1, 2)$ the slope is $-\dfrac{2}{1 + 12} = -\dfrac{2}{13} \approx -0.154$.

```{admonition} Common Mistakes
:class: warning
**Forgetting $\displaystyle \frac{dy}{dx}$.** The derivative of $y^3$ with respect to $x$ is $\displaystyle 3y^2\,\frac{dy}{dx}$, not $3y^2$.

**Forgetting the product rule.** The derivative of $xy$ has two terms.

**Forgetting the other side.** The derivative of the number 10 is 0, not 10.

**Putting in the point too early.** First differentiate. Then use the numbers. If you put in the numbers first, only constants are left.
```

**Quick Check 1.** Differentiate with respect to $x$: (a) $y^4$ (b) $x^2 y$

```{admonition} Answer to Quick Check 1
:class: dropdown
(a) $4y^3\,\dfrac{dy}{dx}$ (b) $2xy + x^2\,\dfrac{dy}{dx}$
```

## 12.4.3 Tangent lines

**Example 12.4.3.** Find the tangent line to $x^2 + xy + y^2 = 7$ at $(1, 2)$.

![A tilted oval curve and its tangent line at the point (1, 2)](figures/fig_12_16_oval.png)

*Figure 12.16. The curve $x^2 + xy + y^2 = 7$ and its tangent line at $(1, 2)$.*

*Solution.* The point is on the curve: $1 + 2 + 4 = 7$. Now differentiate:

$$2x + y + x\,\frac{dy}{dx} + 2y\,\frac{dy}{dx} = 0 \quad\Rightarrow\quad \frac{dy}{dx} = -\frac{2x + y}{x + 2y}$$

At $(1, 2)$ the slope is $\displaystyle -\frac45$. The tangent line is $\displaystyle y = 2 - \frac45(x - 1)$, or $y = -0.8x + 2.8$.

**Quick Check 2.** What is the slope of the circle $x^2 + y^2 = 25$ at $(3, -4)$?

```{admonition} Answer to Quick Check 2
:class: dropdown
$-\dfrac{x}{y} = -\dfrac{3}{-4} = \dfrac34$. On the lower half, the circle goes up at $x = 3$.
```

## 12.4.4 When you cannot solve for $y$

Sometimes there is no other way.

**Example 12.4.4.** Find $\displaystyle \frac{dy}{dx}$ for $y + \ln y = x$, and the slope at $(1, 1)$.

*Solution.* You cannot solve this equation for $y$ with algebra. But you can differentiate it:

$$\frac{dy}{dx} + \frac1y\,\frac{dy}{dx} = 1 \quad\Rightarrow\quad \frac{dy}{dx}\left(1 + \frac1y\right) = 1 \quad\Rightarrow\quad \frac{dy}{dx} = \frac{y}{y + 1}$$

At $(1, 1)$ the slope is $\displaystyle \frac12$.

## 12.4.5 Implicit equations in business

**Example 12.4.5 (Price and demand).** A company sells $x$ thousand items at a price of $p$ dollars. The two are linked by $p^2 + px + x^2 = 700$. (The numbers are made up.) Now it sells 10 thousand items at \$20. How must the price change if it wants to sell more?

*Solution.* The numbers fit: $400 + 200 + 100 = 700$. Differentiate with respect to $x$:

$$2p\,\frac{dp}{dx} + p + x\,\frac{dp}{dx} + 2x = 0 \quad\Rightarrow\quad \frac{dp}{dx} = -\frac{p + 2x}{2p + x} = -\frac{40}{50} = -0.80$$

**Meaning:** to sell one thousand items more, the company must lower the price by about \$0.80.

The other question is: how do the sales react to the price? Turn the fraction around: $\dfrac{dx}{dp} = -\dfrac{50}{40} = -1.25$. If the price rises by \$1, the company sells about 1,250 items less.

**Example 12.4.6 (Workers or machines).** With $L$ workers and $K$ machines, a factory makes $Q = 2K^{1/4}L^{3/4}$ thousand items per week. (The numbers are made up.) Now it has 81 workers and 16 machines. It wants to keep the same output. How many machines can one more worker replace?

*Solution.* $Q$ does not change, so its derivative is 0. Divide by 2, and differentiate with respect to $L$:

$$\frac14K^{-3/4}\,\frac{dK}{dL}\,L^{3/4} + \frac34K^{1/4}L^{-1/4} = 0 \quad\Rightarrow\quad \frac{dK}{dL} = -\frac{3K}{L} = -\frac{48}{81} \approx -0.59$$

**Meaning:** one more worker replaces about 0.59 of a machine. If a machine costs more than about $\displaystyle \frac{81}{48} \approx 1.7$ times as much as a worker, it is cheaper to hire. Economists call $\displaystyle -\frac{dK}{dL}$ the *marginal rate of technical substitution*.

**Quick Check 3.** Why are both answers in this part negative?

```{admonition} Answer to Quick Check 3
:class: dropdown
The total must stay the same. If one quantity goes up, the other one must go down.
```

## 12.4.6 Step-by-step calculations

**Step-by-step 1 (Powers).** Find the slope of $x^3 + y^3 = 9$ at $(1, 2)$.

| Step | Work |
|---|---|
| 1. Differentiate. | $3x^2 + 3y^2\,\dfrac{dy}{dx} = 0$ |
| 2. Move the rest. | $3y^2\,\dfrac{dy}{dx} = -3x^2$ |
| 3. Divide. | $\dfrac{dy}{dx} = -\dfrac{x^2}{y^2}$ |
| **Result** | At $(1, 2)$: $-\dfrac14$ |

**Step-by-step 2 (Tangent line).** Find the tangent line to $x^2y = 12$ at $(2, 3)$.

| Step | Work |
|---|---|
| 1. Product rule. | $2xy + x^2\,\dfrac{dy}{dx} = 0$ |
| 2. Solve. | $\dfrac{dy}{dx} = -\dfrac{2xy}{x^2} = -\dfrac{2y}{x}$ |
| 3. Slope. | $-\dfrac{2 \cdot 3}{2} = -3$ |
| **Result** | $y = 3 - 3(x - 2) = -3x + 9$ |

**Step-by-step 3 (Demand with roots).** The price $p$ (dollars) and the demand $x$ (thousand items) follow $\sqrt{x} + \sqrt{p} = 10$ (made up). Find $\displaystyle \frac{dp}{dx}$ for $x = 36$.

| Step | Work |
|---|---|
| 1. Price. | $\sqrt{p} = 10 - 6 = 4$, so $p = 16$ |
| 2. Differentiate. | $\dfrac{1}{2\sqrt{x}} + \dfrac{1}{2\sqrt{p}}\,\dfrac{dp}{dx} = 0$ |
| 3. Solve. | $\dfrac{dp}{dx} = -\dfrac{\sqrt{p}}{\sqrt{x}}$ |
| 4. Numbers. | $-\dfrac46$ |
| **Result** | About $-0.67$: one thousand items more need a price that is about 67 cents lower |

### Draw a circle with the TI-84

The TI-84 only draws functions. So draw the two halves.

1. Press <kbd>y=</kbd>. Enter `Y₁=√(25-X²)` and `Y₂=-√(25-X²)`.
2. Press <kbd>zoom</kbd> <kbd>6</kbd>, and then <kbd>zoom</kbd> <kbd>5</kbd> (`ZSquare`). Now the circle looks round.
3. Go back to the home screen. Press <kbd>math</kbd> <kbd>8</kbd> and fill in `nDeriv(√(25-X²),X,3)`. The result is very close to $-0.75$.
4. The number for the lower half is `nDeriv(-√(25-X²),X,3)`, very close to $0.75$.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| Only half a circle | `Y₂` is missing | Enter both halves |
| The circle looks like an egg | The two axes have different scales | <kbd>zoom</kbd> <kbd>5</kbd> |
| Gaps at the left and right ends | The calculator only tests some values of $x$ | This is normal |
| `ERROR: NONREAL ANSWERS` | $x$ is outside the circle | Use $x$ between $-5$ and 5 |
```

## 12.4.7 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_12.4_Python.ipynb <notebooks/Section_12.4_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (Implicit differentiation in one line).** SymPy has the function `idiff`. Write the equation with everything on the left side, so that the right side is 0.

```python
from sympy import symbols, idiff, factor

x, y = symbols("x y")
curve = x**2 + x*y + y**2 - 7            # CHANGE the curve (left side, right side is 0)
point = {x: 1, y: 2}                     # CHANGE the point

slope = factor(idiff(curve, y, x))
print("on the curve:", curve.subs(point) == 0)
print("dy/dx =", slope)
print("slope at the point:", slope.subs(point))
```

*Result:*

```text
on the curve: True
dy/dx = -(2*x + y)/(x + 2*y)
slope at the point: -4/5
```

*Read it:* this is Example 12.4.3. The first line checks that the point is really on the curve.

**Python Example 2 (See every step).** Here Python does what you do by hand. It replaces $y$ by a function $y(x)$, differentiates, and solves for the derivative.

```python
from sympy import symbols, Function, diff, solve

x = symbols("x")
y = Function("y")(x)                     # y depends on x
left = x*y + y**3                        # CHANGE the left side
right = 10                               # CHANGE the right side

step1 = diff(left, x) - diff(right, x)
slope = solve(step1, diff(y, x))[0]
print("differentiate:", step1, "= 0")
print("solve:  dy/dx =", slope)
```

*Result:*

```text
differentiate: x*Derivative(y(x), x) + 3*y(x)**2*Derivative(y(x), x) + y(x) = 0
solve:  dy/dx = -y(x)/(x + 3*y(x)**2)
```

*Read it:* `Derivative(y(x), x)` is Python's way to write $\displaystyle \frac{dy}{dx}$. The result is the one from Example 12.4.2.

**Python Example 3 (Draw the curve).** `contour` draws all the points where a formula with $x$ and $y$ has the value 0. So you do not need two halves.

```python
import numpy as np
import matplotlib.pyplot as plt

def curve(x, y):
    return x**2 + x*y + y**2 - 7         # CHANGE the curve

a, b, slope = 1, 2, -0.8                 # CHANGE the point and the slope
print("value at the point:", curve(a, b))

x = np.linspace(-4, 4, 400)
X, Y = np.meshgrid(x, x)
plt.contour(X, Y, curve(X, Y), levels=[0], colors="navy")
plt.plot(x, b + slope*(x - a), color="firebrick", label="tangent line")
plt.plot(a, b, "ko")
plt.ylim(-4, 4)
plt.gca().set_aspect("equal")
plt.xlabel("x")
plt.ylabel("y")
plt.legend()
plt.show()
```

*Result:*

```text
value at the point: 0
```

![Python graph of the tilted oval with its tangent line at the point (1, 2)](figures/python/py_12_4_3.png)

*Read it:* the red line touches the curve only at the point. If your slope is wrong, the line cuts through the curve.

**Try it.** In Python Example 1, change the point to $(2, 1)$. Is it on the curve? What is the slope there?

```{admonition} Answer to Try it
:class: dropdown
Yes: $4 + 2 + 1 = 7$. The slope is $\displaystyle -\frac54$. The curve is symmetric in $x$ and $y$, so the slope is 1 divided by the slope at $(1, 2)$.
```

## 12.4.8 Explore real data: open jobs and unemployment

The table shows the yearly average of the unemployment rate $u$ and of the rate of open jobs $v$ in the United States, in percent.

| Year | 2010 | 2012 | 2014 | 2016 | 2018 | 2019 |
|---|---|---|---|---|---|---|
| Unemployment rate $u$ | 9.6 | 8.1 | 6.2 | 4.9 | 3.9 | 3.7 |
| Open jobs $v$ | 2.2 | 2.8 | 3.3 | 3.9 | 4.6 | 4.5 |

Economists call this pattern the *Beveridge curve*. For the years 2010 to 2019 it is close to

$$u^{0.7}\,v = 11.7.$$

**Example 12.4.7 (How strong is the link?).** Find $\displaystyle \frac{dv}{du}$. Compare 2010 and 2019.

*Solution.* Use the product rule:

$$0.7u^{-0.3}\,v + u^{0.7}\,\frac{dv}{du} = 0 \quad\Rightarrow\quad \frac{dv}{du} = -\frac{0.7\,v}{u}$$

For 2010: $-\dfrac{0.7(2.2)}{9.6} \approx -0.16$. For 2019: $-\dfrac{0.7(4.5)}{3.7} \approx -0.85$.

**Meaning:** in 2010, one point less unemployment came with about 0.16 points more open jobs. In 2019, it came with about 0.85 points more. When few people look for work, it gets much harder to fill the jobs.

**What the model does and does not say.** The curve describes ten quiet years. It does not say that open jobs *cause* low unemployment. And it did not last: in 2022, the rates were $u \approx 3.7$ and $v \approx 6.9$. Then $u^{0.7}v$ is about 17, far from 11.7. After the COVID-19 pandemic, there were many more open jobs than the old curve allows.

**Python Example 4 (Fit the curve).** If $u^a v = k$, then $\ln v = \ln k - a\ln u$. This is a line in $\ln u$ and $\ln v$, so `polyfit` can find $a$ and $k$.

```python
import numpy as np
import matplotlib.pyplot as plt

# U.S. unemployment rate and job openings rate, percent, yearly averages 2010 to 2019 (UNRATE, JTSJOR, FRED)
u = np.array([9.6, 8.9, 8.1, 7.4, 6.2, 5.3, 4.9, 4.4, 3.9, 3.7])
v = np.array([2.2, 2.6, 2.8, 2.9, 3.3, 3.8, 3.9, 4.0, 4.6, 4.5])

line = np.polyfit(np.log(u), np.log(v), 1)
a, k = -line[0], np.exp(line[1])
print(f"a = {a:.2f}")
print("u^0.7 * v, year by year:", np.round(u**0.7 * v, 1))
print(f"average: {np.mean(u**0.7 * v):.1f}")
print("slope dv/du in 2010 and 2019:", np.round(-0.7*v[[0, -1]]/u[[0, -1]], 2))

s = np.linspace(3.3, 10, 100)
plt.plot(s, 11.7/s**0.7, color="navy", label="model")
plt.plot(u, v, "o", color="firebrick", label="2010 to 2019")
plt.plot(3.7, 6.9, "s", color="gray", label="2022")
plt.xlabel("unemployment rate (%)")
plt.ylabel("job openings rate (%)")
plt.legend()
plt.show()
```

*Result:*

```text
a = 0.70
u^0.7 * v, year by year: [10.7 12.  12.1 11.8 11.8 12.2 11.9 11.3 11.9 11.2]
average: 11.7
slope dv/du in 2010 and 2019: [-0.16 -0.85]
```

![Python graph with ten points close to a falling curve. The point for 2022 is far above the curve](figures/python/py_12_4_4.png)

*Read it:* for ten years, $u^{0.7}v$ stays between 10.7 and 12.2. The gray square for 2022 is far above the curve.

*Data sources:* U.S. Bureau of Labor Statistics, through FRED, Federal Reserve Bank of St. Louis, [Unemployment Rate (UNRATE)](https://fred.stlouisfed.org/series/UNRATE) and [Job Openings: Total Nonfarm (JTSJOR)](https://fred.stlouisfed.org/series/JTSJOR), accessed December 29, 2026. Each number is the average of the 12 months of the year, rounded. The model is our own.

## 12.4.9 Exercises

### Quick Check

1. Differentiate $y^5$ with respect to $x$.
2. Which equation is explicit, and which is implicit? (a) $y = 3x + 1$ (b) $xy + y^2 = 6$
3. Why does the derivative of $xy$ have two terms?

### Basic Practice

Find $\displaystyle \frac{dy}{dx}$.

4. $x^2 + y^2 = 100$
5. $2x^2 + 3y^2 = 30$
6. $xy = 8$
7. $y^3 + x = 4x^2$
8. $x^2y^3 = 1$
9. $x^2 + 3xy - y^2 = 5$
10. $e^y = x + y$
11. $\ln y + x^2 = 3$

Find the slope at the given point.

12. $x^2 + y^2 = 13$ at $(2, 3)$
13. $y^2 - xy = 6$ at $(1, 3)$
14. Find the tangent line to $x^3 + y^2 = 17$ at $(2, 3)$.

### Applications

*The situations and numbers in Exercises 15 to 17 are made up.*

15. **Demand.** For $x$ hundred shirts at $p$ dollars, $2p^2 + x^2 = 900$. Find $\displaystyle \frac{dp}{dx}$ when $p = 20$ and $x = 10$. What does it mean?
16. **Same output.** A bakery makes $K^{1/2}L^{1/2} = 60$ hundred loaves with $K$ ovens and $L$ workers. It has 40 ovens and 90 workers. How many ovens can one more worker replace?
17. **Cost.** The cost $C$ (hundred dollars) of $x$ hundred items follows $C^2 = 400 + 9x^2$ for $C > 0$. Find $\displaystyle \frac{dC}{dx}$ when $x = 5$. What is the unit?

### Conceptual Understanding

18. A student writes: "The derivative of $xy = 8$ is $\displaystyle \frac{dy}{dx} = 0$." What went wrong?
19. What happens to $\displaystyle \frac{dy}{dx} = -\frac{x}{y}$ at the point $(5, 0)$ of the circle? What does the tangent line look like?
20. The answer to Exercise 4 contains $y$. Why is this useful for a circle?

### Explore with tables and graphs

21. **Table.** Fill in the slopes of the circle $x^2 + y^2 = 25$. What happens as you go to the right?

    | Point | $(0, 5)$ | $(3, 4)$ | $(4, 3)$ |
    |---|---|---|---|
    | Slope | ? | ? | ? |

22. **Graph.** Estimate the slope of the tangent line from the graph. Then find it with implicit differentiation. The curve is $x^2 + 4y^2 = 100$.

    ![A flat oval with the tangent line at the point (6, 4)](figures/fig_12_17_flat.png)

    *Figure 12.17. The curve $x^2 + 4y^2 = 100$ with its tangent line at $(6, 4)$.*

23. **Real data.** In 2015 the rates were $u = 5.3$ and $v = 3.8$. Use $\displaystyle \frac{dv}{du} = -\frac{0.7v}{u}$ to find the slope. Is it between the slopes for 2010 and 2019?

### Challenge

24. At which points does $x^2 + xy + y^2 = 7$ have a horizontal tangent line?
25. The power rule says that the derivative of $x^{2/3}$ is $\displaystyle \frac23x^{-1/3}$. Show that this is right: write $y = x^{2/3}$ as $y^3 = x^2$, and use implicit differentiation.

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** $5y^4\,\dfrac{dy}{dx}$

**2.** (a) explicit (b) implicit

**3.** Both $x$ and $y$ change, so it is a product of two functions: $\displaystyle y + x\,\frac{dy}{dx}$.
```

```{admonition} Solutions to Basic Practice (4 to 14)
:class: dropdown
**4.** $\displaystyle 2x + 2y\,\frac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{x}{y}$

**5.** $\displaystyle 4x + 6y\,\frac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{2x}{3y}$

**6.** $\displaystyle y + x\,\frac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{y}{x}$

**7.** $\displaystyle 3y^2\,\frac{dy}{dx} + 1 = 8x$, so $\dfrac{dy}{dx} = \dfrac{8x - 1}{3y^2}$

**8.** $\displaystyle 2xy^3 + 3x^2y^2\,\frac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{2y}{3x}$

**9.** $\displaystyle 2x + 3y + 3x\,\frac{dy}{dx} - 2y\,\frac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = \dfrac{2x + 3y}{2y - 3x}$

**10.** $\displaystyle e^y\,\frac{dy}{dx} = 1 + \frac{dy}{dx}$, so $\dfrac{dy}{dx} = \dfrac{1}{e^y - 1}$

**11.** $\displaystyle \frac1y\,\frac{dy}{dx} + 2x = 0$, so $\dfrac{dy}{dx} = -2xy$

**12.** $-\dfrac{x}{y} = -\dfrac23$

**13.** $\displaystyle 2y\,\frac{dy}{dx} - y - x\,\frac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = \dfrac{y}{2y - x} = \dfrac35$

**14.** $\dfrac{dy}{dx} = -\dfrac{3x^2}{2y} = -\dfrac{12}{6} = -2$. The line is $y = 3 - 2(x - 2) = -2x + 7$.
```

```{admonition} Solutions to Applications (15 to 17)
:class: dropdown
**15.** $\displaystyle 4p\,\frac{dp}{dx} + 2x = 0$, so $\dfrac{dp}{dx} = -\dfrac{x}{2p} = -\dfrac{10}{40} = -0.25$. To sell one hundred shirts more, the price must fall by about 25 cents.

**16.** $\displaystyle \frac12K^{-1/2}\,\frac{dK}{dL}\,L^{1/2} + \frac12K^{1/2}L^{-1/2} = 0$, so $\dfrac{dK}{dL} = -\dfrac{K}{L} = -\dfrac{40}{90} \approx -0.44$. One more worker replaces about 0.44 of an oven.

**17.** For $x = 5$: $C^2 = 625$, so $C = 25$. $\displaystyle 2C\,\frac{dC}{dx} = 18x$, so $\dfrac{dC}{dx} = \dfrac{9x}{C} = \dfrac{45}{25} = 1.8$. The unit is hundred dollars per hundred items, so \$1.80 per item.
```

```{admonition} Solutions to Conceptual Understanding (18 to 20)
:class: dropdown
**18.** The right side is correct: the derivative of 8 is 0. But the derivative of the left side is $\displaystyle y + x\,\frac{dy}{dx}$, not $\displaystyle \frac{dy}{dx}$. So $\displaystyle \frac{dy}{dx} = -\frac{y}{x}$.

**19.** You would divide by 0, so the slope does not exist. The tangent line at $(5, 0)$ is vertical: $x = 5$.

**20.** One $x$ belongs to two points of the circle. The value of $y$ tells the formula which point you mean.
```

```{admonition} Solutions to Explore with tables and graphs (21 to 23)
:class: dropdown
**21.** $0$, $\displaystyle -\frac34$ and $\displaystyle -\frac43$. The upper half of the circle gets steeper and steeper as you go to the right.

**22.** The line goes through $(2, 5.5)$ and $(10, 2.5)$, so the slope is $\displaystyle -\frac{3}{8}$. With the formula: $\displaystyle 2x + 8y\,\frac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{x}{4y} = -\dfrac{6}{16} = -0.375$.

**23.** $-\dfrac{0.7(3.8)}{5.3} \approx -0.50$. Yes, it is between $-0.16$ and $-0.85$.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** The slope $\displaystyle -\frac{2x + y}{x + 2y}$ is 0 for $y = -2x$. Put this in the equation: $x^2 - 2x^2 + 4x^2 = 3x^2 = 7$, so $\displaystyle x = \pm\sqrt{\frac73} \approx \pm 1.53$. The points are about $(1.53, -3.06)$ and $(-1.53, 3.06)$.

**25.** $3y^2\,\dfrac{dy}{dx} = 2x$, so $\dfrac{dy}{dx} = \dfrac{2x}{3y^2} = \dfrac{2x}{3x^{4/3}} = \dfrac23x^{-1/3}$. This is what the power rule gives.
```

## 12.4.10 Summary

In an **implicit** equation, $x$ and $y$ are mixed. To find $\displaystyle \frac{dy}{dx}$, differentiate both sides with respect to $x$. Treat $y$ as a function of $x$: each time you differentiate a $y$, the chain rule gives a factor $\displaystyle \frac{dy}{dx}$. Then solve for $\displaystyle \frac{dy}{dx}$. The answer often contains both $x$ and $y$, so you need a point to get a number. In business, the method shows how one quantity must change so that an equation stays true: a price and a demand, or workers and machines.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for a classmate: *Why is the derivative of $y^2$ not just $2y$?* Use the words **chain rule**, **inside** and **depends on**.
```

**Looking ahead.** Section 12.5 uses the same idea when both quantities change with *time*.

*Parallel reading:* E-text, Section 12.4 (Implicit Differentiation).
