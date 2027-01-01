# 11.8 Derivatives of Exponential and Logarithmic Functions

You put \$1,000 into a savings account that pays 5% interest per year, added continuously. You never touch the money. After $t$ years, the balance is $A(t) = 1000e^{0.05t}$ dollars. (The numbers are made up.)

In the first year, the account earns about \$50. After 10 years it earns more than \$80 per year, although you did nothing. The interest earns interest. **The rate is always the same percent of the balance.** Only exponential functions have this property, and it makes their derivatives very simple.

<!-- photo -->
```{figure} figures/photos/savings-jar.jpg
:alt: A glass jar with a red lid, full of coins and a rolled banknote, next to colored pencils

A savings jar. Photo: [stevepb](https://commons.wikimedia.org/wiki/File:Piggy-bank-968302.jpg), [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
```
<!-- /photo -->

**Contents**

- 11.8.1 A function that is its own derivative
- 11.8.2 Algebra you need: exponents and logarithms
- 11.8.3 The derivative of $e^{g(x)}$
- 11.8.4 The derivative of $\ln x$ and $\ln g(x)$
- 11.8.5 Other bases
- 11.8.6 Interest, growth and decay
- 11.8.7 Step-by-step calculations
- 11.8.8 Use Python
- 11.8.9 Explore real data: the federal debt
- 11.8.10 Exercises
- 11.8.11 Summary

```{admonition} Objectives for this section
**You will understand:**

- why the number $e$ is the natural base in calculus;
- why growth by a percent is faster when the amount is larger;
- how the properties of logarithms make a derivative easier.

**You will be able to:**

- differentiate exponential functions with base $e$ and other bases;
- differentiate logarithmic functions, and simplify them first;
- find and explain rates of change for interest, growth and decay.
```

## 11.8.1 A function that is its own derivative

Take an exponential function $f(x) = a^x$. The definition of the derivative gives

$$f'(x) = \lim_{h \to 0} \frac{a^{x + h} - a^x}{h} = a^x \cdot \lim_{h \to 0} \frac{a^h - 1}{h}.$$

We used $a^{x + h} = a^x \cdot a^h$ and took out the common factor $a^x$. The limit on the right is just a number. It does not depend on $x$. Here are its values, rounded to three decimal places:

| Base $a$ | 2 | 2.5 | $e \approx 2.71828$ | 3 |
|---|---|---|---|---|
| $\displaystyle\lim_{h \to 0} \frac{a^h - 1}{h}$ | 0.693 | 0.916 | 1.000 | 1.099 |

For the base $e$, the number is exactly 1. So the function $e^x$ is its own derivative.

![The curve y = e to the x with three points and their tangent lines. At each point, the slope is equal to the height](figures/fig_11_21_exp.png)

*Figure 11.21. On the curve $y = e^x$, the slope at every point is equal to the height.*

<!-- live -->
**Interactive figure for Section 11.8: Slope and height of an exponential function.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/11-8.html" title="Interactive figure: Slope and height of an exponential function" loading="lazy"></iframe>

<a href="../_static/interactive/11-8.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** Change the base. For which base on the slider is the slope almost equal to the height?

```{admonition} Answer
:class: dropdown
For $b = 2.7$ the quotient is 0.993, very close to 1. The exact base is $e \approx 2.718$.
```
<!-- /live -->

```{admonition} Rule 11.8.1 (Derivative of $e^x$)
$$\frac{d}{dx}\left(e^x\right) = e^x$$
```

**Example 11.8.1.** Find $f'(x)$ for $f(x) = 4e^x + x^3$, and then $f'(0)$.

*Solution.* $f'(x) = 4e^x + 3x^2$. Because $e^0 = 1$, $f'(0) = 4$.

```{admonition} Common Mistakes
:class: warning
**Using the power rule.** The derivative of $e^x$ is *not* $x e^{x - 1}$. The power rule is for $x^n$, where the *base* is the variable. In $e^x$, the *exponent* is the variable.

**Differentiating a constant.** $e^2$ is a number, about 7.389. Its derivative is 0.
```

## 11.8.2 Algebra you need: exponents and logarithms

The **natural logarithm** $\ln x$ is the exponent that $e$ needs to give $x$. For example, $\ln(e^3) = 3$ and $\ln 1 = 0$. It is defined only for $x > 0$.

