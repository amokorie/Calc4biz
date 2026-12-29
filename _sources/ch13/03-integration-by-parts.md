# 13.3 Integration by Parts

```{note}
**Extra section.** This section is not part of a module, and it is not on the Practices, the Tests or the Final. Read it if you want to know more, or if another course needs it. Sections 13.3.4 and 13.3.5 use definite integrals, so read Sections 13.4 and 13.5 first.
```

In March 2020, the COVID-19 pandemic closed many businesses in the United States. In one week, almost 3 million people asked for unemployment benefits. The next week it was almost 6 million. Then the weekly number slowly went down again.

A curve that jumps up fast and comes down slowly often looks like $t\,e^{-kt}$. To find the *total* number of claims, you need the integral of this function. It is a product, and substitution does not work. In this section you will learn a method for products: **integration by parts**.

<!-- photo -->
```{figure} figures/photos/closed.jpg
:alt: A white sign with the word CLOSED on the door of a store

A store that is closed because of the COVID-19 rules. Photo: [Ivan Radic](https://commons.wikimedia.org/wiki/File:Close-up_of_%22closed%22_sign_on_a_store_door._Store_closed_due_to_COVID-19_restrictions_%2851010589167%29.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
```
<!-- /photo -->

**Contents**

- 13.3.1 The product rule backwards
- 13.3.2 How to choose $u$ and $dv$
- 13.3.3 Two times
- 13.3.4 Definite integrals
- 13.3.5 Applications
- 13.3.6 Step-by-step calculations
- 13.3.7 Use Python
- 13.3.8 Explore real data: the spring of 2020
- 13.3.9 Exercises
- 13.3.10 Summary

```{admonition} Objectives for this section
**You will understand:**

- how integration by parts undoes the product rule;
- when to use it, and when substitution is better.

**You will be able to:**

- choose $u$ and $dv$;
- integrate products such as $xe^x$ and $x^2\ln x$;
- find totals and present values with integration by parts.
```

## 13.3.1 The product rule backwards

The product rule says $(uv)' = u\,v' + v\,u'$. Integrate both sides, and solve for one of the integrals:

$$uv = \int u\,v'\,dx + \int v\,u'\,dx \quad\Rightarrow\quad \int u\,v'\,dx = uv - \int v\,u'\,dx$$

With $du = u'\,dx$ and $dv = v'\,dx$, it is shorter:

```{admonition} Rule 13.3.1 (Integration by parts)

$$\int u\,dv = uv - \int v\,du$$
```

You trade one integral for another one. It helps if the new integral is *easier*.

**Example 13.3.1.** Find $\displaystyle\int x e^x\,dx$.

*Solution.* Split the integrand into two parts:

| | |
|---|---|
| $u = x$ | $dv = e^x\,dx$ |
| $du = dx$ | $v = e^x$ |

$$\int x e^x\,dx = x e^x - \int e^x\,dx = x e^x - e^x + C$$

*Check:* the derivative of $xe^x - e^x$ is $(e^x + xe^x) - e^x = xe^x$. Correct.

```{admonition} Common Mistakes
:class: warning
**Integrating both factors.** $\displaystyle \int xe^x\,dx$ is *not* $\displaystyle \frac{x^2}{2}\,e^x$. Differentiate it, and you see that it is wrong.

**Losing the minus sign.** The new integral is subtracted. If $v$ is negative, you get two minus signs.

**Forgetting $dx$.** $u$ and $dv$ together must be the whole integrand, with $dx$.
```

## 13.3.2 How to choose $u$ and $dv$

Two questions help:

- Does $u$ get *simpler* when you differentiate it?
- Can you *integrate* $dv$?

```{admonition} Rule 13.3.2 (A good choice)
Take $u$ from the first line that fits:

1. a logarithm, such as $\ln x$;
2. a power of $x$, such as $x$ or $x^2$.

The rest is $dv$. An exponential such as $e^{3x}$ belongs to $dv$.
```

