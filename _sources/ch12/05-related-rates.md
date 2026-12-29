# 12.5 Related Rates

```{note}
**Extra section.** This section is not part of a module, and it is not on the Practices, the Tests or the Final. Read it if you want to know more, or if another course needs it.
```

In 2021, workers in the United States earned \$30.61 per hour on average. In 2023, it was \$33.70. That is about 10% more. But many people felt poorer. How is this possible?

In the same two years, the prices rose by about 12%. What you can *buy* with one hour of work depends on two quantities, the wage and the prices, and both change at the same time. When two or more quantities belong together and change with time, their rates also belong together. They are **related rates**.

<!-- photo -->
```{figure} figures/photos/produce.jpg
:alt: Shoppers in front of high shelves with fruit and vegetables in a supermarket

Fruit and vegetables in a supermarket. How much can you buy with one hour of work? Photo: [Dean Hochman](https://commons.wikimedia.org/wiki/File:Supermarket_%2814961829054%29.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
```
<!-- /photo -->

**Contents**

- 12.5.1 Everything depends on time
- 12.5.2 The method
- 12.5.3 Related rates in business
- 12.5.4 Step-by-step calculations
- 12.5.5 Use Python
- 12.5.6 Explore real data: what one hour of work can buy
- 12.5.7 Exercises
- 12.5.8 Summary

```{admonition} Objectives for this section
**You will understand:**

- how an equation between quantities gives an equation between their rates;
- why you must differentiate before you put in the numbers.

**You will be able to:**

- find an unknown rate from a known one;
- find the rate of a revenue when the price and the sales both change;
- write the unit and the meaning of each rate.
```

## 12.5.1 Everything depends on time

In Section 12.4 you differentiated with respect to $x$. Now you differentiate with respect to the time $t$. Every quantity that changes gets its own rate:

$$\frac{d}{dt}\,x^2 = 2x\,\frac{dx}{dt} \qquad\qquad \frac{d}{dt}\,(pq) = \frac{dp}{dt}\,q + p\,\frac{dq}{dt}$$

A rate is positive if the quantity grows, and negative if it falls.

## 12.5.2 The method

```{admonition} Rule 12.5.1 (Related rates)
1. Give a letter to every quantity that changes. Write the known rates and the rate you want.
2. Find an equation that links the *quantities*.
3. Differentiate both sides with respect to $t$.
4. Now put in the numbers for the moment in question, and solve.
5. Write the answer with its unit.
```

**Example 12.5.1 (An oil spill).** Oil spreads on water in a circle. The radius grows by 0.5 meters per minute. How fast does the area grow when the radius is 20 meters?

![Two circles with the same center. The ring between them is thin and shows the growth of the area](figures/fig_12_18_spill.png)

*Figure 12.18. When the radius grows a little, the new area is a thin ring. A larger circle has a longer ring.*

*Solution.* Known: $\displaystyle \frac{dr}{dt} = 0.5$. Wanted: $\displaystyle \frac{dA}{dt}$ when $r = 20$. The link is $A = \pi r^2$.

$$\frac{dA}{dt} = 2\pi r\,\frac{dr}{dt} = 2\pi(20)(0.5) = 20\pi \approx 62.8$$

The area grows by about 62.8 square meters per minute.

**Example 12.5.2 (Two vans).** Two vans leave the same warehouse. One drives east at 40 miles per hour, the other one north at 30 miles per hour. How fast does the distance between them grow after 2 hours?

*Solution.* Let $x$ and $y$ be the distances of the vans from the warehouse, and let $z$ be the distance between them. The link is $x^2 + y^2 = z^2$.

$$2x\,\frac{dx}{dt} + 2y\,\frac{dy}{dt} = 2z\,\frac{dz}{dt} \quad\Rightarrow\quad \frac{dz}{dt} = \frac{x\,\frac{dx}{dt} + y\,\frac{dy}{dt}}{z}$$

After 2 hours, $x = 80$, $y = 60$ and $z = \sqrt{6400 + 3600} = 100$ miles. So

