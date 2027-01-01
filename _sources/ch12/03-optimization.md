# 12.3 Optimization Applications

A company cuts boxes from square sheets of cardboard. Each sheet costs the same. If the box is very flat, it holds almost nothing. If it is very tall and thin, it also holds almost nothing. Somewhere between, there is a box that holds the *most*.

Every business has questions like this one. Which price brings in the most money? How many items cost the least per item? How fast should a driver go? They all ask for the best choice. Finding the best choice is called **optimization**, and the derivative does most of the work.

<!-- photo -->
```{figure} figures/photos/cardboard.jpg
:alt: A tall stack of flat brown cardboard sheets, seen from the side, with the waves inside the cardboard

Flat cardboard before it is folded into boxes. Photo: [Henry Söderlund](https://commons.wikimedia.org/wiki/File:Cardboard_boxes_by_Henry_S%C3%B6derlund.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
```
<!-- /photo -->

**Contents**

- 12.3.1 The largest and the smallest value
- 12.3.2 Closed intervals: check the ends
- 12.3.3 Only one critical number
- 12.3.4 Five steps for a word problem
- 12.3.5 The best price
- 12.3.6 The lowest cost
- 12.3.7 Step-by-step calculations
- 12.3.8 Use Python
- 12.3.9 Explore real data: the cheapest speed
- 12.3.10 Exercises
- 12.3.11 Summary

```{admonition} Objectives for this section
**You will understand:**

- the difference between a local and an absolute extremum;
- why the best choice can be at the end of an interval;
- how to turn a word problem into a function.

**You will be able to:**

- find the absolute maximum and minimum on a closed interval;
- use the Critical-Point Theorem when there is only one critical number;
- find the best size, price or speed in an application.
```

## 12.3.1 The largest and the smallest value

```{admonition} Definition 12.3.1 (Absolute extrema)
A function $f$ has an **absolute maximum** at $c$ if $f(c) \ge f(x)$ for *every* $x$ in its interval. It has an **absolute minimum** at $c$ if $f(c) \le f(x)$ for every $x$ in its interval.
```

A local maximum is the highest point nearby. An absolute maximum is the highest point of all. A question about the "best" choice asks for an *absolute* extremum.

![A curve on the interval from -2 to 6. It has a local maximum at (-1, 10), a local minimum at (3, -22) and ends at the highest point (6, 59)](figures/fig_12_7_closed.png)

*Figure 12.7. The local maximum at $x = -1$ is not the highest point. The highest point is at the right end.*

## 12.3.2 Closed intervals: check the ends

A **closed interval** $[a, b]$ contains both of its ends.

```{admonition} Rule 12.3.2 (Extreme-Value Theorem)
If $f$ is continuous on a closed interval $[a, b]$, then $f$ has an absolute maximum and an absolute minimum on $[a, b]$. Each one is at a critical number or at an end of the interval.
```

So there are only a few points to check.

```{admonition} Method 12.3.3 (Absolute extrema on $[a, b]$)
1. Find the critical numbers of $f$ between $a$ and $b$.
2. Find $f$ at each of them, and at $a$ and $b$.
3. The largest value is the absolute maximum. The smallest value is the absolute minimum.
```

You do not need a sign chart here.

**Example 12.3.1.** Find the absolute extrema of $f(x) = x^3 - 3x^2 - 9x + 5$ on $[-2, 6]$.

*Solution.* $f'(x) = 3x^2 - 6x - 9 = 3(x + 1)(x - 3)$. The critical numbers $-1$ and 3 are both in the interval.

| $x$ | $-2$ (end) | $-1$ | 3 | 6 (end) |
|---|---|---|---|---|
| $f(x)$ | 3 | 10 | $-22$ | 59 |

The absolute maximum is 59 at $x = 6$. The absolute minimum is $-22$ at $x = 3$.

**Both conditions are needed.** $f(x) = \dfrac1x$ on $0 < x \le 1$ has no absolute maximum. The left end is missing, and near it the values grow without limit.

```{admonition} Common Mistakes
:class: warning
**Forgetting the ends.** In Example 12.3.1, the largest value is at an end.

**Using a critical number outside the interval.** Cross it out before step 2.

**Putting the numbers into $f'$.** Step 2 uses $f$.
```

