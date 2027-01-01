# 11.7 The Chain Rule

A city grows. More people means more cars, and more cars means more pollution. The city council knows how fast the population grows. It wants to know how fast the pollution grows.

Nobody measures "pollution per year" directly here. The council knows only the links of a chain: people per year, cars per person, and pollution per car. This section shows how to go from the first link to the last one. The rule is short: **the rates multiply**.

<!-- photo -->
```{figure} figures/photos/traffic-jam.jpg
:alt: Several lanes of cars and trucks move slowly on a wet highway in the evening, with their lights on

Rush hour on a wet highway. Photo: [epSos.de](https://commons.wikimedia.org/wiki/File:Driving_Cars_in_a_Traffic_Jam.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
```
<!-- /photo -->

**Contents**

- 11.7.1 Rates in a chain
- 11.7.2 A function inside a function
- 11.7.3 The chain rule
- 11.7.4 The generalized power rule
- 11.7.5 The chain rule with products and quotients
- 11.7.6 Chains in business
- 11.7.7 Step-by-step calculations
- 11.7.8 Use Python
- 11.7.9 Explore real data: people and driving
- 11.7.10 Exercises
- 11.7.11 Summary

```{admonition} Objectives for this section
**You will understand:**

- why the rates in a chain multiply;
- what the inside and the outside of a composite function are;
- why the derivative of the inside must not be forgotten.

**You will be able to:**

- write a function as an outside and an inside function;
- use the chain rule and the generalized power rule;
- combine the chain rule with the product and quotient rules;
- find and explain a rate of change that goes through several steps.
```

## 11.7.1 Rates in a chain

Suppose that the city has these numbers (made up):

- The population grows by 3 thousand people per year.
- Each additional thousand people brings 0.6 thousand cars.
- Each additional thousand cars produces 12 tons of carbon dioxide (CO₂) per day.

![Four boxes in a row, year, people, cars and CO2, joined by arrows. The arrows carry the rates 3, 0.6 and 12. The product under the boxes is 21.6](figures/fig_11_19_chain.png)

*Figure 11.19. Each arrow is a rate. The rate for the whole chain is the product.*

<!-- live -->
**Interactive figure for Section 11.7: Two rates in a chain.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/11-7.html" title="Interactive figure: Two rates in a chain" loading="lazy"></iframe>

<a href="../_static/interactive/11-7.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** Set $x = 1$. Read the two rates. What is $\displaystyle \frac{dy}{dx}$?

```{admonition} Answer
:class: dropdown
The rates are 2 and 4, so $\displaystyle \frac{dy}{dx} = 4 \cdot 2 = 8$.
```
<!-- /live -->

In one year the city gets 3 thousand people. They bring $3 \cdot 0.6 = 1.8$ thousand cars. These cars produce $1.8 \cdot 12 = 21.6$ tons of CO₂ per day. So

$$3 \cdot 0.6 \cdot 12 = 21.6.$$

Each year, the daily CO₂ rises by 21.6 tons.

**The units show that multiplying is right.** "Thousand people" and "thousand cars" cancel, and only "tons per day, each year" is left:

$$\frac{\text{thousand people}}{\text{year}} \cdot \frac{\text{thousand cars}}{\text{thousand people}} \cdot \frac{\text{tons per day}}{\text{thousand cars}} = \frac{\text{tons per day}}{\text{year}}$$

## 11.7.2 A function inside a function

In a chain, the result of one function goes into the next function.

```{admonition} Definition 11.7.1 (Composite function)
If $f$ and $g$ are functions, the **composite function** $f(g(x))$ means: first find $g(x)$, and then put the result into $f$. The function $g$ is the **inside**, and $f$ is the **outside**.
```

**Example 11.7.1.** Let $f(x) = 2x + 1$ and $g(x) = x^2 + 3$. Find $f(g(2))$ and $g(f(2))$.

*Solution.* Always start with the inside.

- $g(2) = 7$, so $f(g(2)) = f(7) = 15$.
- $f(2) = 5$, so $g(f(2)) = g(5) = 28$.

The order matters.

To differentiate a composite function, first name its two parts. We **circle the inside** and **box the outside**.

**Example 11.7.2 (Find the parts).** Write each function as an outside and an inside.

*Solution.* Ask: *what would I calculate last?* That is the outside.

