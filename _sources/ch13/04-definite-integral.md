# 13.4 Area and the Definite Integral

In 2025, the United States put about 5.0 billion tonnes of carbon dioxide into the air from fuels and industry. In 2000 it was 6.0 billion tonnes. The amount per year went down. But the gas stays in the air for a very long time. So the climate reacts to the *total* over many years, and not only to the amount of one year.

How do you find a total when the rate changes all the time? This section gives an answer that you can see: the total is an *area* under the graph of the rate. You can always estimate this area with rectangles, even if you have no formula at all.

<!-- photo -->
```{figure} figures/photos/smoke.jpg
:alt: A tall chimney with large dark clouds of smoke in front of the sky

A chimney of a power plant in Helsinki, Finland. Photo: [Pöllö](https://commons.wikimedia.org/wiki/File:Smoke_plume_from_power_plant_chimney.jpg), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
```
<!-- /photo -->

**Contents**

- 13.4.1 A total is an area
- 13.4.2 Estimating with rectangles
- 13.4.3 More rectangles, better estimates
- 13.4.4 The definite integral
- 13.4.5 Exact values from geometry
- 13.4.6 Area below the axis
- 13.4.7 Rules for definite integrals
- 13.4.8 Totals from a table
- 13.4.9 Step-by-step calculations
- 13.4.10 Use Python
- 13.4.11 Explore real data: carbon dioxide
- 13.4.12 Exercises
- 13.4.13 Summary

```{admonition} Objectives for this section
**You will understand:**

- why the area under a rate is a total;
- what the definite integral is, and why it can be negative.

**You will be able to:**

- estimate an area with left, right and midpoint rectangles;
- find some definite integrals with triangles, rectangles and circles;
- use the rules for definite integrals;
- find a total from a table of rates, with its unit.
```

## 13.4.1 A total is an area

A machine fills 30 bottles per minute. In 4 minutes it fills $30 \cdot 4 = 120$ bottles. On a graph, this product is the area of a rectangle: height 30, width 4.

If the machine speeds up, the area still gives the total. In the second graph, the rate goes from 10 to 50 bottles per minute. The area is a trapezoid: $\dfrac{10 + 50}{2} \cdot 4 = 120$ bottles.

![Two graphs of a rate. On the left, a rectangle under a horizontal line at 30. On the right, a trapezoid under a line that rises from 10 to 50](figures/fig_13_4_totals.png)

*Figure 13.4. The shaded area is the number of bottles. (The numbers are made up.)*

**The unit of the area** is the unit of the height times the unit of the width: $\dfrac{\text{bottles}}{\text{minute}} \cdot \text{minutes} = \text{bottles}$.

## 13.4.2 Estimating with rectangles

What if the top is a curve? Then cut the area into thin strips, and replace each strip by a rectangle.

```{admonition} Method 13.4.1 (Riemann sums)
To estimate the area under $f$ from $x = a$ to $x = b$ with $n$ rectangles:

1. Find the width $\Delta x = \dfrac{b - a}{n}$.
2. In each strip, choose one $x$: the left end, the right end, or the middle.
3. Find the heights $f(x)$ at these points.
4. Add the heights, and multiply by $\Delta x$.
```

A sum like this is called a **Riemann sum**, after the mathematician Bernhard Riemann.

**Example 13.4.1.** Estimate the area under $f(x) = x^2 + 1$ from 0 to 4 with $n = 4$: (a) left ends (b) right ends (c) midpoints.

*Solution.* $\Delta x = \dfrac{4 - 0}{4} = 1$.

(a) Left ends 0, 1, 2, 3: $\quad (1 + 2 + 5 + 10) \cdot 1 = 18$

(b) Right ends 1, 2, 3, 4: $\quad (2 + 5 + 10 + 17) \cdot 1 = 34$

(c) Midpoints 0.5, 1.5, 2.5, 3.5: $\quad (1.25 + 3.25 + 7.25 + 13.25) \cdot 1 = 25$

