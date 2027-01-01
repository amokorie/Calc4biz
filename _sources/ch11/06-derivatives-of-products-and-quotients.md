# 11.6 Derivatives of Products and Quotients

A music festival sells 2,000 tickets at \$50 each. The organizers think about a higher price. They expect to lose 30 buyers for each additional dollar. (The numbers are made up.) Is a higher price a good idea?

Two things happen at the same time. Each ticket brings in *more* money, and *fewer* people buy one. The revenue is a **product**, price times tickets, and both factors change. This section shows how to combine the two changes.

<!-- photo -->
```{figure} figures/photos/festival.jpg
:alt: A crowd of people dances in front of a colorful stage at the edge of a lake

A festival by a lake in Germany. Photo: [Shikeishu](https://commons.wikimedia.org/wiki/File:Whole_Festival_2018_Crowd_dancing_at_stage.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
```
<!-- /photo -->

**Contents**

- 11.6.1 Two changes at once
- 11.6.2 The product rule
- 11.6.3 The quotient rule
- 11.6.4 Which rule should I use?
- 11.6.5 Marginal average cost
- 11.6.6 Step-by-step calculations
- 11.6.7 Use Python
- 11.6.8 Explore real data: output per person
- 11.6.9 Exercises
- 11.6.10 Summary

```{admonition} Objectives for this section
**You will understand:**

- why the derivative of a product has two parts;
- why the order matters in the quotient rule;
- what marginal average cost says about a business.

**You will be able to:**

- differentiate products and quotients;
- decide when it is easier to simplify first;
- find and explain marginal average cost;
- find the rate of change of a quantity "per person."
```

## 11.6.1 Two changes at once

Draw the revenue of the festival as a rectangle. Its width is the price, and its height is the number of tickets.

![A rectangle with width 50 dollars and height 2000 tickets. A thin strip is added on the right for the higher price, and a thin strip is lost at the top for fewer tickets](figures/fig_11_17_rectangle.png)

*Figure 11.17. A higher price adds the green strip and loses the red strip.*

<!-- live -->
**Interactive figure for Section 11.6: A higher price: what you gain and what you lose.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/11-6.html" title="Interactive figure: A higher price: what you gain and what you lose" loading="lazy"></iframe>

<a href="../_static/interactive/11-6.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** Raise the price from 20 to 40 dollars. When is the loss larger than the gain?

```{admonition} Answer
:class: dropdown
The gain is $120 - 2p$ and the loss is $2p$. They are equal at 30 dollars. At a higher price the loss is larger.
```
<!-- /live -->

When the price rises by \$1:

- **Gain:** about 2,000 buyers pay \$1 more. This adds about $1 \cdot 2000 = 2000$ dollars.
- **Loss:** 30 buyers do not come, and each one would pay \$50. This takes away $50 \cdot 30 = 1500$ dollars.

Together, the revenue rises by about $2000 - 1500 = 500$ dollars for each additional dollar of price. A small increase is a good idea.

Each strip is **the change of one factor times the other factor**. That is the product rule.

## 11.6.2 The product rule

```{admonition} Rule 11.6.1 (Product rule)
If $f(x) = u(x) \cdot v(x)$, and $u'(x)$ and $v'(x)$ exist, then

$$f'(x) = u(x) \cdot v'(x) + v(x) \cdot u'(x).$$
```

In words: *first times derivative of second, plus second times derivative of first.*

**Example 11.6.1.** Find the derivative of $f(x) = (2x + 3)(3x^2)$ in two ways.

*Solution.* **With the product rule.** Name the factors and find their derivatives first.

| | Function | Derivative |
|---|---|---|
| First | $u = 2x + 3$ | $u' = 2$ |
| Second | $v = 3x^2$ | $v' = 6x$ |

$$f'(x) = (2x + 3)(6x) + (3x^2)(2) = 12x^2 + 18x + 6x^2 = 18x^2 + 18x$$

**Multiply first.** $f(x) = 6x^3 + 9x^2$, so $f'(x) = 18x^2 + 18x$. Both ways agree.

**Example 11.6.2 (The festival).** At a price of $p$ dollars, the festival sells $q(p) = 3500 - 30p$ tickets. Find $R'(p)$ with the product rule, and then $R'(50)$.