| Function | Inside $u$ | Outside |
|---|---|---|
| $y = \enclose{box}{\big(\;\enclose{circle}{\;3x + 5\;}\;\big)^4}$ | $u = 3x + 5$ | $y = u^4$ |
| $y = \enclose{box}{\sqrt{\;\enclose{circle}{\;x^2 + 9\;}\;}}$ | $u = x^2 + 9$ | $y = \sqrt u = u^{1/2}$ |
| $y = \enclose{box}{\dfrac{6}{\big(\;\enclose{circle}{\;2x - 7\;}\;\big)^3}}$ | $u = 2x - 7$ | $y = 6u^{-3}$ |

**Quick Check 1.** What are the inside and the outside of $y = (x^2 - 4x)^5$?

```{admonition} Answer to Quick Check 1
:class: dropdown
The inside is $u = x^2 - 4x$. The outside is $y = u^5$.
```

## 11.7.3 The chain rule

```{admonition} Rule 11.7.2 (Chain rule)
If $y = f(u)$ and $u = g(x)$, and both derivatives exist, then

$$\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}.$$

With the other notation: if $y = f(g(x))$, then $y' = f'(g(x)) \cdot g'(x)$.
```

In words: *derivative of the outside, with the inside unchanged, times derivative of the inside.*

**Example 11.7.3.** Find $\dfrac{dy}{dx}$ for $y = (3x + 5)^4$.

*Solution.* The inside is $u = 3x + 5$, and the outside is $y = u^4$.

$$\frac{dy}{du} = 4u^3 \qquad \text{and} \qquad \frac{du}{dx} = 3$$

$$\frac{dy}{dx} = 4u^3 \cdot 3 = 12u^3 = 12(3x + 5)^3$$

At the end, put the inside back, so that the answer has only $x$.

**Example 11.7.4 (Check with an old method).** Find $f'(x)$ for $f(x) = (x^2 + 1)^2$ with the chain rule. Then multiply first and compare.

*Solution.* **Chain rule.** $f'(x) = 2(x^2 + 1) \cdot 2x = 4x^3 + 4x$.

**Multiply first.** $f(x) = x^4 + 2x^2 + 1$, so $f'(x) = 4x^3 + 4x$. Both ways agree. For a power like $(x^2 + 1)^{20}$, only the chain rule is practical.

```{admonition} Common Mistakes
:class: warning
**Forgetting the inside.** The derivative of $(3x + 5)^4$ is not $4(3x + 5)^3$. The factor $3$ is missing.

**Changing the inside too early.** The derivative of $(x^2 + 1)^3$ is not $3(2x)^2$. In the first factor the inside stays $x^2 + 1$.
```

## 11.7.4 The generalized power rule

Most chains in this course are powers. Then the chain rule has a simple form.

```{admonition} Rule 11.7.3 (Generalized power rule)
For any real number $n$, where the derivatives exist,

$$\frac{d}{dx}\Big(\enclose{box}{\big(\;\enclose{circle}{\;g(x)\;}\;\big)^n}\Big) = n \cdot \big(\;\enclose{circle}{\;g(x)\;}\;\big)^{n - 1} \cdot g'(x).$$
```

It is the power rule of Section 11.5 with one additional factor: the derivative of the inside.

**Example 11.7.5 (A root).** Find $f'(x)$ for $f(x) = \sqrt{x^2 + 9}$, and then $f'(4)$.

*Solution.* Write the root as a power: $f(x) = (x^2 + 9)^{1/2}$.

$$f'(x) = \frac12 (x^2 + 9)^{-1/2} \cdot 2x = \frac{x}{\sqrt{x^2 + 9}}$$

$$f'(4) = \frac{4}{\sqrt{25}} = \frac45 = 0.8$$

**Example 11.7.6 (A power in the denominator).** Find $\dfrac{dy}{dx}$ for $y = \dfrac{6}{(2x - 7)^3}$.

*Solution.* The top is a constant, so use a negative exponent: $y = 6(2x - 7)^{-3}$.

$$\frac{dy}{dx} = 6 \cdot (-3)(2x - 7)^{-4} \cdot 2 = -36(2x - 7)^{-4} = \frac{-36}{(2x - 7)^4}$$

**Quick Check 2.** Find $\dfrac{dy}{dx}$ for $y = (x^2 - 4x)^5$.

```{admonition} Answer to Quick Check 2
:class: dropdown
$\dfrac{dy}{dx} = 5(x^2 - 4x)^4 (2x - 4)$.
```

## 11.7.5 The chain rule with products and quotients

Look at the *whole* function first. If its last step is a multiplication, start with the product rule. Use the chain rule inside it.

**Example 11.7.7 (Product and chain).** Find $f'(x)$ for $f(x) = x^2(3x - 2)^4$, and write it as a product.

*Solution.* The factors are $u = x^2$ and $v = (3x - 2)^4$. Their derivatives are $u' = 2x$ and $v' = 4(3x - 2)^3 \cdot 3 = 12(3x - 2)^3$.