![Two graphs of the same rising curve with four rectangles. On the left, the rectangles are below the curve. On the right, they go above it](figures/fig_13_5_left_right.png)

*Figure 13.5. The left sum is too small and the right sum is too large, because this function is increasing.*

So the true area is between 18 and 34. The midpoints usually give the best estimate, because each rectangle is too high on one side and too low on the other.

```{admonition} Common Mistakes
:class: warning
**One end too many.** Four rectangles need four heights, not five. The left sum leaves out the last point, and the right sum leaves out the first one.

**Forgetting $\Delta x$.** The sum of the heights is not an area yet. In Example 13.4.1 the width is 1, so you do not see the mistake there.
```

**Quick Check 1.** Estimate the area under $f(x) = 2x$ from 0 to 6 with 3 rectangles and left ends.

```{admonition} Answer to Quick Check 1
:class: dropdown
$\Delta x = 2$ and the left ends are 0, 2, 4. The sum is $(0 + 4 + 8) \cdot 2 = 24$. (The exact area is a triangle, 36.)
```

## 13.4.3 More rectangles, better estimates

The table shows the sums for $f(x) = x^2 + 1$ from 0 to 4 with more and more rectangles.

| $n$ | 4 | 10 | 100 | 1000 |
|---|---|---|---|---|
| Left sum | 18 | 22.240 | 25.014 | 25.301 |
| Right sum | 34 | 28.640 | 25.654 | 25.365 |

Both rows come closer to the same number, about 25.33. This number is the exact area. It is a *limit*, just as the derivative is a limit.

<!-- live -->
**Interactive figure for Section 13.4: More rectangles.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/13-4.html" title="Interactive figure: More rectangles" loading="lazy"></iframe>

<a href="../_static/interactive/13-4.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** Use left ends and right ends with $n = 10$, 50 and 100. Between which two numbers is the area?

```{admonition} Answer
:class: dropdown
With $n = 100$ the sums are 11.865 and 12.135. The exact area is 12.
```
<!-- /live -->

## 13.4.4 The definite integral

```{admonition} Definition 13.4.2 (Definite integral)
Let $f$ be continuous from $a$ to $b$. The **definite integral** of $f$ from $a$ to $b$ is the limit of the Riemann sums:

$$\int_a^b f(x)\,dx = \lim_{n \to \infty}\big(f(x_1) + f(x_2) + \cdots + f(x_n)\big) \cdot \Delta x$$

The numbers $a$ and $b$ are the **limits of integration**.
```

The sign $\displaystyle \int$ is an old letter S, for "sum". And $dx$ reminds you of $\Delta x$, the width of a very thin rectangle.

From the table, $\displaystyle\int_0^4 (x^2 + 1)\,dx \approx 25.33$. The exact value is $\dfrac{76}{3}$. Section 13.5 shows how to find it in one line.

**Do not mix up the two kinds of integrals.**

| | Indefinite integral | Definite integral |
|---|---|---|
| Looks like | $\displaystyle \int 2x\,dx$ | $\displaystyle \int_0^3 2x\,dx$ |
| Is | a family of functions, $x^2 + C$ | one number, 9 |
| Tells you | which functions have this derivative | a total, or an area |

## 13.4.5 Exact values from geometry

If the graph makes a simple shape, use its area formula.

**Example 13.4.2.** Find: (a) $\displaystyle\int_0^3 2x\,dx$ (b) $\displaystyle\int_0^6 (2x + 1)\,dx$ (c) $\displaystyle\int_{-3}^{3} \sqrt{9 - x^2}\,dx$

*Solution.*

(a) A triangle with base 3 and height 6: $\dfrac12 \cdot 3 \cdot 6 = 9$.

(b) A trapezoid. The heights are 1 and 13, and the width is 6: $\dfrac{1 + 13}{2} \cdot 6 = 42$.

(c) $y = \sqrt{9 - x^2}$ is the upper half of a circle with radius 3: $\dfrac12 \pi \cdot 3^2 = 4.5\pi \approx 14.14$.

