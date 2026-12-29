# 13.7 Differential Equations

```{note}
**Extra section.** This section is not part of a module, and it is not on the Practices, the Tests or the Final. Read it if you want to know more, or if another course needs it.
```

Two families buy a house. Each borrows \$300,000 for 30 years. The first family signs in 2021, when the average interest rate is 2.96%. The second one signs in 2023, when it is 6.81%. The second family pays over \$8,000 more *every year*, for the same loan.

The balance of a loan changes for two reasons. The interest makes it larger, and the payments make it smaller. The interest depends on the balance itself. So we do not know the balance, but we know an equation for its *rate of change*. This is a **differential equation**.

<!-- photo -->
```{figure} figures/photos/sold-house.jpg
:alt: A white house with a large lawn and a SOLD sign

A house with a "Sold" sign in Ewing Township, New Jersey. Photo: [Famartin](https://commons.wikimedia.org/wiki/File:2022-05-23_14_14_30_A_house_with_a_%27Sold%27_sign_in_front_along_Aquetong_Lane_in_the_Mountainview_section_of_Ewing_Township,_Mercer_County,_New_Jersey.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
```
<!-- /photo -->

**Contents**

- 13.7.1 An equation for a function
- 13.7.2 Separate the variables
- 13.7.3 Growth without a limit
- 13.7.4 Growth with a limit
- 13.7.5 Loans and savings
- 13.7.6 Step-by-step calculations
- 13.7.7 Use Python
- 13.7.8 Explore real data: mortgages
- 13.7.9 Exercises
- 13.7.10 Summary

```{admonition} Objectives for this section
**You will understand:**

- that the solution of a differential equation is a function;
- how a sentence about a rate becomes a differential equation.

**You will be able to:**

- check if a function is a solution;
- solve an equation by separating the variables;
- use an initial condition to find the constant;
- use differential equations for growth, learning, loans and savings.
```

## 13.7.1 An equation for a function

In the equation $x + 3 = 5$, the unknown is a number. In $\displaystyle \frac{dy}{dx} = 2y$, the unknown is a *function*: which function has a derivative that is two times the function itself?

```{admonition} Definition 13.7.1 (Differential equation)
A **differential equation** is an equation with an unknown function and its derivative. The **general solution** contains a constant $C$. With an **initial condition**, such as $y(0) = 5$, you find $C$ and get one **particular solution**.
```

**Example 13.7.1 (Check a solution).** Show that $y = 5e^{2x}$ solves $\displaystyle \frac{dy}{dx} = 2y$ with $y(0) = 5$.

*Solution.* Left side: $\displaystyle \frac{dy}{dx} = 10e^{2x}$. Right side: $2y = 10e^{2x}$. They are equal, and $y(0) = 5e^0 = 5$.

**Example 13.7.2 (Only $x$ on the right side).** Solve $\displaystyle \frac{dy}{dx} = 6x^2 - 4$ with $y(1) = 3$.

*Solution.* You know this from Section 13.1. The general solution is $y = 2x^3 - 4x + C$. From $3 = 2 - 4 + C$ you get $C = 5$. So $y = 2x^3 - 4x + 5$.

## 13.7.2 Separate the variables

If $y$ is on the right side, you cannot integrate at once. First bring every $y$ to the side of $dy$, and every $x$ to the side of $dx$.

```{admonition} Rule 13.7.2 (Separation of variables)
1. Write the equation so that all $y$ are with $dy$, and all $x$ are with $dx$.
2. Integrate both sides. Write *one* constant $C$ at once.
3. Use the initial condition to find $C$.
4. Solve for $y$.
```

**Example 13.7.3.** Solve $\dfrac{dy}{dx} = \dfrac{x^2}{y^2}$ with $y(0) = 2$.

*Solution.* Separate: $y^2\,dy = x^2\,dx$. Integrate:

$$\frac{y^3}{3} = \frac{x^3}{3} + C$$

For $x = 0$ and $y = 2$: $\displaystyle \frac83 = C$. So $y^3 = x^3 + 8$, and $y = \sqrt[3]{x^3 + 8}$.

**Example 13.7.4.** Solve $\dfrac{dy}{dx} = 2xy$ with $y(0) = 3$.