**Quick Check 1.** Find the absolute maximum of $f(x) = x^2 - 2x$ on $[0, 4]$.

```{admonition} Answer to Quick Check 1
:class: dropdown
$f'(x) = 2x - 2$ is 0 at $x = 1$. $f(0) = 0$, $f(1) = -1$, $f(4) = 8$. The absolute maximum is 8 at $x = 4$.
```

## 12.3.3 Only one critical number

Many business functions do not have a closed interval. For example, a number of items can be any $x > 0$. Often there is a shortcut.

```{admonition} Rule 12.3.4 (Critical-Point Theorem)
Let $f$ be continuous on an interval (open or closed), and let $c$ be its **only** critical number there.

- If $f$ has a local maximum at $c$, it is the **absolute maximum**.
- If $f$ has a local minimum at $c$, it is the **absolute minimum**.
```

The reason: after a minimum the graph rises. To go lower again, it would have to turn. But then there would be a second critical number.

**Example 12.3.2.** Find the absolute minimum of $f(x) = x + \dfrac{100}{x}$ for $x > 0$.

*Solution.* $f'(x) = 1 - \dfrac{100}{x^2}$ is 0 when $x^2 = 100$. For $x > 0$, the only critical number is $x = 10$. Now $f''(x) = \dfrac{200}{x^3}$ and $f''(10) = 0.2 > 0$: a local minimum. By the theorem it is the absolute minimum: $f(10) = 20$.

## 12.3.4 Five steps for a word problem

```{admonition} Method 12.3.5 (Optimization in five steps)
1. **Read and draw.** What should be largest or smallest? Give a letter to each quantity.
2. **Write a function** for this quantity.
3. **Use one variable only.** If there are two, use another fact from the problem to remove one. Write the interval that makes sense.
4. **Find the critical numbers**, and find the absolute extremum with Method 12.3.3 or Rule 12.3.4.
5. **Answer the question** in a sentence, with units.
```

**Example 12.3.3 (The best box).** A company cuts a square of $x$ by $x$ inches from each corner of a 24-inch square sheet. Then it folds up the sides to make an open box. Which $x$ gives the largest volume?

![Left: a square sheet with a small square cut from each corner. Right: the graph of the volume, which rises to the point (4, 1024) and falls to 0 at x = 12](figures/fig_12_8_box.png)

*Figure 12.8. The sheet with the cuts, and the volume of the box.*

<!-- live -->
**Interactive figure for Section 12.3: Fold the best box.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu also has other sheet sizes, and you can type your own.

<iframe class="live-figure" src="../_static/interactive/12-3.html" title="Interactive figure: Fold the best box" loading="lazy"></iframe>

<a href="../_static/interactive/12-3.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** This sheet is 18 inches wide. Find the best cut with the slider. Then find it with a derivative.

```{admonition} Answer
:class: dropdown
The best cut is 3 inches, and the volume is 432 cubic inches. $V(x) = x(18 - 2x)^2$ has the derivative $12(x - 3)(x - 9)$, and only 3 is inside the domain.
```
<!-- /live -->

*Solution.*

1. We want the largest volume $V$. The cut $x$ is also the height of the box.
2. Two cuts are on each side, so the bottom is $24 - 2x$ by $24 - 2x$ inches. The volume is length times width times height:

   $$V(x) = x(24 - 2x)^2.$$

3. There is only one variable. The cuts must fit, so $0 \le x \le 12$.
4. Use the product rule and the chain rule:

   $$\begin{aligned} V'(x) &= 1 \cdot (24 - 2x)^2 + x \cdot 2(24 - 2x)(-2) \\ &= \enclose{box}{(24 - 2x)} \cdot (24 - 2x) - \enclose{box}{(24 - 2x)} \cdot 4x \\ &= (24 - 2x)(24 - 6x). \end{aligned}$$

   The critical numbers are 12 and 4. Check: $V(0) = 0$, $V(4) = 4 \cdot 16^2 = 1024$, $V(12) = 0$.
5. The company should cut squares of 4 by 4 inches. Then the box holds the most, 1,024 cubic inches.

