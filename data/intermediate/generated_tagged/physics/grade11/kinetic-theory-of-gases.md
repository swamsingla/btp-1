# Kinetic Theory of Gases

Kinetic theory of gases provides a molecular picture of matter by explaining how gases behave. A given amount of gas is a collection of a large number of molecules, typically of the order of Avogadro's number, that are in incessant random motion. At ordinary pressure and temperature, the average distance between molecules is a factor of 10 or more than the typical size of a molecule, which is 2 Å. Because of this large distance, interaction between molecules is negligible. The molecules move freely in straight lines according to Newton's first law. Occasionally, they come close to each other, experience intermolecular forces, and their velocities change. These interactions are called collisions. The molecules collide incessantly against each other or with the walls of the container and change their velocities. The collisions are considered to be elastic, which implies that total kinetic energy is conserved and total momentum is conserved as usual [S1].

## Molecular Model and Collisions

The kinetic theory is based on the idea that molecules of a gas are in incessant random motion. They collide against one another and with the walls of the container. All collisions between molecules among themselves or between molecules and the walls are elastic. This means that total kinetic energy is conserved during these interactions, and total momentum is conserved as usual [S1]. 

To understand why a gas takes time to spread out, consider a kitchen where gas leaks from a cylinder or a cloud of smoke holds together for hours. This happens because molecules in a gas have a finite though small size, so they are bound to undergo collisions. As a result, they cannot move straight unhindered; their paths keep getting incessantly deflected [S3].

## Mean Free Path

Because molecules in a gas have a finite though small size, they are bound to undergo collisions. Suppose the molecules of a gas are spheres of diameter $d$. Focus on a single molecule with the average speed $\langle v \rangle$. It will suffer a collision with any molecule that comes within a distance $d$ between the centres. In time $\Delta t$, it sweeps a volume $\pi d^{2} \langle v \rangle \Delta t$ wherein any other molecule will collide with it. If $n$ is the number of molecules per unit volume, the molecule suffers $n\pi d^{2} \langle v \rangle \Delta t$ collisions in time $\Delta t$. Thus the rate of collisions is $n\pi d^{2} \langle v \rangle$, or the time between two successive collisions is on the average,
$$
\tau = 1 / (n \pi \langle v \rangle d^{2})
$$
The average distance between two successive collisions, called the mean free path $l$, is:
$$
l = \langle v \rangle \tau = 1 / (n \pi d^{2})
$$
In this derivation, we imagined the other molecules to be at rest. But actually all molecules are moving and the collision rate is determined by the average relative velocity of the molecules. Thus we need to replace $\langle v \rangle$ by the average relative velocity. A more exact treatment gives:
$$
l = 1 / \left(\sqrt{2} n \pi d^{2}\right)
$$
As expected, the mean free path depends inversely on the number density and the size of the molecules. In a highly evacuated tube, $n$ is rather small and the mean free path can be as large as the length of the tube [S3].

## Degrees of Freedom and Specific Heats

In general a polyatomic molecule has 3 translational, 3 rotational degrees of freedom and a certain number $(f)$ of vibrational modes. According to the law of equipartition of energy, one mole of such a gas has specific heats given by $C_v = (3 + f)R$ and $C_p = (4 + f)R$. The ratio of specific heats, $\gamma$, is given by $\gamma = \frac{C_p}{C_v} = \frac{(4 + f)}{(3 + f)}$. Note that $C_p - C_v = R$ is true for any ideal gas, whether mono, di or polyatomic [S2].

Table 12.1 summarises the theoretical predictions for specific heats of gases ignoring any vibrational modes of motion. The values are in good agreement with experimental values of specific heats of several gases given in Table 12.2. Of course, there are discrepancies between predicted and actual values of specific heats of several other gases, such as $Cl_{2}$, $C_{2}H_{6}$ and many other polyatomic gases. Usually, the experimental values for specific heats of these gases are greater than the predicted values as given in Table 12.1, suggesting that the agreement can be improved by including vibrational modes of motion in the calculation. The law of equipartition of energy is, thus, well verified experimentally at ordinary temperatures [S2].

## Worked Example

A cylinder of fixed capacity 44.8 litres contains helium gas at standard temperature and pressure. What is the amount of heat needed to raise the temperature of the gas in the cylinder by $15.0\;^{\circ}C$? We are given $R = 8.31\ J\ mol^{-1}\ K^{-1}$.

First, we note that helium is a monatomic gas, so it has 3 translational degrees of freedom. According to the law of equipartition of energy, a monatomic gas has $C_v = \frac{3}{2}R$. We can calculate the amount of heat $Q$ needed using the formula:
$$
Q = n C_v \Delta T
$$
At standard temperature and pressure, 1 mole of an ideal gas occupies 22.4 litres. Since the cylinder capacity is 44.8 litres, the number of moles $n$ is:
$$
n = \frac{44.8}{22.4} = 2\ mol
$$
Now, we substitute the values into the formula:
$$
Q = 2 \times \frac{3}{2} \times 8.31 \times 15.0 = 249.3\ J
$$
Therefore, 249.3 joules of heat are needed to raise the temperature of the gas in the cylinder by $15.0\;^{\circ}C$ [S2].

## Key points
- A gas is a collection of a large number of molecules in incessant random motion, moving freely in straight lines according to Newton's first law.
- Collisions between molecules and with the container walls are elastic, conserving total kinetic energy and total momentum.
- The mean free path is the average distance between two successive collisions and is given by $l = 1 / \left(\sqrt{2} n \pi d^{2}\right)$.
- For a polyatomic molecule, the law of equipartition of energy gives $C_v = (3 + f)R$ and $C_p = (4 + f)R$, where $f$ is the number of vibrational modes.
- The difference $C_p - C_v$ is always equal to $R$ for any ideal gas [S1, S2, S3].

<!-- TERMS: kinetic theory of gases, molecular model, collisions, elastic collisions, mean free path, degrees of freedom, equipartition of energy, specific heat capacity, monatomic gas, diatomic gas, polyatomic gas, Avogadro's number, standard temperature and pressure -->