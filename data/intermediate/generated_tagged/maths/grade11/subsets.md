# Subsets and Power Set

Understanding subsets is a crucial step in learning about sets. It helps us see how different sets relate to one another based on their elements. For example, the set of students in a single class is a subset of the set of all students in the entire school. This relationship allows us to organize information and build more complex mathematical structures.

## Definition of a Subset

A set $A$ is called a subset of another set $B$ if every element of $A$ is also an element of $B$. This relationship is written using the symbol $\subset$. We can express this condition using an implication. If $a$ is an element of $A$, then $a$ must also be an element of $B$. In symbols, $A \subset B$ if $a \in A \Rightarrow a \in B$.

Every set is a subset of itself. This means $A \subset A$ is always true. Additionally, the empty set, denoted by $\phi$, is a subset of every set. This is because the empty set has no elements, so there is no element in $\phi$ that is not also in $B$.

## Proper Subsets and Equal Sets

When we have two sets, $A$ and $B$, there are a few possible relationships. If $A$ is a subset of $B$ but $A$ is not equal to $B$, then $A$ is called a proper subset of $B$. In this case, $B$ is called a superset of $A$.

Two sets $A$ and $B$ are equal if every element of $A$ is in $B$ and every element of $B$ is in $A$. This means they have exactly the same elements. If $A \subset B$ and $B \subset A$, then it must be that $A = B$.

## Subsets of Real Numbers

The set of real numbers, $\mathbf{R}$, contains many important subsets. For instance, the set of natural numbers $\mathbf{N}$, the set of integers $\mathbf{Z}$, and the set of rational numbers $\mathbf{Q}$ are all subsets of $\mathbf{R}$. The relationship between these specific subsets is $\mathrm{N} \subset \mathrm{Z} \subset \mathrm{Q}, \mathrm{Q} \subset \mathrm{R}$.

## Intervals as Subsets

We can also describe subsets of real numbers using intervals. An open interval, denoted by $(a, b)$, includes all real numbers $y$ such that $a < y < b$. The endpoints $a$ and $b$ are not included in this interval. A closed interval, denoted by $[a, b]$, includes all real numbers $x$ such that $a \leq x \leq b$.

There are also half-open intervals. The interval $[a, b)$ includes $a$ but excludes $b$, and is defined as $\{x : a \leq x < b\}$. The interval $(a, b]$ includes $b$ but excludes $a$, and is defined as $\{x : a < x \leq b\}$.

## Worked Example

Consider the sets $\mathrm{A} = \{1, 3, 5\}$ and $\mathrm{B} = \{x : x \text{ is an odd natural number less than } 6\}$. We want to determine if $A$ is a subset of $B$ and if $B$ is a subset of $A$.

Every element of $A$ is $1$, $3$, and $5$. Each of these numbers is an odd natural number less than $6$, so every element of $A$ is in $B$. This means $A \subset B$.

Now consider the set $B$. It contains all odd natural numbers less than $6$, which are $1$, $3$, and $5$. Since every element of $B$ is also in $A$, we have $B \subset A$.

Because $A \subset B$ and $B \subset A$, we can conclude that $A = B$ [S1].

## Key points

- A set $A$ is a subset of $B$ if every element of $A$ is also an element of $B$, written as $A \subset B$ [S1].
- Every set is a subset of itself, and the empty set is a subset of every set [S1].
- If $A$ is a subset of $B$ but $A \neq B$, then $A$ is a proper subset of $B$ [S1].
- Two sets are equal if they contain exactly the same elements [S3].
- Intervals like $(a, b)$, $[a, b]$, and $[a, b)$ are specific types of subsets of the real numbers [S2].

<!-- TERMS: subset, superset, proper subset, empty set, natural numbers, integers, rational numbers, real numbers, interval, open interval, closed interval, half-open interval -->