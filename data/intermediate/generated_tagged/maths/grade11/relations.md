# Relations

In mathematics, we often look for patterns and recognisable links between quantities that change. Just as we see everyday relationships like teacher and student, or brother and sister, we also find mathematical relationships between numbers and sets [S3]. A relation is one of the most fundamental ways to describe such a link. It is essentially a rule that pairs elements from one set with elements from another set. Understanding relations is crucial because they form the foundation for many other mathematical ideas, including the concept of a function [S3].

## What is a Relation?

To understand a relation, we first need the Cartesian product of two sets. If we take two non-empty sets, let us call them A and B, their Cartesian product, written as $\mathrm{A} \times \mathrm{B}$, is the set of all possible ordered pairs $(x, y)$ where $x$ is an element of A and $y$ is an element of B [S1]. 

A relation is simply a specific subset of this Cartesian product. We create a relation by selecting certain ordered pairs from $\mathrm{A} \times \mathrm{B}$ based on a specific rule or relationship [S1]. For example, if we have a set $\mathrm{P} = \{a,b,c\}$ and a set $\mathrm{Q} = \{\text{Ali}, \text{Bhanu}, \text{Binoy}, \text{Chandra}, \text{Divya}\}$, the Cartesian product $\mathrm{P} \times \mathrm{Q}$ contains 15 ordered pairs. We can define a relation $\mathbb{R}$ by stating that the first element $x$ is the first letter of the name $y$ [S1]. This gives us the subset $\mathrm{R} = \{(a, \text{Ali}), (b, \text{Bhanu}), (b, \text{Binoy}), (c, \text{Chandra})\}$.

Formally, a relation R from a non-empty set A to a non-empty set B is a subset of the Cartesian product $\mathrm{A} \times \mathrm{B}$. This subset is derived by describing a relationship between the first element and the second element of the ordered pairs in $\mathrm{A} \times \mathrm{B}$ [S1]. The second element is called the image of the first element [S1].

## Representing a Relation

A relation can be written in two main ways. The first is the Roster method, where you simply list all the ordered pairs in the set, separated by commas. The second is the Set-builder method, where you describe the rule that generates the ordered pairs using mathematical notation [S1].

Another way to look at a relation is visually. An arrow diagram is a visual representation of a relation. In this diagram, you draw two circles representing the sets A and B, and then draw arrows from the elements in A to the elements in B according to the relation [S1].

## Domain, Range, and Codomain

When we look at a relation, we often want to know which elements are actually involved. The set of all first elements of the ordered pairs in a relation R from a set A to a set B is called the domain of the relation R [S1].

Similarly, the set of all second elements in a relation R from a set A to a set B is called the range of the relation R [S1]. It is important to note that the range is always a subset of the codomain. The whole set B is called the codomain of the relation R. The codomain is the set of all possible second elements, while the range is the set of all actual second elements that are paired with the first elements [S1].

## Number of Relations

Because a relation is just a subset of the Cartesian product, we can actually count how many possible relations exist between two sets. The total number of relations that can be defined from a set A to a set B is equal to the number of possible subsets of $\mathrm{A} \times \mathrm{B}$. If the number of elements in set A is $p$ and the number of elements in set B is $q$, then the number of elements in the Cartesian product $\mathrm{A} \times \mathrm{B}$ is $pq$ [S1]. Since a set with $n$ elements has $2^n$ subsets, the total number of relations from A to B is $2^{pq}$ [S1].

## Worked Example

Let us look at a simple relation from a set A to itself. Let $\mathrm{A} = \{1,2,3,4,5,6\}$. We define a relation $\mathbb{R}$ from $\mathrm{A}$ to $\mathrm{A}$ by the rule $R = \{(x,y):y = x + 1\}$ [S1]. 

First, we find the actual ordered pairs. By the definition of the relation, $R = \{(1, 2), (2, 3), (3, 4), (4, 5), (5, 6)\}$ [S1]. 

Now, let us find the domain, codomain, and range of this relation. Looking at the ordered pairs, the domain is the set of all first elements, which is $\{1, 2, 3, 4, 5\}$ [S1]. The codomain is the entire set A, which is $\{1, 2, 3, 4, 5, 6\}$ [S1]. The range is the set of all second elements, which is $\{2, 3, 4, 5, 6\}$ [S1].

<!-- TERMS: relation, cartesian product, subset, ordered pair, domain, range, codomain, image, roster method, set-builder method, arrow diagram -->