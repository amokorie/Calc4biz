# 13.2 Integration by Substitution

In 2016, solar panels made 55 terawatt-hours of electricity in the United States. In 2025, they made 389. One terawatt-hour is enough for many thousands of homes for a year.

The amount per year is a *rate*, and it has grown almost like an exponential function. How much solar electricity is that all together? To go from the rate to the total, you need an antiderivative of a function like $e^{0.211t}$. This function has another function inside it. In Section 11.7 you used the chain rule for such functions. In this section you go backwards through the chain rule.

<!-- photo -->
```{figure} figures/photos/solar-farm.jpg
:alt: Long rows of solar panels on a green field under a cloudy sky

A solar farm in England. Photo: [Oscar Taylor](https://commons.wikimedia.org/wiki/File:Solar_panels_at_Cowdown_Solar_Farm_-_geograph.org.uk_-_7426019.jpg), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/).
```
<!-- /photo -->

**Contents**

- 13.2.1 The chain rule backwards
- 13.2.2 The method
- 13.2.3 When a number is missing
- 13.2.4 How to choose $u$
- 13.2.5 Three patterns
- 13.2.6 When $x$ does not go away
- 13.2.7 Applications
- 13.2.8 Step-by-step calculations
- 13.2.9 Use Python
- 13.2.10 Explore real data: solar electricity
- 13.2.11 Exercises
- 13.2.12 Summary

```{admonition} Objectives for this section
**You will understand:**

- how substitution undoes the chain rule;
- which part of an integrand is a good choice for $u$.

**You will be able to:**

- use substitution for powers, exponentials and quotients;
- fix a missing constant;
- check every answer by differentiating;
- use substitution with an initial condition in an application.
```

## 13.2.1 The chain rule backwards

Differentiate $(x^2 + 1)^5$ with the chain rule. The inside function is circled.

$$\frac{d}{dx}\big(\;\enclose{circle}{\;x^2 + 1\;}\;\big)^5 = 5\big(\;\enclose{circle}{\;x^2 + 1\;}\;\big)^4 \cdot 2x$$

So we also know this:

$$\int 5(x^2 + 1)^4 \cdot 2x\,dx = (x^2 + 1)^5 + C.$$

Look at the integrand. It has an inside function, $x^2 + 1$, and it also has the *derivative* of this inside function, $2x$. This is the sign that substitution will work.

## 13.2.2 The method

We give the inside function a short name, $u$. Then $\dfrac{du}{dx}$ is its derivative, and we write $du = \dfrac{du}{dx}\,dx$.

```{admonition} Method 13.2.1 (Substitution)
1. **Choose** $u$, usually the inside function.
2. **Differentiate** it, and write $du = u'\,dx$.
3. **Replace** everything. No $x$ may be left.
4. **Integrate** with respect to $u$.
5. **Go back** to $x$, and check by differentiating.
```

**Example 13.2.1.** Find $\displaystyle\int 2x(x^2 + 1)^4\,dx$.

*Solution.* Let $u = x^2 + 1$. Then $du = 2x\,dx$. Both parts are in the integral:

$$\int \underbrace{(x^2 + 1)^4}_{u^4}\,\underbrace{2x\,dx}_{du} = \int u^4\,du = \frac{u^5}{5} + C = \frac{(x^2 + 1)^5}{5} + C.$$

*Check:* the derivative is $\dfrac{5(x^2 + 1)^4 \cdot 2x}{5} = 2x(x^2 + 1)^4$.

**Example 13.2.2.** Find $\displaystyle\int \frac{6x}{3x^2 + 1}\,dx$.

*Solution.* Let $u = 3x^2 + 1$. Then $du = 6x\,dx$, and this is the whole top.

$$\int \frac{1}{u}\,du = \ln|u| + C = \ln(3x^2 + 1) + C$$

We can leave out the absolute value here, because $3x^2 + 1$ is always positive.

**Quick Check 1.** Find $\displaystyle\int 3x^2 e^{x^3}\,dx$.

```{admonition} Answer to Quick Check 1
:class: dropdown
$u = x^3$ and $du = 3x^2\,dx$. The integral is $\displaystyle \int e^u\,du = e^{x^3} + C$.
```