**Example 13.3.2 (With a logarithm).** Find $\displaystyle\int x^2\ln x\,dx$.

*Solution.* There is a logarithm, so $u = \ln x$ and $dv = x^2\,dx$. Then $\displaystyle du = \frac1x\,dx$ and $\displaystyle v = \frac{x^3}{3}$.

$$\int x^2\ln x\,dx = \frac{x^3}{3}\ln x - \int \frac{x^3}{3}\cdot\frac1x\,dx = \frac{x^3}{3}\ln x - \int\frac{x^2}{3}\,dx = \frac{x^3}{3}\ln x - \frac{x^3}{9} + C$$

**Example 13.3.3 (Only a logarithm).** Find $\displaystyle\int \ln x\,dx$.

*Solution.* It does not look like a product, but it is $\ln x \cdot 1$. Take $u = \ln x$ and $dv = dx$. Then $\displaystyle du = \frac1x\,dx$ and $v = x$.

$$\int\ln x\,dx = x\ln x - \int x\cdot\frac1x\,dx = x\ln x - x + C$$

**Substitution or parts?** First look for an inside function whose derivative is also there. Then use substitution (Section 13.2). If there is none, try parts.

| Integral | Method | Why |
|---|---|---|
| $\displaystyle \int xe^{x^2}\,dx$ | Substitution, $u = x^2$ | $x$ is the derivative of $x^2$, up to a number |
| $\displaystyle \int xe^{2x}\,dx$ | Parts, $u = x$ | $x$ is not the derivative of $2x$ |
| $\displaystyle \int \frac{\ln x}{x}\,dx$ | Substitution, $u = \ln x$ | $\displaystyle \frac1x$ is the derivative of $\ln x$ |
| $\displaystyle \int x\ln x\,dx$ | Parts, $u = \ln x$ | $x$ is not the derivative of $\ln x$ |

**Quick Check 1.** Which method fits? What is $u$? (a) $\displaystyle \int x^2e^{x^3}\,dx$ (b) $\displaystyle \int xe^{-x}\,dx$

```{admonition} Answer to Quick Check 1
:class: dropdown
(a) Substitution with $u = x^3$. (b) Parts with $u = x$ and $dv = e^{-x}\,dx$.
```

## 13.3.3 Two times

Sometimes the new integral is easier, but still a product. Then use the rule again.

**Example 13.3.4.** Find $\displaystyle\int x^2e^x\,dx$.

*Solution.* First $u = x^2$ and $dv = e^x\,dx$, so $du = 2x\,dx$ and $v = e^x$:

$$\int x^2e^x\,dx = x^2e^x - 2\int xe^x\,dx$$

The new integral is Example 13.3.1. So

$$\int x^2e^x\,dx = x^2e^x - 2(xe^x - e^x) + C = (x^2 - 2x + 2)\,e^x + C.$$

Each time, the power of $x$ goes down by one.

## 13.3.4 Definite integrals

First find an antiderivative. Then use the limits.

**Example 13.3.5.** Find $\displaystyle\int_1^e \ln x\,dx$.

![The graph of ln x from x = 1 to x = e, with the area under it shaded](figures/fig_13_15_log.png)

*Figure 13.15. The area under $y = \ln x$ from 1 to $e$ is exactly 1.*

*Solution.*

$$\int_1^e\ln x\,dx = \Big[x\ln x - x\Big]_1^e = (e - e) - (0 - 1) = 1$$

**Quick Check 2.** Find $\displaystyle\int_0^1 xe^x\,dx$.

```{admonition} Answer to Quick Check 2
:class: dropdown
$\Big[xe^x - e^x\Big]_0^1 = (e - e) - (0 - 1) = 1$
```

## 13.3.5 Applications

*The numbers in this part are made up.*