$$f'(x) = x^2 \cdot 12(3x - 2)^3 + (3x - 2)^4 \cdot 2x$$

*Algebra you need: take out the common factor.* Both parts have the factor $2x(3x - 2)^3$. Take the *lower* power of $(3x - 2)$.

$$\begin{aligned} f'(x) &= \enclose{box}{2x(3x - 2)^3} \cdot 6x + \enclose{box}{2x(3x - 2)^3} \cdot (3x - 2) \\ &= 2x(3x - 2)^3 (6x + 3x - 2) \\ &= 2x(3x - 2)^3 (9x - 2) \end{aligned}$$

The product form is useful. We see at once that $f'(x) = 0$ at $x = 0$, $\displaystyle x = \frac23$ and $\displaystyle x = \frac29$. We will need this in Chapter 12.

**Example 11.7.8 (Quotient inside a power).** Find $f'(x)$ for $f(x) = \left(\dfrac{x + 1}{x + 4}\right)^2$.

*Solution.* The last step is the square, so start with the chain rule. The inside needs the quotient rule: its derivative is $\dfrac{(x + 4)(1) - (x + 1)(1)}{(x + 4)^2} = \dfrac{3}{(x + 4)^2}$.

$$f'(x) = 2 \cdot \frac{x + 1}{x + 4} \cdot \frac{3}{(x + 4)^2} = \frac{6(x + 1)}{(x + 4)^3}$$

| The last step in $f(x)$ | Start with |
|---|---|
| A power or a root of a whole expression | Chain rule |
| A multiplication | Product rule |
| A division | Quotient rule |

## 11.7.6 Chains in business

**Example 11.7.9 (A price that changes).** At a price of $p$ dollars, a coffee stand sells $q(p) = \dfrac{3000}{(p + 1)^2}$ cups per week. The price is \$4 now, and it rises by \$0.05 per week. (The numbers are made up.) How fast do the sales change now?

*Solution.* The chain is: week → price → cups. So $\dfrac{dq}{dt} = \dfrac{dq}{dp} \cdot \dfrac{dp}{dt}$.

$$\frac{dq}{dp} = 3000 \cdot (-2)(p + 1)^{-3} \cdot 1 = \frac{-6000}{(p + 1)^3}$$

At $p = 4$: $\dfrac{dq}{dp} = \dfrac{-6000}{125} = -48$ cups per dollar. With $\dfrac{dp}{dt} = 0.05$ dollars per week,

$$\frac{dq}{dt} = -48 \cdot 0.05 = -2.4 \text{ cups per week, each week.}$$

The stand loses about 2.4 cups of weekly sales with each week that goes by.

**One more worker.** A business does not only ask about one more item. It also asks about one more worker.

```{admonition} Definition 11.7.4 (Marginal revenue product)
If $n$ workers make $x$ items, and $x$ items bring in the revenue $R$, the **marginal revenue product** is

$$\frac{dR}{dn} = \frac{dR}{dx} \cdot \frac{dx}{dn}.$$

It estimates the revenue from one more worker, in dollars per worker.
```

**Example 11.7.10 (Should the bakery hire?).** Each worker in a bakery makes 30 cakes per day, so $x = 30n$. The daily revenue from $x$ cakes is $R(x) = 60x - 0.1x^2$ dollars. The bakery has 5 workers, and a worker is paid \$160 per day. (The numbers are made up.) Find $\dfrac{dR}{dn}$. Should the bakery hire one more worker?

*Solution.* The derivatives are $\dfrac{dR}{dx} = 60 - 0.2x$ and $\dfrac{dx}{dn} = 30$. With 5 workers, $x = 150$ cakes.

$$\frac{dR}{dn} = (60 - 0.2 \cdot 150) \cdot 30 = 30 \cdot 30 = 900$$

One more worker adds about \$900 of revenue per day. This is more than the pay of \$160. The bakery must also pay for flour and other materials, but if these cost less than \$740 per day, it should hire.

![A line that falls from 1800 at n = 0 to 0 at n = 10, and a horizontal line at 160. The lines cross near n = 9.1](figures/fig_11_20_workers.png)

*Figure 11.20. Each additional worker adds less revenue. After 9 workers, one more adds less than the pay.*

**Quick Check 3.** A machine makes 20 parts per hour, and at this level each additional part costs \$1.50. How fast does the cost grow, in dollars per hour?

```{admonition} Answer to Quick Check 3
:class: dropdown
$\dfrac{dC}{dt} = \dfrac{dC}{dx} \cdot \dfrac{dx}{dt} = 1.50 \cdot 20 = 30$ dollars per hour.
```