$$\frac{dz}{dt} = \frac{80(40) + 60(30)}{100} = 50 \text{ miles per hour.}$$

```{admonition} Common Mistakes
:class: warning
**Putting in the numbers too early.** If you write $A = \pi(20)^2$ first, the area is a constant, and its rate is 0. Differentiate first.

**Forgetting a rate.** Each letter that changes needs its own $\displaystyle \frac{d\,\cdot}{dt}$.

**The wrong sign.** If a price *falls* by \$2 per month, then $\displaystyle \frac{dp}{dt} = -2$.

**Mixing units.** Do not use hours and minutes in the same equation.
```

**Quick Check 1.** The side $s$ of a square grows by 3 cm per second. How fast does the area grow when $s = 10$ cm?

```{admonition} Answer to Quick Check 1
:class: dropdown
$A = s^2$, so $\dfrac{dA}{dt} = 2s\,\dfrac{ds}{dt} = 2(10)(3) = 60$ square centimeters per second.
```

## 12.5.3 Related rates in business

*The numbers in this part are made up.*

**Example 12.5.3 (Revenue, cost and profit).** A company makes and sells $x$ items per day. The revenue is $R = 60x - 0.05x^2$ dollars, and the cost is $C = 2000 + 20x$ dollars. Now $x = 200$, and it grows by 4 items every day. How fast does the profit grow?

*Solution.*

$$\frac{dR}{dt} = (60 - 0.1x)\,\frac{dx}{dt} = (60 - 20)(4) = 160 \qquad \frac{dC}{dt} = 20\,\frac{dx}{dt} = 80$$

$$\frac{dP}{dt} = \frac{dR}{dt} - \frac{dC}{dt} = 160 - 80 = 80$$

The daily profit grows by \$80 every day.

**Example 12.5.4 (Price down, sales up).** A shop sells 800 notebooks per month at \$12. The price falls by \$0.50 per month, and the sales grow by 40 per month. Is the revenue growing?

*Solution.* $R = pq$, and both change. Use the product rule:

$$\frac{dR}{dt} = \frac{dp}{dt}\,q + p\,\frac{dq}{dt} = (-0.50)(800) + 12(40) = -400 + 480 = 80$$

Yes. The lower price costs \$400 per month, but the extra sales bring \$480. The monthly revenue grows by \$80 per month.

**Example 12.5.5 (An implicit demand).** The price and the demand of Section 12.4 follow $p^2 + px + x^2 = 700$. Now $p = 20$ dollars and $x = 10$ thousand items. The price rises by \$0.50 per month. What happens to the demand?

*Solution.* Differentiate with respect to $t$:

$$2p\,\frac{dp}{dt} + \frac{dp}{dt}\,x + p\,\frac{dx}{dt} + 2x\,\frac{dx}{dt} = 0 \quad\Rightarrow\quad \frac{dx}{dt} = -\frac{2p + x}{p + 2x}\cdot\frac{dp}{dt} = -\frac{50}{40}(0.50) = -0.625$$

The demand falls by about 625 items per month.

**Quick Check 2.** In Example 12.5.4, the sales grow by only 30 per month. What happens to the revenue?

```{admonition} Answer to Quick Check 2
:class: dropdown
$\dfrac{dR}{dt} = -400 + 12(30) = -40$. Now the revenue falls by \$40 per month.
```

## 12.5.4 Step-by-step calculations

**Step-by-step 1 (A ladder).** A 13-foot ladder leans on a wall. Its foot slides away from the wall at 2 feet per second. How fast does the top move when the foot is 5 feet from the wall?

| Step | Work |
|---|---|
| 1. Letters. | $x$ = distance of the foot, $y$ = height of the top, $\dfrac{dx}{dt} = 2$ |
| 2. Link. | $x^2 + y^2 = 169$. For $x = 5$: $y = 12$ |
| 3. Differentiate. | $2x\,\dfrac{dx}{dt} + 2y\,\dfrac{dy}{dt} = 0$ |
| 4. Numbers. | $\dfrac{dy}{dt} = -\dfrac{5 \cdot 2}{12}$ |
| **Result** | $-\dfrac56 \approx -0.83$: the top moves *down* at about 0.83 feet per second |