**Example 13.3.6 (A new product).** After $t$ months, a new game sells at the rate $S(t) = 12te^{-0.5t}$ thousand copies per month. How many copies are sold in the first 6 months?

*Solution.* Take $u = 12t$ and $dv = e^{-0.5t}\,dt$. Then $du = 12\,dt$ and $v = -2e^{-0.5t}$.

$$\int 12te^{-0.5t}\,dt = -24te^{-0.5t} + \int 24e^{-0.5t}\,dt = -24te^{-0.5t} - 48e^{-0.5t} + C$$

$$\int_0^6 12te^{-0.5t}\,dt = \Big[-(24t + 48)e^{-0.5t}\Big]_0^6 = -192e^{-3} + 48 \approx 38.4$$

The company sells about 38,400 copies.

**Example 13.3.7 (Present value).** A shop will earn money at the rate $20 + 5t$ thousand dollars per year for the next 10 years. Money earns 5% interest per year, compounded continuously. What is this income worth today?

*Solution.* A dollar that comes after $t$ years is worth $e^{-0.05t}$ dollars today. So the **present value** is $\displaystyle\int_0^{10}(20 + 5t)e^{-0.05t}\,dt$.

Take $u = 20 + 5t$ and $dv = e^{-0.05t}\,dt$. Then $du = 5\,dt$ and $v = -20e^{-0.05t}$.

$$\int(20 + 5t)e^{-0.05t}\,dt = -20(20 + 5t)e^{-0.05t} - 2000e^{-0.05t} + C$$

$$\int_0^{10}(20 + 5t)e^{-0.05t}\,dt = -3400e^{-0.5} + 2400 \approx 337.8$$

The income is worth about \$337,800 today. Without interest, the total is $\displaystyle \int_0^{10}(20 + 5t)\,dt = 450$ thousand dollars. Money that comes later is worth less today.

## 13.3.6 Step-by-step calculations

**Step-by-step 1 (Exponential).** Find $\displaystyle\int xe^{4x}\,dx$.

| Step | Work |
|---|---|
| 1. Choose. | $u = x$, $dv = e^{4x}\,dx$ |
| 2. Find $du$ and $v$. | $du = dx$, $\displaystyle v = \frac14e^{4x}$ |
| 3. Use the rule. | $\displaystyle \dfrac{x}{4}e^{4x} - \displaystyle\int\dfrac14e^{4x}\,dx$ |
| 4. Integrate. | $\dfrac{x}{4}e^{4x} - \dfrac{1}{16}e^{4x} + C$ |
| **Check** | $\dfrac14e^{4x} + xe^{4x} - \dfrac14e^{4x} = xe^{4x}$ |

**Step-by-step 2 (Logarithm).** Find $\displaystyle\int\sqrt{x}\,\ln x\,dx$.

| Step | Work |
|---|---|
| 1. Choose. | $u = \ln x$, $dv = x^{1/2}\,dx$ |
| 2. Find $du$ and $v$. | $du = \dfrac1x\,dx$, $v = \dfrac23x^{3/2}$ |
| 3. Use the rule. | $\displaystyle \dfrac23x^{3/2}\ln x - \displaystyle\int\dfrac23x^{1/2}\,dx$ |
| 4. Integrate. | $\dfrac23x^{3/2}\ln x - \dfrac49x^{3/2} + C$ |
| **Check** | $x^{1/2}\ln x + \dfrac23x^{1/2} - \dfrac23x^{1/2} = \sqrt{x}\,\ln x$ |

**Step-by-step 3 (Definite integral).** Find $\displaystyle\int_0^2xe^{-x}\,dx$.

| Step | Work |
|---|---|
| 1. Choose. | $u = x$, $dv = e^{-x}\,dx$ |
| 2. Find $du$ and $v$. | $du = dx$, $v = -e^{-x}$ |
| 3. Use the rule. | $\displaystyle -xe^{-x} + \displaystyle\int e^{-x}\,dx = -xe^{-x} - e^{-x}$ |
| 4. Limits. | $\big(-2e^{-2} - e^{-2}\big) - (0 - 1)$ |
| **Result** | $1 - 3e^{-2} \approx 0.594$ |

