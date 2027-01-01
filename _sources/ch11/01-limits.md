# 11.1 Limits

Every month the U.S. government publishes the unemployment rate. The rate was 4.4% in September 2025 and 4.5% in November 2025. For October 2025 there is no rate at all. The government was shut down, so nobody collected the data, and the table has an empty cell.

We cannot say what the October rate *was*. But we can ask a different question: which number do the values *near* October point to? Calculus asks this question all the time. The answer is called a **limit**.

<!-- photo -->
```{figure} figures/photos/hiring.jpg
:alt: A Now Hiring sign for Chatham County, North Carolina, beside a sidewalk

Who is working and who is looking for work? A monthly survey answers this, except for October 2025. Photo: [DiscoA340](https://commons.wikimedia.org/wiki/File:%22Now_Hiring%22_Sign.jpg), logo design by Chatham County Government, [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
```
<!-- /photo -->

**Contents**

- 11.1.1 What a limit says
- 11.1.2 Read a limit from a graph
- 11.1.3 Properties of limits
- 11.1.4 Algebra you need: factoring
- 11.1.5 When substitution gives $\displaystyle \frac{0}{0}$
- 11.1.6 When a limit does not exist
- 11.1.7 A limit in business: the cost of a few more items
- 11.1.8 Step-by-step calculations
- 11.1.9 Use Python
- 11.1.10 Explore real data: the missing month
- 11.1.11 Exercises
- 11.1.12 Summary

```{admonition} Objectives for this section
**You will understand:**

- that a limit describes the values of a function *near* a point, not *at* the point;
- why a limit can exist where the function has no value;
- what $\displaystyle \frac{0}{0}$ tells you, and what it does not tell you.

**You will be able to:**

- estimate a limit from a table or a graph;
- find limits of polynomial and rational functions with algebra;
- find a limit by factoring when substitution gives $\displaystyle \frac{0}{0}$;
- decide when a limit does not exist, and say why;
- run a short Python program and read its table, graph or limit.
```

## 11.1.1 What a limit says

**Example 11.1.1 (A table from both sides).** Let

$$f(x) = \frac{x^2 + x - 12}{x - 3}.$$

What happens to $f(x)$ when $x$ is close to 3?

*Solution.* We cannot use $x = 3$, because the denominator would be 0. So we use numbers close to 3: three on its left (smaller) and three on its right (larger).

| $x$ | 2.9 | 2.99 | 2.999 | 3 | 3.001 | 3.01 | 3.1 |
|---|---|---|---|---|---|---|---|
| $f(x)$ | 6.9 | 6.99 | 6.999 | – | 7.001 | 7.01 | 7.1 |

The dash says that we do not use $x = 3$. From both sides, the values of $f(x)$ get closer and closer to 7. We write

$$\lim_{x \to 3} \frac{x^2 + x - 12}{x - 3} = 7,$$

and we say "the limit of $f(x)$ as $x$ approaches 3 is 7."

![The graph of f is a rising line with an open circle at the point (3, 7)](figures/fig_11_1_hole.png)

*Figure 11.1. The graph of $f$ has a hole at $(3, 7)$. The function has no value at $x = 3$, but the limit there is 7.*

```{admonition} Definition 11.1.1 (Limit, informal)
Let $f(x)$ be defined for all $x$ near $a$, except possibly at $a$ itself. We write

$$\lim_{x \to a} f(x) = L$$

if the values of $f(x)$ get as close as we like to the one number $L$ whenever $x$ is close enough to $a$, on both sides of $a$, with $x \neq a$.
```

The words "with $x \neq a$" matter. The limit does not use the value $f(a)$. That value may be equal to $L$, it may be a different number, or it may not exist.

```{admonition} How to Estimate a Limit with a Table
To estimate $\displaystyle\lim_{x \to a} f(x)$:

1. Choose three numbers on the left of $a$ and three numbers on the right. Use the distances 0.1, 0.01 and 0.001.
2. Find the value of $f$ at each number. Put a dash under $a$, because the limit does not use the value at $a$.

| $x$ | $a-0.1$ | $a-0.01$ | $a-0.001$ | $a$ | $a+0.001$ | $a+0.01$ | $a+0.1$ |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| $f(x)$ | $f(a-0.1)$ | $f(a-0.01)$ | $f(a-0.001)$ | – | $f(a+0.001)$ | $f(a+0.01)$ | $f(a+0.1)$ |

3. Read the second row from both ends toward the middle. If both sides approach the same number $L$, the limit is about $L$. If they do not, the limit does not exist.
4. Check the answer with a graph or with algebra, when you can.
```

**Example 11.1.2 (A limit we can only estimate, for now).** Estimate $\displaystyle\lim_{x \to 0} \frac{2^x - 1}{x}$ to three decimal places.

*Solution.* Substituting $x = 0$ gives $\displaystyle \frac{0}{0}$, and there is nothing to factor. Use a table.

| $x$ | $-0.1$ | $-0.01$ | $-0.001$ | 0 | $0.001$ | $0.01$ | $0.1$ |
|---|---|---|---|---|---|---|---|
| $\dfrac{2^x - 1}{x}$ | 0.66967 | 0.69075 | 0.69291 | – | 0.69339 | 0.69556 | 0.71773 |

The values from both sides approach a number near 0.693. A table is good evidence, but it is not a proof. In Section 11.8 you will see that the exact limit is $\ln 2$.

**Quick Check 1.** Use $x = 1.9$, $1.99$, $1.999$, $2.001$, $2.01$ and $2.1$ to estimate $\displaystyle\lim_{x \to 2} \frac{x^2 - 4}{x - 2}$.

```{admonition} Answer to Quick Check 1
:class: dropdown
| $x$ | 1.9 | 1.99 | 1.999 | 2 | 2.001 | 2.01 | 2.1 |
|---|---|---|---|---|---|---|---|
| $\dfrac{x^2 - 4}{x - 2}$ | 3.9 | 3.99 | 3.999 | – | 4.001 | 4.01 | 4.1 |

The limit appears to be 4.
```