**Quick Check 2.** Why is the interval in Example 12.3.3 not longer than $0 \le x \le 12$?

```{admonition} Answer to Quick Check 2
:class: dropdown
A cut cannot be negative. And two cuts must fit on a side of 24 inches, so $2x \le 24$.
```

## 12.3.5 The best price

If the price goes up, fewer people buy. The revenue is price times quantity, so one factor grows and the other one shrinks.

**Example 12.3.4 (A gym).** A gym has 300 members who pay \$40 per month. For each increase of \$1, it loses 5 members. (The numbers are made up.) Which price brings in the most revenue?

*Solution.* Let $x$ be the number of \$1 increases.

- New price: $40 + x$ dollars.
- New number of members: $300 - 5x$.

$$R(x) = (40 + x)(300 - 5x) = 12{,}000 + 100x - 5x^2$$

$R'(x) = 100 - 10x$ is 0 at $x = 10$. $R''(x) = -10 < 0$, and there is only one critical number. So the absolute maximum is at $x = 10$.

The best *price* is $40 + 10 = 50$ dollars. The gym then has 250 members, and the revenue is $R(10) = 12{,}500$ dollars per month. At the old price it was \$12,000.

```{admonition} Common Mistakes
:class: warning
**Answering with $x$.** Here $x = 10$ is the number of increases. The question asks for the price, \$50. Read the question again before you write the answer.

**Mixing up revenue and profit.** The price with the most revenue does not always give the most profit. For profit, subtract the cost first.
```

## 12.3.6 The lowest cost

Here there are two variables at first.

**Example 12.3.5 (A fence).** A garden store wants a rectangular yard of 1,600 square feet behind its building. The building closes one side. The front fence is nice and costs \$40 per foot. The two side fences are simple and cost \$5 per foot. (The numbers are made up.) Which size is the cheapest?

*Solution.*

1. Let $x$ be the length of the front and $y$ the length of each side, in feet. We want the lowest cost.
2. $C = 40x + 5y + 5y = 40x + 10y$
3. The area gives a second fact: $xy = 1600$, so $y = \dfrac{1600}{x}$. Then

   $$C(x) = 40x + 10 \cdot \frac{1600}{x} = 40x + \frac{16{,}000}{x}, \quad x > 0.$$

4. $C'(x) = 40 - \dfrac{16{,}000}{x^2}$ is 0 when $x^2 = 400$, so $x = 20$. $C''(x) = \dfrac{32{,}000}{x^3} > 0$, so this only critical number gives the absolute minimum.
5. The front is 20 feet, and each side is $\dfrac{1600}{20} = 80$ feet. The cost is $C(20) = 800 + 800 = 1600$ dollars.

The answer makes sense: the expensive side is short.

**Quick Check 3.** Two positive numbers $x$ and $y$ have the product 36. Write their sum as a function of $x$ only.

```{admonition} Answer to Quick Check 3
:class: dropdown
$y = \dfrac{36}{x}$, so the sum is $S(x) = x + \dfrac{36}{x}$ for $x > 0$.
```

## 12.3.7 Step-by-step calculations

**Step-by-step 1 (Closed interval).** Find the absolute extrema of $f(x) = 2x^3 - 15x^2 + 24x + 10$ on $[0, 5]$.

| Step | Work |
|---|---|
| 1. Differentiate. | $f'(x) = 6x^2 - 30x + 24$ |
| 2. Factor. | $6(x^2 - 5x + 4) = 6(x - 1)(x - 4)$ |
| 3. Critical numbers. | $x = 1$ and $x = 4$, both in $[0, 5]$ |
| 4. Values there. | $f(1) = 21$, $f(4) = -6$ |
| 5. Values at the ends. | $f(0) = 10$, $f(5) = 5$ |
| **Result** | Absolute maximum 21 at $x = 1$, absolute minimum $-6$ at $x = 4$ |

**Step-by-step 2 (A box).** Squares of $x$ inches are cut from an 18-inch square sheet. Find the largest volume of the open box.