## 11.7.7 Step-by-step calculations

**Step-by-step 1 (A power).** Find $\dfrac{dy}{dx}$ for $y = (4x^2 - 3x)^6$.

| Step | Work |
|---|---|
| 1. Name the inside. | $u = 4x^2 - 3x$ |
| 2. Name the outside. | $y = u^6$ |
| 3. Differentiate the outside. | $\dfrac{dy}{du} = 6u^5$ |
| 4. Differentiate the inside. | $\dfrac{du}{dx} = 8x - 3$ |
| 5. Multiply, and put the inside back. | $6(4x^2 - 3x)^5 (8x - 3)$ |
| **Derivative** | $\dfrac{dy}{dx} = 6(4x^2 - 3x)^5 (8x - 3)$ |

**Step-by-step 2 (A root, and a value).** Find $f'(2)$ for $f(x) = \sqrt{5x + 6}$.

| Step | Work |
|---|---|
| 1. Write a power. | $f(x) = (5x + 6)^{1/2}$ |
| 2. Differentiate the outside. | $\displaystyle \frac12 (5x + 6)^{-1/2}$ |
| 3. Multiply by the derivative of the inside. | $\displaystyle \frac12 (5x + 6)^{-1/2} \cdot 5$ |
| 4. Write a root again. | $f'(x) = \dfrac{5}{2\sqrt{5x + 6}}$ |
| 5. Put $x = 2$. | $\dfrac{5}{2\sqrt{16}} = \dfrac58$ |
| **Value** | $f'(2) = 0.625$ |

**Step-by-step 3 (Product and chain).** Find $f'(x)$ for $f(x) = x(2x + 1)^3$, and write it as a product.

| Step | Work |
|---|---|
| 1. The last step is a multiplication. | $u = x$, $v = (2x + 1)^3$ |
| 2. Differentiate each factor. | $u' = 1$, $v' = 3(2x + 1)^2 \cdot 2 = 6(2x + 1)^2$ |
| 3. Write $u v' + v u'$. | $6x(2x + 1)^2 + (2x + 1)^3$ |
| 4. Take out the common factor. | $\enclose{box}{(2x + 1)^2}\,(6x + 2x + 1)$ |
| **Derivative** | $f'(x) = (2x + 1)^2 (8x + 1)$ |

**Step-by-step 4 (A rate in time).** A shop makes $x = 30t$ chairs in $t$ hours. The cost is $C(x) = 0.02x^2 + 15x + 400$ dollars (made up). How fast does the cost grow after 4 hours?

| Step | Work |
|---|---|
| 1. Write the chain. | $\dfrac{dC}{dt} = \dfrac{dC}{dx} \cdot \dfrac{dx}{dt}$ |
| 2. Find both rates. | $\dfrac{dC}{dx} = 0.04x + 15$, $\dfrac{dx}{dt} = 30$ |
| 3. Find $x$ at $t = 4$. | $x = 120$ chairs |
| 4. Put it into the first rate. | $0.04(120) + 15 = 19.80$ dollars per chair |
| 5. Multiply. | $19.80 \cdot 30 = 594$ |
| **Meaning** | After 4 hours, the cost grows by about \$594 per hour |

### Check a chain with the TI-84

Check Step-by-step 2.

1. Press <kbd>math</kbd> <kbd>8</kbd>.
2. Fill in `nDeriv(√(5X+6),X,2)` and press <kbd>enter</kbd>. The result is about 0.625.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| About 0.7906 | The root ends too early: `√(5X)+6` | Put the whole inside under the root: `√(5X+6)` |
| 5 | The exponent belongs only to the 6: `5X+6^(1/2)` | Put the inside in parentheses: `(5X+6)^(1/2)` |
| Your own answer is 0.125, and the calculator says 0.625 | You forgot the derivative of the inside, 5 | Multiply by $g'(x)$ |
| `ERROR: NONREAL ANSWERS` | The inside is negative at this $x$ | Choose an $x$ in the domain |
```

## 11.7.8 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_11.7_Python.ipynb <notebooks/Section_11.7_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (The parts of the chain rule).** This block shows every part for Step-by-step 1.

```python
from sympy import symbols, diff, simplify

x, u = symbols("x u")

inside = 4*x**2 - 3*x                    # CHANGE the inside
outside = u**6                           # CHANGE the outside (use u)

dy_du = diff(outside, u)
du_dx = diff(inside, x)
print("dy/du =", dy_du)
print("du/dx =", du_dx)