**Quick Check 2.** Find $\displaystyle\int_2^7 4\,dx$.

```{admonition} Answer to Quick Check 2
:class: dropdown
A rectangle with width 5 and height 4: the integral is 20.
```

## 13.4.6 Area below the axis

Where $f(x)$ is negative, the heights in the Riemann sum are negative too. So these parts count as *minus* area.

```{admonition} Rule 13.4.3 (Signed area)
$\displaystyle\int_a^b f(x)\,dx$ = (area above the $x$-axis) $-$ (area below the $x$-axis)
```

**Example 13.4.3 (Money in an account).** Money goes into an account at the rate $f(t) = 4 - 2t$ thousand dollars per month. When the rate is negative, money goes out. (The numbers are made up.) Find $\displaystyle\int_0^5 (4 - 2t)\,dt$, and explain it.

![A falling line from 4 to minus 6. The triangle above the axis from 0 to 2 is marked plus 4. The triangle below the axis from 2 to 5 is marked minus 9](figures/fig_13_6_signed.png)

*Figure 13.6. The part above the axis counts as plus, and the part below as minus.*

*Solution.* The line crosses the axis at $t = 2$. The first triangle has the area $\displaystyle \frac12 \cdot 2 \cdot 4 = 4$. The second one has the area $\displaystyle \frac12 \cdot 3 \cdot 6 = 9$ and is below the axis.

$$\int_0^5 (4 - 2t)\,dt = 4 - 9 = -5$$

After 5 months, the account has \$5,000 less than at the start.

```{admonition} Common Mistakes
:class: warning
**"An area cannot be negative, so the answer is 5."** An area cannot be negative, but a definite integral can. It measures a *change*.

**Adding when the question asks for the net change.** $4 + 9 = 13$ is the total amount of money that moved, in or out. The change of the account is $-5$.
```

## 13.4.7 Rules for definite integrals

```{admonition} Rule 13.4.4 (Properties)
$$\begin{aligned} \int_a^a f(x)\,dx &= 0 \\[4pt] \int_b^a f(x)\,dx &= -\int_a^b f(x)\,dx \\[4pt] \int_a^b k f(x)\,dx &= k\int_a^b f(x)\,dx \\[4pt] \int_a^b \big(f(x) \pm g(x)\big)\,dx &= \int_a^b f(x)\,dx \pm \int_a^b g(x)\,dx \\[4pt] \int_a^c f(x)\,dx + \int_c^b f(x)\,dx &= \int_a^b f(x)\,dx \end{aligned}$$
```

The last rule says: the total from Monday to Friday is the total from Monday to Wednesday, plus the total from Wednesday to Friday.

**Example 13.4.4.** You know that $\displaystyle\int_0^2 f(x)\,dx = 5$, $\displaystyle\int_2^6 f(x)\,dx = -3$ and $\displaystyle\int_0^2 g(x)\,dx = 4$. Find: (a) $\displaystyle\int_0^6 f(x)\,dx$ (b) $\displaystyle\int_0^2 \big(3f(x) - g(x)\big)\,dx$ (c) $\displaystyle\int_6^2 f(x)\,dx$

*Solution.* (a) $5 + (-3) = 2$. (b) $3(5) - 4 = 11$. (c) The limits are exchanged, so the sign changes: $-(-3) = 3$.

**Quick Check 3.** $\displaystyle\int_1^8 f(x)\,dx = 20$ and $\displaystyle\int_1^5 f(x)\,dx = 12$. Find $\displaystyle\int_5^8 f(x)\,dx$.

```{admonition} Answer to Quick Check 3
:class: dropdown
$20 - 12 = 8$
```

## 13.4.8 Totals from a table

In real life you often have no formula, only some measurements. Then a Riemann sum is all you need.

**Example 13.4.5 (Visitors).** A museum counts how fast visitors come in, every 2 hours. (The numbers are made up.) Estimate the number of visitors from 10:00 to 18:00.

