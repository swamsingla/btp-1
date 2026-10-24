# Cartesian Product of Sets

When you are packing a suitcase, you might pair every shirt with every pair of trousers. If you have 2 shirts and 3 pairs of trousers, you can create 6 distinct outfits. This is exactly what the Cartesian product of sets does: it pairs every element from one set with every element from another set. The result is a new set of ordered pairs. This concept is fundamental in mathematics because it allows us to construct coordinates in geometry and model relationships between different categories.

## Ordered Pairs and the Definition

An ordered pair of elements taken from any two sets $P$ and $Q$ is a pair of elements written in small brackets and grouped together in a particular order, i.e., $(p,q), p \in \mathrm{P}$ and $q \in \mathrm{Q}$ [S1]. The order in which these elements are paired is crucial. For example, the code $(\mathrm{DL}, 01)$ will not be the same as the code $(\mathrm{01}, \mathrm{DL})$ [S1].

Definition 1: Given two non-empty sets $P$ and $Q$. The Cartesian product $P \times Q$ is the set of all ordered pairs of elements from $P$ and $Q$, i.e.,
$$
\mathrm{P} \times \mathrm{Q} = \{(  (p, q): p \in \mathrm{P}, q \in \mathrm{Q}   \}
$$
If either $\mathrm{P}$ or $\mathrm{Q}$ is the null set, then $\mathrm{P} \times \mathrm{Q}$ will also be empty set, i.e., $\mathrm{P} \times \mathrm{Q} = \phi$ [S1].

## Calculating the Number of Elements

If there are $p$ elements in $A$ and $q$ elements in $B$, then there will be $pq$ elements in $A \times B$, i.e., if $n(A) = p$ and $n(B) = q$, then $n(A \times B) = pq$ [S1]. This is because each element of the first set is paired with every element of the second set.

Consider the two sets:
$A = \{DL, MP, KA\}$, where DL, MP, KA represent Delhi, Madhya Pradesh and Karnataka, respectively and $B = \{01,02,03\}$ representing codes for the licence plates of vehicles issued by DL, MP and KA. If the three states, Delhi, Madhya Pradesh and Karnataka were making codes for the licence plates of vehicles, with the restriction that the code begins with an element from set $A$, the available pairs are $(DL,01), (DL,02), (DL,03), (MP,01), (MP,02), (MP,03), (KA,01), (KA,02), (KA,03)$ and the product of set $A$ and set $B$ is given by $A \times B = \{(DL,01), (DL,02), (DL,03), (MP,01), (MP,02), (MP,03), (KA,01), (KA,02), (KA,03)\}$. It can easily be seen that there will be 9 such pairs in the Cartesian product, since there are 3 elements in each of the sets $A$ and $B$. This gives us 9 possible codes [S1].

## Equality of Ordered Pairs

Two ordered pairs are equal, if and only if the corresponding first elements are equal and the second elements are also equal [S1]. This means that $(a,b)$ is the same as $(c,d)$ only when $a=c$ and $b=d$.

## Cartesian Product with Itself

The Cartesian product $A \times A \times A$ is defined as $\{(a,b,c):a,b,c\in \mathrm{A}\}$. Here $(a,b,c)$ is called an ordered triplet [S1].

## Worked Example

Let $P = \{a, b, c\}$ and $Q = \{r\}$. We want to form the sets $P \times Q$ and $Q \times P$ and determine if they are equal [S1].

By the definition of the Cartesian product,
$P \times Q = \{(a, r), (b, r), (c, r)\}$ and $Q \times P = \{(r, a), (r, b), (r, c)\}$.
Since, by the definition of equality of ordered pairs, the pair $(a, r)$ is not equal to the pair $(r, a)$, we conclude that $P \times Q \neq Q \times P$.
However, the number of elements in each set will be the same [S1].

## Key points
*   The Cartesian product $P \times Q$ is the set of all ordered pairs $(p,q)$ where $p$ is from $P$ and $q$ is from $Q$ [S1].
*   The order of elements in an ordered pair is crucial; $(p,q)$ is not the same as $(q,p)$ [S1].
*   The number of elements in $P \times Q$ is the product of the number of elements in $P$ and $Q$, i.e., $n(P \times Q) = n(P) \times n(Q)$ [S1].
*   $A \times A \times A$ represents ordered triplets $(a,b,c)$ where each element is from set $A$ [S1].
*   $P \times Q \neq Q \times P$ unless $P = Q$ [S1].

<!-- TERMS: cartesian product, ordered pair, null set, ordered triplet, subset -->