| Step | Work |
|---|---|
| 1. Function. | $V(x) = x(18 - 2x)^2$ |
| 2. Interval. | $0 \le x \le 9$ |
| 3. Differentiate. | $V'(x) = (18 - 2x)^2 - 4x(18 - 2x)$ |
| 4. Factor. | $(18 - 2x)(18 - 6x)$ |
| 5. Critical numbers. | $x = 9$ and $x = 3$ |
| 6. Values. | $V(0) = 0$, $V(3) = 3 \cdot 12^2 = 432$, $V(9) = 0$ |
| **Meaning** | Cuts of 3 inches give the largest box, 432 cubic inches |

**Step-by-step 3 (A ticket price).** A theater sells 200 tickets at \$30. Each increase of \$1 loses 4 customers (made up). Find the price with the most revenue.

| Step | Work |
|---|---|
| 1. Variable. | $x$ = number of \$1 increases |
| 2. Function. | $R(x) = (30 + x)(200 - 4x)$ |
| 3. Multiply. | $R(x) = 6000 + 80x - 4x^2$ |
| 4. Differentiate. | $R'(x) = 80 - 8x = 0$ at $x = 10$ |
| 5. Kind. | $R''(x) = -8 < 0$, the only critical number |
| 6. Price and tickets. | $30 + 10 = 40$ dollars, $200 - 40 = 160$ tickets |
| **Meaning** | At \$40 per ticket the revenue is highest, \$6,400 |

**Step-by-step 4 (A can).** A closed can must hold $54\pi$ cubic inches. Which radius needs the least metal?

| Step | Work |
|---|---|
| 1. Area of the metal. | $S = 2\pi r^2 + 2\pi r h$ (two circles and the side) |
| 2. Second fact. | $\pi r^2 h = 54\pi$, so $h = \dfrac{54}{r^2}$ |
| 3. One variable. | $S(r) = 2\pi r^2 + \dfrac{108\pi}{r}$, for $r > 0$ |
| 4. Differentiate. | $S'(r) = 4\pi r - \dfrac{108\pi}{r^2}$ |
| 5. Set it equal to 0. | $r^3 = 27$, so $r = 3$ |
| 6. Kind. | $S''(r) = 4\pi + \dfrac{216\pi}{r^3} > 0$: a minimum |
| **Meaning** | A radius of 3 inches and a height of 6 inches need the least metal, $54\pi \approx 169.6$ square inches |

### Check an optimization with the TI-84

Check Example 12.3.3.

1. Press <kbd>y=</kbd> and enter `X(24-2X)²` in `Y1`.
2. Press <kbd>window</kbd>. Set `Xmin=0`, `Xmax=12`, `Ymin=0`, `Ymax=1200`. Press <kbd>graph</kbd>.
3. Press <kbd>2nd</kbd> <kbd>trace</kbd> and choose `4:maximum`. Choose a left bound of 2 and a right bound of 6, and press <kbd>enter</kbd> for the guess.
4. Read the result: $x \approx 4$ and $y = 1024$.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| An empty screen | `Ymax` is too small for a volume of 1024 | Use the interval of the problem for $x$, and a table for $y$ |
| The graph rises again on the right | $x$ is larger than 12, where no box exists | Set `Xmax` to the end of the interval |
| `ERROR: INVALID DIM` or a wrong curve | An old plot or an old function is still on | Turn off `Plot1`, and clear the other lines in <kbd>y=</kbd> |
| `X=3.9999985` | The calculator searches with small steps | Read it as 4, and check $V'(4) = 0$ |
```

## 12.3.8 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_12.3_Python.ipynb <notebooks/Section_12.3_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (A closed interval).** This block follows Method 12.3.3 for Example 12.3.1.

```python
from sympy import symbols, diff, solve

x = symbols("x", real=True)
f = x**3 - 3*x**2 - 9*x + 5              # CHANGE the function
a, b = -2, 6                             # CHANGE the interval

inside = [c for c in solve(diff(f, x), x) if a < c < b]
points = [a, b] + inside                 # the ends and the critical numbers
for p in sorted(points):
    print(f"x = {float(p):6.2f}   f(x) = {float(f.subs(x, p)):8.2f}")