## 13.2.3 When a number is missing

Often the derivative of $u$ is there, except for a constant factor. A constant is easy to fix: divide both sides of $du = \dots$ by it.

**Example 13.2.3.** Find $\displaystyle\int x^2\sqrt{x^3 + 5}\,dx$.

*Solution.* Let $u = x^3 + 5$. Then $du = 3x^2\,dx$. The integral has only $x^2\,dx$, so write

$$x^2\,dx = \frac13\,du.$$

$$\int \sqrt{u} \cdot \frac13\,du = \frac13 \cdot \frac23 u^{3/2} + C = \frac29(x^3 + 5)^{3/2} + C$$

**Example 13.2.4.** Find $\displaystyle\int x e^{-x^2}\,dx$.

*Solution.* Let $u = -x^2$. Then $du = -2x\,dx$, so $x\,dx = -\dfrac12\,du$.

$$-\frac12\int e^u\,du = -\frac12 e^{-x^2} + C$$

```{admonition} Common Mistakes
:class: warning
**Fixing a missing variable like a missing number.** You can move a constant out of the integral, but never an $x$. In $\displaystyle \int e^{x^2}\,dx$ the factor $x$ is missing, and substitution does not work.

**Mixing $x$ and $u$.** In step 3, *all* of the $x$ must go away before you integrate.

**Forgetting to go back.** The question is in $x$, so the answer must be in $x$.

**Losing $du$.** If you just write $\displaystyle \int \sqrt{u}\,dx$, the factor $\displaystyle \frac13$ gets lost.
```

**Quick Check 2.** If $u = 5x^2 - 3$, what is $x\,dx$ in terms of $du$?

```{admonition} Answer to Quick Check 2
:class: dropdown
$du = 10x\,dx$, so $x\,dx = \dfrac{1}{10}\,du$.
```

<!-- live -->
**Interactive figure for Section 13.2: Check an antiderivative with its derivative.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/13-2.html" title="Interactive figure: Check an antiderivative with its derivative" loading="lazy"></iframe>

<a href="../_static/interactive/13-2.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** Compare the three answers. Which one has the correct derivative? What is wrong with Answer A?

```{admonition} Answer
:class: dropdown
Answer B is correct. The derivative of Answer A is $2x(x^2 + 1)$, which is 2 times too large at every point.
```
<!-- /live -->

## 13.2.4 How to choose $u$

```{admonition} Rule 13.2.2 (Good choices for $u$)
Look for these parts, in this order:

- the inside of a **power** or a **root**;
- the **exponent** of $e$;
- the **bottom** of a quotient;
- $\ln x$, if there is also a factor $\dfrac1x$.

Then ask: is the derivative of $u$ in the integral, except perhaps for a constant?
```

**Example 13.2.5.** Choose $u$: (a) $\displaystyle\int \frac{x}{(x^2 - 4)^3}\,dx$ (b) $\displaystyle\int \frac{(\ln x)^2}{x}\,dx$ (c) $\displaystyle\int \frac{e^x}{e^x + 7}\,dx$

*Solution.*

(a) $u = x^2 - 4$, the inside of the power. $du = 2x\,dx$ fits, except for the 2.

(b) $u = \ln x$. $du = \dfrac1x\,dx$ is there. The result is $\displaystyle \int u^2\,du = \dfrac{(\ln x)^3}{3} + C$.

(c) $u = e^x + 7$, the bottom. $du = e^x\,dx$ is the top. The result is $\ln(e^x + 7) + C$.

If your first choice does not work, try another one. A wrong choice is not a disaster. You just cannot finish step 3.

## 13.2.5 Three patterns

Most integrals in this course are one of these three.

```{admonition} Rule 13.2.3 (Three patterns)
If $u$ is a function of $x$ and $du = u'\,dx$, then

$$\int u^n\,du = \frac{u^{n+1}}{n + 1} + C \;\; (n \neq -1), \qquad \int e^u\,du = e^u + C, \qquad \int \frac1u\,du = \ln|u| + C.$$
```

A useful special case has a linear inside function $u = ax + b$. Then $du = a\,dx$, so you only divide by $a$:

$$\begin{aligned} \int (ax + b)^n\,dx &= \frac{(ax + b)^{n+1}}{a(n + 1)} + C \\[6pt] \int e^{ax+b}\,dx &= \frac{e^{ax+b}}{a} + C \\[6pt] \int \frac{1}{ax + b}\,dx &= \frac{\ln|ax + b|}{a} + C \end{aligned}$$

**Example 13.2.6.** Find: (a) $\displaystyle\int (4x - 1)^5\,dx$ (b) $\displaystyle\int \frac{10}{2x + 3}\,dx$

*Solution.*

(a) $\dfrac{(4x - 1)^6}{4 \cdot 6} + C = \dfrac{(4x - 1)^6}{24} + C$

(b) $10 \cdot \dfrac{\ln|2x + 3|}{2} + C = 5\ln|2x + 3| + C$

## 13.2.6 When $x$ does not go away

Sometimes one $x$ is left after step 3. If the inside is linear, you can solve $u = \dots$ for $x$.

**Example 13.2.7.** Find $\displaystyle\int x\sqrt{x + 1}\,dx$.

*Solution.* Let $u = x + 1$. Then $du = dx$, but the first $x$ is still there. From $u = x + 1$ we get $x = u - 1$:

$$\int (u - 1)\sqrt{u}\,du = \int \left(u^{3/2} - u^{1/2}\right)du = \frac25u^{5/2} - \frac23u^{3/2} + C$$

Go back to $x$: $\dfrac25(x + 1)^{5/2} - \dfrac23(x + 1)^{3/2} + C$.

**Some integrals do not work at all.** For $\displaystyle \int e^{x^2}\,dx$ there is no formula made of the functions that you know. It is not your fault. In Section 13.4 you will see how to work with such functions anyway.

## 13.2.7 Applications

**Example 13.2.8 (A demand function).** If a company sells $x$ thousand headphones, the price changes at the rate

$$p'(x) = \frac{-600x}{(3x^2 + 50)^2} \quad \text{dollars per thousand headphones.}$$

(The numbers are made up. All prices are in dollars.) For very few headphones, $p(0) = 10$. Find $p(x)$ and the price for 5,000 headphones.

*Solution.* Let $u = 3x^2 + 50$. Then $du = 6x\,dx$, so $-600x\,dx = -100\,du$.

$$p = \int \frac{-100}{u^2}\,du = -100 \cdot \frac{u^{-1}}{-1} + C = \frac{100}{u} + C = \frac{100}{3x^2 + 50} + C$$

At $x = 0$: $\dfrac{100}{50} + C = 2 + C = 10$, so $C = 8$. Then

$$p(5) = \frac{100}{125} + 8 = 8.80 \text{ dollars.}$$

**Example 13.2.9 (Downloads).** After $t$ weeks, a new app is downloaded at the rate $D'(t) = \dfrac{120t}{t^2 + 4}$ thousand times per week. (The numbers are made up.) How many downloads are there in the first 6 weeks?

*Solution.* Let $u = t^2 + 4$. Then $du = 2t\,dt$, so $120t\,dt = 60\,du$ and $D(t) = 60\ln(t^2 + 4) + C$.

At the start there are no downloads: $D(0) = 60\ln 4 + C = 0$, so $C = -60\ln 4$. Then

$$D(6) = 60\ln 40 - 60\ln 4 = 60\ln 10 \approx 138.2 \text{ thousand downloads.}$$

**Quick Check 3.** In Example 13.2.9, why is $C$ not 0, although $D(0) = 0$?

```{admonition} Answer to Quick Check 3
:class: dropdown
At $t = 0$ the first part is $60\ln 4$, not 0. The constant must cancel it. Always put the numbers in, and do not guess $C$.
```

## 13.2.8 Step-by-step calculations

**Step-by-step 1 (Power).** Find $\displaystyle\int x(x^2 - 3)^5\,dx$.

