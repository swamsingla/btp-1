---
{
  "concept": "Introduction to 3D Geometry",
  "slug": "introduction-3d-geometry",
  "grade": 11,
  "language": "en",
  "subject": "maths",
  "area": "Coordinate Geometry",
  "model": "sarvam-105b",
  "settings": {
    "temperature": 0.3,
    "max_tokens": 8000,
    "reasoning_effort": "none"
  },
  "usage": {
    "completion_tokens": 1401,
    "prompt_tokens": 4515,
    "total_tokens": 5916,
    "completion_tokens_details": {
      "accepted_prediction_tokens": null,
      "audio_tokens": null,
      "reasoning_tokens": 0,
      "rejected_prediction_tokens": null
    },
    "prompt_tokens_details": null
  },
  "target_words": [
    1050,
    1450
  ],
  "generated_at": "2026-10-18T20:20:30",
  "source_grade": 11,
  "grade_delta": 0,
  "sources": [
    {
      "ref": "S1",
      "passage_id": "g11_maths_chapter11_001",
      "chapter": "chapter11",
      "section": "11.1 Introduction"
    },
    {
      "ref": "S2",
      "passage_id": "g11_maths_chapter11_002",
      "chapter": "chapter11",
      "section": "11.2 Coordinate Axes and Coordinate Planes in Three Dimensional Space"
    },
    {
      "ref": "S3",
      "passage_id": "g11_maths_chapter11_003",
      "chapter": "chapter11",
      "section": "11.3 Coordinates of a Point in Space"
    }
  ],
  "citation_check": {
    "cited": [
      "1",
      "2",
      "3"
    ],
    "invented_citations": [],
    "unused_sources": [],
    "explanatory_paragraphs_without_a_citation": 0,
    "words": 895,
    "target_words": [
      1050,
      1450
    ],
    "untraceable_sections": 0,
    "ok": true,
    "structural_problems": []
  },
  "terms": [
    "coordinate axes",
    "coordinate planes",
    "rectangular coordinate system",
    "origin",
    "octants",
    "ordered triplet",
    "x-axis",
    "y-axis",
    "z-axis",
    "xy-plane",
    "yz-plane",
    "zx-plane"
  ]
}
---

# Introduction to 3D Geometry

In the real world, we do not only deal with flat surfaces. We encounter objects and spaces that have length, width, and height. While you may already know how to locate a point on a flat plane using two perpendicular lines, we need a more advanced system to describe positions in space. This is where three-dimensional geometry becomes essential.

## The Three-Dimensional Coordinate System

To locate the position of a point in a plane, we use two intersecting mutually perpendicular lines called the coordinate axes. However, in actual life, we often need to describe locations that are not confined to a single flat surface. For example, consider the position of an aeroplane as it flies from one place to another, or the lowest tip of an electric bulb hanging from the ceiling of a room. To find the exact position of the bulb's tip, we would need not only the distances from two perpendicular walls but also the height of the point from the floor.

Therefore, we need three numbers representing the perpendicular distances of the point from three mutually perpendicular planes, namely the floor of the room and two adjacent walls. These three numbers are called the coordinates of the point with reference to the three coordinate planes. 

To visualize this, consider three planes intersecting at a point $O$ such that these three planes are mutually perpendicular to each other. These three planes intersect along the lines $X'OX$, $Y'OY$, and $Z'OZ$, called the x, y, and z-axes, respectively. We may note that these lines are mutually perpendicular to each other. These lines constitute the rectangular coordinate system. The planes $XOY$, $YOZ$, and $ZOX$, called respectively the XY-plane, YZ-plane, and the ZX-plane, are known as the three coordinate planes. We take the $XOY$ plane as the plane of the paper, and the line $Z'OZ$ as perpendicular to the plane $XOY$. If the plane of the paper is considered as horizontal, then the line $Z'OZ$ will be vertical.

## Octants

The three coordinate planes divide the space into eight parts known as octants. These octants could be named as $XOYZ$, $X'OYZ$, $X'OY'Z$, $XOY'Z$, $XOYZ'$, $X'OYZ'$, $X'OY'Z'$, and $XOY'Z'$ and denoted by I, II, III, ..., VIII, respectively.

The signs of the coordinates of a point determine the octant in which the point lies. For instance, if a point $P(x,y,z)$ lies in the octant $XOYZ$, then all $x$, $y$, and $z$ are positive. If $P$ was in any other octant, the signs of $x$, $y$, and $z$ would change accordingly.

## Coordinates of a Point in Space

Having chosen a fixed coordinate system in the space, consisting of coordinate axes, coordinate planes, and the origin, we can associate three coordinates $(x,y,z)$ with any given point in the space, and conversely, locate a point in the space given any triplet of three numbers $(x,y,z)$.

Given a point $P$ in space, we drop a perpendicular $PM$ on the $XY$-plane with $M$ as the foot of this perpendicular. Then, from the point $M$, we draw a perpendicular $ML$ to the x-axis, meeting it at $L$. Let $OL$ be $x$, $LM$ be $y$, and $MP$ be $z$. Then $x$, $y$, and $z$ are called the x, y, and z coordinates, respectively, of the point $P$ in the space.

Alternatively, through the point $P$ in the space, we draw three planes parallel to the coordinate planes, meeting the x-axis, y-axis, and z-axis in the points $A$, $B$, and $C$, respectively. Let $OA = x$, $OB = y$, and $OC = z$. Then, the point $P$ will have the coordinates $x$, $y$, and $z$ and we write $P(x, y, z)$. Conversely, given $x$, $y$, and $z$, we locate the three points $A$, $B$, and $C$ on the three coordinate axes. Through the points $A$, $B$, and $C$ we draw planes parallel to the $YZ$-plane, $ZX$-plane, and $XY$-plane, respectively. The point of intersection of these three planes is obviously the point $P$, corresponding to the ordered triplet $(x,y,z)$.

If $P(x,y,z)$ is any point in the space, then $x$, $y$, and $z$ are perpendicular distances from the $YZ$, $ZX$, and $XY$ planes, respectively.

### Special Cases
The coordinates of the origin $O$ are $(0,0,0)$. The coordinates of any point on the x-axis will be as $(x,0,0)$, and the coordinates of any point in the YZ-plane will be as $(0,y,z)$.

## Worked example

Let us consider a point $Q$ in space with coordinates $(-3, 4, 2)$. The x-coordinate is $-3$, the y-coordinate is $4$, and the z-coordinate is $2$. Since the x-coordinate is negative and the y and z coordinates are positive, this point lies in the octant $X'OYZ$, which is the second octant. It is $3$ units from the $YZ$-plane, $4$ units from the $ZX$-plane and $2$ units from the $XY$-plane.

As another example, the point $(2, -3, -5)$ has a positive x-coordinate and negative y and z coordinates, so it lies in the octant $XOY'Z'$, the eighth octant.

## Key points

*   A point in space has three coordinates representing its perpendicular distances from three mutually perpendicular planes.
*   The three coordinate planes divide the space into eight parts known as octants.
*   The signs of the coordinates of a point determine the octant in which the point lies.
*   There is a one-to-one correspondence between the points in space and ordered triplet $(x,y,z)$ of real numbers.
*   The coordinates of the origin $O$ are $(0,0,0)$, and points on the x-axis have coordinates $(x,0,0)$.