answer = dy_du.subs(u, inside) * du_dx   # put the inside back and multiply
y = outside.subs(u, inside)
print("dy/dx =", answer)
print("Difference from Python's own answer:", simplify(answer - diff(y, x)))
```

*Result:*

```text
dy/du = 6*u**5
du/dx = 8*x - 3
dy/dx = 6*(8*x - 3)*(4*x**2 - 3*x)**5
Difference from Python's own answer: 0
```

*Read it:* the third line is the product of the first two lines, with the inside put back for `u`. A difference of 0 means that it is correct.

**Python Example 2 (What if you forget the inside?).** This block compares two answers for $y = (3x + 5)^4$ with a slope measured from two close points.

```python
def y(x):
    return (3*x + 5)**4                  # the function

def right(x):
    return 12 * (3*x + 5)**3             # with the derivative of the inside

def wrong(x):
    return 4 * (3*x + 5)**3              # the inside was forgotten

h = 0.00001
print("   x    measured       right       wrong")
for x in [-2, -1, 0, 1]:                 # CHANGE the values of x
    measured = (y(x + h) - y(x - h)) / (2*h)
    print(f"{x:4d} {measured:11.2f} {right(x):11.2f} {wrong(x):11.2f}")
```

*Result:*

```text
   x    measured       right       wrong
  -2      -12.00      -12.00       -4.00
  -1       96.00       96.00       32.00
   0     1500.00     1500.00      500.00
   1     6144.00     6144.00     2048.00
```

*Read it:* the measured slope agrees with the chain rule. The wrong answer is 3 times too small every time, because the factor 3 is missing.

**Python Example 3 (How many workers?).** This block makes a table for the bakery of Example 11.7.10.

```python
import pandas as pd

pay = 160                                # CHANGE the pay per day
table = pd.DataFrame({"workers": range(1, 11)})
table["cakes"] = 30 * table["workers"]
table["dR/dx"] = 60 - 0.2 * table["cakes"]           # dollars per cake
table["dR/dn"] = table["dR/dx"] * 30                 # dollars per worker
table["more than the pay?"] = table["dR/dn"] > pay
print(table.round(2).to_string(index=False))
```

*Result:*

```text
 workers  cakes  dR/dx  dR/dn  more than the pay?
       1     30   54.0 1620.0                True
       2     60   48.0 1440.0                True
       3     90   42.0 1260.0                True
       4    120   36.0 1080.0                True
       5    150   30.0  900.0                True
       6    180   24.0  720.0                True
       7    210   18.0  540.0                True
       8    240   12.0  360.0                True
       9    270    6.0  180.0                True
      10    300    0.0    0.0               False
```

*Read it:* the column `dR/dn` is the chain rule. It falls by 180 dollars with each worker. At 9 workers it is still more than the pay, and at 10 it is not.

**Try it.** In Python Example 3, the pay rises to \$400 per day. What is the last line with "True"?

```{admonition} Answer to Try it
:class: dropdown
7 workers. There $\displaystyle \frac{dR}{dn} = 540$ dollars. At 8 workers it is 360 dollars, less than the pay.
```

## 11.7.9 Explore real data: people and driving

Do more people mean more driving? The table shows the U.S. population and the distance that all vehicles drove in one year.

| Year | 2000 | 2005 | 2010 | 2015 | 2020 | 2025 |
|---|---|---|---|---|---|---|
| $t$ | 0 | 5 | 10 | 15 | 20 | 25 |
| Population $N$ (millions) | 282.4 | 296.0 | 309.8 | 322.1 | 331.8 | 341.9 |
| Distance $V$ (trillion miles) | 2.747 | 2.989 | 2.967 | 3.095 | 2.904 | 3.324 |

**Example 11.7.11 (A chain from data).** A computer fitted two models to all the years from 2000 to 2025:

$$N(t) = 2.37t + 284.7 \quad \text{and} \quad V(N) = 0.0388N^{0.759}.$$

How fast does the distance grow in 2025?

*Solution.* The chain is: year → people → miles. At $t = 25$, $N = 2.37(25) + 284.7 = 343.95$ million.

$$\frac{dV}{dN} = 0.0388 \cdot 0.759 \, N^{-0.241} \approx 0.0072 \text{ trillion miles per million people}$$

$$\frac{dV}{dt} = \frac{dV}{dN} \cdot \frac{dN}{dt} \approx 0.0072 \cdot 2.37 \approx 0.017 \text{ trillion miles per year}$$

The model says that the distance grows by about 17 billion miles per year.

**What the model does and does not say.** From 2015 to 2025 the real average rate was $\dfrac{3.324 - 3.095}{10} \approx 0.023$ trillion miles per year, more than the model says. In 2020 the distance fell sharply, although the population grew. The number of people is only one cause of driving. Work from home, fuel prices and the economy also matter.

**Python Example 4 (Fit the chain).** This block fits both models and multiplies the two rates.

```python
import numpy as np
import matplotlib.pyplot as plt