| Time | 10:00 | 12:00 | 14:00 | 16:00 | 18:00 |
|---|---|---|---|---|---|
| Visitors per hour | 40 | 90 | 120 | 100 | 60 |

*Solution.* There are 4 strips, and each one is 2 hours wide.

Left sum: $(40 + 90 + 120 + 100) \cdot 2 = 700$. Right sum: $(90 + 120 + 100 + 60) \cdot 2 = 740$.

A good estimate is the average of the two: $\dfrac{700 + 740}{2} = 720$ visitors.

The average of the left and the right sum is the same as using trapezoids. It is usually better than each of the two sums alone.

## 13.4.9 Step-by-step calculations

**Step-by-step 1 (Left sum).** Estimate $\displaystyle\int_1^4 \frac{12}{x}\,dx$ with 6 left rectangles.

| Step | Work |
|---|---|
| 1. Width. | $\Delta x = \dfrac{4 - 1}{6} = 0.5$ |
| 2. Left ends. | 1, 1.5, 2, 2.5, 3, 3.5 |
| 3. Heights. | $12,\ 8,\ 6,\ 4.8,\ 4,\ 3.4286$ |
| 4. Sum of the heights. | $38.2286$ |
| 5. Multiply by the width. | $38.2286 \cdot 0.5 \approx 19.11$ |
| **Meaning** | Too large, because the function is decreasing |

**Step-by-step 2 (Midpoints).** Estimate the same integral with 3 midpoint rectangles.

| Step | Work |
|---|---|
| 1. Width. | $\Delta x = \dfrac{4 - 1}{3} = 1$ |
| 2. Midpoints. | 1.5, 2.5, 3.5 |
| 3. Heights. | $8,\ 4.8,\ 3.4286$ |
| 4. Add and multiply. | $16.2286 \cdot 1 \approx 16.23$ |
| **Meaning** | Close to the exact value, about 16.64, with only 3 rectangles |

**Step-by-step 3 (Signed area).** Find $\displaystyle\int_0^6 (x - 2)\,dx$ with geometry.

| Step | Work |
|---|---|
| 1. Where is $x - 2 = 0$? | At $x = 2$ |
| 2. From 0 to 2. | Below the axis: $\displaystyle \frac12 \cdot 2 \cdot 2 = 2$ |
| 3. From 2 to 6. | Above the axis: $\displaystyle \frac12 \cdot 4 \cdot 4 = 8$ |
| 4. Above minus below. | $8 - 2$ |
| **Result** | $6$ |

**Step-by-step 4 (Total cost).** The marginal cost is $C'(x) = 40 - 0.1x$ dollars per item (made up). How much more does it cost to make 200 items than 100?

| Step | Work |
|---|---|
| 1. Write the integral. | $\displaystyle\int_{100}^{200} (40 - 0.1x)\,dx$ |
| 2. Heights at the ends. | $C'(100) = 30$ and $C'(200) = 20$ |
| 3. Trapezoid. | $\dfrac{30 + 20}{2} \cdot 100 = 2500$ |
| 4. Unit. | dollars per item $\cdot$ items = dollars |
| **Meaning** | The second hundred items cost \$2,500 more. The fixed cost is not needed |

### Definite integrals with the TI-84

Find $\displaystyle\int_0^4 (x^2 + 1)\,dx$.

1. Press <kbd>math</kbd> <kbd>9</kbd>. This is `fnInt(`.
2. Fill in the template, or type `fnInt(X²+1,X,0,4)`.
3. Press <kbd>enter</kbd>: `25.33333333`.