*Solution.* Separate: $\displaystyle \frac1y\,dy = 2x\,dx$. Integrate, with $y > 0$:

$$\ln y = x^2 + C$$

For $x = 0$: $C = \ln 3$. So $y = e^{x^2 + \ln 3} = 3e^{x^2}$.

*Check:* $\displaystyle \frac{dy}{dx} = 3e^{x^2}\cdot 2x = 2x \cdot y$. Correct.

```{admonition} Common Mistakes
:class: warning
**Adding $C$ at the end.** $C$ belongs to the integration. If $\ln y = x + C$, then $y = e^{x + C}$, and this is *not* $e^x + C$.

**Separating a sum.** In $\displaystyle \frac{dy}{dx} = x + y$ you cannot separate $x$ and $y$. Separation needs a product or a quotient.

**Forgetting the check.** Put your solution into the equation. This always works.
```

**Quick Check 1.** Can you separate the variables? (a) $\displaystyle \frac{dy}{dx} = xy^2$ (b) $\displaystyle \frac{dy}{dx} = x - y$

```{admonition} Answer to Quick Check 1
:class: dropdown
(a) Yes: $\dfrac{1}{y^2}\,dy = x\,dx$. (b) No, it is a difference.
```

## 13.7.3 Growth without a limit

"The rate is proportional to the amount" means $\displaystyle \frac{dy}{dt} = ky$. Separate and integrate: $\ln y = kt + C$, so $y = e^C e^{kt}$. At $t = 0$ the amount is $y_0 = e^C$.

```{admonition} Rule 13.7.3 (Exponential growth and decay)
The solution of $\dfrac{dy}{dt} = ky$ with $y(0) = y_0$ is $y = y_0e^{kt}$.
```

This explains why the exponential functions of Section 11.8 are everywhere: interest, populations and decay all follow this equation.

**Example 13.7.5 (Falling sales).** Without advertising, the sales $y$ of a product fall at a rate of 8% of $y$ per year. Now they are 500 thousand dollars per year. (The numbers are made up.) What are they after 5 years?

*Solution.* $\displaystyle \frac{dy}{dt} = -0.08y$, so $y = 500e^{-0.08t}$. After 5 years: $500e^{-0.4} \approx 335.2$ thousand dollars per year.

## 13.7.4 Growth with a limit

Many things cannot grow forever. A market has only so many customers, and a new worker can learn only so much. Often the rate is proportional to what is *still missing*: $M - y$.

```{admonition} Rule 13.7.4 (Limited growth)
The solution of $\dfrac{dy}{dt} = k(M - y)$ with $y(0) = y_0$ is $y = M - (M - y_0)e^{-kt}$.
```

*Why:* separate to get $\displaystyle \frac{1}{M - y}\,dy = k\,dt$. The substitution $u = M - y$ gives $-\ln(M - y) = kt + C$, so $M - y = e^{-C}e^{-kt}$. At $t = 0$ this is $M - y_0$.

**Example 13.7.6 (News on campus).** A university has 8,000 students. A video ad reaches them so that the rate is proportional to the number of students who have not seen it yet. At the start, nobody has seen it. After 2 days, 3,000 students have. (The numbers are made up.) When have 6,000 students seen it?

![A curve that starts at 0, rises fast at first and then gets closer and closer to the dashed line at 8000. The points for 3000 and 6000 students are marked](figures/fig_13_17_limited.png)

*Figure 13.17. Growth with a limit. At first many students have not seen the ad, so the number grows fast.*

*Solution.* $M = 8000$ and $y_0 = 0$, so $y = 8000(1 - e^{-kt})$.

Find $k$ from $y(2) = 3000$: $\displaystyle e^{-2k} = \frac58$, so $\displaystyle k = \frac{\ln 1.6}{2} \approx 0.235$.

Then $8000(1 - e^{-kt}) = 6000$ gives $\displaystyle e^{-kt} = \frac14$, so $\displaystyle t = \frac{\ln 4}{k} \approx 5.9$ days.

**Quick Check 2.** How many students have not seen the ad after a very long time?