# U.S. population, thousands (B230RC0A052NBEA, FRED), 2000 to 2025
people = [282398, 285225, 287955, 290626, 293262, 295993, 298818, 301696, 304543,
          307240, 309839, 312295, 314725, 317099, 319601, 322113, 324609, 326860,
          328794, 330513, 331840, 332503, 334350, 337087, 340095, 341944]
# Vehicle miles in the year, millions (M12MTVUSM227NFWA, December, FRED)
miles = [2746926, 2795610, 2855509, 2890221, 2964789, 2989428, 3014116, 3029821, 2973508,
         2956763, 2967266, 2950402, 2968567, 2988281, 3025656, 3095372, 3174407, 3212346,
         3240325, 3261771, 2903621, 3140088, 3196191, 3246816, 3294031, 3323950]
N = np.array(people) / 1000              # millions of people
V = np.array(miles) / 1000000            # trillions of miles
t = np.arange(26)                        # 0 = 2000

m, b = np.polyfit(t, N, 1)               # a line for the population
k, c = np.polyfit(np.log(N), np.log(V), 1)      # a power model for the distance
a = np.exp(c)
print(f"N(t) = {m:.2f} t + {b:.1f}")
print(f"V(N) = {a:.4f} N^{k:.3f}")

year = 2025                              # CHANGE the year
n = m * (year - 2000) + b
dV_dN = a * k * n**(k - 1)
print(f"{year}: dV/dN = {dV_dN:.4f}, dN/dt = {m:.2f}")
print(f"{year}: dV/dt = {dV_dN * m:.4f} trillion miles per year")