```{admonition} Rule 11.8.2 (Properties of logarithms)
For $a > 0$, $b > 0$ and any number $n$:

1. $\ln(a \cdot b) = \ln a + \ln b$
2. $\ln\left(\dfrac ab\right) = \ln a - \ln b$
3. $\ln(a^n) = n \ln a$
4. $\ln(e^x) = x$ and $e^{\ln a} = a$
```

**Example 11.8.2 (Break up a logarithm).** Write $\ln\left(\dfrac{x^3 \sqrt{x + 1}}{2x + 5}\right)$ as a sum of simple logarithms, for $x > 0$.

*Solution.* A product becomes a sum, a quotient becomes a difference, and a power comes to the front:

$$3 \ln x + \frac12 \ln(x + 1) - \ln(2x + 5)$$

**Example 11.8.3 (Solve for an exponent).** Solve $e^{0.05t} = 2$.

*Solution.* Take $\ln$ of both sides: $0.05t = \ln 2$, so $t = \dfrac{\ln 2}{0.05} \approx 13.86$. The savings account doubles in about 13.9 years.

```{admonition} Common Mistakes
:class: warning
**Breaking up a sum.** $\ln(x + 5)$ is not $\ln x + \ln 5$. The properties are for products, quotients and powers.
```

## 11.8.3 The derivative of $e^{g(x)}$

The exponent is often a function. Then we need the chain rule. The outside is $e^u$, and its derivative is again $e^u$.

```{admonition} Rule 11.8.3 (Exponential with an inside function)
$$\frac{d}{dx}\left(e^{g(x)}\right) = e^{g(x)} \cdot g'(x)$$
```

In words: *copy the function, and multiply by the derivative of the exponent.*

**Example 11.8.4.** Find the derivative: (a) $y = e^{x^2 + 3x}$ (b) $y = 5e^{-0.2x}$

*Solution.*

(a) $\dfrac{dy}{dx} = e^{x^2 + 3x} \cdot (2x + 3) = (2x + 3)e^{x^2 + 3x}$

(b) $\dfrac{dy}{dx} = 5e^{-0.2x} \cdot (-0.2) = -e^{-0.2x}$

**Example 11.8.5 (With the product rule).** Find $f'(x)$ for $f(x) = x^2 e^{3x}$, and write it as a product.

*Solution.* The factors are $x^2$ and $e^{3x}$, with derivatives $2x$ and $3e^{3x}$.

$$f'(x) = x^2 \cdot 3e^{3x} + e^{3x} \cdot 2x = x e^{3x}(3x + 2)$$

An exponential is never 0. So $f'(x) = 0$ only at $x = 0$ and $\displaystyle x = -\frac23$.

**Example 11.8.6 (A new product).** After $t$ months, a store sells $S(t) = \dfrac{900}{1 + 8e^{-0.5t}}$ units of a new product per month (made up). How fast do the sales grow at $t = 0$?

*Solution.* Write $S(t) = 900\left(1 + 8e^{-0.5t}\right)^{-1}$. The derivative of the inside is $8e^{-0.5t} \cdot (-0.5) = -4e^{-0.5t}$.

$$S'(t) = -900\left(1 + 8e^{-0.5t}\right)^{-2} \cdot \left(-4e^{-0.5t}\right) = \frac{3600e^{-0.5t}}{\left(1 + 8e^{-0.5t}\right)^2}$$

At $t = 0$: $S'(0) = \dfrac{3600}{81} \approx 44.4$. The monthly sales grow by about 44 units each month.

**Quick Check 1.** Find $\dfrac{dy}{dx}$ for $y = 6e^{4x - 1}$.

```{admonition} Answer to Quick Check 1
:class: dropdown
$\dfrac{dy}{dx} = 6e^{4x - 1} \cdot 4 = 24e^{4x - 1}$.
```

## 11.8.4 The derivative of $\ln x$ and $\ln g(x)$

We can find the derivative of $\ln x$ from $e^{\ln x} = x$. Differentiate both sides. On the left, use Rule 11.8.3:

$$e^{\ln x} \cdot \frac{d}{dx}(\ln x) = 1, \quad \text{so} \quad x \cdot \frac{d}{dx}(\ln x) = 1.$$