| Step | Work |
|---|---|
| 1. Choose. | $u = x^2 - 3$ |
| 2. Differentiate. | $du = 2x\,dx$, so $\displaystyle x\,dx = \frac12\,du$ |
| 3. Replace. | $\displaystyle \frac12\displaystyle\int u^5\,du$ |
| 4. Integrate. | $\dfrac12 \cdot \dfrac{u^6}{6} + C$ |
| 5. Go back. | $\dfrac{(x^2 - 3)^6}{12} + C$ |
| **Check** | $\dfrac{6(x^2 - 3)^5 \cdot 2x}{12} = x(x^2 - 3)^5$ |

**Step-by-step 2 (Exponential).** Find $\displaystyle\int \frac{e^{\sqrt{x}}}{\sqrt{x}}\,dx$.

| Step | Work |
|---|---|
| 1. Choose. | $u = \sqrt{x} = x^{1/2}$ |
| 2. Differentiate. | $du = \dfrac{1}{2\sqrt{x}}\,dx$, so $\dfrac{1}{\sqrt{x}}\,dx = 2\,du$ |
| 3. Replace. | $\displaystyle 2\displaystyle\int e^u\,du$ |
| 4. Integrate and go back. | $2e^{\sqrt{x}} + C$ |
| **Check** | $2e^{\sqrt{x}} \cdot \dfrac{1}{2\sqrt{x}} = \dfrac{e^{\sqrt{x}}}{\sqrt{x}}$ |

**Step-by-step 3 (Quotient).** Find $\displaystyle\int \frac{x + 1}{x^2 + 2x + 5}\,dx$.

| Step | Work |
|---|---|
| 1. Choose the bottom. | $u = x^2 + 2x + 5$ |
| 2. Differentiate. | $du = (2x + 2)\,dx = 2(x + 1)\,dx$ |
| 3. Replace. | $\displaystyle \frac12\displaystyle\int \dfrac1u\,du$ |
| 4. Integrate and go back. | $\displaystyle \frac12\ln(x^2 + 2x + 5) + C$ |
| **Check** | $\dfrac12 \cdot \dfrac{2x + 2}{x^2 + 2x + 5} = \dfrac{x + 1}{x^2 + 2x + 5}$ |

**Step-by-step 4 (With an initial condition).** A movie earns money at the rate $R'(t) = 40te^{-0.1t^2}$ million dollars per week (made up), with $R(0) = 0$. Find $R(5)$.

| Step | Work |
|---|---|
| 1. Choose the exponent. | $u = -0.1t^2$ |
| 2. Differentiate. | $du = -0.2t\,dt$, so $40t\,dt = -200\,du$ |
| 3. Integrate and go back. | $R(t) = -200e^{-0.1t^2} + C$ |
| 4. Use $R(0) = 0$. | $-200 + C = 0$, so $C = 200$ |
| 5. Find $R(5)$. | $200 - 200e^{-2.5} \approx 183.6$ |
| **Meaning** | The movie earns about \$183.6 million in the first 5 weeks |

### Check a substitution with the TI-84

Check Step-by-step 1 at $x = 2$.

1. The integrand at 2 is $2(4 - 3)^5 = 2$.
2. Press <kbd>math</kbd> <kbd>8</kbd> and fill in `nDeriv((X²-3)^6/12,X,2)`.
3. Press <kbd>enter</kbd>. The result is close to 2.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| Twice or half of the right number | The constant from $du$ is wrong | Look at step 2 again |
| `2.00007` | The calculator uses a small step | Round it to 2 |
| A wrong number for $e^{-0.1X^2}$ | The exponent is not in parentheses | Enter `e^(-0.1X²)` |
| `ERROR: DOMAIN` | $\ln$ of 0 or of a negative number | Choose another $x$ |
```

## 13.2.9 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_13.2_Python.ipynb <notebooks/Section_13.2_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

**Python Example 1 (Is my $u$ a good choice?).** This block divides the integrand by the derivative of $u$. If only $u$ and numbers are left, your choice works.

```python
from sympy import symbols, diff, simplify, sqrt

x, u = symbols("x u", positive=True)
f = x**2 * sqrt(x**3 + 5)                # CHANGE the integrand
inside = x**3 + 5                        # CHANGE your choice for u