## 11.1.2 Read a limit from a graph

To read $\displaystyle\lim_{x \to a} f(x)$ from a graph, follow the curve toward $x = a$ from the left, and then from the right. If both sides lead to the same height, that height is the limit. Ignore any separate dot at $x = a$.

- An **open circle** means the point is not on the graph.
- A **filled dot** shows the value of the function.

**Example 11.1.3.** Figure 11.2 shows a function $g$. Find each limit and each value.

![The graph of g: two line segments meet at an open circle at (1, 3), with a filled dot at (1, 1). At x = 4 the graph jumps from an open circle at (4, 0) to a filled dot at (4, 2)](figures/fig_11_2_read.png)

*Figure 11.2. The function $g$ for Example 11.1.3.*

<!-- live -->
**Interactive figure for Section 11.1: Move toward a point from both sides.** Move a slider with the mouse, with a finger, or with the arrow keys. The menu has more functions. To type one, choose **Your own** at the end of the menu.

<iframe class="live-figure" src="../_static/interactive/11-1.html" title="Interactive figure: Move toward a point from both sides" loading="lazy"></iframe>

<a href="../_static/interactive/11-1.html" target="_blank" rel="noopener">Open this figure in a new tab</a>

**Explore.** Choose Function 3 and make the distance small. Which number do both points approach? Is it the value at $x = 3$?

```{admonition} Answer
:class: dropdown
Both heights approach 1, so the limit is 1. The value at $x = 3$ is 3. They are different.
```
<!-- /live -->

| At | From the left | From the right | Limit | Value |
|---|---|---|---|---|
| $x = 1$ | 3 | 3 | $\displaystyle\lim_{x \to 1} g(x) = 3$ | $g(1) = 1$ |
| $x = 2$ | 2 | 2 | $\displaystyle\lim_{x \to 2} g(x) = 2$ | $g(2) = 2$ |
| $x = 4$ | 0 | 2 | does not exist | $g(4) = 2$ |

At $x = 1$ the limit and the value are different numbers. At $x = 2$ they agree. At $x = 4$ the two sides lead to different heights, so there is no single number $L$, and the limit does not exist.

```{admonition} Common Mistakes
:class: warning
**Reading the dot instead of the curve.** At $x = 1$ the dot is at height 1, but the curve leads to height 3. The limit is 3.

**Looking at one side only.** A limit needs both sides to agree.
```

## 11.1.3 Properties of limits

Tables take time. For most functions in this course there is a faster way, built from a few properties.

```{admonition} Property 11.1.2 (Properties of limits)
Let $a$, $c$, $A$ and $B$ be real numbers, with $\displaystyle\lim_{x \to a} f(x) = A$ and $\displaystyle\lim_{x \to a} g(x) = B$.

| Name | In words | In symbols |
|---|---|---|
| Constant | The limit of a constant is that constant. | $\displaystyle\lim_{x \to a} c = c$ |
| Identity | As $x$ approaches $a$, $x$ approaches $a$. | $\displaystyle\lim_{x \to a} x = a$ |
| Sum, difference | Take each limit, then add or subtract. | $\displaystyle\lim_{x \to a} [f(x) \pm g(x)] = A \pm B$ |
| Product | Take each limit, then multiply. | $\displaystyle\lim_{x \to a} [f(x) \cdot g(x)] = A \cdot B$ |
| Quotient | Take each limit, then divide, if $B \neq 0$. | $\displaystyle\lim_{x \to a} \frac{f(x)}{g(x)} = \frac{A}{B}$ |
| Power | Take the limit, then the power, if $A^r$ exists. | $\displaystyle\lim_{x \to a} [f(x)]^r = A^r$ |

For the power property we also need $[f(x)]^r$ to exist for $x$ near $a$.
```

**Example 11.1.4 (Use the properties).** Find $\displaystyle\lim_{x \to 2} (3x^2 - 5x + 4)$.

*Solution.*

$$\begin{aligned} \lim_{x \to 2} (3x^2 - 5x + 4) &= \lim_{x \to 2} 3x^2 - \lim_{x \to 2} 5x + \lim_{x \to 2} 4 && \text{sum and difference} \\ &= 3(2)^2 - 5(2) + 4 && \text{product, power, constant} \\ &= 12 - 10 + 4 = 6. \end{aligned}$$

The answer is what you get when you substitute 2 for $x$. This always works for polynomials. It works for quotients of polynomials too, if the denominator is not 0.

```{admonition} Rule 11.1.3 (Direct substitution)
**In words:** if a polynomial or a rational function is defined at $a$, its limit there is its value there.

**In symbols:** $\displaystyle\lim_{x \to a} f(x) = f(a)$.
```

**Example 11.1.5 (Direct substitution).**

(a) $\displaystyle\lim_{x \to 3} \frac{x^2 + 1}{2x - 1} = \frac{3^2 + 1}{2(3) - 1} = \frac{10}{5} = 2.$

(b) $\displaystyle\lim_{x \to 4} \sqrt{5x + 16} = \lim_{x \to 4} (5x + 16)^{1/2}$

$$= (5 \cdot 4 + 16)^{1/2} = 36^{1/2} = 6.$$

Part (b) uses the power property, because a square root is the power $\displaystyle \frac12$.

**Quick Check 2.** Find (a) $\displaystyle\lim_{x \to -1} (x^2 - 6x)$ and (b) $\displaystyle\lim_{x \to 5} \frac{x + 1}{x - 2}$.

```{admonition} Answer to Quick Check 2
:class: dropdown
(a) $(-1)^2 - 6(-1) = 1 + 6 = 7$.

(b) $\displaystyle \frac{5 + 1}{5 - 2} = \frac{6}{3} = 2$.
```

## 11.1.4 Algebra you need: factoring

In the next part we simplify fractions. To simplify a fraction, factor first and then cancel. Here are the patterns you need.