Now divide by $x$.

```{admonition} Rule 11.8.4 (Derivatives of natural logarithms)
$$\frac{d}{dx}(\ln x) = \frac1x \qquad\qquad \frac{d}{dx}\big(\ln g(x)\big) = \frac{g'(x)}{g(x)}$$

They hold for $x > 0$, and where $g(x) > 0$.
```

![The curve y = ln x with tangent lines at x = 1 and x = 4. The first has slope 1, the second has slope one quarter](figures/fig_11_22_ln.png)

*Figure 11.22. The curve $y = \ln x$ always rises, but more and more slowly.*

**Example 11.8.7.** Find the derivative: (a) $y = \ln(5x)$ (b) $y = \ln(x^2 + 4)$ (c) $y = x \ln x$

*Solution.*

(a) $\dfrac{dy}{dx} = \dfrac{5}{5x} = \dfrac1x$. This is no surprise: $\ln(5x) = \ln 5 + \ln x$, and $\ln 5$ is a constant.

(b) $\dfrac{dy}{dx} = \dfrac{2x}{x^2 + 4}$

(c) By the product rule, $\dfrac{dy}{dx} = x \cdot \dfrac1x + \ln x \cdot 1 = 1 + \ln x$.

**Example 11.8.8 (Break it up first).** Find $f'(x)$ for $f(x) = \ln\left(\dfrac{x^3 \sqrt{x + 1}}{2x + 5}\right)$.

*Solution.* Example 11.8.2 gives $\displaystyle f(x) = 3 \ln x + \frac12 \ln(x + 1) - \ln(2x + 5)$. Now each term is easy.

$$f'(x) = \frac3x + \frac{1}{2(x + 1)} - \frac{2}{2x + 5}$$

Without the properties of logarithms, this would need the chain, quotient and product rules together.

```{admonition} Common Mistakes
:class: warning
**Forgetting the top.** The derivative of $\ln(x^2 + 4)$ is not $\dfrac{1}{x^2 + 4}$. The derivative of the inside goes on top.

**Mixing up two forms.** $\ln(x^3) = 3 \ln x$, but $(\ln x)^3$ is a power of a logarithm. Its derivative is $3(\ln x)^2 \cdot \dfrac1x$.
```

**Quick Check 2.** Find $\dfrac{dy}{dx}$ for $y = \ln(3x + 7)$.

```{admonition} Answer to Quick Check 2
:class: dropdown
$\dfrac{dy}{dx} = \dfrac{3}{3x + 7}$.
```

## 11.8.5 Other bases

Interest that is added once a year uses a base like $1.05$. The number in the table of Section 11.8.1 is $\ln a$: for example, $\ln 2 \approx 0.693$.

```{admonition} Rule 11.8.5 (Other bases)
For $a > 0$ and $a \neq 1$:

$$\frac{d}{dx}\left(a^{g(x)}\right) = (\ln a) \, a^{g(x)} \cdot g'(x) \qquad\qquad \frac{d}{dx}\big(\log_a g(x)\big) = \frac{1}{\ln a} \cdot \frac{g'(x)}{g(x)}$$
```

For the base $e$, $\ln e = 1$, and we get the rules from before.

**Example 11.8.9.** Find the derivative: (a) $y = 2^x$ (b) $y = 3^{x^2}$ (c) $y = \log_{10}(4x + 1)$

*Solution.*

(a) $\dfrac{dy}{dx} = (\ln 2) \, 2^x$

(b) $\dfrac{dy}{dx} = (\ln 3) \, 3^{x^2} \cdot 2x$

(c) $\dfrac{dy}{dx} = \dfrac{1}{\ln 10} \cdot \dfrac{4}{4x + 1}$

**Quick Check 3.** Find $\dfrac{dy}{dx}$ for $y = 10^{3x}$.

```{admonition} Answer to Quick Check 3
:class: dropdown
$\dfrac{dy}{dx} = (\ln 10) \, 10^{3x} \cdot 3$.
```

## 11.8.6 Interest, growth and decay

Many amounts have the form $y = y_0 e^{kt}$, where $y_0$ is the amount at $t = 0$. Its derivative is $y_0 e^{kt} \cdot k$, and this is $k \cdot y$.