For the left sum with 4 rectangles, type `1*sum(seq(X²+1,X,0,3,1))`. The parts are: the function, the variable, the first point, the last point and the step. The result is 18. You find `sum(` in <kbd>2nd</kbd> <kbd>stat</kbd> MATH, and `seq(` in <kbd>2nd</kbd> <kbd>stat</kbd> OPS.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| The right number with the wrong sign | The limits are exchanged | Smaller limit first |
| 35 instead of 18 for the left sum | The last point is 4, so there are 5 heights | Stop at 3 |
| `ERROR: DOMAIN` | The function is not defined somewhere between the limits | Look at the graph first |
| A sum, but too large or too small by a fixed factor | The width is missing in front of `sum(` | Multiply by $\Delta x$ |
```

## 13.4.10 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_13.4_Python.ipynb <notebooks/Section_13.4_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (Three Riemann sums).** This block makes the table of Section 13.4.3, with midpoints too.

```python
import numpy as np

def f(x):
    return x**2 + 1                      # CHANGE the function

a, b = 0, 4                              # CHANGE the limits

print("    n      left  midpoint     right")
for n in [4, 10, 100, 1000]:             # CHANGE the numbers of rectangles
    width = (b - a) / n
    left_ends = a + width * np.arange(n)
    left = f(left_ends).sum() * width
    middle = f(left_ends + width/2).sum() * width
    right = f(left_ends + width).sum() * width
    print(f"{n:5d}{left:10.3f}{middle:10.3f}{right:10.3f}")
```

*Result:*

```text
    n      left  midpoint     right
    4    18.000    25.000    34.000
   10    22.240    25.280    28.640
  100    25.014    25.333    25.654
 1000    25.301    25.333    25.365
```

*Read it:* the midpoint sum is almost right with only 10 rectangles.

**Python Example 2 (See the rectangles).** `bar` draws one rectangle for each strip.

```python
import numpy as np
import matplotlib.pyplot as plt

def f(x):
    return 12 / x                        # CHANGE the function

a, b, n = 1, 4, 6                        # CHANGE the limits and the number of rectangles
width = (b - a) / n
left_ends = a + width * np.arange(n)
heights = f(left_ends)
print("left sum:", round(heights.sum() * width, 2))

x = np.linspace(a, b, 200)
plt.bar(left_ends, heights, width=width, align="edge",
        color="lightsteelblue", edgecolor="navy")
plt.plot(x, f(x), color="firebrick", linewidth=2.5)
plt.xlabel("x")
plt.ylabel("f(x)")
plt.show()
```

*Result:*

```text
left sum: 19.11
```

![Python graph of a falling curve with six rectangles. Every rectangle goes a little above the curve](figures/python/py_13_4_2.png)

*Read it:* this is Step-by-step 1. The parts of the rectangles above the curve are the error.

**Python Example 3 (An integral without a formula).** In Section 13.2 you learned that $\displaystyle \int e^{x^2}\,dx$ has no simple formula. But the definite integral from 0 to 1 is an area, so it is a number.

```python
import numpy as np
from scipy.integrate import quad

def f(x):
    return np.exp(x**2)                  # CHANGE the function

area, error = quad(f, 0, 1)              # CHANGE the limits
print("area:", round(area, 5))