| Pattern | Rule | Example |
|---|---|---|
| Common factor | $ab + ac = a(b + c)$ | $x^2 + 2x = x(x + 2)$ |
| Difference of squares | $a^2 - b^2 = (a - b)(a + b)$ | $x^2 - 25 = (x - 5)(x + 5)$ |
| Trinomial, first coefficient 1 | $x^2 + (m + n)x + mn = (x + m)(x + n)$ | $x^2 - 3x - 10 = (x - 5)(x + 2)$ |
| Trinomial, other first coefficient | Try factor pairs, then multiply to check | $2x^2 + 5x - 3 = (2x - 1)(x + 3)$ |

**A useful shortcut.** If a polynomial is 0 at $x = a$, then $(x - a)$ is one of its factors. For example, $x^2 - 3x - 10$ is 0 at $x = 5$, so $(x - 5)$ must be a factor.

```{admonition} Common Mistakes
:class: warning
**Canceling terms.** You may cancel *factors*, which are multiplied. You may not cancel *terms*, which are added. In $\displaystyle \frac{x^2 + 3}{x + 3}$ nothing cancels.
```

## 11.1.5 When substitution gives $\displaystyle \frac{0}{0}$

If substitution gives $\displaystyle \frac{0}{0}$, the limit is not decided yet. The numerator and the denominator are both 0 at $a$, so $(x - a)$ is a factor of both. Cancel it. This is allowed because in a limit $x \neq a$, so $x - a$ is not 0.

In these notes, the common factor is always in a box.

**Example 11.1.6.** Find $\displaystyle\lim_{x \to 5} \frac{x^2 - 25}{x^2 - 3x - 10}$.

*Solution.* Substitution gives $\displaystyle \frac{25 - 25}{25 - 15 - 10} = \frac{0}{0}$. Factor, cancel and substitute again:

$$\begin{aligned} \lim_{x \to 5} \frac{x^2 - 25}{x^2 - 3x - 10} &= \lim_{x \to 5} \frac{\enclose{box}{(x - 5)}(x + 5)}{\enclose{box}{(x - 5)}(x + 2)} && \text{factor} \\[4pt] &= \lim_{x \to 5} \frac{x + 5}{x + 2} && \text{cancel the common factor} \\[4pt] &= \frac{5 + 5}{5 + 2} = \frac{10}{7}. && \text{substitute} \end{aligned}$$

**Example 11.1.7.** Find $\displaystyle\lim_{x \to -2} \frac{x^2 + 2x}{x^2 - 4}$.

*Solution.* Substitution gives $\displaystyle \frac{4 - 4}{4 - 4} = \frac{0}{0}$. Since $a = -2$, the common factor is $x - (-2) = x + 2$:

$$\lim_{x \to -2} \frac{x\,\enclose{box}{(x + 2)}}{(x - 2)\,\enclose{box}{(x + 2)}} = \lim_{x \to -2} \frac{x}{x - 2} = \frac{-2}{-4} = \frac12.$$

```{admonition} Common Mistakes
:class: warning
**Saying $\displaystyle \frac{0}{0} = 0$ or $\displaystyle \frac{0}{0} = 1$.** The symbol $\displaystyle \frac{0}{0}$ is not a number. In Example 11.1.6 it led to $\displaystyle \frac{10}{7}$, and in Example 11.1.7 it led to $\displaystyle \frac12$.

**Saying $\displaystyle \frac{0}{0}$ means "does not exist."** It means "not decided yet." Do more algebra.

**Dropping the limit sign too early.** Write $\displaystyle \lim$ on every line until you substitute.
```

**Quick Check 3.** Find $\displaystyle\lim_{x \to 1} \frac{x^2 + 4x - 5}{x - 1}$.

```{admonition} Answer to Quick Check 3
:class: dropdown
Substitution gives $\displaystyle \frac{0}{0}$. Factor and cancel:

$$\lim_{x \to 1} \frac{\enclose{box}{(x - 1)}(x + 5)}{\enclose{box}{(x - 1)}} = \lim_{x \to 1} (x + 5) = 6.$$
```

## 11.1.6 When a limit does not exist

A limit fails to exist when the values of $f(x)$ do not approach one single number. Two cases are common in this course.

**Example 11.1.8 (The values grow without bound).** Find $\displaystyle\lim_{x \to 3} \frac{x + 2}{x - 3}$, if it exists.

*Solution.* Substitution gives $\displaystyle \frac{5}{0}$. The numerator is not 0, so there is no common factor to cancel. Look at a table.

| $x$ | 2.9 | 2.99 | 2.999 | 3 | 3.001 | 3.01 | 3.1 |
|---|---|---|---|---|---|---|---|
| $\dfrac{x + 2}{x - 3}$ | $-49$ | $-499$ | $-4999$ | – | 5001 | 501 | 51 |

From the left the values become large and negative. From the right they become large and positive. They do not approach a number, so the limit does not exist.

**Example 11.1.9 (The two sides disagree).** A delivery company charges \$5 for a package of up to 1 pound and \$8 for a package over 1 pound and up to 2 pounds. (These prices are made up.) Let $D(w)$ be the price in dollars for $w$ pounds. Find $\displaystyle\lim_{w \to 1} D(w)$, if it exists.

*Solution.* For $w$ a little less than 1, the price is 5. For $w$ a little more than 1, the price is 8. The two sides approach different numbers, so the limit does not exist. The price $D(1) = 5$ does exist.

![Left, the graph of (x + 2) over (x - 3) falls without bound on the left of x = 3 and rises without bound on the right. Right, the delivery price jumps from 5 to 8 dollars at 1 pound](figures/fig_11_3_fail.png)

*Figure 11.3. Two ways for a limit to fail. Left: the values grow without bound. Right: the two sides disagree.*

```{admonition} Method 11.1.4 (Find the limit of a rational function)
1. **Substitute** $x = a$.
2. **Read the result.**

| Substitution gives | What it means | What to do |
|---|---|---|
| a number | That number is the limit. | Stop. |
| $\displaystyle \frac{0}{0}$ | Not decided yet. | Go to step 3. |
| $\displaystyle \frac{\text{nonzero}}{0}$ | The limit does not exist. | Stop, and say why. |

3. **Factor** the top and the bottom, and **cancel** the common factor.
4. **Substitute again**, starting at step 1.
5. **Check** with one value of $x$ on each side of $a$.
```