*Solution.* The revenue is $R(p) = p \cdot q(p)$. The derivatives of the factors are $1$ and $-30$.

$$R'(p) = p \cdot (-30) + (3500 - 30p) \cdot 1 = 3500 - 60p$$

At $p = 50$: $R'(50) = 50(-30) + 2000(1) = 500$. The revenue rises by about \$500 per dollar of price. This is the answer that we found from the rectangle.

**Example 11.6.3 (With a root).** Find $\dfrac{dy}{dx}$ for $y = \sqrt x\,(x^2 - 5)$.

*Solution.* The derivatives of the factors are $\dfrac{1}{2\sqrt x}$ and $2x$.

$$\frac{dy}{dx} = \sqrt x \cdot 2x + (x^2 - 5) \cdot \frac{1}{2\sqrt x} = 2x\sqrt x + \frac{x^2 - 5}{2\sqrt x}$$

```{admonition} Common Mistakes
:class: warning
**Multiplying the two derivatives.** In Example 11.6.1, $u' \cdot v' = 2 \cdot 6x = 12x$. This is wrong. The correct derivative is $18x^2 + 18x$.

**Forgetting parentheses.** Write $\displaystyle (x^2 - 5) \cdot \frac{1}{2\sqrt x}$, not $\displaystyle x^2 - 5 \cdot \frac{1}{2\sqrt x}$.
```

**Quick Check 1.** Find $f'(x)$ for $f(x) = x^3(4x - 1)$ with the product rule.

```{admonition} Answer to Quick Check 1
:class: dropdown
$f'(x) = x^3 \cdot 4 + (4x - 1) \cdot 3x^2 = 4x^3 + 12x^3 - 3x^2 = 16x^3 - 3x^2$.
```

## 11.6.3 The quotient rule

```{admonition} Rule 11.6.2 (Quotient rule)
If $f(x) = \dfrac{u(x)}{v(x)}$, and $u'(x)$ and $v'(x)$ exist, then where $v(x) \neq 0$,

$$f'(x) = \frac{v(x) \cdot u'(x) - u(x) \cdot v'(x)}{\left(v(x)\right)^2}.$$
```

In words: *bottom times derivative of top, minus top times derivative of bottom, over bottom squared.*

The minus sign makes sense. When the bottom of a fraction grows, the fraction becomes smaller.

**Example 11.6.4.** Find $f'(x)$ for $f(x) = \dfrac{2x - 1}{4x + 3}$.

*Solution.*

| | Function | Derivative |
|---|---|---|
| Top | $u = 2x - 1$ | $u' = 2$ |
| Bottom | $v = 4x + 3$ | $v' = 4$ |

$$f'(x) = \frac{(4x + 3)(2) - (2x - 1)(4)}{(4x + 3)^2} = \frac{8x + 6 - 8x + 4}{(4x + 3)^2} = \frac{10}{(4x + 3)^2}$$

We leave the bottom as a square. It is easier to read, and we see that $f'(x)$ is always positive.

**Example 11.6.5.** Find $f'(x)$ for $f(x) = \dfrac{x^2}{x + 1}$, and solve $f'(x) = 0$.

*Solution.*

$$f'(x) = \frac{(x + 1)(2x) - x^2(1)}{(x + 1)^2} = \frac{2x^2 + 2x - x^2}{(x + 1)^2} = \frac{x^2 + 2x}{(x + 1)^2}$$

A fraction is 0 when its top is 0 and its bottom is not. The top is $x^2 + 2x = x(x + 2)$, so $f'(x) = 0$ at $x = 0$ and at $x = -2$.

```{admonition} Common Mistakes
:class: warning
**Changing the order on top.** Start with the *bottom* times the derivative of the top. The other order gives the wrong sign.

**Losing a sign.** The minus sign belongs to the whole product $u \cdot v'$: $-(2x - 1)(4) = -8x + 4$.

**Canceling a term.** In $\dfrac{x^2 + 2x}{(x + 1)^2}$ nothing cancels. You can cancel only a *factor* of the whole top and the whole bottom.
```

**Quick Check 2.** Find $f'(x)$ for $f(x) = \dfrac{5x}{x - 2}$.