middles = (np.arange(1000) + 0.5) / 1000
print("midpoint sum, 1000 rectangles:", round(f(middles).sum() / 1000, 5))
```

*Result:*

```text
area: 1.46265
midpoint sum, 1000 rectangles: 1.46265
```

*Read it:* `quad` finds a definite integral with numbers only. Our own Riemann sum agrees.

**Try it.** In Python Example 2, change `n` to 60. Which left sum do you get? The exact value is about 16.64.

```{admonition} Answer to Try it
:class: dropdown
About 16.86. The rectangles are now so thin that you almost cannot see the error.
```

## 13.4.11 Explore real data: carbon dioxide

The table shows how much carbon dioxide (CO₂) the United States put into the air from fossil fuels and industry.

| Year | 2000 | 2005 | 2010 | 2015 | 2020 | 2025 |
|---|---|---|---|---|---|---|
| Billion tonnes per year | 6.02 | 6.13 | 5.66 | 5.37 | 4.69 | 5.04 |

**Example 13.4.6 (Twenty-five years).** Estimate the total from 2000 to 2025 with the table.

*Solution.* There are 5 strips, and each one is 5 years wide.

Left sum: $(6.02 + 6.13 + 5.66 + 5.37 + 4.69) \cdot 5 = 27.87 \cdot 5 = 139.35$.

Right sum: $(6.13 + 5.66 + 5.37 + 4.69 + 5.04) \cdot 5 = 26.89 \cdot 5 = 134.45$.

The average is 136.9 billion tonnes. The unit is right: billion tonnes per year times years.

**Compare with all the data.** The table uses only 6 of the 26 years. With every year and strips of 1 year, the average of the left and the right sum is 137.72 billion tonnes. Our estimate is only 0.6% lower.

**What the model does and does not say.** The five-year estimate does not see what happens *between* the years of the table. The year 2020 was special: because of the COVID-19 pandemic, people traveled much less. In the five-year sum, this one low year counts for five whole years in the left sum. The estimate is still good, because other errors go in the opposite direction. You cannot always hope for such luck. The numbers also leave out the gas from changes in land use, such as cutting down forests.

**Python Example 4 (Every year).** This block draws the 25 strips and adds them.

```python
import numpy as np
import matplotlib.pyplot as plt

# U.S. carbon dioxide, billion tonnes per year, 2000 to 2025 (Our World in Data)
co2 = np.array([
    6.02, 5.90, 5.94, 6.00, 6.11, 6.13, 6.05, 6.12, 5.92, 5.48, 5.66, 5.53, 5.33,
    5.47, 5.53, 5.37, 5.25, 5.19, 5.36, 5.24, 4.69, 5.02, 5.07, 4.92, 4.91, 5.04])
year = np.arange(2000, 2026)

for step in [5, 1]:                      # width of the strips in years
    rate = co2[::step]                   # take every value, or every fifth one
    left = rate[:-1].sum() * step
    right = rate[1:].sum() * step
    average = (left + right) / 2
    print(f"strips of {step}: left {left:.2f}, right {right:.2f}, average {average:.2f}")