```{admonition} Rule 11.8.6 (Exponential growth and decay)
If $y = y_0 e^{kt}$, then

$$\frac{dy}{dt} = k \cdot y.$$

The rate of change is always the same percent of the amount. If $k > 0$, the amount grows. If $k < 0$, it decays.
```

**Example 11.8.10 (The savings account).** For $A(t) = 1000e^{0.05t}$, find $A(10)$ and $A'(10)$, and explain them.

*Solution.* $A(10) = 1000e^{0.5} \approx 1648.72$ dollars. The rate is 5% of the balance:

$$A'(10) = 0.05 \cdot 1000e^{0.5} \approx 82.44 \text{ dollars per year.}$$

After 10 years, the account has \$1,648.72, and it grows by about \$82 per year. At the start the rate was only $A'(0) = 50$ dollars per year.

**Example 11.8.11 (Interest once a year).** Another bank adds the 5% once a year. The model is $B(t) = 1000(1.05)^t$. Find $B'(10)$.

*Solution.* The base is 1.05, so

$$B'(10) = (\ln 1.05) \cdot 1000(1.05)^{10} \approx 0.04879 \cdot 1628.89 \approx 79.47 \text{ dollars per year.}$$

This is a little less than with continuous interest.

**Example 11.8.12 (Decay: price and demand).** At a price of $p$ dollars, a shop sells $q(p) = 500e^{-0.04p}$ mugs per month (made up). Find $q'(20)$ and explain it.

*Solution.* $q'(p) = -0.04 \cdot 500e^{-0.04p} = -20e^{-0.04p}$, so $q'(20) = -20e^{-0.8} \approx -8.99$. At \$20, a price increase of \$1 loses about 9 sales per month.

## 11.8.7 Step-by-step calculations

**Step-by-step 1 (Exponential).** Find $\dfrac{dy}{dx}$ for $y = e^{-x^2 + 4x}$. Where is the tangent line horizontal?

| Step | Work |
|---|---|
| 1. Name the exponent. | $u = -x^2 + 4x$ |
| 2. Differentiate the exponent. | $u' = -2x + 4$ |
| 3. Copy the function and multiply. | $\dfrac{dy}{dx} = (-2x + 4)e^{-x^2 + 4x}$ |
| 4. Set it equal to 0. | $-2x + 4 = 0$, because $e^u$ is never 0 |
| **Result** | The tangent line is horizontal at $x = 2$ |

**Step-by-step 2 (Logarithm).** Find $f'(1)$ for $f(x) = \ln\left(\dfrac{(3x - 1)^2}{x}\right)$.

| Step | Work |
|---|---|
| 1. A quotient becomes a difference. | $\ln\left((3x - 1)^2\right) - \ln x$ |
| 2. The power comes to the front. | $f(x) = 2 \ln(3x - 1) - \ln x$ |
| 3. Differentiate each term. | $f'(x) = 2 \cdot \dfrac{3}{3x - 1} - \dfrac1x$ |
| 4. Put $x = 1$. | $\dfrac{6}{2} - 1$ |
| **Value** | $f'(1) = 2$ |

**Step-by-step 3 (Continuous interest).** You invest \$2,500 at 4% per year, added continuously (made up). How fast does the balance grow after 6 years?

| Step | Work |
|---|---|
| 1. Write the model. | $A(t) = 2500e^{0.04t}$ |
| 2. Differentiate. | $A'(t) = 2500e^{0.04t} \cdot 0.04 = 100e^{0.04t}$ |
| 3. Put $t = 6$. | $A'(6) = 100e^{0.24}$ |
| 4. Calculate. | $100(1.27125) \approx 127.12$ |
| **Meaning** | After 6 years, the balance grows by about \$127.12 per year |

**Step-by-step 4 (Growth by a percent each year).** A town has 40 thousand people and grows by 3% each year (made up): $P(t) = 40(1.03)^t$. How fast does it grow after 8 years?

| Step | Work |
|---|---|
| 1. Name the base. | $a = 1.03$ |
| 2. Differentiate. | $P'(t) = (\ln 1.03) \cdot 40(1.03)^t$ |
| 3. Put $t = 8$. | $0.029559 \cdot 40 \cdot 1.266770$ |
| 4. Calculate. | $\approx 1.498$ |
| **Meaning** | After 8 years, the town grows by about 1.5 thousand people per year |