best = max(points, key=lambda p: f.subs(x, p))
worst = min(points, key=lambda p: f.subs(x, p))
print("absolute maximum at x =", best, " absolute minimum at x =", worst)
```

*Result:*

```text
x =  -2.00   f(x) =     3.00
x =  -1.00   f(x) =    10.00
x =   3.00   f(x) =   -22.00
x =   6.00   f(x) =    59.00
absolute maximum at x = 6  absolute minimum at x = 3
```

*Read it:* the block compares only four points. The theorem says that this is enough.

**Python Example 2 (Try many boxes).** Before calculus, look at the numbers. This block tries many cuts for the 24-inch sheet.

```python
import numpy as np
import matplotlib.pyplot as plt

side = 24                                # CHANGE the size of the sheet

def volume(x):
    return x * (side - 2*x)**2

x = np.linspace(0, side / 2, 1201)
best = x[np.argmax(volume(x))]
for cut in [2, 3, 4, 5, 6]:              # CHANGE the cuts
    print(f"cut {cut} inches: {volume(cut):6.0f} cubic inches")
print(f"best cut in the list: {best:.2f} inches, volume {volume(best):.0f}")

plt.plot(x, volume(x), color="navy")
plt.plot(best, volume(best), "o", color="firebrick")
plt.xlabel("cut (inches)")
plt.ylabel("volume (cubic inches)")
plt.show()
```

*Result:*

```text
cut 2 inches:    800 cubic inches
cut 3 inches:    972 cubic inches
cut 4 inches:   1024 cubic inches
cut 5 inches:    980 cubic inches
cut 6 inches:    864 cubic inches
best cut in the list: 4.00 inches, volume 1024
```

![Python graph of the volume of the box. It rises to the red point at 4 inches and falls to 0 at 12 inches](figures/python/py_12_3_2.png)

*Read it:* the list agrees with the calculus. Change `side` to 18 and compare with Step-by-step 2.

**Python Example 3 (Revenue and profit).** The gym of Example 12.3.4 now also has a cost of \$10 per member. Which price is best for the *profit*?

```python
from sympy import symbols, diff, solve, expand

x = symbols("x")
price = 40 + x                           # CHANGE the starting price
members = 300 - 5*x                      # CHANGE the members and the loss
cost = 10 * members                      # CHANGE the cost per member

revenue = expand(price * members)
profit = expand(revenue - cost)
for name, f in [("revenue", revenue), ("profit", profit)]:
    c = solve(diff(f, x), x)[0]
    print(f"Best {name}: price {price.subs(x, c)} dollars, {members.subs(x, c)} members")
    print(f"   {name} there: {f.subs(x, c)} dollars per month")
```

*Result:*

```text
Best revenue: price 50 dollars, 250 members
   revenue there: 12500 dollars per month
Best profit: price 55 dollars, 225 members
   profit there: 10125 dollars per month
```

*Read it:* each member costs money, so for profit it is better to have fewer members and a higher price.

**Try it.** In Python Example 1, change the interval to $[-2, 4]$. Where is the absolute maximum now?

```{admonition} Answer to Try it
:class: dropdown
At $x = -1$, with $f(-1) = 10$. At the new right end, $f(4) = -15$.
```

## 12.3.9 Explore real data: the cheapest speed

If you drive fast, you save time. But a fast car also needs more fuel. Oak Ridge National Laboratory measured this for 74 cars and light trucks.

| Speed $v$ (miles per hour) | 40 | 50 | 60 | 70 | 80 |
|---|---|---|---|---|---|
| Miles per gallon | 33.2 | 31.9 | 27.9 | 24.1 | 20.5 |
| Gallons for 100 miles | 3.01 | 3.13 | 3.58 | 4.15 | 4.88 |

The last row is $100 \div$ (miles per gallon). A computer fitted this model:

$$G(v) = 2.23 + 0.0004v^2 \quad \text{gallons for 100 miles.}$$

**Example 12.3.6 (Fuel or time?).** Gas costs \$3.82 per gallon, the U.S. average in November 2026. An hour of the driver's time is worth \$7.25, the federal minimum wage. Which speed makes a trip of 100 miles cheapest, for $40 \le v \le 80$?

*Solution.* The trip takes $\dfrac{100}{v}$ hours. So the time costs $7.25 \cdot \dfrac{100}{v} = \dfrac{725}{v}$ dollars. Add the fuel:

$$C(v) = 3.82(2.23 + 0.0004v^2) + \frac{725}{v} = 8.5186 + 0.001528v^2 + \frac{725}{v}.$$

$$C'(v) = 0.003056v - \frac{725}{v^2} = 0, \quad \text{so} \quad v^3 = \frac{725}{0.003056} \approx 237{,}238 \quad \text{and} \quad v \approx 61.9.$$

This is the only critical number, and $C''(v) = 0.003056 + \dfrac{1450}{v^3} > 0$. So it gives the absolute minimum. The cheapest speed is about 62 miles per hour, and the trip costs $C(61.9) \approx 26.09$ dollars.

**What the model does and does not say.** The cost changes little near the best speed: at 70 miles per hour it is only about \$0.28 more. The answer depends on how much an hour is worth, as Exercise 22 shows. The model uses the average of many cars, and yours may be different. It also leaves out the most important things: safety and the speed limit.

**Python Example 4 (Find the cheapest speed).** This block fits the fuel model and finds the lowest cost.

```python
import numpy as np
import matplotlib.pyplot as plt