plt.fill_between(year, co2, color="lightsteelblue")
plt.plot(year, co2, "o-", color="navy")
plt.ylim(0, 7)
plt.ylabel("billion tonnes per year")
plt.show()
```

*Result:*

```text
strips of 5: left 139.35, right 134.45, average 136.90
strips of 1: left 138.21, right 137.23, average 137.72
```

![Python graph of the yearly emissions from 2000 to 2025. The area under the graph is shaded](figures/python/py_13_4_4.png)

*Read it:* the shaded area is the total, about 138 billion tonnes. The vertical axis starts at 0. Otherwise the picture would not show the whole area.

*Data source:* Global Carbon Budget (2026), processed by Our World in Data, [Annual CO₂ emissions](https://ourworldindata.org/grapher/annual-co2-emissions-per-country?country=~USA), accessed December 28, 2026. The numbers are rounded. The model is our own.

## 13.4.12 Exercises

### Quick Check

1. Water flows at the rate $r(t)$ liters per minute, and $t$ is in minutes. What is the unit of $\displaystyle\int_0^{10} r(t)\,dt$?
2. True or false: a definite integral can be negative.
3. Find $\displaystyle\int_3^3 x^5\,dx$.

### Basic Practice

Find the Riemann sum.

4. $f(x) = x^2$ from 0 to 3, $n = 3$, left ends
5. $f(x) = x^2$ from 0 to 3, $n = 3$, right ends
6. $f(x) = x^2$ from 0 to 3, $n = 3$, midpoints
7. $f(x) = 2x + 1$ from 1 to 3, $n = 4$, left ends

Find the exact value with geometry.

8. $\displaystyle\int_0^5 4\,dx$
9. $\displaystyle\int_0^4 3x\,dx$
10. $\displaystyle\int_0^6 (3 - x)\,dx$
11. $\displaystyle\int_{-2}^{2} \sqrt{4 - x^2}\,dx$

Use the rules.

12. $\displaystyle\int_1^5 f(x)\,dx = 10$ and $\displaystyle\int_1^3 f(x)\,dx = 4$. Find $\displaystyle\int_3^5 f(x)\,dx$ and $\displaystyle\int_1^5 2f(x)\,dx$.

### Applications

*The situations and numbers in Exercises 13 to 16 are made up.*

13. **A water tank.** Water leaves a tank at the rate $r(t) = 20 - 2t$ liters per minute, until the rate is 0. How much water leaves the tank?
14. **Profit.** The marginal profit is $P'(x) = 50 - 0.2x$ dollars per item. By how much does the profit change from 200 to 300 items? Use geometry, and explain the sign.
15. **Electricity.** The table shows how fast a house uses electricity. Estimate the total from 12:00 to 24:00 with the average of the left and the right sum.

    | Time | 12:00 | 15:00 | 18:00 | 21:00 | 24:00 |
    |---|---|---|---|---|---|
    | Kilowatts | 1.2 | 1.6 | 3.4 | 2.8 | 0.8 |

16. **Braking.** A car goes 88 feet per second (60 miles per hour) and brakes. Its speed after $t$ seconds is $v(t) = 88 - 22t$ feet per second. How far does it go before it stops?

### Conceptual Understanding

17. Explain the difference between $\displaystyle\int f(x)\,dx$ and $\displaystyle\int_a^b f(x)\,dx$.
18. Why is the left sum too small when a function is increasing? What happens when it is decreasing?
19. $\displaystyle\int_0^4 (x - 2)\,dx = 0$. A student says: "So there is no area between the line and the axis." Is this right?

### Explore with tables and graphs

20. **Table.** Use the values of $f$. Find the left sum and the right sum from 0 to 8.

    | $x$ | 0 | 2 | 4 | 6 | 8 |
    |---|---|---|---|---|---|
    | $f(x)$ | 3 | 5 | 6 | 4 | 1 |

21. **Graph.** The graph of $f$ is made of straight lines. Find $\displaystyle\int_0^2 f(x)\,dx$, $\displaystyle\int_0^3 f(x)\,dx$ and $\displaystyle\int_0^6 f(x)\,dx$.

    ![Graph of f. It is 2 from x = 0 to x = 2, falls in a straight line to minus 2 at x = 4, and rises in a straight line to 0 at x = 6](figures/fig_13_7_lines.png)

    *Figure 13.7. The graph for Exercise 21.*

22. **Real data.** From 2020 to 2025, the emissions in Section 13.4.11 were 4.69, 5.02, 5.07, 4.92, 4.91 and 5.04 billion tonnes per year. Find the left and the right sum with strips of 1 year, and their average.
23. **Draw.** Sketch $f(x) = \dfrac8x$ from 1 to 5, with 4 rectangles and *right* ends. Is the sum too large or too small? Find it.

### Challenge

24. The right sum for $f(x) = x^2$ from 0 to 3 with $n$ rectangles is $\dfrac{9(n + 1)(2n + 1)}{2n^2}$. Check this for $n = 3$ with Exercise 5. What is the limit for $n \to \infty$, and what does it mean?
25. Find $\displaystyle\int_0^4 |x - 1|\,dx$ with geometry.

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** Liters.

**2.** True. It is negative if more area is below the axis than above it.

**3.** 0, because the two limits are the same.
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** $(0 + 1 + 4) \cdot 1 = 5$

**5.** $(1 + 4 + 9) \cdot 1 = 14$

**6.** $(0.25 + 2.25 + 6.25) \cdot 1 = 8.75$

**7.** $\Delta x = 0.5$, left ends 1, 1.5, 2, 2.5: $(3 + 4 + 5 + 6) \cdot 0.5 = 9$

**8.** Rectangle: $5 \cdot 4 = 20$

**9.** Triangle: $\displaystyle \frac12 \cdot 4 \cdot 12 = 24$

**10.** Two equal triangles, one above and one below: $4.5 - 4.5 = 0$

**11.** Half a circle with radius 2: $\displaystyle \frac12\pi \cdot 4 = 2\pi \approx 6.28$

**12.** $10 - 4 = 6$ and $2 \cdot 10 = 20$
```