## 11.1.7 A limit in business: the cost of a few more items

**Example 11.1.10 (T-shirts).** A student club prints T-shirts. The cost of $x$ shirts, in dollars, is

$$C(x) = 0.02x^2 + 5x + 400.$$

(This is a made-up cost function.) The club has ordered 50 shirts and might change the order to $x$ shirts. The cost for each additional shirt is

$$\frac{C(x) - C(50)}{x - 50} \quad \text{dollars per shirt.}$$

What does this approach when $x$ is close to 50?

*Solution.* First, $C(50) = 0.02(2500) + 250 + 400 = 700$. Substituting $x = 50$ gives $\displaystyle \frac{0}{0}$: no extra shirts and no extra cost. Factor the numerator:

$$\begin{aligned} C(x) - 700 &= 0.02x^2 + 5x - 300 \\ &= 0.02(x^2 + 250x - 15{,}000) \\ &= 0.02(x - 50)(x + 300). \end{aligned}$$

So

$$\lim_{x \to 50} \frac{0.02\,\enclose{box}{(x - 50)}(x + 300)}{\enclose{box}{(x - 50)}} = \lim_{x \to 50} 0.02(x + 300) = 0.02(350) = 7.$$

Near an order of 50 shirts, each additional shirt costs about \$7. A table agrees.

| $x$ | 49.9 | 49.99 | 49.999 | 50 | 50.001 | 50.01 | 50.1 |
|---|---|---|---|---|---|---|---|
| Dollars per additional shirt | 6.998 | 6.9998 | 6.99998 | – | 7.00002 | 7.0002 | 7.002 |

Remember this fraction. In Section 11.3 it becomes a rate of change, and in Section 11.4 its limit becomes the *derivative*, $C'(50)$.

## 11.1.8 Step-by-step calculations

Each example follows Method 11.1.4, with every step shown.

**Step-by-step 1 (Substitution is enough).** Find $\displaystyle\lim_{x \to 2} \frac{x^3 - 4x + 6}{x + 3}$.

| Step | Work |
|---|---|
| 1. Substitute in the numerator. | $2^3 - 4(2) + 6 = 8 - 8 + 6 = 6$ |
| 2. Substitute in the denominator. | $2 + 3 = 5$ |
| 3. Read the result. | $\displaystyle \frac{6}{5}$ is a number, so we are done. |
| **Limit** | $\displaystyle \frac65 = 1.2$ |

**Step-by-step 2 (Factor and cancel).** Find $\displaystyle\lim_{x \to -3} \frac{2x^2 + 5x - 3}{x + 3}$.

| Step | Work |
|---|---|
| 1. Substitute in the numerator. | $2(-3)^2 + 5(-3) - 3 = 18 - 15 - 3 = 0$ |
| 2. Substitute in the denominator. | $-3 + 3 = 0$ |
| 3. Read the result. | $\displaystyle \frac00$: not decided yet. |
| 4. Name the common factor. | $x - (-3) = x + 3$ |
| 5. Factor the numerator. | $2x^2 + 5x - 3 = (2x - 1)\enclose{box}{(x + 3)}$ |
| 6. Multiply to check. | $2x^2 + 6x - x - 3 = 2x^2 + 5x - 3$ |
| 7. Cancel. | $\displaystyle\lim_{x \to -3} \frac{(2x - 1)\enclose{box}{(x + 3)}}{\enclose{box}{(x + 3)}} = \lim_{x \to -3} (2x - 1)$ |
| 8. Substitute again. | $2(-3) - 1 = -7$ |
| **Limit** | $-7$ |

*Check:* at $x = -3.01$ the fraction is $-7.02$, and at $x = -2.99$ it is $-6.98$.

**Step-by-step 3 (A fraction inside a fraction).** Find $\displaystyle\lim_{x \to 4} \frac{\frac1x - \frac14}{x - 4}$.

| Step | Work |
|---|---|
| 1. Substitute. | $\displaystyle \frac14 - \frac14 = 0$ and $4 - 4 = 0$, so $\displaystyle \frac00$: not decided yet. |
| 2. Write the numerator with one denominator. | $\displaystyle \frac1x - \frac14 = \frac{4}{4x} - \frac{x}{4x} = \frac{4 - x}{4x}$ |
| 3. Take out $-1$. | $4 - x = -(x - 4)$ |
| 4. Divide by $x - 4$. | $\displaystyle \frac{-(x - 4)}{4x} \cdot \frac{1}{x - 4}$ |
| 5. Cancel. | $\displaystyle\lim_{x \to 4} \frac{-\enclose{box}{(x - 4)}}{4x\,\enclose{box}{(x - 4)}} = \lim_{x \to 4} \frac{-1}{4x}$ |
| 6. Substitute again. | $\displaystyle \frac{-1}{4(4)} = -\frac{1}{16}$ |
| **Limit** | $\displaystyle -\frac{1}{16} = -0.0625$ |

**Step-by-step 4 (Revenue).** The revenue from $x$ items is $R(x) = 60x - 0.5x^2$ dollars (a made-up function). Find $\displaystyle\lim_{x \to 20} \frac{R(x) - R(20)}{x - 20}$ and give its units.

| Step | Work |
|---|---|
| 1. Find $R(20)$. | $60(20) - 0.5(20)^2 = 1200 - 200 = 1000$ |
| 2. Write the numerator. | $60x - 0.5x^2 - 1000$ |
| 3. Take out $-0.5$. | $-0.5(x^2 - 120x + 2000)$ |
| 4. Factor the trinomial. | $x^2 - 120x + 2000 = (x - 20)(x - 100)$ |
| 5. Cancel. | $\displaystyle\lim_{x \to 20} \frac{-0.5\,\enclose{box}{(x - 20)}(x - 100)}{\enclose{box}{(x - 20)}} = \lim_{x \to 20} -0.5(x - 100)$ |
| 6. Substitute. | $-0.5(20 - 100) = -0.5(-80) = 40$ |
| **Limit** | \$40 per item |