speed = np.array([40, 50, 60, 70, 80])
mpg = np.array([33.2, 31.9, 27.9, 24.1, 20.5])       # 74 cars and light trucks
gallons = 100 / mpg                                  # for 100 miles

b, a = np.polyfit(speed**2, gallons, 1)              # the model a + b v^2
print(f"G(v) = {a:.2f} + {b:.4f} v^2")

gas = 3.82                               # CHANGE dollars per gallon
hour = 7.25                              # CHANGE the value of one hour

v = np.linspace(40, 80, 4001)
fuel = gas * (a + b * v**2)
time = hour * 100 / v
total = fuel + time
i = np.argmin(total)
print(f"Cheapest: {v[i]:.1f} miles per hour, {total[i]:.2f} dollars for 100 miles")

plt.plot(v, fuel, "--", color="seagreen", label="fuel")
plt.plot(v, time, "--", color="gray", label="time")
plt.plot(v, total, color="navy", label="total")
plt.plot(v[i], total[i], "o", color="firebrick")
plt.xlabel("speed (miles per hour)")
plt.ylabel("cost for 100 miles (dollars)")
plt.legend()
plt.show()
```

*Result:*

```text
G(v) = 2.23 + 0.0004 v^2
Cheapest: 61.9 miles per hour, 26.09 dollars for 100 miles
```

![Python graph of three curves. The fuel cost rises with the speed, the time cost falls, and the total has its lowest point near 62 miles per hour](figures/python/py_12_3_4.png)

*Read it:* one cost rises and the other one falls. The total is lowest where the two slopes balance each other. This is a common pattern in business.

*Data sources:* Miles per gallon: Oak Ridge National Laboratory, [Transportation Energy Data Book, Edition 40](https://tedb.ornl.gov/downloads/TEDB_Ed_40.pdf), Table 4.34 (2012 study). Gas price: U.S. Energy Information Administration, [GASREGM](https://fred.stlouisfed.org/series/GASREGM). Minimum wage: U.S. Department of Labor, [FEDMINNFRWG](https://fred.stlouisfed.org/series/FEDMINNFRWG). The last two are from FRED, Federal Reserve Bank of St. Louis. All accessed December 28, 2026. The model is our own.

## 12.3.10 Exercises

### Quick Check

1. A continuous function on $[2, 9]$ has the critical number 5. Which three values do you compare to find its absolute maximum?
2. True or false: an absolute maximum is always at a critical number.
3. What does the Critical-Point Theorem need before you can use it?

### Basic Practice

Find the absolute maximum and minimum on the interval.

4. $f(x) = x^2 - 4x + 7$ on $[0, 5]$
5. $f(x) = x^3 - 12x$ on $[-3, 3]$
6. $f(x) = x^4 - 2x^2$ on $[0, 2]$
7. $f(x) = x e^{-x}$ on $[0, 3]$
8. $f(x) = x + \dfrac{25}{x}$ on $[1, 10]$

Use the Critical-Point Theorem.

9. Find the absolute minimum of $f(x) = x + \dfrac{36}{x}$ for $x > 0$.
10. Find the absolute maximum of $f(x) = 10x - x^2$.
11. Two positive numbers have the sum 40. Find the largest possible product.
12. Find the absolute maximum of $f(x) = \dfrac{\ln x}{x}$ for $x > 0$.

### Applications

*The situations and numbers in Exercises 13 to 16 are made up.*

13. **A box.** Squares of $x$ inches are cut from the corners of a 30-inch square sheet, and the sides are folded up. Which $x$ gives the largest volume? What is it?
14. **A hotel.** A hotel rents 120 rooms at \$80 per night. For each increase of \$5, it rents 4 rooms fewer. Which price brings in the most revenue?
15. **A small factory.** The profit from $x$ lamps is $P(x) = -0.1x^2 + 80x - 3000$ dollars per week. The factory can make at most 300 lamps per week. How many should it make?
16. **A garden.** You have 120 feet of fence for a rectangular garden. One side is a wall and needs no fence. Which size gives the largest area?

### Conceptual Understanding

17. Explain the difference between a local maximum and an absolute maximum.
18. Why must you check the ends of a closed interval?
19. A student solves Example 12.3.4 and answers: "The best price is \$10." What went wrong?

### Explore with tables and graphs

20. **Table.** The table shows the volume of a box from a 24-inch sheet. Between which two cuts must the best one be? Why is a table not enough to be sure that it is exactly 4?

    | Cut $x$ (inches) | 2 | 3 | 4 | 5 | 6 |
    |---|---|---|---|---|---|
    | $V(x)$ | 800 | 972 | 1024 | 980 | 864 |

21. **Graph.** Use the graph on $[0, 6]$. Where is the absolute maximum, and where is the absolute minimum? Which local extremum is not absolute?

    ![Graph on the interval from 0 to 6. The curve starts at height 2, has a local maximum at 1, a low point at 4, and ends at its highest point at 6](figures/fig_12_9_ends.png)

    *Figure 12.9. The graph for Exercise 21.*

22. **Real data.** In Example 12.3.6, an hour is now worth \$25. Find the critical number. Which speed in $40 \le v \le 80$ is cheapest? What if the speed limit is 70?
23. **Draw.** Sketch a continuous function on $[0, 5]$ with its absolute maximum at $x = 0$ and its absolute minimum at $x = 3$.

### Challenge

24. A rectangle has a perimeter of $P$ feet. Show that its area is largest when it is a square.
25. Show that for positive $a$ and $b$, the function $f(x) = ax + \dfrac{b}{x}$ with $x > 0$ has its absolute minimum at $x = \sqrt{\dfrac{b}{a}}$, and that the minimum is $2\sqrt{ab}$.

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** $f(2)$, $f(5)$ and $f(9)$.

**2.** False. It can also be at an end of the interval.

**3.** $f$ must be continuous on the interval and have only one critical number there.
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** $f(0) = 7$, $f(2) = 3$, $f(5) = 12$. Maximum 12 at $x = 5$, minimum 3 at $x = 2$.

**5.** $f(-3) = 9$, $f(-2) = 16$, $f(2) = -16$, $f(3) = -9$. Maximum 16 at $x = -2$, minimum $-16$ at $x = 2$.

**6.** $f(0) = 0$, $f(1) = -1$, $f(2) = 8$. Maximum 8 at $x = 2$, minimum $-1$ at $x = 1$.

**7.** $f(0) = 0$, $f(1) = e^{-1} \approx 0.368$, $f(3) = 3e^{-3} \approx 0.149$. Maximum about 0.368 at $x = 1$, minimum 0 at $x = 0$.

**8.** $f(1) = 26$, $f(5) = 10$, $f(10) = 12.5$. Maximum 26 at $x = 1$, minimum 10 at $x = 5$.

**9.** $f'(x) = 1 - \dfrac{36}{x^2} = 0$ at $x = 6$, and $f''(x) > 0$. Minimum 12.

**10.** $f'(x) = 10 - 2x = 0$ at $x = 5$, and $f''(x) = -2$. Maximum 25.

**11.** $f(x) = x(40 - x)$ has its maximum at $x = 20$. Both numbers are 20, and the product is 400.

**12.** $f'(x) = \dfrac{1 - \ln x}{x^2} = 0$ at $x = e$. The sign changes from $+$ to $-$. Maximum $\dfrac1e \approx 0.368$.
```