```{admonition} Answer to Quick Check 2
:class: dropdown
In this model, almost none: $e^{-kt}$ goes to 0, so $y$ goes to 8,000.
```

## 13.7.5 Loans and savings

Let $B$ be the balance of a loan in dollars. The bank adds interest at the rate $r$, and you pay $p$ dollars per year. If both happen all the time, then

$$\frac{dB}{dt} = rB - p.$$

```{admonition} Rule 13.7.5 (Loan with steady payments)
The solution of $\dfrac{dB}{dt} = rB - p$ with $B(0) = B_0$ is $B = \dfrac{p}{r} - \left(\dfrac{p}{r} - B_0\right)e^{rt}$.
```

*Check:* $\displaystyle \frac{dB}{dt} = -r\left(\frac{p}{r} - B_0\right)e^{rt}$, and $rB - p$ is the same.

**Example 13.7.7 (A car loan).** You borrow \$24,000 for a car at 6% per year, and pay \$5,400 per year. (The numbers are made up.) When is the loan paid? How much interest do you pay?

*Solution.* $\displaystyle \frac{p}{r} = \frac{5400}{0.06} = 90{,}000$, so $B = 90{,}000 - 66{,}000e^{0.06t}$.

$$B = 0 \quad\Rightarrow\quad e^{0.06t} = \frac{90}{66} \quad\Rightarrow\quad t = \frac{\ln(90/66)}{0.06} \approx 5.17 \text{ years}$$

You pay $5400 \cdot 5.17 \approx 27{,}900$ dollars. About \$3,900 of this is interest.

**What if you pay less?** The first year's interest is about $0.06 \cdot 24{,}000 = 1440$ dollars. If you pay exactly \$1,440 per year, then $\displaystyle \frac{dB}{dt} = 0$, and the balance never changes. If you pay less, the loan *grows*.

For savings, you add money instead: $\displaystyle \frac{dB}{dt} = rB + p$. Use the same rule with $-p$ in place of $p$.

## 13.7.6 Step-by-step calculations

**Step-by-step 1 (Separate).** Solve $\displaystyle \frac{dy}{dx} = 3x^2y$ with $y(0) = 4$.

| Step | Work |
|---|---|
| 1. Separate. | $\dfrac1y\,dy = 3x^2\,dx$ |
| 2. Integrate. | $\ln y = x^3 + C$ |
| 3. Initial condition. | $\ln 4 = 0 + C$ |
| 4. Solve for $y$. | $y = e^{x^3 + \ln 4}$ |
| **Result** | $y = 4e^{x^3}$ |

**Step-by-step 2 (With a root).** Solve $\displaystyle \frac{dy}{dx} = \frac{2x + 1}{y}$ with $y(0) = 3$.

| Step | Work |
|---|---|
| 1. Separate. | $y\,dy = (2x + 1)\,dx$ |
| 2. Integrate. | $\dfrac{y^2}{2} = x^2 + x + C$ |
| 3. Initial condition. | $\dfrac92 = C$ |
| 4. Solve for $y$. | $y^2 = 2x^2 + 2x + 9$. Because $y(0) = 3$ is positive, take the positive root |
| **Result** | $y = \sqrt{2x^2 + 2x + 9}$ |

**Step-by-step 3 (Cooling).** A cup of coffee has 180°F in a room with 70°F. After 10 minutes, it has 150°F. It cools at a rate proportional to the difference to the room. (The numbers are made up.) How warm is it after 20 minutes?

| Step | Work |
|---|---|
| 1. Equation. | $\dfrac{dy}{dt} = k(70 - y)$, so $M = 70$ and $y_0 = 180$ |
| 2. Solution. | $y = 70 - (70 - 180)e^{-kt} = 70 + 110e^{-kt}$ |
| 3. Find $e^{-10k}$. | $150 = 70 + 110e^{-10k}$, so $e^{-10k} = \dfrac{8}{11}$ |
| 4. After 20 minutes. | $e^{-20k} = \left(\dfrac{8}{11}\right)^2$ |
| **Result** | $y = 70 + 110\left(\dfrac{8}{11}\right)^2 \approx 128.2$°F |

### Find a time with the TI-84

Check Example 13.7.6.