rest = simplify(f / diff(inside, x))
in_u = simplify(rest.subs(inside, u))
print("du =", diff(inside, x), "dx")
print("the integral becomes: integral of", in_u, "du")
print("good choice" if not in_u.has(x) else "x is left: try another u")
```

*Result:*

```text
du = 3*x**2 dx
the integral becomes: integral of sqrt(u)/3 du
good choice
```

*Read it:* this is step 3 of Example 13.2.3. No $x$ is left, so the choice works.

**Python Example 2 (Check many answers).** Differentiate each answer, and compare it with the integrand.

```python
from sympy import symbols, diff, simplify, exp, log

x = symbols("x", positive=True)
work = [                                 # CHANGE: (integrand, your answer)
    (x*(x**2 - 3)**5, (x**2 - 3)**6 / 12),
    (x*exp(-x**2), -exp(-x**2) / 2),
    ((x + 1)/(x**2 + 2*x + 5), log(x**2 + 2*x + 5)),
]
for f, answer in work:
    ratio = simplify(diff(answer, x) / f)
    print(answer, "->", "right" if ratio == 1 else f"wrong by the factor {ratio}")
```

*Result:*

```text
(x**2 - 3)**6/12 -> right
-exp(-x**2)/2 -> right
log(x**2 + 2*x + 5) -> wrong by the factor 2
```

*Read it:* the third answer is wrong on purpose. It misses the factor $\displaystyle \frac12$ from $du$.

**Python Example 3 (From the rate to the total).** This block draws the rate of the movie in Step-by-step 4 and the money it has earned.

```python
import numpy as np
import matplotlib.pyplot as plt

t = np.linspace(0, 8, 300)
rate = 40 * t * np.exp(-0.1 * t**2)      # CHANGE the rate
total = 200 - 200 * np.exp(-0.1 * t**2)  # CHANGE the total from your substitution

print("after 5 weeks:", round(200 - 200 * np.exp(-0.1 * 25), 1), "million dollars")
fig, (left, right) = plt.subplots(1, 2, figsize=(10, 4))
left.plot(t, rate, color="firebrick")
left.set_title("rate (million dollars per week)")
right.plot(t, total, color="navy")
right.set_title("total (million dollars)")
left.set_xlabel("weeks")
right.set_xlabel("weeks")
plt.show()
```

*Result:*

```text
after 5 weeks: 183.6 million dollars
```

![Two Python graphs. On the left, the rate rises quickly to a top after about 2 weeks and falls to 0. On the right, the total rises and becomes flat near 200](figures/python/py_13_2_3.png)

*Read it:* where the rate is highest, the total is steepest. When the rate is almost 0, the total is almost flat.

**Try it.** In Python Example 2, correct the third answer. What must you change?

```{admonition} Answer to Try it
:class: dropdown
Divide by 2: `log(x**2 + 2*x + 5) / 2`. Then the block prints "right".
```

## 13.2.10 Explore real data: solar electricity

The table shows how much electricity solar panels made in the United States.

| Year | 2016 | 2018 | 2020 | 2022 | 2024 | 2025 |
|---|---|---|---|---|---|---|
| $t$ | 0 | 2 | 4 | 6 | 8 | 9 |
| Terawatt-hours per year | 54.9 | 93.4 | 130.7 | 205.1 | 303.8 | 388.8 |

**Example 13.2.10 (All together).** A computer fitted this rate to the years from 2016 to 2025:

$$s(t) = 57.1e^{0.211t} \quad \text{terawatt-hours per year.}$$

Let $A(t)$ be the total since $t = 0$, so $A(0) = 0$. Find $A(t)$ and $A(9)$.

*Solution.* Let $u = 0.211t$. Then $du = 0.211\,dt$, so $dt = \dfrac{1}{0.211}\,du$.

$$A(t) = \frac{57.1}{0.211}\int e^u\,du = \frac{57.1}{0.211}e^{0.211t} + C \approx 270.6e^{0.211t} + C$$

$A(0) = 270.6 + C = 0$ gives $C = -270.6$. So $A(t) = 270.6\left(e^{0.211t} - 1\right)$, and

$$A(9) = 270.6\left(e^{1.899} - 1\right) \approx 1537 \text{ terawatt-hours.}$$

**Compare with the data.** Each yearly amount belongs to the middle of its year. So the time from $t = 0$ to $t = 9$ goes from the middle of 2016 to the middle of 2025. It contains half of 2016, all of 2017 to 2024, and half of 2025. In the data this is about 1,542 terawatt-hours. The model is very close.

**What the model does and does not say.** The model grows by about 23% every year, without end. No real quantity can do this for a long time: there is only so much land, money and demand for electricity. So use the model for these years, and be careful with later ones.

**Python Example 4 (Fit, integrate, compare).** This block does the whole example.

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.optimize import curve_fit

# Solar electricity in the U.S., terawatt-hours per year, 2016 to 2025 (Our World in Data)
solar = np.array([54.9, 77.3, 93.4, 106.9, 130.7, 164.4, 205.1, 238.9, 303.8, 388.8])
t = np.arange(10)                        # 0 = 2016

def rate(t, a, k):
    return a * np.exp(k * t)

(a, k), _ = curve_fit(rate, t, solar, p0=(50, 0.2))      # p0 = first guess
print(f"s(t) = {a:.1f} e^({k:.3f} t),  growth per year: {100 * (np.exp(k) - 1):.0f}%")

def total(t):
    return a / k * (np.exp(k * t) - 1)   # from the substitution, with A(0) = 0

data_total = solar[0] / 2 + solar[1:-1].sum() + solar[-1] / 2
print(f"model total A(9) = {total(9):.0f}, data total = {data_total:.0f} terawatt-hours")

s = np.linspace(0, 9, 200)
fig, (left, right) = plt.subplots(1, 2, figsize=(10, 4))
left.plot(2016 + t, solar, "o", color="gray")
left.plot(2016 + s, rate(s, a, k), color="firebrick")
left.set_title("terawatt-hours per year")
right.plot(2016 + s, total(s), color="navy")
right.set_title("total since 2016 (terawatt-hours)")
plt.show()
```