*In words:* when about 20 items are sold, one more item brings in about \$40.

### Check a limit with the TI-84

Check Step-by-step 2 with a table.

1. Press <kbd>y=</kbd>. For `Y1` type <kbd>(</kbd> `2` <kbd>X,T,θ,n</kbd> <kbd>x<sup>2</sup></kbd> <kbd>+</kbd> `5` <kbd>X,T,θ,n</kbd> <kbd>-</kbd> `3` <kbd>)</kbd> <kbd>÷</kbd> <kbd>(</kbd> <kbd>X,T,θ,n</kbd> <kbd>+</kbd> `3` <kbd>)</kbd>.
2. Press <kbd>2nd</kbd> <kbd>window</kbd> (**TBLSET**). Beside `Indpnt`, choose **Ask**.
3. Press <kbd>2nd</kbd> <kbd>graph</kbd> (**TABLE**). Type `-3.1`, `-3.01`, `-3.001`, `-2.999`, `-2.99` and `-2.9`, with <kbd>enter</kbd> after each one. Use the <kbd>(−)</kbd> key for the negative sign.

The table shows $-7.2$, $-7.02$, $-7.002$, $-6.998$, $-6.98$ and $-6.8$. From both sides the values approach $-7$.

```{admonition} Common calculator errors
:class: warning
| What you see | Likely cause | Fix |
|---|---|---|
| Values that do not settle near the limit | Missing parentheses: `X²-25/X-5` means $\displaystyle x^2 - \frac{25}{x} - 5$ | Put the whole numerator and the whole denominator in parentheses |
| `ERROR` in the table at $x = a$ | The function is not defined there | Nothing is wrong. Use values near $a$ |
| `ERROR: SYNTAX` | The subtraction key was used for a negative number | Use <kbd>(−)</kbd> for a negative number |
| Values that settle, then jump or become 0 | $x$ is too close to $a$, and the calculator has rounded | Stop at about 0.001 or 0.0001 from $a$ |
```

## 11.1.9 Use Python

Python is a free language that people use every day to analyze data. You do not need to know how to program. Every block below is complete: run it as it is, and it gives the result shown under it.

**How to run a block.**