1. Press <kbd>y=</kbd>. Enter `Y₁=8000(1-e^(-ln(1.6)X/2))` and `Y₂=6000`.
2. Press <kbd>window</kbd>. Use $X$ from 0 to 15 and $Y$ from 0 to 9000. Press <kbd>graph</kbd>.
3. Press <kbd>2nd</kbd> <kbd>trace</kbd> <kbd>5</kbd> (`intersect`), and then <kbd>enter</kbd> three times. The calculator shows $X \approx 5.899$.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| An empty screen | The window ends at $Y = 10$ | Set `Ymax` to 9000 |
| A straight line at 0 | A minus sign is missing in the exponent | Use the key <kbd>(−)</kbd> |
| `ERROR: NO SIGN CHNG` | The curves do not meet in the window | Make `Xmax` larger |
```

## 13.7.7 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_13.7_Python.ipynb <notebooks/Section_13.7_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (Solve a differential equation).** `dsolve` finds the function. `checkodesol` puts it into the equation.

```python
from sympy import symbols, Function, Eq, dsolve, checkodesol

x = symbols("x")
y = Function("y")
equation = Eq(y(x).diff(x), 2*x*y(x))    # CHANGE the right side

general = dsolve(equation, y(x))
particular = dsolve(equation, y(x), ics={y(0): 3})   # CHANGE the initial condition
print("general solution:   ", general.lhs, "=", general.rhs)
print("particular solution:", particular.lhs, "=", particular.rhs)
print("check:", checkodesol(equation, particular)[0])
```

*Result:*

```text
general solution:    y(x) = C1*exp(x**2)
particular solution: y(x) = 3*exp(x**2)
check: True
```

*Read it:* `C1` is Python's name for the constant $C$. The result is the one from Example 13.7.4.

**Python Example 2 (Growth with a limit).** This block finds $k$ from one known value, and then the time you want.

```python
import math

M, y0 = 8000, 0                          # CHANGE the limit and the start
t1, y1 = 2, 3000                         # CHANGE the known value
goal = 6000                              # CHANGE the goal

k = -math.log((M - y1)/(M - y0))/t1
time = -math.log((M - goal)/(M - y0))/k
print(f"k = {k:.4f}")
print(f"{goal} is reached after {time:.1f} days")
for t in [1, 5, 10, 20]:
    print(f"day {t}: {M - (M - y0)*math.exp(-k*t):.0f}")
```

*Result:*

```text
k = 0.2350
6000 is reached after 5.9 days
day 1: 1675
day 5: 5529
day 10: 7237
day 20: 7927
```

*Read it:* from day 10 to day 20, the number hardly grows. Almost everybody has already seen the ad.

**Python Example 3 (Four payments for the same loan).** The block draws the balance of the car loan of Example 13.7.7 for different payments.

```python
import numpy as np
import matplotlib.pyplot as plt

B0, r = 24000, 0.06                      # CHANGE the loan and the interest rate
payments = [1000, 1440, 3000, 5400]      # CHANGE the payments per year

t = np.linspace(0, 10, 300)
for p in payments:
    B = p/r - (p/r - B0)*np.exp(r*t)
    if p > r*B0:
        print(f"{p} per year: paid after {np.log(p/(p - r*B0))/r:.1f} years")
    else:
        print(f"{p} per year: never paid, balance after 10 years {B[-1]:.0f}")
    plt.plot(t, np.where(B > 0, B, np.nan), label=f"{p} dollars per year")