**Step-by-step 2 (Cost).** The cost of $x$ items is $C = 500 + 8\sqrt{x}$ dollars (made up). Now $x = 400$, and it grows by 10 items per week. How fast does the cost grow?

| Step | Work |
|---|---|
| 1. Known and wanted. | $\dfrac{dx}{dt} = 10$, wanted $\dfrac{dC}{dt}$ |
| 2. Differentiate. | $\dfrac{dC}{dt} = \dfrac{4}{\sqrt{x}}\,\dfrac{dx}{dt}$ |
| 3. Numbers. | $\dfrac{4}{20} \cdot 10$ |
| **Result** | \$2 per week |

**Step-by-step 3 (Revenue from a demand).** The demand is $p = 50 - 0.1x$ dollars (made up). Now $x = 200$, and it grows by 5 items per day. How fast does the revenue grow?

| Step | Work |
|---|---|
| 1. Revenue. | $R = px = 50x - 0.1x^2$ |
| 2. Differentiate. | $\dfrac{dR}{dt} = (50 - 0.2x)\,\dfrac{dx}{dt}$ |
| 3. Numbers. | $(50 - 40) \cdot 5$ |
| **Result** | The daily revenue grows by \$50 per day |

**Step-by-step 4 (Percents).** The price $p$ grows by 3% per year, and the sales $q$ fall by 1% per year. By what percent per year does the revenue grow now?

| Step | Work |
|---|---|
| 1. Link. | $R = pq$ |
| 2. Differentiate. | $\dfrac{dR}{dt} = \dfrac{dp}{dt}\,q + p\,\dfrac{dq}{dt}$ |
| 3. Divide by $R = pq$. | $\dfrac{dR/dt}{R} = \dfrac{dp/dt}{p} + \dfrac{dq/dt}{q}$ |
| 4. Numbers. | $3\% + (-1\%)$ |
| **Result** | 2% per year. For a product, *the percent rates add up* |

### Check a related rate with the TI-84

Check Step-by-step 1. Count the time from the moment when the foot is at 5 feet. Then the foot is at $5 + 2t$, and the top is at $\sqrt{169 - (5 + 2t)^2}$.

1. Press <kbd>math</kbd> <kbd>8</kbd> and fill in `nDeriv(√(169-(5+2X)²),X,0)`.
2. Press <kbd>enter</kbd>. The result is close to $-0.8333$.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| `-0.41666...` | You used $5 + X$ and forgot the speed 2 | Enter `(5+2X)` |
| A positive number | The minus in the root is wrong | Check `169-(5+2X)²` |
| `ERROR: SYNTAX` | A parenthesis is missing | Count the parentheses |
```

## 12.5.5 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_12.5_Python.ipynb <notebooks/Section_12.5_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (Solve for a rate).** `Function("x")(t)` tells SymPy that $x$ changes with time. The block solves the ladder problem.

```python
from sympy import symbols, Function, diff, solve

t, rate = symbols("t rate")
x, y = Function("x")(t), Function("y")(t)
link = x**2 + y**2 - 169                 # CHANGE the link (right side is 0)

equation = diff(link, t)
print("rates:", equation, "= 0")

equation = equation.subs({diff(x, t): 2, diff(y, t): rate})   # CHANGE the known rate 2
equation = equation.subs({x: 5, y: 12})                       # CHANGE the values now
print("dy/dt =", solve(equation, rate)[0])
```

*Result:*

```text
rates: 2*x(t)*Derivative(x(t), t) + 2*y(t)*Derivative(y(t), t) = 0
dy/dt = -5/6
```

*Read it:* first the block differentiates, and then it puts in the numbers. This is the right order.

**Python Example 2 (Price and sales both change).** This block splits the change of the revenue into its two parts.

```python
p, dp = 12, -0.50                        # CHANGE the price and its rate
q, dq = 800, 40                          # CHANGE the sales and their rate