### Check a definite integral with the TI-84

1. Press <kbd>math</kbd> <kbd>9</kbd> and fill in `fnInt(Xe^(-X),X,0,2)`.
2. Press <kbd>enter</kbd>. The result is `.5939941503`.
3. Compare with your answer: enter `1-3e^(-2)`. It is the same number.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| A different number | A lost minus sign in your work | Differentiate your answer |
| `ERROR: DOMAIN` | $\ln$ of 0 at the left limit | Start at a positive number |
| `ERROR: SYNTAX` | The subtraction key was used for a negative number | Use the key <kbd>(−)</kbd> |
```

## 13.3.7 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_13.3_Python.ipynb <notebooks/Section_13.3_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (Every part of the rule).** You choose $u$ and $dv$. Python finds the other parts and the answer.

```python
from sympy import symbols, diff, integrate, exp, log, simplify

x = symbols("x", positive=True)
u = x                                    # CHANGE u
dv = exp(4*x)                            # CHANGE dv (without dx)

du = diff(u, x)
v = integrate(dv, x)
answer = u*v - integrate(v*du, x)
print("du =", du, "   v =", v)
print("new integral of:", simplify(v*du))
print("answer:", answer, "+ C")
print("check:", simplify(diff(answer, x) - u*dv) == 0)
```

*Result:*

```text
du = 1    v = exp(4*x)/4
new integral of: exp(4*x)/4
answer: x*exp(4*x)/4 - exp(4*x)/16 + C
check: True
```

*Read it:* look at the line "new integral". If it is more difficult than the old one, choose the other way around.

**Python Example 2 (Present value).** This block compares the income with and without interest.

```python
from sympy import symbols, integrate, exp, Rational

t = symbols("t", positive=True)
income = 20 + 5*t                        # CHANGE the income (thousand dollars per year)
r = Rational(5, 100)                     # CHANGE the interest rate
years = 10                               # CHANGE the number of years

total = integrate(income, (t, 0, years))
today = integrate(income*exp(-r*t), (t, 0, years))
print(f"total income:  {float(total):.1f} thousand dollars")
print(f"present value: {float(today):.1f} thousand dollars")
```

*Result:*

```text
total income:  450.0 thousand dollars
present value: 337.8 thousand dollars
```

*Read it:* this agrees with Example 13.3.7.

**Python Example 3 (Draw the sales of a new product).** The shaded area is the number of copies sold.

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.integrate import quad

def S(t):
    return 12*t*np.exp(-0.5*t)           # CHANGE the sales rate

end = 6                                  # CHANGE the last month
sold = quad(S, 0, end)[0]
print(f"sold in {end} months: {sold:.1f} thousand copies")

t = np.linspace(0, 12, 300)
s = np.linspace(0, end, 200)
plt.plot(t, S(t), color="navy")
plt.fill_between(s, S(s), color="lightsteelblue")
plt.xlabel("months")
plt.ylabel("thousand copies per month")
plt.show()
```

*Result:*

```text
sold in 6 months: 38.4 thousand copies
```

![Python graph of the sales rate. It rises to its top after 2 months and then falls slowly. The area for the first 6 months is shaded](figures/python/py_13_3_3.png)

*Read it:* the sales rate is highest after 2 months. `quad` adds up the area with numbers only, without an antiderivative.

**Try it.** In Python Example 1, take the bad choice: `u = exp(4*x)` and `dv = x`. What does the new integral look like?

```{admonition} Answer to Try it
:class: dropdown
The new integral is $\displaystyle \int 2x^2e^{4x}\,dx$. The power of $x$ went up, so it is more difficult than before. The final answer is still right, because Python can solve this integral too.
```