plt.ylim(0, 32000)
plt.xlabel("years")
plt.ylabel("balance (dollars)")
plt.legend()
plt.show()
```

*Result:*

```text
1000 per year: never paid, balance after 10 years 30029
1440 per year: never paid, balance after 10 years 24000
3000 per year: paid after 10.9 years
5400 per year: paid after 5.2 years
```

![Python graph with four balances that start at 24000 dollars. One rises, one stays the same, and two fall](figures/python/py_13_7_3.png)

*Read it:* a payment of \$1,440 covers only the interest. Every dollar above it makes the loan smaller.

**Try it.** In Python Example 3, change the interest rate to `0.09`. What happens to the payment of \$5,400?

```{admonition} Answer to Try it
:class: dropdown
Now the loan is paid after about 5.7 years, not 5.2. The interest alone is \$2,160 per year at the start, so the payments of \$1,000 and \$1,440 are too small, and the balance grows.
```

## 13.7.8 Explore real data: mortgages

A loan for a house is called a *mortgage*. The table shows the average interest rate for a new 30-year mortgage in the United States.

| Year | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|---|---|---|
| Rate (percent) | 3.94 | 3.11 | 2.96 | 5.34 | 6.81 | 6.72 | 6.60 |

**Example 13.7.8 (Two families).** Each family borrows \$300,000, and wants to pay it back in exactly 30 years. How much must it pay per year, with the rate of 2021 and with the rate of 2023?

*Solution.* Set $B(30) = 0$ in Rule 13.7.5 and solve for $p$:

$$\frac{p}{r} = \left(\frac{p}{r} - B_0\right)e^{30r} \quad\Rightarrow\quad p = \frac{rB_0}{1 - e^{-30r}}$$

2021: $p = \dfrac{0.0296(300{,}000)}{1 - e^{-0.888}} \approx 15{,}089$ dollars per year.

2023: $p = \dfrac{0.0681(300{,}000)}{1 - e^{-2.043}} \approx 23{,}473$ dollars per year.

The second family pays about \$8,384 more every year. Over 30 years, it pays about \$704,000 for a loan of \$300,000.

**What the model does and does not say.** The model says that you pay a little at every moment. Real families pay once per month. The usual formula for monthly payments gives almost the same: about \$15,100 and \$23,490 per year. The numbers are for the *average* rate. Your own rate depends on your credit, your down payment and the bank. Taxes and insurance are not included.

**Python Example 4 (The same loan in seven years).** The block computes the yearly payment for each rate, with the differential equation and with the monthly formula.

```python
import numpy as np
import matplotlib.pyplot as plt

# Average rate of 30-year fixed mortgages in the U.S., percent (MORTGAGE30US, Freddie Mac, FRED)
year = np.arange(2019, 2026)
rate = np.array([3.94, 3.11, 2.96, 5.34, 6.81, 6.72, 6.60])
B0, T = 300000, 30                       # CHANGE the loan and the number of years

r = rate/100
model = r*B0/(1 - np.exp(-r*T))          # from the differential equation
i = r/12
monthly = 12*i*B0/(1 - (1 + i)**(-12*T)) # usual formula with 12 payments per year
for y, a, b in zip(year, model, monthly):
    print(f"{y}: model {a:.0f}, monthly formula {b:.0f} dollars per year")