from_price = dp * q
from_sales = p * dq
print("from the price:", from_price)
print("from the sales:", from_sales)
print("revenue grows by", from_price + from_sales, "dollars per month")
print(f"percent rates: {100*dp/p:.2f}% + {100*dq/q:.2f}% = {100*(dp/p + dq/q):.2f}%")
```

*Result:*

```text
from the price: -400.0
from the sales: 480
revenue grows by 80.0 dollars per month
percent rates: -4.17% + 5.00% = 0.83%
```

*Read it:* the last line uses the rule of Step-by-step 4. The revenue is \$9,600, and 0.83% of it is \$80.

**Python Example 3 (Watch the ladder).** The foot moves with a constant speed. Does the top also move with a constant speed?

```python
import numpy as np
import matplotlib.pyplot as plt

length, speed = 13, 2                    # CHANGE the ladder and the speed of its foot

x = np.linspace(0, 12.5, 200)            # distance of the foot from the wall
y = np.sqrt(length**2 - x**2)            # height of the top
dydt = -x/y * speed
for a in [5, 9, 12]:
    print(f"foot at {a} feet: the top moves at {-a/np.sqrt(length**2 - a**2)*speed:.2f} feet per second")

plt.plot(x, dydt, color="navy")
plt.xlabel("distance of the foot from the wall (feet)")
plt.ylabel("speed of the top (feet per second)")
plt.show()
```

*Result:*

```text
foot at 5 feet: the top moves at -0.83 feet per second
foot at 9 feet: the top moves at -1.92 feet per second
foot at 12 feet: the top moves at -4.80 feet per second
```

![Python graph of the speed of the top. It starts at 0 and falls faster and faster](figures/python/py_12_5_3.png)

*Read it:* no. The top starts slowly and gets faster and faster. The rates are related, but they are not proportional.

**Try it.** In Python Example 2, how much must the sales grow per month, so that the revenue does not change?

```{admonition} Answer to Try it
:class: dropdown
$\displaystyle 12\,\frac{dq}{dt} = 400$, so $\displaystyle \frac{dq}{dt} \approx 33.3$ notebooks per month. Enter `400/12`, and the result is 0 (or a tiny number close to 0).
```

## 12.5.6 Explore real data: what one hour of work can buy

The table shows the average hourly earnings $N$ in the United States, in dollars. It also shows the consumer price index $P$. This index says how much a typical basket of goods costs, if the same basket cost 100 dollars in 1982 to 1984.

| Year | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 |
|---|---|---|---|---|---|---|
| Earnings $N$ (dollars per hour) | 28.00 | 29.36 | 30.61 | 32.26 | 33.70 | 35.06 |
| Price index $P$ | 255.7 | 258.9 | 271.0 | 292.6 | 304.7 | 313.7 |

The **real wage** is $W = \dfrac{100N}{P}$. It is the hourly wage in dollars of 1982 to 1984.

**Example 12.5.6 (The year 2022).** Did the real wage rise or fall in 2022? How fast?

*Solution.* First estimate the two rates in the middle of 2022 with the years before and after:

$$\frac{dN}{dt} \approx \frac{33.70 - 30.61}{2} = 1.545 \qquad \frac{dP}{dt} \approx \frac{304.7 - 271.0}{2} = 16.85$$

Then differentiate $W$ with the quotient rule:

$$\frac{dW}{dt} = 100 \cdot \frac{P\,\frac{dN}{dt} - N\,\frac{dP}{dt}}{P^2} = 100 \cdot \frac{292.6(1.545) - 32.26(16.85)}{292.6^2} \approx -0.107$$

The real wage was about \$11.03, and it *fell* by about 11 cents per year. That is about 1% per year, although the wage in dollars went up.

*Check with percents:* the wage grew by $\displaystyle \frac{1.545}{32.26} \approx 4.8\%$, and the prices by $\displaystyle \frac{16.85}{292.6} \approx 5.8\%$. For a quotient, the percent rates are *subtracted*: $4.8\% - 5.8\% = -1.0\%$.

**What the numbers do and do not say.** They are averages. Some workers got a large raise, and some got none. The average can also change because different people work: in 2020 many people with low wages lost their jobs, and the average went up. And your own basket is not the typical basket.

**Python Example 4 (Two rates and the real wage).** `np.gradient` estimates the rate of each year from the year before and the year after.

```python
import numpy as np
import matplotlib.pyplot as plt