s = np.linspace(N.min(), N.max(), 100)
plt.plot(N, V, "o", color="navy", label="data, one dot per year")
plt.plot(s, a * s**k, color="firebrick", label="power model")
plt.xlabel("population (millions)")
plt.ylabel("distance (trillion miles)")
plt.legend()
plt.show()
```

*Result:*

```text
N(t) = 2.37 t + 284.7
V(N) = 0.0388 N^0.759
2025: dV/dN = 0.0072, dN/dt = 2.37
2025: dV/dt = 0.0171 trillion miles per year
```

![Python graph of 26 dots for the years 2000 to 2025 and a rising curve. One dot, for 2020, is far below the curve](figures/python/py_11_7_4.png)

*Read it:* the dots follow the curve only roughly. The dot far below it is 2020, the first year of the COVID-19 pandemic.

*Data sources:* U.S. Bureau of Economic Analysis, [Population (B230RC0A052NBEA)](https://fred.stlouisfed.org/series/B230RC0A052NBEA), and U.S. Federal Highway Administration, [Moving 12-Month Total Vehicle Miles Traveled (M12MTVUSM227NFWA)](https://fred.stlouisfed.org/series/M12MTVUSM227NFWA), December values, from FRED, Federal Reserve Bank of St. Louis, accessed December 28, 2026. The table is rounded. The models are our own.

## 11.7.10 Exercises

### Quick Check

1. What is the inside function of $y = (7 - 2x)^9$?
2. True or false: the derivative of $(x^2 + 1)^5$ is $5(x^2 + 1)^4$.
3. If $\dfrac{dy}{du} = 2$ and $\dfrac{du}{dx} = 3$, what is $\dfrac{dy}{dx}$?

### Basic Practice

Find the derivative.

4. $y = (5x - 2)^3$
5. $y = (x^2 + 3x)^4$
6. $f(x) = \sqrt{8x + 1}$
7. $f(x) = \dfrac{4}{(x^2 + 1)^2}$
8. $y = (x^3 + 2)^{2/3}$
9. $f(x) = x(x - 5)^4$. Write the answer as a product.
10. $f(x) = \dfrac{x}{\sqrt{x^2 + 1}}$
11. $f(x) = \left(\dfrac{2x}{x + 3}\right)^2$
12. Find the tangent line to $f(x) = \sqrt{2x + 7}$ at $x = 1$.

### Applications

*The situations and numbers in Exercises 13 to 16 are made up.*

13. **Cost per hour.** The cost of $x$ boxes is $C(x) = 500 + 12x - 0.01x^2$ dollars. A machine makes $x = 50t$ boxes in $t$ hours. How fast does the cost grow at $t = 2$?
14. **One more worker.** With $n$ workers, a company makes $x = 4n$ bicycles per day. The daily revenue is $R(x) = 90x - 0.5x^2$ dollars. Find and explain $\dfrac{dR}{dn}$ for 10 workers.
15. **A rising price.** At a price of $p$ dollars, a shop sells $q(p) = \dfrac{2400}{\sqrt{p + 5}}$ pens per month. The price is \$4, and it rises by \$0.10 per month. How fast do the monthly sales change?
16. **Oil on water.** An oil spill has the shape of a circle. Its radius is 30 feet and grows by 2 feet per minute. How fast does the area $A = \pi r^2$ grow?

### Conceptual Understanding

17. A classmate says that the derivative of $(x^2 + 1)^3$ is $3(2x)^2$. What is wrong, and what is the correct answer?
18. A car uses 0.04 gallons per mile and drives 60 miles per hour. Find the gallons per hour, and use the units to explain why you multiply.
19. Find the derivative of $(3x + 1)^2$ in two ways. When is the chain rule the better way?

### Explore with tables and graphs

20. **Table.** The table gives values of $f$, $g$ and their derivatives. Let $h(x) = f(g(x))$. Find $h'(1)$, $h'(2)$ and $h'(3)$.

    | $x$ | $f(x)$ | $f'(x)$ | $g(x)$ | $g'(x)$ |
    |---|---|---|---|---|
    | 1 | 3 | 4 | 2 | 6 |
    | 2 | 1 | $-1$ | 3 | 0.5 |
    | 3 | 2 | 5 | 1 | $-2$ |

21. **Graph.** Use Figure 11.20. With 8 workers, does one more worker bring in more than the pay? Read the two heights.
22. **Real data.** Use the models of Example 11.7.11 for the year 2010. Find $N$, $\dfrac{dV}{dN}$ and $\dfrac{dV}{dt}$, and compare with the average rate from 2005 to 2015 in the table.
23. **Decide.** Which rule comes first? (a) $x^3(x + 1)^5$ (b) $\left(x^3 + x\right)^5$ (c) $\dfrac{(x + 1)^5}{x^3}$ (d) $\sqrt{\dfrac{x}{x + 1}}$

### Challenge

24. Write $\dfrac{u(x)}{v(x)}$ as $u(x) \cdot \left(v(x)\right)^{-1}$. Use the product rule and the chain rule to find the quotient rule.
25. Three layers: find the derivative of $f(x) = \sqrt{1 + (2x + 1)^3}$.

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** $u = 7 - 2x$.

**2.** False. The derivative of the inside, $2x$, is missing. The answer is $10x(x^2 + 1)^4$.

**3.** $2 \cdot 3 = 6$.
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** $\dfrac{dy}{dx} = 3(5x - 2)^2 \cdot 5 = 15(5x - 2)^2$

**5.** $\dfrac{dy}{dx} = 4(x^2 + 3x)^3 (2x + 3)$

**6.** $\displaystyle f'(x) = \frac12 (8x + 1)^{-1/2} \cdot 8 = \dfrac{4}{\sqrt{8x + 1}}$

**7.** $f(x) = 4(x^2 + 1)^{-2}$, so $f'(x) = -8(x^2 + 1)^{-3} \cdot 2x = \dfrac{-16x}{(x^2 + 1)^3}$

**8.** $\displaystyle \dfrac{dy}{dx} = \frac23 (x^3 + 2)^{-1/3} \cdot 3x^2 = \dfrac{2x^2}{(x^3 + 2)^{1/3}}$

**9.** $f'(x) = x \cdot 4(x - 5)^3 + (x - 5)^4 = (x - 5)^3 (4x + x - 5) = 5(x - 1)(x - 5)^3$

**10.** Quotient rule first. The derivative of $\sqrt{x^2 + 1}$ is $\dfrac{x}{\sqrt{x^2 + 1}}$.

$$f'(x) = \frac{\sqrt{x^2 + 1} - x \cdot \frac{x}{\sqrt{x^2 + 1}}}{x^2 + 1} = \frac{(x^2 + 1) - x^2}{(x^2 + 1)\sqrt{x^2 + 1}} = \frac{1}{(x^2 + 1)^{3/2}}$$

**11.** The derivative of the inside is $\dfrac{(x + 3)(2) - 2x(1)}{(x + 3)^2} = \dfrac{6}{(x + 3)^2}$. So $f'(x) = 2 \cdot \dfrac{2x}{x + 3} \cdot \dfrac{6}{(x + 3)^2} = \dfrac{24x}{(x + 3)^3}$

**12.** $f(1) = 3$. $f'(x) = \dfrac{1}{\sqrt{2x + 7}}$, so $\displaystyle f'(1) = \frac13$. The line is $\displaystyle y = 3 + \frac13(x - 1) = \frac13 x + \frac83$.
```