plt.bar(year, model, color="steelblue")
plt.ylabel("payment (dollars per year)")
plt.title(f"Loan of {B0} dollars for {T} years")
plt.show()
```

*Result:*

```text
2019: model 17048, monthly formula 17063 dollars per year
2020: model 15380, monthly formula 15392 dollars per year
2021: model 15089, monthly formula 15100 dollars per year
2022: model 20062, monthly formula 20080 dollars per year
2023: model 23473, monthly formula 23493 dollars per year
2024: model 23258, monthly formula 23278 dollars per year
2025: model 22972, monthly formula 22992 dollars per year
```

![Python graph with seven bars. The payments are lowest in 2021 and much higher from 2023 on](figures/python/py_13_7_4.png)

*Read it:* the two methods differ by less than \$30 per year. The simple differential equation is a very good model here.

*Data source:* Freddie Mac, through FRED, Federal Reserve Bank of St. Louis, [30-Year Fixed Rate Mortgage Average in the United States (MORTGAGE30US)](https://fred.stlouisfed.org/series/MORTGAGE30US), accessed December 29, 2026. Each number is the average of the weeks of the year, rounded.

## 13.7.9 Exercises

### Quick Check

1. Which one is a differential equation? (a) $y = 3x$ (b) $\displaystyle \frac{dy}{dx} = 3y$
2. What do you need to find the constant $C$?
3. Is $y = e^{3x}$ a solution of $\displaystyle \frac{dy}{dx} = 3y$?

### Basic Practice

Solve the differential equation with the initial condition.

4. $\displaystyle \frac{dy}{dx} = 4x - 3$, $y(0) = 2$
5. $\displaystyle \frac{dy}{dx} = e^{2x}$, $y(0) = 1$
6. $\displaystyle \frac{dy}{dx} = 5y$, $y(0) = 2$
7. $\displaystyle \frac{dy}{dx} = \frac{x}{y}$, $y(0) = 4$
8. $\displaystyle \frac{dy}{dx} = xy^2$, $y(0) = 1$
9. $\displaystyle \frac{dy}{dx} = \frac{y}{x}$ for $x > 0$, $y(1) = 3$
10. $\displaystyle \frac{dy}{dx} = 2(10 - y)$, $y(0) = 4$
11. Find the general solution of $\displaystyle \frac{dy}{dx} = e^{-y}$.

### Applications

*The situations and numbers in Exercises 12 to 15 are made up.*

12. **A town.** A town with 50,000 people grows at a rate of 2% of its population per year. Write the differential equation and its solution. When has the population doubled?
13. **Learning.** A new worker makes 10 parts per day. The most that anyone can make is 40. The number $y$ grows at the rate $0.1(40 - y)$ per day. How many parts does the worker make after 10 days?
14. **Savings.** You have \$10,000 at 5% interest, and add \$2,000 per year. Find the balance after 10 years.
15. **A loan.** You borrow \$12,000 at 8% and pay \$2,000 per year. When is the loan paid?

### Conceptual Understanding

16. In $\displaystyle \frac{dy}{dt} = k(M - y)$, why does the growth get slower and slower?
17. A student solves $\displaystyle \frac{dy}{dx} = y$ like this: "$\ln y = x$, so $y = e^x + C$." Put this into the equation. What do you find?
18. What happens to a loan if the payments are smaller than the interest? Use $\displaystyle \frac{dB}{dt} = rB - p$.

### Explore with tables and graphs

19. **Table.** You can also follow a differential equation in small steps: new value = old value + rate · step. Do this for $\displaystyle \frac{dy}{dt} = 0.5y$ with $y(0) = 100$ and steps of 1. Compare with the exact solution $100e^{0.5t}$.

    | $t$ | 0 | 1 | 2 |
    |---|---|---|---|
    | Steps | 100 | ? | ? |
    | Exact | 100 | 164.9 | 271.8 |

20. **Graph.** The graph shows a solution of $\displaystyle \frac{dy}{dt} = k(M - y)$. Read $M$ and $y_0$ from the graph. Use the marked point to find $k$.

    ![A curve that starts at 10 and gets closer to the dashed line at 50. The point (3.5, 30) is marked](figures/fig_13_18_read.png)

    *Figure 13.18. Growth with a limit, for Exercise 20.*

21. **Real data.** Use the rate of 2020 to find the yearly payment for a loan of \$300,000 over 30 years. How much is this per month?

### Challenge

22. Show that $y = \dfrac{100}{1 + 9e^{-0.5t}}$ solves $\displaystyle \frac{dy}{dt} = 0.005y(100 - y)$. What is $y(0)$? What happens for large $t$?
23. You want to pay back \$200,000 at 5% in exactly 15 years. How much must you pay per year? How much interest do you pay in total?

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** (b). It contains an unknown function and its derivative.

**2.** An initial condition: one point of the solution.

**3.** Yes: $\displaystyle \frac{dy}{dx} = 3e^{3x} = 3y$.
```

```{admonition} Solutions to Basic Practice (4 to 11)
:class: dropdown
**4.** $y = 2x^2 - 3x + 2$

**5.** $\displaystyle y = \frac12e^{2x} + C$ and $\displaystyle 1 = \frac12 + C$: $\displaystyle y = \frac12e^{2x} + \frac12$

**6.** $y = 2e^{5x}$

**7.** $\displaystyle \frac{y^2}{2} = \frac{x^2}{2} + 8$: $y = \sqrt{x^2 + 16}$

**8.** $\displaystyle -\frac1y = \frac{x^2}{2} - 1$: $y = \dfrac{2}{2 - x^2}$

**9.** $\ln y = \ln x + \ln 3$: $y = 3x$

**10.** $M = 10$, $k = 2$: $y = 10 - 6e^{-2x}$

**11.** $e^y\,dy = dx$, so $e^y = x + C$ and $y = \ln(x + C)$
```