```{admonition} Solutions to Applications (13 to 16)
:class: dropdown
**13.** $V(x) = x(30 - 2x)^2$ for $0 \le x \le 15$. $V'(x) = (30 - 2x)(30 - 6x)$ is 0 at 15 and 5. $V(5) = 5 \cdot 20^2 = 2000$. Cuts of 5 inches give 2,000 cubic inches.

**14.** Let $x$ be the number of \$5 increases. $R(x) = (80 + 5x)(120 - 4x) = 9600 + 280x - 20x^2$. $R'(x) = 280 - 40x = 0$ at $x = 7$. The price is $80 + 35 = 115$ dollars, with 92 rooms and a revenue of \$10,580 per night.

**15.** $P'(x) = -0.2x + 80 = 0$ at $x = 400$, but this is outside $0 \le x \le 300$. Check the ends: $P(0) = -3000$ and $P(300) = 12{,}000$. It should make 300 lamps, for \$12,000 per week.

**16.** Let $x$ be the two equal sides. $A(x) = x(120 - 2x)$, and $A'(x) = 120 - 4x = 0$ at $x = 30$. The garden is 30 by 60 feet, with 1,800 square feet.
```

```{admonition} Solutions to Conceptual Understanding (17 to 19)
:class: dropdown
**17.** A local maximum is the largest value nearby. An absolute maximum is the largest value on the whole interval.

**18.** The function can be highest or lowest at an end without a slope of 0 there. It just stops.

**19.** $x = 10$ is the number of \$1 increases. The price is $40 + 10 = 50$ dollars.
```