# U.S. average hourly earnings and consumer price index, yearly averages (CES0500000003, CPIAUCSL, FRED)
year = np.array([2019, 2020, 2021, 2022, 2023, 2024])
N = np.array([28.00, 29.36, 30.61, 32.26, 33.70, 35.06])
P = np.array([255.7, 258.9, 271.0, 292.6, 304.7, 313.7])

W = 100*N/P
dN, dP = np.gradient(N), np.gradient(P)
dW = 100*(P*dN - N*dP)/P**2
for i in range(1, 5):
    print(f"{year[i]}: wage {100*dN[i]/N[i]:.1f}%, prices {100*dP[i]/P[i]:.1f}%, real wage {W[i]:.2f}, rate {dW[i]:.3f}")

plt.plot(year, W, "o-", color="navy")
plt.ylabel("real wage (dollars of 1982 to 1984)")
plt.show()
```

*Result:*

```text
2020: wage 4.4%, prices 3.0%, real wage 11.34, rate 0.169
2021: wage 4.7%, prices 6.2%, real wage 11.30, rate -0.167
2022: wage 4.8%, prices 5.8%, real wage 11.03, rate -0.107
2023: wage 4.2%, prices 3.5%, real wage 11.06, rate 0.077
```

![Python graph of the real wage. It rises until 2020, falls until 2022 and then rises slowly](figures/python/py_12_5_4.png)

*Read it:* the real wage falls when the prices grow by a larger percent than the wage. This happened in 2021 and 2022. In 2023, the wage was a little faster again.

*Data sources:* U.S. Bureau of Labor Statistics, through FRED, Federal Reserve Bank of St. Louis, [Average Hourly Earnings of All Employees, Total Private (CES0500000003)](https://fred.stlouisfed.org/series/CES0500000003) and [Consumer Price Index for All Urban Consumers (CPIAUCSL)](https://fred.stlouisfed.org/series/CPIAUCSL), accessed December 29, 2026. Each number is the average of the 12 months of the year, rounded.

## 12.5.7 Exercises

### Quick Check

1. $A = s^2$, and $s$ changes with time. What is $\displaystyle \frac{dA}{dt}$?
2. A price falls by \$3 per week. Write this as a rate.
3. What do you do first: put in the numbers, or differentiate?

### Basic Practice

$x$ and $y$ change with time. Find the rate.

4. $y = x^3$. Find $\displaystyle \frac{dy}{dt}$ when $x = 2$ and $\displaystyle \frac{dx}{dt} = 3$.
5. $x^2 + y^2 = 25$. Find $\displaystyle \frac{dy}{dt}$ when $x = 3$, $y = 4$ and $\displaystyle \frac{dx}{dt} = 8$.
6. $xy = 24$. Find $\displaystyle \frac{dy}{dt}$ when $x = 4$ and $\displaystyle \frac{dx}{dt} = 2$.
7. $y = \sqrt{x}$. Find $\displaystyle \frac{dy}{dt}$ when $x = 16$ and $\displaystyle \frac{dx}{dt} = 4$.
8. $y = e^{2x}$. Find $\displaystyle \frac{dy}{dt}$ when $x = 0$ and $\displaystyle \frac{dx}{dt} = 5$.
9. $y = \ln x$. Find $\displaystyle \frac{dy}{dt}$ when $x = 50$ and $\displaystyle \frac{dx}{dt} = 2$.
10. The side of a cube is 10 cm and grows by 0.2 cm per minute. How fast does the volume grow?

### Applications

*The situations and numbers in Exercises 11 to 15 are made up.*

11. **Cost.** The cost of $x$ chairs is $C = 800 + 12x + 0.01x^2$ dollars. Now $x = 300$, and it grows by 20 chairs per month. How fast does the cost grow?
12. **Revenue.** A gym has 600 members, and each pays \$25 per month. The price rises by \$1 per month, and the gym loses 15 members per month. How fast does the monthly revenue change?
13. **A spill.** The area of a round oil spill grows by 90 square meters per hour. How fast does the radius grow when it is 15 meters?
14. **Demand.** For $x$ hundred shirts at $p$ dollars, $2p^2 + x^2 = 900$. Now $p = 20$ and $x = 10$, and the price falls by \$0.20 per week. How fast does the demand grow?
15. **Production.** A factory makes $Q = 10\sqrt{KL}$ items per day, with $K = 100$ machines and $L = 25$ workers. Each year it gets 2 more workers and loses 4 machines. How fast does $Q$ change?

### Conceptual Understanding

16. A student solves Example 12.5.1 like this: "$A = \pi(20)^2 = 400\pi$, so $\displaystyle \frac{dA}{dt} = 0$." What went wrong?
17. The price and the sales of a product both grow by 2% per year. By what percent does the revenue grow now?
18. The area of an oil spill grows at a constant rate. Does the radius also grow at a constant rate? Explain.

### Explore with tables and graphs

19. **Table.** Use the ladder of Step-by-step 1. Fill in the speed of the top.

    | Foot $x$ (feet) | 0 | 5 | 12 |
    |---|---|---|---|
    | Height $y$ (feet) | 13 | 12 | 5 |
    | $\dfrac{dy}{dt}$ (feet per second) | ? | ? | ? |

20. **Graph.** The two graphs show the price and the weekly sales of a product. Is the revenue growing after 4 weeks? How fast?

    ![Two graphs. The price falls on a line from 20 to 12 dollars in 8 weeks. The sales rise on a line from 100 to 180 items in 8 weeks](figures/fig_12_19_two.png)

    *Figure 12.19. The price (left) and the sales (right) for Exercise 20.*

21. **Real data.** Use the table in Section 12.5.6 to find $\displaystyle \frac{dN}{dt}$, $\displaystyle \frac{dP}{dt}$ and $\displaystyle \frac{dW}{dt}$ for 2021.

### Challenge

22. The foot of the ladder moves at 2 feet per second. Where is it when the top moves down at the same speed?
23. The debt ratio of a country is $\displaystyle r = \frac{D}{G}$, with the debt $D$ and the yearly income $G$. Show that $\dfrac{dr/dt}{r} = \dfrac{dD/dt}{D} - \dfrac{dG/dt}{G}$. The debt grows by 7% and the income by 5% per year. What happens to the ratio?

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** $\dfrac{dA}{dt} = 2s\,\dfrac{ds}{dt}$

**2.** $\dfrac{dp}{dt} = -3$ dollars per week

**3.** Differentiate.
```