### Check a logarithm with the TI-84

Check Step-by-step 2. Use <kbd>ln</kbd> and not <kbd>log</kbd>. The <kbd>log</kbd> key has the base 10.

1. Press <kbd>math</kbd> <kbd>8</kbd>.
2. Fill in `nDeriv(ln((3X-1)²/X),X,1)` and press <kbd>enter</kbd>. The result is about 2.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| About 0.8686 | You pressed `log(` and not `ln(` | Use <kbd>ln</kbd> |
| About 1.599 | The square and the division are outside: `ln(3X-1)²/X` | Put the whole inside in parentheses |
| 6.2449 for $e^{0.24}$ | The exponent ended too early: `e^(.04)*6` | Type `e^(.04*6)`. The result is 1.2712 |
| `ERROR: DOMAIN` or `ERROR: NONREAL ANSWERS` | The logarithm of 0 or of a negative number | Choose an $x$ in the domain |
```

## 11.8.8 Use Python

Copy a whole block into [Google Colab](https://colab.research.google.com/) and press <kbd>Shift</kbd> <kbd>Enter</kbd>. It gives the result shown under it. To try your own numbers, change only the lines marked `# CHANGE`. All the blocks are also in the notebook {download}`Section_11.8_Python.ipynb <notebooks/Section_11.8_Python.ipynb>`. If you see an error message, use the table in Section 11.1.9.

In Python, the natural logarithm is called `log`, and $e^x$ is `exp(x)`.

**Python Example 1 (Several derivatives).** This block finds the derivatives of a list of functions.

```python
from sympy import symbols, exp, log, diff

x = symbols("x", positive=True)

functions = [                            # CHANGE the functions
    exp(x**2 + 3*x),
    5*exp(-x/5),
    log(x**2 + 4),
    x*log(x),
    2**x,
]
for f in functions:
    print(f"{str(f):18}  ->  {diff(f, x)}")
```

*Result:*

```text
exp(x**2 + 3*x)     ->  (2*x + 3)*exp(x**2 + 3*x)
5*exp(-x/5)         ->  -exp(-x/5)
log(x**2 + 4)       ->  2*x/(x**2 + 4)
x*log(x)            ->  log(x) + 1
2**x                ->  2**x*log(2)
```

*Read it:* compare each line with Examples 11.8.4, 11.8.7 and 11.8.9. In these results `log` means $\ln$.

**Python Example 2 (Where does $e$ come from?).** This block estimates the number in the table of Section 11.8.1 with a very small $h$, and compares it with $\ln a$.

```python
import math

h = 0.0000001
print("     a   (a^h - 1)/h      ln a")
for a in [2, 2.5, 2.7, math.e, 2.8, 3]:              # CHANGE the bases
    print(f"{a:.4f} {(a**h - 1)/h:13.4f} {math.log(a):9.4f}")
```

*Result:*

```text
     a   (a^h - 1)/h      ln a
2.0000        0.6931    0.6931
2.5000        0.9163    0.9163
2.7000        0.9933    0.9933
2.7183        1.0000    1.0000
2.8000        1.0296    1.0296
3.0000        1.0986    1.0986
```

*Read it:* the number is 1 for the base $e$, and not for the other bases. The last two columns agree, so the number is always $\ln a$.

**Python Example 3 (The balance and its rate).** This block shows how a savings account grows.

```python
import numpy as np
import matplotlib.pyplot as plt

start = 1000                             # CHANGE the first deposit
rate = 0.05                              # CHANGE the yearly rate

print("year   balance   dollars per year")
for t in [0, 10, 20, 30, 40]:
    A = start * np.exp(rate * t)
    print(f"{t:4d} {A:9.2f} {rate * A:18.2f}")
print("The money doubles in", round(np.log(2) / rate, 1), "years")

t = np.linspace(0, 40, 200)
plt.plot(t, start * np.exp(rate * t), color="navy")
plt.xlabel("years")
plt.ylabel("balance (dollars)")
plt.show()
```

*Result:*

```text
year   balance   dollars per year
   0   1000.00              50.00
  10   1648.72              82.44
  20   2718.28             135.91
  30   4481.69             224.08
  40   7389.06             369.45
The money doubles in 13.9 years
```