## 13.3.8 Explore real data: the spring of 2020

The table shows how many people in the United States asked for unemployment benefits for the first time, in millions per week. Week 1 is the week that ended on March 21, 2020.

| Week | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Claims (millions) | 2.91 | 5.95 | 6.14 | 4.87 | 4.20 | 3.45 | 2.80 | 2.34 | 2.18 | 1.92 |

A model for these ten weeks is $C(t) = 6te^{-0.38t}$ million claims per week. Here $t$ is the time in weeks, and $t = 0$ is the start of week 1.

**Example 13.3.8 (All claims).** Use the model to find the total number of claims in the ten weeks.

*Solution.* Take $u = 6t$ and $dv = e^{-0.38t}\,dt$. Then $du = 6\,dt$ and $\displaystyle v = -\frac{1}{0.38}e^{-0.38t}$.

$$\int_0^{10}6te^{-0.38t}\,dt = \left[-\frac{6t}{0.38}e^{-0.38t} - \frac{6}{0.38^2}e^{-0.38t}\right]_0^{10} \approx 37.1$$

The model gives about 37.1 million claims. If you add the numbers of the ten weeks, you get 36.8 million. The model is less than 1% too high.

**What the model does and does not say.** The total fits well, but the third week was higher than the model says. After week 10, the model falls to 0. The real numbers did not: in September 2020, there were still about 0.8 to 0.9 million new claims every week. So do not use the model for later weeks. Also, one claim is not always one person, because some people had to ask more than once.

**Python Example 4 (The model and the total).** The block fits the model. If $C = ate^{-kt}$, then $\displaystyle \ln\frac{C}{t} = \ln a - kt$ is a line.

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.integrate import quad

# First claims for unemployment benefits, millions per week, weeks ending March 21 to May 23, 2020 (ICSA, FRED)
claims = np.array([2.91, 5.95, 6.14, 4.87, 4.20, 3.45, 2.80, 2.34, 2.18, 1.92])
middle = np.arange(10) + 0.5             # the middle of each week

line = np.polyfit(middle, np.log(claims/middle), 1)
print(f"fitted: a = {np.exp(line[1]):.2f}, k = {-line[0]:.3f}")

def C(t):
    return 6*t*np.exp(-0.38*t)           # the rounded model

print(f"total: model {quad(C, 0, 10)[0]:.1f}, data {claims.sum():.1f} million")
print(f"highest rate of the model after {1/0.38:.1f} weeks")