```{admonition} Solutions to Basic Practice (4 to 10)
:class: dropdown
**4.** $\displaystyle 3x^2\,\frac{dx}{dt} = 12 \cdot 3 = 36$

**5.** $\displaystyle \frac{dy}{dt} = -\frac{x}{y}\,\frac{dx}{dt} = -\frac34 \cdot 8 = -6$

**6.** $y = 6$, and $\displaystyle \frac{dy}{dt} = -\frac{y}{x}\,\frac{dx}{dt} = -\frac64 \cdot 2 = -3$

**7.** $\displaystyle \frac{1}{2\sqrt{x}}\,\frac{dx}{dt} = \frac18 \cdot 4 = 0.5$

**8.** $\displaystyle 2e^{2x}\,\frac{dx}{dt} = 2 \cdot 5 = 10$

**9.** $\displaystyle \frac1x\,\frac{dx}{dt} = \frac{2}{50} = 0.04$

**10.** $V = s^3$: $\displaystyle 3s^2\,\frac{ds}{dt} = 300(0.2) = 60$ cubic centimeters per minute
```

```{admonition} Solutions to Applications (11 to 15)
:class: dropdown
**11.** $\displaystyle (12 + 0.02x)\,\frac{dx}{dt} = 18 \cdot 20 = 360$ dollars per month

**12.** $1 \cdot 600 + 25(-15) = 225$. The monthly revenue grows by \$225 per month.

**13.** $\displaystyle 90 = 2\pi(15)\,\frac{dr}{dt}$, so $\displaystyle \frac{dr}{dt} = \frac{3}{\pi} \approx 0.95$ meters per hour

**14.** $\displaystyle 4p\,\frac{dp}{dt} + 2x\,\frac{dx}{dt} = 0$, so $\displaystyle \frac{dx}{dt} = -\frac{2p}{x}\,\frac{dp}{dt} = -\frac{40}{10}(-0.20) = 0.8$. The demand grows by about 80 shirts per week.

**15.** $Q = 10\sqrt{2500} = 500$. $\displaystyle \frac{dQ}{dt} = 5\sqrt{\frac{L}{K}}\,\frac{dK}{dt} + 5\sqrt{\frac{K}{L}}\,\frac{dL}{dt} = 2.5(-4) + 10(2) = 10$. The output grows by 10 items per day, every year.
```