```{admonition} Answer to Quick Check 2
:class: dropdown
$f'(x) = \dfrac{(x - 2)(5) - 5x(1)}{(x - 2)^2} = \dfrac{5x - 10 - 5x}{(x - 2)^2} = \dfrac{-10}{(x - 2)^2}$.
```

## 11.6.4 Which rule should I use?

The easiest way is often to change the form first.

| The function | A good way |
|---|---|
| $x^2(3x + 1)$ | Multiply first: $3x^3 + x^2$ |
| $\dfrac{x^3 + 4x}{x}$ | Divide each term: $x^2 + 4$ |
| $\dfrac{7}{x^3}$ | Write a power: $7x^{-3}$. The top is a constant, so you do not need the quotient rule |
| $\dfrac{x^2 + 1}{5}$ | Write $\displaystyle \frac15(x^2 + 1)$. The bottom is a constant |
| $(x^2 + 1)(x^3 - 2x + 4)$ | Product rule |
| $\dfrac{2x - 1}{4x + 3}$ | Quotient rule |

**Example 11.6.6 (Both rules).** Find the derivative of $f(x) = \dfrac{x(x + 4)}{x + 1}$.

*Solution.* Multiply the top first: $\dfrac{x^2 + 4x}{x + 1}$. Now only the quotient rule is needed.

$$f'(x) = \frac{(x + 1)(2x + 4) - (x^2 + 4x)(1)}{(x + 1)^2} = \frac{2x^2 + 6x + 4 - x^2 - 4x}{(x + 1)^2} = \frac{x^2 + 2x + 4}{(x + 1)^2}$$

## 11.6.5 Marginal average cost

The average cost is $\bar C(x) = \dfrac{C(x)}{x}$, in dollars per item. Its derivative says how the average changes when a company makes one more item.

```{admonition} Definition 11.6.3 (Marginal average cost)
The **marginal average cost** is the derivative of the average cost:

$$\bar C'(x) = \frac{d}{dx}\left(\frac{C(x)}{x}\right) = \frac{x \cdot C'(x) - C(x)}{x^2}.$$
```