t = np.linspace(0, 10, 200)
plt.bar(middle, claims, width=0.9, color="lightsteelblue", label="data")
plt.plot(t, C(t), color="firebrick", label="model")
plt.xlabel("weeks")
plt.ylabel("million claims per week")
plt.legend()
plt.show()
```

*Result:*

```text
fitted: a = 6.14, k = 0.386
total: model 37.1, data 36.8 million
highest rate of the model after 2.6 weeks
```

![Python graph with ten bars and the model curve. Both rise fast and fall slowly. The bars of weeks 2 and 3 are higher than the curve](figures/python/py_13_3_4.png)

*Read it:* the area under the red curve is close to the area of all the bars together.

*Data source:* U.S. Employment and Training Administration, through FRED, Federal Reserve Bank of St. Louis, [Initial Claims (ICSA)](https://fred.stlouisfed.org/series/ICSA), seasonally adjusted, accessed December 29, 2026. The numbers are rounded. The model is our own.

## 13.3.9 Exercises

### Quick Check

1. Which rule for derivatives does integration by parts undo?
2. What are $u$ and $dv$ for $\displaystyle \int xe^{3x}\,dx$?
3. What are $u$ and $dv$ for $\displaystyle \int\ln x\,dx$?

### Basic Practice

Find the integral.

4. $\displaystyle\int xe^{2x}\,dx$
5. $\displaystyle\int xe^{-x}\,dx$
6. $\displaystyle\int(3x + 1)e^x\,dx$
7. $\displaystyle\int x\ln x\,dx$
8. $\displaystyle\int\ln(5x)\,dx$
9. $\displaystyle\int x^3\ln x\,dx$
10. $\displaystyle\int_0^3xe^x\,dx$
11. $\displaystyle\int_1^2\ln x\,dx$
12. Choose the method, and find the integral: (a) $\displaystyle\int xe^{x^2}\,dx$ (b) $\displaystyle\int xe^{5x}\,dx$ (c) $\displaystyle\int\frac{\ln x}{x}\,dx$

### Applications

*The situations and numbers in Exercises 13 to 15 are made up.*

13. **A song.** After $t$ weeks, a song is played at the rate $10te^{-t}$ million times per week. How often is it played in the first 4 weeks?
14. **Cost.** The marginal cost of $x$ hundred items is $C'(x) = 2 + \ln x$ hundred dollars per hundred items, for $x \ge 1$. Also, $C(1) = 10$. Find $C(x)$ and $C(20)$.
15. **Present value.** An income comes in at the rate $10t$ thousand dollars per year for 5 years. The interest rate is 4%, compounded continuously. Find the present value, and compare it with the total income.

### Conceptual Understanding

16. For $\displaystyle \int xe^x\,dx$, a student takes $u = e^x$ and $dv = x\,dx$. What happens?
17. When you find $v$ from $dv$, you do not write $+\,C$. Why does it not matter? Try $v = e^x + 5$ in Example 13.3.1.
18. A student says that $\displaystyle \int xe^x\,dx = \frac{x^2}{2}e^x + C$. Show without integration that this is wrong.

### Explore with tables and graphs

19. **Table.** The table shows the rate of Exercise 13. Find the left and the right sum with $\Delta t = 1$, and their average. Compare it with the exact answer.

    | $t$ (weeks) | 0 | 1 | 2 | 3 | 4 |
    |---|---|---|---|---|---|
    | Rate (million per week) | 0 | 3.68 | 2.71 | 1.49 | 0.73 |

20. **Graph.** Count the squares to estimate the shaded area under $y = \ln x$. Then find it exactly.

    ![The graph of ln x from x = 1 to x = 4 on a grid of small squares. The area under it is shaded](figures/fig_13_16_squares.png)

    *Figure 13.16. The area under $y = \ln x$ from 1 to 4. Each square has the side 0.5, so its area is 0.25.*

21. **Real data.** Use the model $C(t) = 6te^{-0.38t}$ to find the claims in the first 5 weeks. Compare with the data.

### Challenge

22. Find $\displaystyle\int x^2e^{-x}\,dx$.
23. Find $\displaystyle\int_0^bxe^{-x}\,dx$ for any $b > 0$. Then use a table of values to see what happens when $b$ gets larger and larger.

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** The product rule.

**2.** $u = x$ and $dv = e^{3x}\,dx$

**3.** $u = \ln x$ and $dv = dx$
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** $\dfrac{x}{2}e^{2x} - \dfrac14e^{2x} + C$

**5.** $-xe^{-x} - e^{-x} + C$

**6.** $u = 3x + 1$: $(3x + 1)e^x - 3e^x + C = (3x - 2)e^x + C$

**7.** $\dfrac{x^2}{2}\ln x - \dfrac{x^2}{4} + C$

**8.** $u = \ln(5x)$, $\displaystyle du = \frac1x\,dx$: $x\ln(5x) - x + C$

**9.** $\dfrac{x^4}{4}\ln x - \dfrac{x^4}{16} + C$

**10.** $\Big[xe^x - e^x\Big]_0^3 = 2e^3 + 1 \approx 41.17$

**11.** $\Big[x\ln x - x\Big]_1^2 = 2\ln 2 - 1 \approx 0.386$

**12.** (a) Substitution: $\dfrac12e^{x^2} + C$ (b) Parts: $\dfrac{x}{5}e^{5x} - \dfrac{1}{25}e^{5x} + C$ (c) Substitution: $\dfrac12(\ln x)^2 + C$
```