```{admonition} Solutions to Conceptual Understanding (16 to 18)
:class: dropdown
**16.** The student put in $r = 20$ too early. Then nothing changes any more. First differentiate: $\displaystyle \frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}$. Then use $r = 20$.

**17.** 4%. For a product, the percent rates add up.

**18.** No. $\displaystyle \frac{dr}{dt} = \frac{dA/dt}{2\pi r}$. The larger the radius, the slower it grows, because the same new area is spread over a longer ring.
```

```{admonition} Solutions to Explore with tables and graphs (19 to 21)
:class: dropdown
**19.** $\displaystyle \frac{dy}{dt} = -\frac{2x}{y}$: $0$, $-0.83$ and $-4.8$. The top gets faster and faster.

**20.** At $t = 4$: $p = 16$ and $q = 140$. The slopes are $\displaystyle \frac{dp}{dt} = -1$ and $\displaystyle \frac{dq}{dt} = 10$. So $\displaystyle \frac{dR}{dt} = (-1)(140) + 16(10) = 20$. Yes, the weekly revenue grows by \$20 per week.

**21.** $\displaystyle \frac{dN}{dt} \approx \frac{32.26 - 29.36}{2} = 1.45$, and $\displaystyle \frac{dP}{dt} \approx \frac{292.6 - 258.9}{2} = 16.85$. So $\displaystyle \frac{dW}{dt} \approx 100 \cdot \frac{271.0(1.45) - 30.61(16.85)}{271.0^2} \approx -0.167$. The real wage fell by about 17 cents per year.
```

```{admonition} Solutions to Challenge (22 and 23)
:class: dropdown
**22.** $\displaystyle \frac{x}{y} \cdot 2 = 2$ gives $x = y$. Then $2x^2 = 169$, so $\displaystyle x = \frac{13}{\sqrt2} \approx 9.19$ feet.

**23.** $\displaystyle \frac{dr}{dt} = \dfrac{G\,\frac{dD}{dt} - D\,\frac{dG}{dt}}{G^2}$. Divide by $\displaystyle r = \frac{D}{G}$: $\dfrac{dr/dt}{r} = \dfrac{dD/dt}{D} - \dfrac{dG/dt}{G}$. The ratio grows by $7\% - 5\% = 2\%$ per year. It would be stable if the income grew as fast as the debt.
```

## 12.5.8 Summary

If an equation links two quantities, then its derivative with respect to the time $t$ links their **rates**. Give each quantity a letter, write the link, differentiate, and only then put in the numbers. Growing quantities have positive rates, and falling ones have negative rates. If the price and the sales both change, then $\displaystyle \frac{dR}{dt} = \frac{dp}{dt}\,q + p\,\frac{dq}{dt}$. In percent, the rates of a product add up, and the rates of a quotient are subtracted.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for a friend: *I got a raise. Why can I buy less than before?* Use the words **rate**, **prices** and **real wage**.
```

**Looking ahead.** In Section 12.6 you use the first and the second derivative to draw a complete graph.

*Parallel reading:* E-text, Section 12.5 (Related Rates).