```{admonition} Solutions to Applications (13 to 16)
:class: dropdown
**13.** At $t = 2$, $x = 100$. $\dfrac{dC}{dx} = 12 - 0.02x = 10$ dollars per box, and $\dfrac{dx}{dt} = 50$ boxes per hour. The cost grows by $10 \cdot 50 = 500$ dollars per hour.

**14.** With 10 workers, $x = 40$. $\dfrac{dR}{dn} = (90 - x) \cdot 4 = 50 \cdot 4 = 200$. One more worker adds about \$200 of revenue per day.

**15.** $\displaystyle \dfrac{dq}{dp} = 2400 \cdot \left(-\frac12\right)(p + 5)^{-3/2} = \dfrac{-1200}{(p + 5)^{3/2}}$. At $p = 4$: $\dfrac{-1200}{27} \approx -44.4$ pens per dollar. Times 0.10 dollars per month: the monthly sales fall by about 4.4 pens each month.

**16.** $\dfrac{dA}{dt} = 2\pi r \cdot \dfrac{dr}{dt} = 2\pi (30)(2) = 120\pi \approx 377$ square feet per minute.
```

```{admonition} Solutions to Conceptual Understanding (17 to 19)
:class: dropdown
**17.** The classmate put the derivative of the inside *into* the power. The inside must stay, and its derivative is an additional factor: $3(x^2 + 1)^2 \cdot 2x = 6x(x^2 + 1)^2$.

**18.** $\dfrac{0.04 \text{ gallons}}{\text{mile}} \cdot \dfrac{60 \text{ miles}}{\text{hour}} = 2.4$ gallons per hour. The miles cancel only if you multiply.

**19.** Chain rule: $2(3x + 1) \cdot 3 = 18x + 6$. Multiply first: $9x^2 + 6x + 1$, and the derivative is $18x + 6$. The chain rule is better for high powers, roots and negative powers.
```

```{admonition} Solutions to Explore with tables and graphs (20 to 23)
:class: dropdown
**20.** $h'(x) = f'(g(x)) \cdot g'(x)$. $h'(1) = f'(2) \cdot 6 = -6$. $h'(2) = f'(3) \cdot 0.5 = 2.5$. $h'(3) = f'(1) \cdot (-2) = -8$.

**21.** Yes. The line is at \$360 for 8 workers, and the pay is \$160.

**22.** $N = 2.37(10) + 284.7 = 308.4$ million. $\dfrac{dV}{dN} \approx 0.0074$ and $\dfrac{dV}{dt} \approx 0.0175$ trillion miles per year. The real average rate was $\dfrac{3.095 - 2.989}{10} \approx 0.0106$, so the model is too high for these years.

**23.** (a) Product rule. (b) Chain rule. (c) Quotient rule. (d) Chain rule.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** The derivative of $v^{-1}$ is $-v^{-2} \cdot v'$. By the product rule, the derivative of $u \cdot v^{-1}$ is $u \cdot (-v^{-2} v') + v^{-1} u' = \dfrac{-u v'}{v^2} + \dfrac{u'}{v} = \dfrac{v u' - u v'}{v^2}$.

**25.** $\displaystyle f'(x) = \frac12 \left(1 + (2x + 1)^3\right)^{-1/2} \cdot 3(2x + 1)^2 \cdot 2 = \dfrac{3(2x + 1)^2}{\sqrt{1 + (2x + 1)^3}}$.
```

## 11.7.11 Summary

A **composite function** $f(g(x))$ has an inside and an outside. The **chain rule** says $\displaystyle \frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}$: the derivative of the outside, with the inside unchanged, times the derivative of the inside. For powers it becomes the **generalized power rule**, $n\,(g(x))^{n - 1} \cdot g'(x)$. If the last step of a function is a multiplication or a division, start with the product or the quotient rule. In business, rates in a chain multiply, and the units show it. The **marginal revenue product** $\displaystyle \frac{dR}{dn}$ is the revenue from one more worker.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for the city council: *How can we find the growth of pollution if we only know the growth of the population?* Use the words **chain**, **rate** and **multiply**.
```

**Looking ahead.** Savings, debts and populations often grow by a percent, not by a fixed amount. Section 11.8 finds the derivatives of exponential and logarithmic functions, and it needs the chain rule.

*Parallel reading:* E-text, Section 11.7 (The Chain Rule).