```{admonition} Solutions to Explore with tables and graphs (20 to 23)
:class: dropdown
**20.** Between 3 and 5 inches. The table does not show cuts such as 3.9 or 4.1. The derivative shows that $x = 4$ is exact.

**21.** Absolute maximum at $x = 6$ (an end), absolute minimum at $x = 4$. The local maximum at $x = 1$ is not absolute.

**22.** $C'(v) = 0.003056v - \dfrac{2500}{v^2} = 0$ gives $v^3 \approx 818{,}063$ and $v \approx 93.5$. This is outside the interval. The cost falls all the way from 40 to 80, so 80 is the cheapest speed in the interval. With a speed limit of 70, the interval ends at 70, and 70 is the best legal choice.

**23.** Answers vary. The graph starts at its highest point, falls to $x = 3$, and ends at $x = 5$ between these two heights.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** Let the sides be $x$ and $\dfrac{P}{2} - x$. Then $A(x) = \dfrac{P}{2}x - x^2$ and $A'(x) = \dfrac{P}{2} - 2x = 0$ at $x = \dfrac{P}{4}$. $A''(x) = -2 < 0$, so this is the maximum. The other side is also $\dfrac{P}{4}$: a square.

**25.** $f'(x) = a - \dfrac{b}{x^2} = 0$ gives $x^2 = \dfrac{b}{a}$. $f''(x) = \dfrac{2b}{x^3} > 0$, so it is the minimum. Its value is $a\sqrt{\dfrac{b}{a}} + b\sqrt{\dfrac{a}{b}} = \sqrt{ab} + \sqrt{ab} = 2\sqrt{ab}$.
```

## 12.3.11 Summary

**Optimization** means finding the best choice: an **absolute** maximum or minimum. On a closed interval, compare the values at the critical numbers and at the ends. With only one critical number, a local extremum is also the absolute one. For a word problem, write a function for the quantity that should be largest or smallest, use a second fact to keep only one variable, write the interval that makes sense, find the critical numbers, and answer the question with units.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for the owner of the gym: *Why does a higher price bring in more money, but only up to a point?* Use the words **revenue**, **derivative** and **maximum**.
```

**Looking ahead.** You can now find turning points, concavity and the best choice. Section 12.6 puts everything together in one picture of a function.

*Parallel reading:* E-text, Section 12.3 (Optimization Applications).