![Python graph of the balance. The curve rises from 1000 dollars and becomes steeper](figures/python/py_11_8_3.png)

*Read it:* the last column is always 5% of the balance. When the balance doubles, the rate also doubles.

**Try it.** In Python Example 3, change the rate to 0.07. In how many years does the money double now?

```{admonition} Answer to Try it
:class: dropdown
In about 9.9 years. $\dfrac{\ln 2}{0.07} \approx 9.9$.
```

## 11.8.9 Explore real data: the federal debt

The table shows the total debt of the U.S. federal government at the end of each year.

| Year | 2000 | 2005 | 2010 | 2015 | 2020 | 2025 |
|---|---|---|---|---|---|---|
| $t$ | 0 | 5 | 10 | 15 | 20 | 25 |
| Debt (trillion dollars) | 5.66 | 8.17 | 14.03 | 18.92 | 27.75 | 38.51 |

**Example 11.8.13 (Growth of a debt).** A computer fitted an exponential model to all the years from 2000 to 2025:

$$D(t) = 5.73e^{0.078t} \quad \text{trillion dollars.}$$

Find $D'(25)$, and compare it with the real average rate from 2020 to 2025. In how many years does the debt double in this model?

*Solution.* $D'(t) = 0.078 \cdot D(t)$. At $t = 25$, $D(25) = 5.73e^{1.95} \approx 40.27$, so

$$D'(25) \approx 0.078 \cdot 40.27 \approx 3.14 \text{ trillion dollars per year.}$$

The real average rate was $\dfrac{38.51 - 27.75}{5} \approx 2.15$ trillion dollars per year.

For the doubling time, solve $e^{0.078t} = 2$: $t = \dfrac{\ln 2}{0.078} \approx 8.9$ years.

**What the model does and does not say.** The model fits the general growth, but in 2025 it gives too much debt and too fast a growth. Debt does not follow a law of nature. It depends on laws, wars, recessions and interest rates. Also, the debt alone does not show if a country can pay it. For that, economists compare it with the GDP.

**Python Example 4 (Fit an exponential model).** If $D = D_0 e^{kt}$, then $\ln D = \ln D_0 + kt$, and this is a *line*. So the block fits a line to the logarithms.

```python
import numpy as np
import matplotlib.pyplot as plt

# Federal debt at the end of each year, 2000 to 2025, trillions of dollars (GFDEBTN, FRED)
debt = np.array([
    5.66, 5.94, 6.41, 7.00, 7.60, 8.17, 8.68, 9.23, 10.70,
    12.31, 14.03, 15.22, 16.43, 17.16, 18.14, 18.92, 19.98, 20.49,
    21.97, 23.20, 27.75, 29.62, 31.42, 34.00, 36.22, 38.51])
t = np.arange(26)                        # 0 = 2000

k, c = np.polyfit(t, np.log(debt), 1)    # a line for ln(debt)
D0 = np.exp(c)
print(f"D(t) = {D0:.2f} e^({k:.3f} t)")

year = 2025                              # CHANGE the year
D = D0 * np.exp(k * (year - 2000))
print(f"{year}: model {D:.1f}, rate {k * D:.2f} trillion dollars per year")
print(f"Doubling time: {np.log(2) / k:.1f} years")

fig, (left, right) = plt.subplots(1, 2, figsize=(10, 4))
left.plot(2000 + t, debt, "o", color="navy")
left.plot(2000 + t, D0 * np.exp(k * t), color="firebrick")
left.set_ylabel("debt (trillion $)")
right.plot(2000 + t, np.log(debt), "o", color="navy")
right.plot(2000 + t, c + k * t, color="firebrick")
right.set_ylabel("ln(debt)")
plt.tight_layout()
plt.show()
```

*Result:*

```text
D(t) = 5.73 e^(0.078 t)
2025: model 40.3, rate 3.14 trillion dollars per year
Doubling time: 8.9 years
```

![Two Python graphs. On the left, the debt and a rising exponential curve. On the right, the logarithm of the debt and a line](figures/python/py_11_8_4.png)

*Read it:* on the right, the dots are near a line, so exponential growth is a reasonable model. The computer uses more decimal places than we do, so its values can differ a little from ours.