*Result:*

```text
s(t) = 57.1 e^(0.211 t),  growth per year: 23%
model total A(9) = 1536, data total = 1542 terawatt-hours
```

![Two Python graphs. On the left, the yearly solar electricity with an exponential curve. On the right, the total, which rises to about 1,500](figures/python/py_13_2_4.png)

*Read it:* the block does not round $a$ and $k$. So its total is 1,536, a little different from 1,537 in the example.

*Data source:* Ember and Energy Institute (Statistical Review of World Energy), processed by Our World in Data, [Electricity production by source](https://ourworldindata.org/grapher/electricity-prod-source-stacked?country=~USA), accessed December 28, 2026. The model is our own.

## 13.2.11 Exercises

### Quick Check

1. Which rule for derivatives does substitution undo?
2. Choose $u$ for $\displaystyle\int x^3(x^4 + 9)^6\,dx$, and find $du$.
3. True or false: if a factor $x$ is missing, you can put it in and divide by it in front of the integral.

### Basic Practice

Find the indefinite integral.

4. $\displaystyle\int 3x^2(x^3 + 2)^4\,dx$
5. $\displaystyle\int x\sqrt{x^2 + 9}\,dx$
6. $\displaystyle\int \frac{x^2}{x^3 + 1}\,dx$
7. $\displaystyle\int x^3 e^{x^4}\,dx$
8. $\displaystyle\int \frac{\ln x}{x}\,dx$
9. $\displaystyle\int (3x + 7)^8\,dx$
10. $\displaystyle\int 6e^{-0.5x}\,dx$
11. $\displaystyle\int \frac{x}{(x^2 + 1)^2}\,dx$
12. $\displaystyle\int \frac{e^{2x}}{e^{2x} + 5}\,dx$

### Applications

*The situations and numbers in Exercises 13 to 16 are made up.*

13. **Cost.** The marginal cost of $x$ hundred toys is $C'(x) = \dfrac{x}{\sqrt{x^2 + 16}}$ thousand dollars per hundred toys. The fixed cost is 6 thousand dollars. Find $C(x)$ and $C(3)$.
14. **Sales.** After $t$ months, the sales of a game grow at the rate $S'(t) = 20te^{-0.05t^2}$ thousand games per month, with $S(0) = 0$. Find $S(t)$. How many games will be sold in the long run?
15. **A lake.** A cleaning project removes waste at the rate $w'(t) = \dfrac{300}{(t + 1)^2}$ tons per month. Find the total $w(t)$ after $t$ months, with $w(0) = 0$, and find $w(5)$.
16. **Value.** A car loses value at the rate $V'(t) = -4500e^{-0.15t}$ dollars per year. Its new price is \$30,000. Find $V(t)$ and $V(4)$.

### Conceptual Understanding

17. Explain why substitution works for $\displaystyle\int x e^{x^2}\,dx$, but not for $\displaystyle\int e^{x^2}\,dx$.
18. A student writes $\displaystyle\int (x^2 + 1)^3\,dx = \frac{(x^2 + 1)^4}{4} + C$. What is wrong? How can you find the right answer without substitution?
19. Find $\displaystyle\int 2x(x^2 + 3)\,dx$ with substitution, and again by multiplying first. Why do the two answers look different?

### Explore with tables and graphs

20. **Table.** Complete the table.

    | Integral | $u$ | $du$ | Integral in $u$ |
    |---|---|---|---|
    | $\displaystyle \int 4x^3(x^4 - 2)^5\,dx$ | $x^4 - 2$ | | |
    | $\displaystyle \int \frac{2x + 3}{x^2 + 3x}\,dx$ | | $(2x + 3)\,dx$ | |
    | $\displaystyle \int e^{7x}\,dx$ | $7x$ | | |

21. **Graph.** The graph shows the rate $R'(t)$ of the movie in Step-by-step 4. When is the total $R(t)$ steepest? Is $R(t)$ ever decreasing for $t > 0$?

    ![Graph of the rate. It starts at 0, rises to its top at about 2.2 weeks, and falls toward 0](figures/fig_13_3_movie.png)

    *Figure 13.3. The rate $R'(t) = 40te^{-0.1t^2}$.*

22. **Real data.** Use $A(t)$ from Example 13.2.10. Find $A(4)$. Compare it with the data: half of 2016, all of 2017 to 2019, and half of 2020. The amounts for 2017 and 2019 are 77.3 and 106.9.
23. **Draw.** Sketch the rate $f(t) = e^{0.5t}$ and the total $F(t) = 2e^{0.5t} - 2$ for $0 \le t \le 4$. How do the heights of one graph show the slopes of the other one?

### Challenge

24. Find $\displaystyle\int \frac{x}{x + 3}\,dx$ with $u = x + 3$.
25. Find $\displaystyle\int \frac{1}{x \ln x}\,dx$ for $x > 1$.

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** The chain rule.

**2.** $u = x^4 + 9$ and $du = 4x^3\,dx$.

**3.** False. This works only for constants.
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** $u = x^3 + 2$: $\dfrac{(x^3 + 2)^5}{5} + C$

**5.** $u = x^2 + 9$, $\displaystyle x\,dx = \frac12\,du$: $\dfrac13(x^2 + 9)^{3/2} + C$

**6.** $u = x^3 + 1$, $\displaystyle x^2\,dx = \frac13\,du$: $\dfrac13\ln|x^3 + 1| + C$

**7.** $u = x^4$, $\displaystyle x^3\,dx = \frac14\,du$: $\dfrac14e^{x^4} + C$

**8.** $u = \ln x$, $\displaystyle du = \frac1x\,dx$: $\dfrac{(\ln x)^2}{2} + C$

**9.** $u = 3x + 7$, $\displaystyle dx = \frac13\,du$: $\dfrac{(3x + 7)^9}{27} + C$

**10.** $u = -0.5x$, $dx = -2\,du$: $-12e^{-0.5x} + C$

**11.** $u = x^2 + 1$, $\displaystyle x\,dx = \frac12\,du$: $-\dfrac{1}{2(x^2 + 1)} + C$

**12.** $u = e^{2x} + 5$, $\displaystyle e^{2x}\,dx = \frac12\,du$: $\dfrac12\ln(e^{2x} + 5) + C$
```

```{admonition} Solutions to Applications (13 to 16)
:class: dropdown
**13.** $u = x^2 + 16$: $C(x) = \sqrt{x^2 + 16} + K$. $C(0) = 4 + K = 6$, so $K = 2$. $C(3) = 5 + 2 = 7$ thousand dollars for 300 toys.

**14.** $u = -0.05t^2$, $20t\,dt = -200\,du$: $S(t) = 200 - 200e^{-0.05t^2}$ thousand games. In the long run the exponential goes to 0, so the total comes close to 200 thousand games.

**15.** $u = t + 1$: $w(t) = -\dfrac{300}{t + 1} + C$, and $w(0) = 0$ gives $C = 300$. $w(5) = 300 - 50 = 250$ tons.

**16.** $V(t) = 30{,}000e^{-0.15t} + C$, and $V(0) = 30{,}000$ gives $C = 0$. $V(4) = 30{,}000e^{-0.6} \approx 16{,}464$ dollars.
```

```{admonition} Solutions to Conceptual Understanding (17 to 19)
:class: dropdown
**17.** With $u = x^2$, $du = 2x\,dx$. The first integral has the factor $x$, so only the constant 2 is missing. In the second one the variable $x$ is missing, and this cannot be fixed.

**18.** The derivative of the answer is $2x(x^2 + 1)^3$, not $(x^2 + 1)^3$. The factor $2x$ is not in the integral. Multiply out: $\displaystyle\int (x^6 + 3x^4 + 3x^2 + 1)\,dx = \frac{x^7}{7} + \frac{3x^5}{5} + x^3 + x + C$.

**19.** Substitution: $\dfrac{(x^2 + 3)^2}{2} + C$. Multiplying: $\displaystyle\int (2x^3 + 6x)\,dx = \frac{x^4}{2} + 3x^2 + C$. The first one is $\displaystyle \frac{x^4}{2} + 3x^2 + \frac92 + C$. The two answers differ only by a constant, so both are right.
```

```{admonition} Solutions to Explore with tables and graphs (20 to 23)
:class: dropdown
**20.** Row 1: $du = 4x^3\,dx$ and $\displaystyle \int u^5\,du$. Row 2: $u = x^2 + 3x$ and $\displaystyle \int \frac1u\,du$. Row 3: $du = 7\,dx$ and $\displaystyle \frac17\int e^u\,du$.

**21.** $R(t)$ is steepest where the rate is highest, at about 2.2 weeks (exactly $t = \sqrt5$). The rate is never negative for $t > 0$, so the total never decreases.

**22.** $A(4) = 270.6(e^{0.844} - 1) \approx 358.7$ terawatt-hours. Data: $27.45 + 77.3 + 93.4 + 106.9 + 65.35 = 370.4$. The model is about 3% too low.

**23.** The height of $f$ is the slope of $F$. For example, $f(0) = 1$, and $F$ starts with the slope 1. Later $f$ is larger, so $F$ is steeper.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** $x = u - 3$: $\displaystyle\int \frac{u - 3}{u}\,du = \int \left(1 - \frac3u\right)du = u - 3\ln|u| + C = x - 3\ln|x + 3| + C$. The 3 in $u = x + 3$ goes into the constant.

**25.** $u = \ln x$ and $\displaystyle du = \frac1x\,dx$: $\displaystyle\int \frac1u\,du = \ln(\ln x) + C$, because $\ln x > 0$ for $x > 1$.
```

## 13.2.12 Summary

**Substitution** is the chain rule backwards. Choose $u$, usually the inside function. Write $du = u'\,dx$. Replace everything, integrate in $u$, and go back to $x$. A missing *constant* can be fixed, but a missing *variable* cannot. The three main patterns are $\displaystyle \int u^n\,du$, $\displaystyle \int e^u\,du$ and $\displaystyle \int \frac1u\,du$. Check every answer by differentiating. In an application, use the initial condition to find $C$, and do not guess it.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for a classmate: *How do you see that substitution will work, before you start?* Use the words **inside function**, **derivative** and **constant**.
```

**Looking ahead.** You can now go from a rate to a total with an antiderivative. In Section 13.4 you will see the same total in a picture: it is the *area* under the graph of the rate.

*Parallel reading:* E-text, Section 13.2 (Integration by Substitution).