```{admonition} Solutions to Applications (13 to 16)
:class: dropdown
**13.** The rate is 0 at $t = 10$. The triangle has the area $\displaystyle \frac12 \cdot 10 \cdot 20 = 100$ liters.

**14.** $P'(200) = 10$ and $P'(300) = -10$. The two triangles from 200 to 250 and from 250 to 300 are equal: $250 - 250 = 0$ dollars. The profit first rises by \$250, and then it falls by \$250.

**15.** Left: $(1.2 + 1.6 + 3.4 + 2.8) \cdot 3 = 27$. Right: $(1.6 + 3.4 + 2.8 + 0.8) \cdot 3 = 25.8$. Average: 26.4 kilowatt-hours.

**16.** The car stops at $t = 4$. The triangle has the area $\displaystyle \frac12 \cdot 4 \cdot 88 = 176$ feet.
```

```{admonition} Solutions to Conceptual Understanding (17 to 19)
:class: dropdown
**17.** The first one is a family of functions, all the antiderivatives of $f$. The second one is a number, the signed area from $a$ to $b$.

**18.** In each strip, the left end has the smallest height. So each rectangle is below the curve. For a decreasing function, the left end has the largest height, and the left sum is too large.

**19.** No. There are two triangles, each with area 2. The area is 4. The integral is 0 because $2 - 2 = 0$.
```

```{admonition} Solutions to Explore with tables and graphs (20 to 23)
:class: dropdown
**20.** Left: $(3 + 5 + 6 + 4) \cdot 2 = 36$. Right: $(5 + 6 + 4 + 1) \cdot 2 = 32$.

**21.** From 0 to 2: a rectangle, 4. From 2 to 3: a triangle, 1. So $\displaystyle \int_0^3 = 5$. From 3 to 4 the triangle counts $-1$, and from 4 to 6 it counts $-2$. So $\displaystyle \int_0^6 = 5 - 3 = 2$.

**22.** Left: $4.69 + 5.02 + 5.07 + 4.92 + 4.91 = 24.61$. Right: $5.02 + 5.07 + 4.92 + 4.91 + 5.04 = 24.96$. The average is about 24.8 billion tonnes.

**23.** Too small, because the function is decreasing. $\displaystyle \left(4 + \frac83 + 2 + 1.6\right) \cdot 1 \approx 10.27$.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** $n = 3$: $\dfrac{9 \cdot 4 \cdot 7}{18} = 14$, the same as in Exercise 5. For large $n$, the top is close to $18n^2$ and the bottom is $2n^2$, so the limit is 9. This is the exact area: $\displaystyle\int_0^3 x^2\,dx = 9$.

**25.** The graph is a V that touches the axis at 1. Two triangles: $\displaystyle \frac12 \cdot 1 \cdot 1 + \frac12 \cdot 3 \cdot 3 = 0.5 + 4.5 = 5$.
```

## 13.4.13 Summary

The area under the graph of a rate is a **total**. You can estimate it with rectangles: a **Riemann sum** is the sum of the heights times the width $\Delta x$. More rectangles give a better estimate, and the limit is the **definite integral** $\displaystyle \int_a^b f(x)\,dx$. It is a number, not a function. Area below the axis counts as minus. For simple shapes, use geometry. For a table, use the left sum, the right sum, or their average. The unit is always the unit of the rate times the unit of $x$.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for a classmate: *Emissions per year are going down. Why is the total still going up?* Use the words **rate**, **area** and **definite integral**.
```

**Looking ahead.** Riemann sums are a lot of work. In Section 13.5 you will meet one of the great ideas of mathematics: an antiderivative gives the exact area in two steps.

*Parallel reading:* E-text, Section 13.4 (Area and the Definite Integral).