*Data source:* U.S. Department of the Treasury, Fiscal Service, [Federal Debt: Total Public Debt (GFDEBTN)](https://fred.stlouisfed.org/series/GFDEBTN), fourth quarter of each year, from FRED, Federal Reserve Bank of St. Louis, accessed December 28, 2026. The table is rounded. The model is our own.

## 11.8.10 Exercises

### Quick Check

1. What is the derivative of $f(x) = e^7$?
2. True or false: the derivative of $e^{4x}$ is $e^{4x}$.
3. What is the derivative of $\ln(9x)$?

### Basic Practice

Find the derivative.

4. $y = e^{5x}$
5. $y = 8e^{-x^2}$
6. $f(x) = \ln(x^2 + 1)$
7. $f(x) = x^3 \ln x$. Write the answer as a product.
8. $f(x) = \dfrac{e^x}{x + 1}$
9. $y = 5^x$
10. $y = \log_2 x$
11. $y = \ln \sqrt{4x + 3}$. Use a property of logarithms first.
12. Find the tangent line to $f(x) = e^{2x}$ at $x = 0$.

### Applications

*The situations and numbers in Exercises 13 to 16 are made up.*

13. **Savings.** You invest \$4,000 at 3% per year, added continuously. How fast does the balance grow after 5 years?
14. **Demand.** At a price of $p$ dollars, a shop sells $q(p) = 1000e^{-0.05p}$ caps per month. Find and explain $q'(10)$.
15. **Advertising.** With $x$ thousand dollars of advertising, a company sells $S(x) = 200 \ln(x + 1) + 50$ units. Find $S'(4)$ and $S'(19)$. What do they say?
16. **The value of a car.** A car costs \$28,000 and loses 15% of its value each year: $V(t) = 28{,}000(0.85)^t$. How fast does it lose value after 3 years?

### Conceptual Understanding

17. A classmate says that the derivative of $e^x$ is $x e^{x - 1}$. What is wrong?
18. Two accounts pay the same rate of interest. One has \$1,000, and the other has \$3,000. Compare the dollars per year. Which rule of this section do you use?
19. The functions $\ln x$ and $\ln(5x)$ have the same derivative. What does this say about their graphs?

### Explore with tables and graphs

20. **Table.** Let $f(x) = \ln x$. Complete the table. What happens to the slope when $x$ becomes large?

    | $x$ | 0.5 | 1 | 2 | 10 |
    |---|---|---|---|---|
    | $f'(x)$ | | | | |

21. **Graph.** Use Figure 11.21. At one point of the curve, the height is 5. What is the slope there? What is $x$?
22. **Real data.** Use the model of Example 11.8.13 for the year 2010. Find $D(10)$ and $D'(10)$. Compare the rate with the real average rate from 2005 to 2015.
23. **Decide.** Simplify first, and then find the derivative, for $x > 0$. (a) $\ln(x^5)$ (b) $\ln(e^{3x})$ (c) $e^{\ln x}$ (d) $\ln(x + 5)$

### Challenge

24. Write $a^x = e^{x \ln a}$. Use Rule 11.8.3 to show that the derivative of $a^x$ is $(\ln a) \, a^x$.
25. At which $x$ does $f(x) = x e^{-0.5x}$ have a horizontal tangent line?

### Solutions

```{admonition} Solutions to Quick Check (1 to 3)
:class: dropdown
**1.** 0. The number $e^7$ is a constant.

**2.** False. It is $4e^{4x}$.

**3.** $\dfrac1x$.
```

```{admonition} Solutions to Basic Practice (4 to 12)
:class: dropdown
**4.** $\dfrac{dy}{dx} = 5e^{5x}$

**5.** $\dfrac{dy}{dx} = 8e^{-x^2} \cdot (-2x) = -16x e^{-x^2}$

**6.** $f'(x) = \dfrac{2x}{x^2 + 1}$

**7.** $f'(x) = x^3 \cdot \dfrac1x + \ln x \cdot 3x^2 = x^2(1 + 3 \ln x)$

**8.** $f'(x) = \dfrac{(x + 1)e^x - e^x(1)}{(x + 1)^2} = \dfrac{x e^x}{(x + 1)^2}$

**9.** $\dfrac{dy}{dx} = (\ln 5) \, 5^x$

**10.** $\dfrac{dy}{dx} = \dfrac{1}{x \ln 2}$

**11.** $\displaystyle y = \frac12 \ln(4x + 3)$, so $\dfrac{dy}{dx} = \dfrac12 \cdot \dfrac{4}{4x + 3} = \dfrac{2}{4x + 3}$

**12.** $f(0) = 1$ and $f'(0) = 2$. The line is $y = 2x + 1$.
```

```{admonition} Solutions to Applications (13 to 16)
:class: dropdown
**13.** $A'(t) = 4000e^{0.03t} \cdot 0.03 = 120e^{0.03t}$. $A'(5) = 120e^{0.15} \approx 139.42$ dollars per year.

**14.** $q'(p) = -50e^{-0.05p}$. $q'(10) = -50e^{-0.5} \approx -30.3$. At \$10, a price increase of \$1 loses about 30 sales per month.

**15.** $S'(x) = \dfrac{200}{x + 1}$. $S'(4) = 40$ and $S'(19) = 10$ units for each additional thousand dollars. More advertising still helps, but less and less.

**16.** $V'(3) = (\ln 0.85) \cdot 28{,}000(0.85)^3 \approx -2794.59$. After 3 years, the car loses about \$2,795 of value per year.
```

```{admonition} Solutions to Conceptual Understanding (17 to 19)
:class: dropdown
**17.** The classmate used the power rule. It works only when the base is the variable and the exponent is a constant. The derivative of $e^x$ is $e^x$.

**18.** The larger account grows 3 times as fast in dollars per year. By Rule 11.8.6, the rate is the same percent of the amount.

**19.** The two graphs have the same slope at every $x$. One is the other one, moved up by the constant $\ln 5 \approx 1.61$.
```

```{admonition} Solutions to Explore with tables and graphs (20 to 23)
:class: dropdown
**20.** $\displaystyle f'(x) = \frac1x$: 2, 1, 0.5, 0.1. The slope gets closer to 0, but it stays positive.

**21.** The slope is also 5. $e^x = 5$ gives $x = \ln 5 \approx 1.61$.

**22.** $D(10) = 5.73e^{0.78} \approx 12.50$ trillion dollars, and $D'(10) \approx 0.078 \cdot 12.50 \approx 0.97$ trillion dollars per year. The real average rate was $\dfrac{18.92 - 8.17}{10} \approx 1.08$, a little more.

**23.** (a) $5 \ln x$, so $\dfrac5x$. (b) $3x$, so $3$. (c) $x$, so $1$. (d) Nothing to simplify: $\dfrac{1}{x + 5}$.
```

```{admonition} Solutions to Challenge (24 and 25)
:class: dropdown
**24.** The exponent is $g(x) = x \ln a$, and $\ln a$ is a constant, so $g'(x) = \ln a$. The derivative is $e^{x \ln a} \cdot \ln a = (\ln a) \, a^x$.

**25.** $f'(x) = x \cdot (-0.5)e^{-0.5x} + e^{-0.5x} = e^{-0.5x}(1 - 0.5x)$. The exponential is never 0, so $1 - 0.5x = 0$ and $x = 2$.
```

## 11.8.11 Summary

The function $e^x$ is **its own derivative**. With an inside function, copy it and multiply: $\displaystyle \frac{d}{dx}\left(e^{g(x)}\right) = e^{g(x)} \cdot g'(x)$. For logarithms, $\displaystyle \frac{d}{dx}(\ln x) = \frac1x$ and $\displaystyle \frac{d}{dx}(\ln g(x)) = \frac{g'(x)}{g(x)}$. The properties of logarithms turn products into sums, so use them first. For another base $a$, there is an additional factor $\ln a$ or $\displaystyle \frac{1}{\ln a}$. If $y = y_0 e^{kt}$, the rate of change is always the same percent of the amount: $\displaystyle \frac{dy}{dt} = ky$.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for a friend who wants to start saving: *Why does the same account earn more dollars per year later?* Use the words **balance**, **percent** and **rate**.
```

**Looking ahead.** All our rules need a function that has a derivative. Section 11.9 shows where a derivative does not exist, and why this matters for prices, wages and taxes.

*Parallel reading:* E-text, Section 11.8 (Derivatives of Exponential and Logarithmic Functions).