```{admonition} Solutions to Applications (13 to 15)
:class: dropdown
**13.** $\displaystyle\int_0^410te^{-t}\,dt = \Big[-10(t + 1)e^{-t}\Big]_0^4 = 10 - 50e^{-4} \approx 9.08$ million times.

**14.** $C(x) = 2x + x\ln x - x + K = x + x\ln x + K$. $C(1) = 1 + K = 10$, so $K = 9$. $C(20) = 29 + 20\ln 20 \approx 88.9$ hundred dollars, so about \$8,890.

**15.** $\displaystyle\int_0^510te^{-0.04t}\,dt = \Big[-(250t + 6250)e^{-0.04t}\Big]_0^5 = 6250 - 7500e^{-0.2} \approx 109.5$ thousand dollars. The total income is $\displaystyle \int_0^510t\,dt = 125$ thousand dollars.
```

```{admonition} Solutions to Conceptual Understanding (16 to 18)
:class: dropdown
**16.** Then $\displaystyle v = \frac{x^2}{2}$, and the new integral is $\displaystyle \int\frac{x^2}{2}e^x\,dx$. It is more difficult than the old one.

**17.** $\displaystyle x(e^x + 5) - \int(e^x + 5)\,dx = xe^x + 5x - e^x - 5x + C = xe^x - e^x + C$. The 5 cancels.

**18.** Differentiate: $\displaystyle \left(\frac{x^2}{2}e^x\right)' = xe^x + \frac{x^2}{2}e^x$. This is not $xe^x$.
```

```{admonition} Solutions to Explore with tables and graphs (19 to 21)
:class: dropdown
**19.** Left: $0 + 3.68 + 2.71 + 1.49 = 7.88$. Right: $3.68 + 2.71 + 1.49 + 0.73 = 8.61$. The average is about 8.25 million. The exact answer is 9.08. The curve bends a lot in the first week, so four steps are not enough.

**20.** About 10 squares, so about 2.5. Exactly: $\Big[x\ln x - x\Big]_1^4 = 4\ln 4 - 3 \approx 2.545$.

**21.** $\displaystyle \left[-\left(\frac{6t}{0.38} + \frac{6}{0.38^2}\right)e^{-0.38t}\right]_0^5 \approx 23.5$ million. The data give $2.91 + 5.95 + 6.14 + 4.87 + 4.20 = 24.07$ million. The model is about 2% too low.
```

```{admonition} Solutions to Challenge (22 and 23)
:class: dropdown
**22.** $\displaystyle -x^2e^{-x} + 2\int xe^{-x}\,dx = -x^2e^{-x} - 2xe^{-x} - 2e^{-x} + C = -(x^2 + 2x + 2)e^{-x} + C$

**23.** $\Big[-(x + 1)e^{-x}\Big]_0^b = 1 - (b + 1)e^{-b}$. For $b = 5$, 10 and 20 this is about 0.9596, 0.9995 and 0.99999996. It gets closer and closer to 1. The region never ends on the right side, but its area is never more than 1.
```

## 13.3.10 Summary

**Integration by parts** undoes the product rule: $\displaystyle \int u\,dv = uv - \int v\,du$. Take a logarithm as $u$ if there is one, otherwise a power of $x$. The rest is $dv$. The new integral should be easier than the old one. If it is still a product, use the rule again. First check if substitution works, because it is often shorter. Always check your answer by differentiating it.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for a classmate: *How do you decide between substitution and integration by parts?* Use the words **inside function**, **product** and **easier**.
```

**Looking ahead.** In Section 13.7 you will use antiderivatives to solve equations in which the unknown is a function.

*Parallel reading:* E-text, Section 13.3 (Integration by Parts).