First divide, then differentiate. The marginal average cost is *not* $\dfrac{C'(x)}{x}$.

**Example 11.6.7 (The coffee company).** In Section 11.5 the cost of $x$ bags was $C(x) = 0.01x^2 + 6x + 500$ dollars. Find $\bar C(200)$ and $\bar C'(200)$, and explain them.

*Solution.* $C(200) = 2100$, so $\bar C(200) = \dfrac{2100}{200} = 10.50$ dollars per bag. By the quotient rule,

$$\bar C'(x) = \frac{x(0.02x + 6) - (0.01x^2 + 6x + 500)}{x^2} = \frac{0.01x^2 - 500}{x^2}.$$

$$\bar C'(200) = \frac{400 - 500}{40{,}000} = -0.0025$$

At 200 bags, the average cost is \$10.50 per bag. It falls by about \$0.0025, a quarter of a cent, for each additional bag.

**When does the average stop falling?** Solve $\bar C'(x) = 0$: $0.01x^2 = 500$, so $x^2 = 50{,}000$ and $x \approx 224$ bags.

![The average cost curve falls, reaches its lowest point near x = 224, and rises. The marginal cost line crosses it at this lowest point](figures/fig_11_18_average.png)

*Figure 11.18. The marginal cost crosses the average cost at the lowest average.*

There is a simple reason. At 200 bags, the next bag costs $C'(200) = 10$ dollars. That is *less* than the average of \$10.50, so it pulls the average down. When the next bag costs *more* than the average, it pulls the average up. In the same way, a new test score below your average lowers your average.

**Quick Check 3.** At 80 items, the average cost is \$24 and the marginal cost is \$30. Is the average cost rising or falling?

```{admonition} Answer to Quick Check 3
:class: dropdown
Rising. The next item costs more than the average, so it pulls the average up.
```

## 11.6.6 Step-by-step calculations

**Step-by-step 1 (Product rule).** Find $f'(x)$ for $f(x) = (x^2 + 1)(x^3 - 2x + 4)$.

| Step | Work |
|---|---|
| 1. Name the factors. | $u = x^2 + 1$, $v = x^3 - 2x + 4$ |
| 2. Differentiate each one. | $u' = 2x$, $v' = 3x^2 - 2$ |
| 3. Write $u v' + v u'$. | $(x^2 + 1)(3x^2 - 2) + (x^3 - 2x + 4)(2x)$ |
| 4. Multiply the first part. | $3x^4 + x^2 - 2$ |
| 5. Multiply the second part. | $2x^4 - 4x^2 + 8x$ |
| 6. Collect terms. | $5x^4 - 3x^2 + 8x - 2$ |
| **Derivative** | $f'(x) = 5x^4 - 3x^2 + 8x - 2$ |

**Step-by-step 2 (Quotient rule).** Find $f'(x)$ for $f(x) = \dfrac{3x + 2}{x^2 + 5}$.

| Step | Work |
|---|---|
| 1. Name top and bottom. | $u = 3x + 2$, $v = x^2 + 5$ |
| 2. Differentiate each one. | $u' = 3$, $v' = 2x$ |
| 3. Write $\displaystyle \frac{v u' - u v'}{v^2}$. | $\dfrac{(x^2 + 5)(3) - (3x + 2)(2x)}{(x^2 + 5)^2}$ |
| 4. Multiply on top. | $3x^2 + 15 - 6x^2 - 4x$ |
| 5. Collect terms. | $-3x^2 - 4x + 15$ |
| **Derivative** | $f'(x) = \dfrac{-3x^2 - 4x + 15}{(x^2 + 5)^2}$ |

**Step-by-step 3 (Values from a table).** You know $u(2) = 5$, $u'(2) = -1$, $v(2) = 4$ and $v'(2) = 3$. Find the derivatives of $u \cdot v$ and $\dfrac uv$ at $x = 2$.

| Step | Work |
|---|---|
| 1. Product: put in the values. | $u v' + v u' = 5(3) + 4(-1)$ |
| 2. Product: calculate. | $15 - 4 = 11$ |
| 3. Quotient: put in the values. | $\dfrac{v u' - u v'}{v^2} = \dfrac{4(-1) - 5(3)}{4^2}$ |
| 4. Quotient: calculate. | $\dfrac{-4 - 15}{16} = -\dfrac{19}{16}$ |
| **Result** | $(uv)'(2) = 11$ and $\displaystyle \left(\frac uv\right)'(2) = -\frac{19}{16}$ |

**Step-by-step 4 (Marginal average cost).** The cost of $x$ tables is $C(x) = 40x + 1800$ dollars (made up). Find and explain $\bar C'(30)$.

| Step | Work |
|---|---|
| 1. Average cost. | $\bar C(x) = \dfrac{40x + 1800}{x}$ |
| 2. Quotient rule. | $\dfrac{x(40) - (40x + 1800)(1)}{x^2}$ |
| 3. Simplify. | $\bar C'(x) = \dfrac{-1800}{x^2}$ |
| 4. Put $x = 30$. | $\dfrac{-1800}{900} = -2$ |
| **Meaning** | At 30 tables, the average cost falls by about \$2 per table for each additional table |

### Check a quotient with the TI-84

Check Step-by-step 2 at $x = 1$. The formula gives $f'(1) = \dfrac{-3 - 4 + 15}{36} = \dfrac{8}{36} \approx 0.2222$.

1. Press <kbd>math</kbd> <kbd>8</kbd>.
2. Fill in `nDeriv((3X+2)/(X²+5),X,1)` and press <kbd>enter</kbd>. The result is about 0.2222.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| A wrong value, with no error message | Missing parentheses: `3X+2/X²+5` means $\displaystyle 3x + \frac{2}{x^2} + 5$ | Put the top and the bottom in parentheses |
| The right number with the wrong sign | You changed the order on top in your own work | Write $v u'$ first |
| `ERROR: DIVIDE BY 0` | The bottom is 0 at this $x$ | Choose another value of $x$ |
| Your own answer is 1.5, and the calculator says 0.2222 | You divided the two derivatives: $\displaystyle \frac{u'}{v'} = \frac32$ | Use the quotient rule |
```

## 11.6.7 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_11.6_Python.ipynb <notebooks/Section_11.6_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (The parts of the product rule).** This block shows every part for Step-by-step 1.

```python
from sympy import symbols, diff, expand

x = symbols("x")

u = x**2 + 1                             # CHANGE the first factor
v = x**3 - 2*x + 4                       # CHANGE the second factor

print("u' =", diff(u, x))
print("v' =", diff(v, x))
print("u v' + v u' =", expand(u * diff(v, x) + v * diff(u, x)))
print("Check with diff:", expand(diff(u * v, x)))
print("The wrong way, u' times v':", expand(diff(u, x) * diff(v, x)))
```

*Result:*

```text
u' = 2*x
v' = 3*x**2 - 2
u v' + v u' = 5*x**4 - 3*x**2 + 8*x - 2
Check with diff: 5*x**4 - 3*x**2 + 8*x - 2
The wrong way, u' times v': 6*x**3 - 4*x
```

*Read it:* the third and the fourth line agree. The last line is what you get when you only multiply the two derivatives. It is a different function.

**Python Example 2 (The quotient rule).** This block does the same for Step-by-step 2.

```python
from sympy import symbols, diff, expand, simplify

x = symbols("x")

u = 3*x + 2                              # CHANGE the top
v = x**2 + 5                             # CHANGE the bottom

top = expand(v * diff(u, x) - u * diff(v, x))
print("Top of the derivative:   ", top)
print("Bottom of the derivative:", v**2)
print("Difference from Python's own answer:", simplify(top / v**2 - diff(u / v, x)))
print("Value at x = 1:", round(float((top / v**2).subs(x, 1)), 4))
```

*Result:*

```text
Top of the derivative:    -3*x**2 - 4*x + 15
Bottom of the derivative: (x**2 + 5)**2
Difference from Python's own answer: 0
Value at x = 1: 0.2222
```

*Read it:* a difference of 0 means that the two answers are the same function. This is a good way to check your homework, because two correct answers can look different.

**Python Example 3 (Average and marginal cost).** This block draws Figure 11.18 and finds the lowest average cost.

```python
import numpy as np
import matplotlib.pyplot as plt

def cost(x):
    return 0.01 * x**2 + 6 * x + 500     # CHANGE the cost

def marginal_cost(x):
    return 0.02 * x + 6                  # CHANGE its derivative

x = np.arange(50, 601)                   # 50, 51, ..., 600 bags
average = cost(x) / x
best = x[np.argmin(average)]             # the x with the smallest average
print("The average cost is lowest at", best, "bags")
print("Average cost there: ", round(cost(best) / best, 2), "dollars per bag")
print("Marginal cost there:", round(marginal_cost(best), 2), "dollars per bag")

plt.plot(x, average, color="navy", label="average cost")
plt.plot(x, marginal_cost(x), color="firebrick", label="marginal cost")
plt.axvline(best, linestyle="--", color="gray")
plt.xlabel("x (bags)")
plt.ylabel("dollars per bag")
plt.legend()
plt.show()
```

*Result:*

```text
The average cost is lowest at 224 bags
Average cost there:  10.47 dollars per bag
Marginal cost there: 10.48 dollars per bag
```

![Python graph of the average cost curve and the marginal cost line. They cross at a dashed line at the lowest point of the average cost](figures/python/py_11_6_3.png)

*Read it:* at the lowest average cost, the two values are almost equal. They are not exactly equal, because the block tries only whole numbers of bags.

**Try it.** In Python Example 3, change the fixed cost from 500 to 900. Does the lowest average cost move to more bags or to fewer?

```{admonition} Answer to Try it
:class: dropdown
To more bags: 300. When the fixed cost is larger, the company needs more bags to share it.
```

## 11.6.8 Explore real data: output per person

A country's GDP is the value of everything it makes in a year. To compare years or countries, we often use **GDP per person**. It is a quotient, and both parts change.

| Year | 2023 | 2024 | 2025 |
|---|---|---|---|
| GDP $G$ (billions of dollars) | 27,826 | 29,381 | 30,861 |
| Population $N$ (millions) | 337.1 | 340.1 | 341.9 |

**Example 11.6.8 (The rate of a quotient).** Find the GDP per person in 2024, and estimate how fast it was changing.

*Solution.* **The value.** Billions divided by millions gives thousands:

$$\frac{G}{N} = \frac{29{,}381}{340.1} \approx 86.39 \text{ thousand dollars per person.}$$

**The rates of the two parts.** Use the average rate from 2023 to 2025 as an estimate for 2024.

$$G' \approx \frac{30{,}861 - 27{,}826}{2} = 1517.5 \text{ billion dollars per year}$$

$$N' \approx \frac{341.9 - 337.1}{2} = 2.4 \text{ million people per year}$$

**The quotient rule.**

$$\left(\frac GN\right)' = \frac{N \cdot G' - G \cdot N'}{N^2} \approx \frac{340.1(1517.5) - 29{,}381(2.4)}{340.1^2} \approx 3.85$$

In 2024, GDP per person was rising by about 3.85 thousand dollars per year, or \$3,850.

**Look at the two parts.** Without population growth, the rate would be $\displaystyle \frac{G'}{N} \approx 4.46$ thousand dollars per year. The larger population takes away about 0.61 thousand dollars.

**What the number does and does not say.** This is not what a typical person earns. It is an average, and it also includes rising prices. In these data, a part of the growth is inflation.

**Python Example 4 (GDP per person).** This block finds the rate with the quotient rule and compares it with the data.

```python
import pandas as pd

# U.S. GDP (billions of dollars) and population (thousands), from FRED: GDPA and B230RC0A052NBEA
data = pd.DataFrame({
    "year": [2019, 2020, 2021, 2022, 2023, 2024, 2025],
    "GDP": [21539.982, 21375.281, 23745.848, 26059.709, 27825.886, 29380.991, 30861.292],
    "people": [330513, 331840, 332503, 334350, 337087, 340095, 341944],
}).set_index("year")

data["per person"] = data["GDP"] / data["people"] * 1000        # thousands of dollars
print(data.round(2).to_string())

year = 2024                              # CHANGE the year (2020 to 2024)
G, N = data.loc[year, "GDP"], data.loc[year, "people"] / 1000
G_rate = (data.loc[year + 1, "GDP"] - data.loc[year - 1, "GDP"]) / 2
N_rate = (data.loc[year + 1, "people"] - data.loc[year - 1, "people"]) / 2000

rate = (N * G_rate - G * N_rate) / N**2
direct = (data.loc[year + 1, "per person"] - data.loc[year - 1, "per person"]) / 2
print()
print(f"{year}, quotient rule:       {rate:.2f} thousand dollars per person per year")
print(f"{year}, from the last column: {direct:.2f} thousand dollars per person per year")
```

*Result:*

```text
           GDP  people  per person
year                              
2019  21539.98  330513       65.17
2020  21375.28  331840       64.41
2021  23745.85  332503       71.42
2022  26059.71  334350       77.94
2023  27825.89  337087       82.55
2024  29380.99  340095       86.39
2025  30861.29  341944       90.25

2024, quotient rule:       3.85 thousand dollars per person per year
2024, from the last column: 3.85 thousand dollars per person per year
```

*Read it:* the two rates are almost the same. Change the year to 2020 and compare: GDP fell from 2019 to 2020, and then it recovered.

*Data sources:* U.S. Bureau of Economic Analysis, [Gross Domestic Product (GDPA)](https://fred.stlouisfed.org/series/GDPA) and [Population (B230RC0A052NBEA)](https://fred.stlouisfed.org/series/B230RC0A052NBEA), yearly, from FRED, Federal Reserve Bank of St. Louis, accessed December 28, 2026. GDP is in the prices of each year. The table is rounded.

## 11.6.9 Exercises

### Quick Check

1. True or false: the derivative of $f(x) \cdot g(x)$ is $f'(x) \cdot g'(x)$.
2. In the quotient rule, which product comes first on top: $v \cdot u'$ or $u \cdot v'$?
3. Which way is easiest for the derivative of $\dfrac{x^4 - 6x}{x}$?

### Basic Practice

Find the derivative.

4. $f(x) = (3x + 1)(x^2 - 4)$
5. $f(x) = (x^2 + 2x)(5 - x)$
6. $y = \sqrt x\,(x + 6)$
7. $f(x) = \dfrac{x}{x + 7}$
8. $f(x) = \dfrac{4x - 3}{2x + 1}$
9. $f(x) = \dfrac{x^2 + 1}{x - 3}$
10. $f(x) = \dfrac{8}{x^2 + 4}$
11. $f(x) = \dfrac{(x + 2)(x - 1)}{x + 5}$
12. Find the tangent line to $f(x) = \dfrac{6x}{x + 2}$ at $x = 1$.

### Applications

*The situations and numbers in Exercises 13 to 16 are made up.*

13. **Ticket price.** At a price of $p$ dollars, a theater sells $q(p) = 900 - 15p$ tickets. Use the product rule to find $R'(p)$. Then find $R'(20)$ and $R'(40)$. What should the theater do at each price?
14. **Average cost.** The cost of $x$ jackets is $C(x) = 0.05x^2 + 30x + 320$ dollars. Find $\bar C'(x)$ and $\bar C'(40)$. For which $x$ is $\bar C'(x) = 0$?
15. **Farm land.** A farm has 200 acres of corn, and it adds 5 acres per year. The yield is 170 bushels per acre, and it rises by 2 bushels per acre each year. How fast does the total harvest grow now?
16. **Learning.** After $t$ hours of practice, a new worker packs $N(t) = \dfrac{60t}{t + 4}$ boxes per hour. Find $N'(t)$, $N'(2)$ and $N'(16)$. What do the two numbers say?

### Conceptual Understanding

17. Use a rectangle to explain why the derivative of a product has two parts.
18. A classmate found the derivative of $\dfrac{x^2}{x + 1}$ as $\dfrac{2x}{1} = 2x$. What went wrong?
19. The marginal cost of a product is lower than its average cost. What happens to the average cost when the company makes one more item? Explain without formulas.

### Explore with tables and graphs

20. **Table.** The table gives values of two functions at $x = 3$.

    | $u(3)$ | $u'(3)$ | $v(3)$ | $v'(3)$ |
    |---|---|---|---|
    | 6 | 2 | $-2$ | 5 |

    Find $(uv)'(3)$ and $\left(\dfrac uv\right)'(3)$.
21. **Graph.** Use Figure 11.18. At 100 bags, which is higher, the marginal cost or the average cost? Is the average cost rising or falling there?
22. **Real data.** Use the numbers in Python Example 4 to find the rate of change of GDP per person in 2020 with the quotient rule. Round to two decimal places.
23. **Decide.** For each function, choose the easiest way: multiply first, divide each term, write a power, product rule, or quotient rule. (a) $\dfrac{x^2 - 9}{x^2 + 9}$ (b) $\dfrac{12}{x^5}$ (c) $\dfrac{x^3 - 2x^2}{x^2}$ (d) $x(x - 8)$

### Challenge

24. Show with the quotient rule that $\bar C'(x) = 0$ means $C'(x) = \bar C(x)$.
25. Three factors: use the product rule twice to find the derivative of $f(x) = x(x + 1)(x + 2)$. Check by multiplying first.

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** False. It is $f(x) \cdot g'(x) + g(x) \cdot f'(x)$.

**2.** $v \cdot u'$: bottom times derivative of top.

**3.** Divide each term: $x^3 - 6$. The derivative is $3x^2$.
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** $(3x + 1)(2x) + (x^2 - 4)(3) = 9x^2 + 2x - 12$

**5.** $(x^2 + 2x)(-1) + (5 - x)(2x + 2) = -3x^2 + 6x + 10$

**6.** $\sqrt x \cdot 1 + (x + 6) \cdot \dfrac{1}{2\sqrt x} = \sqrt x + \dfrac{x + 6}{2\sqrt x}$, which is $\dfrac{3x + 6}{2\sqrt x}$

**7.** $\dfrac{(x + 7)(1) - x(1)}{(x + 7)^2} = \dfrac{7}{(x + 7)^2}$

**8.** $\dfrac{(2x + 1)(4) - (4x - 3)(2)}{(2x + 1)^2} = \dfrac{10}{(2x + 1)^2}$

**9.** $\dfrac{(x - 3)(2x) - (x^2 + 1)(1)}{(x - 3)^2} = \dfrac{x^2 - 6x - 1}{(x - 3)^2}$

**10.** $\dfrac{(x^2 + 4)(0) - 8(2x)}{(x^2 + 4)^2} = \dfrac{-16x}{(x^2 + 4)^2}$

**11.** The top is $x^2 + x - 2$. $\dfrac{(x + 5)(2x + 1) - (x^2 + x - 2)}{(x + 5)^2} = \dfrac{x^2 + 10x + 7}{(x + 5)^2}$

**12.** $f(1) = 2$. $f'(x) = \dfrac{12}{(x + 2)^2}$, so $f'(1) = \dfrac{12}{9} = \dfrac43$. The line is $\displaystyle y = 2 + \frac43(x - 1) = \frac43 x + \frac23$.
```

```{admonition} Solutions to Applications (13 to 16)
:class: dropdown
**13.** $R'(p) = p(-15) + (900 - 15p)(1) = 900 - 30p$. $R'(20) = 300$: at \$20, a higher price brings in more. $R'(40) = -300$: at \$40, a lower price brings in more.

**14.** $\bar C'(x) = \dfrac{x(0.1x + 30) - (0.05x^2 + 30x + 320)}{x^2} = \dfrac{0.05x^2 - 320}{x^2}$. $\bar C'(40) = \dfrac{80 - 320}{1600} = -0.15$: the average falls by about 15 cents per jacket for each additional jacket. It is 0 when $x^2 = 6400$, so $x = 80$ jackets.

**15.** Harvest = acres times yield. The rate is $200(2) + 170(5) = 400 + 850 = 1250$ bushels per year.

**16.** $N'(t) = \dfrac{(t + 4)(60) - 60t(1)}{(t + 4)^2} = \dfrac{240}{(t + 4)^2}$. $\displaystyle N'(2) = \frac{240}{36} \approx 6.67$ and $\displaystyle N'(16) = \frac{240}{400} = 0.6$ boxes per hour, for each additional hour of practice. The worker learns fast at first and slowly later.
```

```{admonition} Solutions to Conceptual Understanding (17 to 19)
:class: dropdown
**17.** *Sample answer.* The area is width times height. When both change a little, one strip is added at the side and one strip at the top. Each strip is the change of one side times the length of the other side.

**18.** The classmate divided the two derivatives. The quotient rule gives $\dfrac{x^2 + 2x}{(x + 1)^2}$.

**19.** The average falls. The next item costs less than the average, so it pulls the average down.
```

```{admonition} Solutions to Explore with tables and graphs (20 to 23)
:class: dropdown
**20.** $(uv)'(3) = 6(5) + (-2)(2) = 26$. $\left(\dfrac uv\right)'(3) = \dfrac{(-2)(2) - 6(5)}{(-2)^2} = \dfrac{-34}{4} = -8.5$.

**21.** The average cost is higher (12 dollars per bag, and the marginal cost is 8 dollars per bag). So the average cost is falling.

**22.** $N = 331.84$, $N' \approx 0.995$, $G' \approx 1102.93$. The rate is about $3.13$ thousand dollars per person per year.

**23.** (a) Quotient rule. (b) Write a power, $12x^{-5}$. (c) Divide each term: $x - 2$. (d) Multiply first: $x^2 - 8x$.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** $\bar C'(x) = \dfrac{x C'(x) - C(x)}{x^2} = 0$ means $x C'(x) = C(x)$. Divide by $x$: $C'(x) = \dfrac{C(x)}{x} = \bar C(x)$.

**25.** Take $u = x(x + 1)$ and $v = x + 2$. First $u' = x \cdot 1 + (x + 1) \cdot 1 = 2x + 1$. Then $f'(x) = (x^2 + x)(1) + (x + 2)(2x + 1) = 3x^2 + 6x + 2$. Check: $f(x) = x^3 + 3x^2 + 2x$ has the same derivative.
```

## 11.6.10 Summary

When two factors change at the same time, the derivative has two parts. The **product rule** is $(uv)' = uv' + vu'$. The **quotient rule** is $\displaystyle \left(\frac uv\right)' = \frac{vu' - uv'}{v^2}$, and the order on top matters. Before you use a rule, see if you can multiply, divide each term, or write a power. The **marginal average cost** is the derivative of $\displaystyle \bar C(x) = \frac{C(x)}{x}$. It is negative while one more item costs less than the average, and 0 at the lowest average cost. The same rule describes every quantity "per person."

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for the festival organizers: *Why can a higher price bring in more money even when some people stay at home?* Use the words **gain**, **loss** and **both change**.
```

**Looking ahead.** Sometimes one function sits inside another one: the price depends on time, and the sales depend on the price. Section 11.7 gives the rule for such chains.

*Parallel reading:* E-text, Section 11.6 (Derivatives of Products and Quotients).