```{admonition} Solutions to Applications (12 to 15)
:class: dropdown
**12.** $\displaystyle \frac{dy}{dt} = 0.02y$, so $y = 50{,}000e^{0.02t}$. It has doubled when $e^{0.02t} = 2$, so $\displaystyle t = \frac{\ln 2}{0.02} \approx 34.7$ years.

**13.** $y = 40 - 30e^{-0.1t}$. After 10 days: $40 - 30e^{-1} \approx 29.0$ parts per day.

**14.** $\displaystyle \frac{dB}{dt} = 0.05B + 2000$, so $B = -40{,}000 + 50{,}000e^{0.05t}$. After 10 years: $-40{,}000 + 50{,}000e^{0.5} \approx 42{,}436$ dollars.

**15.** $\displaystyle \frac{p}{r} = 25{,}000$, so $B = 25{,}000 - 13{,}000e^{0.08t}$. $B = 0$ for $\displaystyle t = \frac{\ln(25/13)}{0.08} \approx 8.17$ years.
```

```{admonition} Solutions to Conceptual Understanding (16 to 18)
:class: dropdown
**16.** The closer $y$ is to $M$, the smaller is $M - y$. The rate is proportional to this difference, so it goes to 0.

**17.** The left side is $\displaystyle \frac{dy}{dx} = e^x$, but the right side is $y = e^x + C$. They are equal only for $C = 0$. The constant belongs to the integration: $\ln y = x + C$, so $y = e^C e^x$.

**18.** If $p < rB$, then $\displaystyle \frac{dB}{dt}$ is positive. The loan grows, although you pay every month.
```

```{admonition} Solutions to Explore with tables and graphs (19 to 21)
:class: dropdown
**19.** $100 + 0.5(100) = 150$, and $150 + 0.5(150) = 225$. The steps are too low, because the rate grows during each step. Smaller steps give a better result.

**20.** $M = 50$ and $y_0 = 10$, so $y = 50 - 40e^{-kt}$. From $30 = 50 - 40e^{-3.5k}$ you get $\displaystyle e^{-3.5k} = \frac12$, so $\displaystyle k = \frac{\ln 2}{3.5} \approx 0.198$.

**21.** $p = \dfrac{0.0311(300{,}000)}{1 - e^{-0.933}} \approx 15{,}380$ dollars per year, or about \$1,282 per month.
```

```{admonition} Solutions to Challenge (22 and 23)
:class: dropdown
**22.** Let $E = 9e^{-0.5t}$. Then $\displaystyle \frac{dy}{dt} = \frac{50E}{(1 + E)^2}$. Also $\displaystyle 100 - y = \frac{100E}{1 + E}$, so $\displaystyle 0.005y(100 - y) = 0.005 \cdot \frac{100}{1 + E}\cdot\frac{100E}{1 + E} = \frac{50E}{(1 + E)^2}$. They are equal. $y(0) = 10$. For large $t$, $E$ goes to 0, and $y$ goes to 100. This is called *logistic growth*.

**23.** $p = \dfrac{0.05(200{,}000)}{1 - e^{-0.75}} \approx 18{,}953$ dollars per year. In 15 years this is about \$284,300, so about \$84,300 is interest.
```

## 13.7.10 Summary

A **differential equation** is an equation for an unknown function and its rate. Its general solution has a constant $C$, and an **initial condition** fixes $C$. If the right side is a product or a quotient, **separate the variables** and integrate both sides. If the rate is proportional to the amount, the solution is $y_0e^{kt}$. If it is proportional to what is still missing, the solution is $M - (M - y_0)e^{-kt}$. For a loan with steady payments, $\displaystyle \frac{dB}{dt} = rB - p$. Always check your solution in the equation.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for a family that wants to buy a house: *Why does a higher interest rate change the payment so much?* Use the words **balance**, **interest** and **rate of change**.
```

**Looking back.** Many laws in business and science do not tell you the function. They tell you how it *changes*. With an antiderivative and one known point, you get the function back.

*Parallel reading:* E-text, Section 13.7 (Differential Equations).