1. Open [Google Colab](https://colab.research.google.com/) and choose **New notebook**. You need a Google account. There is nothing to install.
2. Copy a whole block, paste it in the empty cell, and press <kbd>Shift</kbd> <kbd>Enter</kbd>.
3. To try your own numbers, change only the lines marked `# CHANGE`. Then run the cell again.

All the blocks are also in one notebook, {download}`Section_11.1_Python.ipynb <notebooks/Section_11.1_Python.ipynb>`. In Colab, choose **File > Upload notebook** to open it.

**Python Example 1 (A table from both sides).** This block makes the table of Example 11.1.1, with $f(x) = \dfrac{x^2 + x - 12}{x - 3}$ and $a = 3$.

```python
import pandas as pd

def f(x):
    return (x**2 + x - 12) / (x - 3)     # CHANGE the function here

a = 3                                    # CHANGE the number x approaches

points = [a - 0.1, a - 0.01, a - 0.001, a + 0.001, a + 0.01, a + 0.1]
table = pd.DataFrame([points, [f(x) for x in points]], index=["x", "f(x)"])
print(table.round(5).to_string(header=False))
```

*Result:*

```text
x     2.9  2.99  2.999  3.001  3.01  3.1
f(x)  6.9  6.99  6.999  7.001  7.01  7.1
```

*Read it:* the first three columns are on the left of 3, and the last three are on the right. From both ends toward the middle, the values approach 7. The program leaves out $x = 3$, because the denominator would be 0. In Python, `**` means a power and `*` means multiply.

**Python Example 2 (A graph with a hole).** This block draws the same function and puts an open circle where $f$ has no value.

```python
import numpy as np
import matplotlib.pyplot as plt

def f(x):
    return (x**2 + x - 12) / (x - 3)     # CHANGE the function here

a = 3                                    # CHANGE the number x approaches
left, right = 0, 6                       # CHANGE the part of the x-axis to show

height = (f(a - 0.0001) + f(a + 0.0001)) / 2      # the value that f approaches
x1 = np.linspace(left, a - 0.0001, 200)
x2 = np.linspace(a + 0.0001, right, 200)

plt.plot(x1, f(x1), color="navy")
plt.plot(x2, f(x2), color="navy")
plt.plot(a, height, "o", markerfacecolor="white", markeredgecolor="navy", markersize=9)
plt.title(f"Hole at x = {a}, y = {height:.4g}")
plt.xlabel("x")
plt.ylabel("f(x)")
plt.grid(alpha=0.3)
plt.show()
```

*Result:*

![Python graph of f, a rising line from (0, 4) to (6, 10) with an open circle at (3, 7)](figures/python/py_11_1_2.png)

*Read it:* the title gives the hole, $(3, 7)$. Use this block only for a graph with a hole. It would draw a wrong circle where the values grow without bound.

**Python Example 3 (Exact limits).** The `sympy` tool does algebra, so it gives exact answers. This block checks Examples 11.1.6, 11.1.7, 11.1.2 and 11.1.8.

```python
from sympy import symbols, limit

x = symbols("x")

problems = [                             # CHANGE: (function, number x approaches)
    ((x**2 - 25) / (x**2 - 3*x - 10), 5),
    ((x**2 + 2*x) / (x**2 - 4), -2),
    ((2**x - 1) / x, 0),
    ((x + 2) / (x - 3), 3),
]

for f, a in problems:
    from_left = limit(f, x, a, "-")
    from_right = limit(f, x, a, "+")
    if from_left == from_right and from_left.is_finite:
        answer = from_left
    else:
        answer = f"does not exist (left: {from_left}, right: {from_right})"
    print(f"x -> {a}:  {answer}")
```

*Result:*

```text
x -> 5:  10/7
x -> -2:  1/2
x -> 0:  log(2)
x -> 3:  does not exist (left: -oo, right: oo)
```

*Read it:* the first two answers are the ones we found by factoring. In Python, `log(2)` means the natural logarithm, $\ln 2$. The symbol `oo` means that the values grow without bound, so the last limit does not exist.

Python gives the answer, not the reasons. On a test you show the factoring and the steps yourself.

```{admonition} If Python shows an error
:class: warning
Read the *last* line of the message first.

| Last line starts with | Likely cause | Fix |
|---|---|---|
| `ZeroDivisionError` | You computed $f(a)$ itself, and the denominator is 0 | Use values near $a$ |
| `SyntaxError` | `2x` in place of `2*x`, or a missing parenthesis | Write every `*`, and count the parentheses |
| `TypeError` with `^` in it | `x^2` in place of `x**2` | Use `**` for powers |
| `NameError` | Part of the block was not copied | Copy the whole block again, from the first `import` |
| `IndentationError` | The spaces at the start of a line were lost | Copy the block again, and keep the spaces |
```

**Try it.** In Python Example 1, change the function to `(x**2 - 16) / (x - 4)` and change `a` to 4. What limit does the table suggest?

```{admonition} Answer to Try it
:class: dropdown
The values on the left are 7.9, 7.99 and 7.999. The values on the right are 8.1, 8.01 and 8.001. The limit appears to be 8, as in Exercise 8.
```

## 11.1.10 Explore real data: the missing month

Here is the unemployment rate from the opening. Let $t$ be the number of months after October 2025, so October is $t = 0$. Let $U(t)$ be the rate in percent.

| Month | Jul 2025 | Aug | Sep | **Oct** | Nov | Dec | Jan 2026 |
|---|---|---|---|---|---|---|---|
| $t$ | $-3$ | $-2$ | $-1$ | **0** | 1 | 2 | 3 |
| $U(t)$ (percent) | 4.3 | 4.3 | 4.4 | **no value** | 4.5 | 4.4 | 4.3 |

**Example 11.1.11 (A line with a hole).** Use the two closest months to model the rate near October. What limit does the model give at $t = 0$?

*Solution.* The line through $(-1, 4.4)$ and $(1, 4.5)$ has slope

$$\frac{4.5 - 4.4}{1 - (-1)} = \frac{0.1}{2} = 0.05,$$

and it is $L(t) = 4.45 + 0.05t$. Leave out $t = 0$, because October has no value. Then

$$\lim_{t \to 0} L(t) = 4.45 + 0.05(0) = 4.45.$$

![Unemployment rate for July 2025 to January 2026 with no point for October, and a line through September and November with an open circle at 4.45](figures/fig_11_4_missing.png)

*Figure 11.4. The rates with the line through September and November. The open circle is the limit of the model, 4.45. It is not a data value.*

**What the limit does and does not say.** The number 4.45 is the limit of *our model*. It is not the October unemployment rate, which nobody measured. Monthly data can come only within one month of October, while a true limit needs values as close as we like. A model fills that gap with an assumption: here, that the rate changed along a line.

**Python Example 4 (The missing month).** This block stores the rates in a table, finds the empty month, computes the model and draws the graph.

```python
import pandas as pd
import matplotlib.pyplot as plt

# U.S. unemployment rate in percent (UNRATE, from FRED). None means no data.
data = pd.DataFrame({
    "month": ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan"],
    "t": [-3, -2, -1, 0, 1, 2, 3],
    "rate": [4.3, 4.3, 4.4, None, 4.5, 4.4, 4.3],
})
t1, t2 = -1, 1                           # CHANGE the two months for the line

print("Months with no data:", list(data[data["rate"].isna()]["month"]))

rate = data.set_index("t")["rate"]
slope = (rate[t2] - rate[t1]) / (t2 - t1)
model_limit = rate[t1] + slope * (0 - t1)
print(f"Slope of the line: {slope:.3f} percentage points per month")
print(f"Limit of the model as t approaches 0: {model_limit:.2f} percent")

plt.plot([t1, t2], [rate[t1], rate[t2]], color="firebrick", label="model")
plt.plot(data["t"], data["rate"], "o", color="navy", label="data")
plt.plot(0, model_limit, "o", markerfacecolor="white", markeredgecolor="firebrick", label="limit of the model")
plt.xticks(data["t"], data["month"])
plt.xlabel("month (July 2025 to January 2026)")
plt.ylabel("unemployment rate (percent)")
plt.legend()
plt.show()
```

*Result:*

```text
Months with no data: ['Oct']
Slope of the line: 0.050 percentage points per month
Limit of the model as t approaches 0: 4.45 percent
```

![Python graph of the seven months with a gap at October, a red line from September to November and an open circle at 4.45](figures/python/py_11_1_4.png)

*Read it:* Python found the empty month by itself. The slope and the limit agree with Example 11.1.11. You can also use this block for Exercise 24: change `t1, t2 = -1, 1` to `t1, t2 = -2, 2`.

*Data source:* U.S. Bureau of Labor Statistics, Unemployment Rate (UNRATE), seasonally adjusted, from [FRED, Federal Reserve Bank of St. Louis](https://fred.stlouisfed.org/series/UNRATE), accessed December 28, 2026. The reason for the missing month is in the Bureau's [Employment Situation release for December 2025](https://www.bls.gov/news.release/archives/empsit_01092026.htm). The model is our own.

## 11.1.11 Exercises

### Quick Check

1. True or false: if $\displaystyle\lim_{x \to 2} f(x) = 5$, then $f(2) = 5$.
2. Use the table to estimate $\displaystyle\lim_{x \to 3} k(x)$.

   | $x$ | 2.9 | 2.99 | 2.999 | 3 | 3.001 | 3.01 | 3.1 |
   |---|---|---|---|---|---|---|---|
   | $k(x)$ | 10.7 | 10.97 | 10.997 | – | 11.003 | 11.03 | 11.3 |

3. You substitute $x = a$ and get $\displaystyle \frac00$. What do you know about the limit?

### Basic Practice

Find each limit. If it does not exist, say why.

4. $\displaystyle\lim_{x \to 3} (2x^2 - 4x + 1)$
5. $\displaystyle\lim_{x \to -1} (x^3 + 5x)$
6. $\displaystyle\lim_{x \to 6} \sqrt{2x + 4}$
7. $\displaystyle\lim_{x \to 2} \frac{x^2 + 3x}{x + 8}$
8. $\displaystyle\lim_{x \to 4} \frac{x^2 - 16}{x - 4}$
9. $\displaystyle\lim_{x \to -5} \frac{x^2 + 3x - 10}{x + 5}$
10. $\displaystyle\lim_{x \to 1} \frac{x^2 - 6x + 5}{x^2 - 1}$
11. $\displaystyle\lim_{x \to 0} \frac{x^2 + 7x}{3x}$
12. $\displaystyle\lim_{x \to 2} \frac{x + 4}{x - 2}$
13. $\displaystyle\lim_{x \to 3} \frac{3x^2 - 8x - 3}{x - 3}$

### Applications

The functions and prices in this part are made up.

14. **Average cost.** The cost of $x$ candles is $C(x) = 0.1x^2 + 4x + 150$ dollars. The average cost is $\displaystyle \bar{C}(x) = \frac{C(x)}{x}$. Find $\displaystyle\lim_{x \to 50} \bar{C}(x)$, with units.
15. **A few more candles.** For the same $C(x)$, find $\displaystyle\lim_{x \to 10} \frac{C(x) - C(10)}{x - 10}$. Give the units, and say in one sentence what the number means.
16. **Parking.** A garage charges \$4 for up to 1 hour, and \$7 for more than 1 hour and up to 2 hours. Let $G(t)$ be the price for $t$ hours. Find each limit, if it exists: (a) $\displaystyle\lim_{t \to 0.5} G(t)$, (b) $\displaystyle\lim_{t \to 1} G(t)$, (c) $\displaystyle\lim_{t \to 1.5} G(t)$.
17. **Profit.** The profit from $x$ items is $P(x) = -0.2x^2 + 30x - 400$ dollars. Find $\displaystyle\lim_{x \to 40} P(x)$, with units.

### Conceptual Understanding

18. **Valid or invalid?** "The value $f(4)$ is undefined, so $\displaystyle\lim_{x \to 4} f(x)$ does not exist."
19. **Find the mistake.** A student writes $\displaystyle\lim_{x \to 4} \frac{x^2 - 16}{x - 4} = \frac00 = 0$. What is wrong?
20. **Find the mistake.** For $\displaystyle\lim_{x \to 2} \frac{x^2 + 3}{x + 3}$, a student cancels the 3s, gets $\displaystyle \frac{x^2}{x} = x$, and answers 2. Find the correct limit.
21. Explain why we may cancel $x - a$ in a limit, even though $x - a = 0$ when $x = a$.

### Explore with tables and graphs

22. **Table.** Use Python Example 1 or a calculator to complete the table to five decimal places. Then estimate $\displaystyle\lim_{x \to 0} \frac{3^x - 1}{x}$ to two decimal places.

    | $x$ | $-0.1$ | $-0.01$ | $-0.001$ | 0 | $0.001$ | $0.01$ | $0.1$ |
    |---|---|---|---|---|---|---|---|
    | $\dfrac{3^x - 1}{x}$ | | | | – | | | |

23. **Graph.** Use Figure 11.5 to find (a) $\displaystyle\lim_{x \to -1} q(x)$, (b) $q(-1)$, (c) $\displaystyle\lim_{x \to 0} q(x)$, (d) $\displaystyle\lim_{x \to 2} q(x)$, and (e) $q(2)$.

    ![The graph of q has an open circle at (-1, 2) and no dot there. At x = 2 it jumps from an open circle at (2, -1) to a filled dot at (2, 1)](figures/fig_11_5_exercise.png)

    *Figure 11.5. The function $q$ for Exercise 23.*

24. **Real data.** In Section 11.1.10, use August $(-2, 4.3)$ and December $(2, 4.4)$ in place of September and November. Find the line and its limit as $t \to 0$. Why is the answer different from 4.45? Which one would you trust more?
25. **Draw.** Sketch the graph of a function with $\displaystyle\lim_{x \to 2} f(x) = 4$ and $f(2) = 1$.

### Challenge

26. Find $\displaystyle\lim_{x \to 4} \frac{\sqrt{x + 5} - 3}{x - 4}$. (Multiply the numerator and the denominator by $\sqrt{x + 5} + 3$.)
27. Find the number $k$ for which $\displaystyle\lim_{x \to 4} \frac{x^2 + kx - 12}{x - 4}$ exists. Then find the limit.
28. Find $\displaystyle\lim_{h \to 0} \frac{(5 + h)^2 - 25}{h}$.

### Solutions

```{admonition} Solutions to Quick Check
:class: dropdown
**1.** False. The limit depends only on values near 2. The value $f(2)$ may be different, or it may not exist.

**2.** The values approach 11 from both sides, so the limit appears to be 11.

**3.** Nothing yet. The limit may exist or not. Factor, cancel and substitute again.
```

```{admonition} Solutions to Basic Practice
:class: dropdown
**4.** $2(9) - 4(3) + 1 = 18 - 12 + 1 = 7$.

**5.** $(-1)^3 + 5(-1) = -1 - 5 = -6$.

**6.** $\sqrt{2(6) + 4} = \sqrt{16} = 4$.

**7.** $\displaystyle \frac{4 + 6}{2 + 8} = \frac{10}{10} = 1$.

**8.** $\displaystyle \frac00$, so factor:

$$\lim_{x \to 4} \frac{\enclose{box}{(x - 4)}(x + 4)}{\enclose{box}{(x - 4)}} = \lim_{x \to 4} (x + 4) = 8.$$

**9.** $\displaystyle \frac00$, so factor:

$$\lim_{x \to -5} \frac{\enclose{box}{(x + 5)}(x - 2)}{\enclose{box}{(x + 5)}} = \lim_{x \to -5} (x - 2) = -7.$$

**10.** $\displaystyle \frac00$, so factor:

$$\lim_{x \to 1} \frac{\enclose{box}{(x - 1)}(x - 5)}{\enclose{box}{(x - 1)}(x + 1)} = \lim_{x \to 1} \frac{x - 5}{x + 1} = \frac{-4}{2} = -2.$$

**11.** $\displaystyle \frac00$, so factor:

$$\lim_{x \to 0} \frac{\enclose{box}{x}\,(x + 7)}{3\,\enclose{box}{x}} = \lim_{x \to 0} \frac{x + 7}{3} = \frac73.$$

**12.** Substitution gives $\displaystyle \frac60$. The limit does not exist. The values are large and negative on the left of 2, and large and positive on the right.

**13.** $\displaystyle \frac00$, so factor:

$$\lim_{x \to 3} \frac{(3x + 1)\enclose{box}{(x - 3)}}{\enclose{box}{(x - 3)}} = \lim_{x \to 3} (3x + 1) = 10.$$
```

```{admonition} Solutions to Applications
:class: dropdown
**14.** $C(50) = 0.1(2500) + 200 + 150 = 600$, so $\displaystyle \bar{C}(50) = \frac{600}{50} = 12$. The limit is \$12 per candle.

**15.** $C(10) = 10 + 40 + 150 = 200$. Then

$$C(x) - 200 = 0.1x^2 + 4x - 50 = 0.1(x^2 + 40x - 500) = 0.1(x - 10)(x + 50),$$

$$\lim_{x \to 10} \frac{0.1\,\enclose{box}{(x - 10)}(x + 50)}{\enclose{box}{(x - 10)}} = 0.1(60) = 6.$$

The limit is \$6 per candle. When about 10 candles are made, one more candle costs about \$6.

**16.** (a) 4. (b) Does not exist: the price is 4 just before 1 hour and 7 just after. (c) 7.

**17.** $-0.2(1600) + 1200 - 400 = -320 + 1200 - 400 = 480$. The limit is \$480.
```

```{admonition} Solutions to Conceptual Understanding
:class: dropdown
**18.** Invalid. The limit does not use $f(4)$. In Example 11.1.1, $f(3)$ is undefined and the limit is 7.

**19.** $\displaystyle \frac00$ is not a number, so it is not equal to 0. It means that more algebra is needed. The limit is 8 (Exercise 8).

**20.** The 3s are terms, not factors, so they do not cancel. Substitute: $\displaystyle \frac{2^2 + 3}{2 + 3} = \frac75$.

**21.** In a limit as $x \to a$ we use only values with $x \neq a$. For these, $x - a$ is not 0, so dividing by it is allowed.
```

```{admonition} Solutions to Explore with tables and graphs
:class: dropdown
**22.** The values are 1.04042, 1.09260, 1.09801, 1.09922, 1.10467 and 1.16123. The limit is about 1.10. (The exact value is $\ln 3 \approx 1.0986$.)

**23.** (a) 2. (b) Undefined: there is an open circle and no dot. (c) 1. (d) Does not exist: the left side leads to $-1$ and the right side to 1. (e) 1.

**24.** The slope is $\displaystyle \frac{4.4 - 4.3}{2 - (-2)} = 0.025$. The midpoint of the two points is at $t = 0$, so the line is $4.35 + 0.025t$ and the limit is 4.35. The answer changed because a different model was used. September and November are closer to October, so 4.45 uses better evidence for a limit. Neither number is the October rate.

**25.** Answers vary. The curve must lead to height 4 from both sides of $x = 2$, with an open circle at $(2, 4)$ and a filled dot at $(2, 1)$.
```

```{admonition} Solutions to Challenge
:class: dropdown
**26.** $\displaystyle \frac00$. Multiply as suggested:

$$\frac{\sqrt{x + 5} - 3}{x - 4} \cdot \frac{\sqrt{x + 5} + 3}{\sqrt{x + 5} + 3} = \frac{(x + 5) - 9}{(x - 4)(\sqrt{x + 5} + 3)} = \frac{\enclose{box}{(x - 4)}}{\enclose{box}{(x - 4)}(\sqrt{x + 5} + 3)}.$$

The limit is $\displaystyle \frac{1}{\sqrt9 + 3} = \frac16$.

**27.** The denominator is 0 at $x = 4$, so the numerator must also be 0 there: $16 + 4k - 12 = 0$, which gives $k = -1$. Then

$$\lim_{x \to 4} \frac{\enclose{box}{(x - 4)}(x + 3)}{\enclose{box}{(x - 4)}} = 7.$$

**28.**

$$\lim_{h \to 0} \frac{25 + 10h + h^2 - 25}{h} = \lim_{h \to 0} \frac{\enclose{box}{h}\,(10 + h)}{\enclose{box}{h}} = \lim_{h \to 0} (10 + h) = 10.$$
```

## 11.1.12 Summary

The **limit** of $f(x)$ as $x$ approaches $a$ is the one number that $f(x)$ approaches from both sides. It does not depend on $f(a)$. You can estimate a limit with a **table** or a **graph**, and you can often find it exactly with **algebra**. Substitute first. If you get a number, that is the limit. If you get $\displaystyle \frac00$, factor, cancel the common factor and substitute again. If you get a nonzero number over 0, the limit does not exist. A limit also fails to exist when the two sides approach different numbers.

```{admonition} Say it out loud
:class: note
Prepare a 60-second explanation for a classmate: *How can a function have a limit at a point where it has no value?* Use the words **near**, **both sides** and **hole**.
```

**Looking ahead.** In Example 11.1.9 the two sides disagreed. Section 11.2 gives each side its own limit, and it describes what happens when values grow without bound.

*Parallel reading:* E-text, Section 11.1 (Limits).
