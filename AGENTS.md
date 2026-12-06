# AGENT.MD — Casio fx-580VN X Scientific Calculator Emulator (Full Specifications & Roadmap)

## 1. Overview & Implementation Strategy

* **Objective:** Build a high-fidelity emulator of the **Casio fx-580VN X** scientific calculator closely matching Casio's official hardware and ClassWiz emulator software. Key features include *Natural Textbook Display*, a 3-layer key system (`Normal`, `SHIFT`, `ALPHA`), `S⇔D` output toggling, and all **12 standard Calculation Modes** along with advanced utilities.
* **2-Phase Deployment Strategy:**
  1. **Web App + PWA (Primary):** Runs seamlessly across browsers (Windows, macOS, Android, iOS) with Progressive Web App (PWA) support (*Add to Home Screen* & offline capability) for effortless sharing and cross-device compatibility among friends.
  2. **Desktop App (Tauri v2):** Packages the exact same Web App codebase into a standalone, lightweight native installer (`.exe`, `.msi`, `.dmg`, ~10 MB) without rewriting core logic.

## 2. Recommended Tech Stack

* **Language:** TypeScript (strict mode).
* **Frontend:** React 19 + Vite + Tailwind CSS.
* **Math Display (Natural Textbook Display):** `MathLive` (supports interactive input for fractions, radicals, integrals, summation $\Sigma$, matrices, and 4-way cursor navigation) or `KaTeX`.
* **Math Engine:**
  * `mathjs` + `fraction.js` (high-precision arithmetic, complex numbers, matrices, vectors, exact fractions).
  * `nerdamer` or `algebrite` (equation solving, symbolic/numerical differentiation, and numerical integration).
  * **Custom Casio Parser & Formatter:** Handles implicit multiplication, Casio-specific syntax, exact radical/fraction/$\pi$-multiple formatting, and layout emulation matching the fx-580VN X high-resolution LCD ($192 \times 63$ dots).
* **Desktop Packaging:** Tauri v2.

## 3. System Architecture (Separation of Concerns)

Decouple the UI completely from the mathematical engine for testability, maintainability, and multi-platform reuse:

```
src/
├── components/              # UI Layer
│   ├── CalculatorShell/     # Casing, authentic aspect ratio, physical keyboard bindings
│   ├── Screen/              # LCD Display (Status Bar + Math Input + Result + Menu Grid)
│   └── Keypad/              # Key Grid (4 standard fx-580VN X button zones)
├── store/                   # State Management Layer (State Machine)
│   └── useCalcStore.ts      # Active Mode, Shift/Alpha flags, AngleUnit (D/R/G), Memory, History
├── engine/                  # Math Processing Layer (Pure TypeScript)
│   ├── parser.ts            # Converts Casio token stream -> standard math AST/expression
│   ├── evaluator.ts         # High-precision expression evaluator
│   ├── formatter.ts         # S⇔D toggle, fractions, mixed numbers, radicals, scientific notation
│   └── modes/               # Specialized modules per Mode & OPTN
│       ├── baseN.ts         # Mode 3: Binary, Octal, Decimal, Hexadecimal
│       ├── matrix.ts        # Mode 4: Matrices up to 4x4
│       ├── vector.ts        # Mode 5: 2D & 3D Vectors
│       ├── statistics.ts    # Mode 6: 1-Variable Stats & 2-Variable Regression
│       ├── distribution.ts  # Mode 7: Probability Distributions (Normal, Binomial, Poisson)
│       ├── table.ts         # Mode 8: Function Value Table f(x), g(x)
│       ├── equation.ts      # Mode 9: Simultaneous Equations (2-4 unknowns) & Polynomials (deg 2-4)
│       ├── inequality.ts    # Mode A: Polynomial Inequalities (deg 2-4)
│       ├── ratio.ts         # Mode B: Ratio Calculations
│       └── spreadsheet.ts   # Mode C: 45-row x 5-column Spreadsheet (A1:E45)
└── config/                  # Static Data & Mappings
    ├── keymap.ts            # 3-layer key definitions (Normal / Shift / Alpha)
    ├── constants.ts         # 47 Scientific Constants (SHIFT + 7)
    └── conversions.ts       # 40 Metric Conversion pairs (SHIFT + 8)
```

## 4. Complete Specification of All 12 Modes & Calculation Functions (Casio fx-580VN X)

### A. Complete List of 12 Modes (`MENU`)

| No. / Symbol | Mode Name         | Detailed Functions to Implement                                                                                                                                                                                                                                                                                                    |
|:------------ |:----------------- |:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**        | **Calculate**     | Standard arithmetic, fractions, radicals, trigonometry, logarithms, permutations/combinations, numerical integration/differentiation, summation/product, `CALC`, `SOLVE`, unit conversions, scientific constants.                                                                                                                  |
| **2**        | **Complex**       | Calculations with imaginary unit $i$; rectangular ($a + bi$) and polar ($r\angle\theta$) input/output; modulus $\vert{}z\vert{}$, argument $\arg(z)$, conjugate $\text{Conjg}(z)$, real part $\text{ReP}(z)$, imaginary part $\text{ImP}(z)$.                                                                                      |
| **3**        | **Base-N**        | Base conversion and arithmetic across 4 number systems: Decimal (`DEC`), Hexadecimal (`HEX`), Binary (`BIN`), and Octal (`OCT`). Logical and bitwise operators: `Neg`, `Not`, `and`, `or`, `xor`, `xnor`.                                                                                                                          |
| **4**        | **Matrix**        | Store up to 4 matrices (`MatA`–`MatD`) up to $4 \times 4$ dimensions. Operations: addition, subtraction, multiplication, scalar multiplication, determinant $\det(\text{MatA})$, transpose $\text{Trn}(\text{MatA})$, inverse $\text{MatA}^{-1}$, `Identity` matrix, squaring/cubing.                                              |
| **5**        | **Vector**        | Store up to 4 vectors (`VctA`–`VctD`) in 2D or 3D. Operations: addition, subtraction, scalar multiplication, dot product ($\text{Dot}$), cross product ($\times$), magnitude ($\text{Abs}$), angle between two vectors ($\text{Angle}$), unit vector ($\text{UnitV}$).                                                             |
| **6**        | **Statistics**    | **1-Variable (`1-VAR`):** Mean $\bar{x}$, sum $\sum x, \sum x^2$, population/sample variance & standard deviation ($\sigma^2, \sigma, s^2, s$), min, $Q_1$, median, $Q_3$, max.<br>**2-Variable Regression:** Linear ($y=a+bx$), Quadratic ($y=a+bx+cx^2$), Logarithmic, Exponential ($e^x, ab^x$), Power, and Inverse regression. |
| **7**        | **Distribution**  | Normal Probability Density (`Normal PD`), Normal Cumulative Distribution (`Normal CD`), Inverse Normal (`Inverse Normal`), Binomial PD/CD, and Poisson PD/CD.                                                                                                                                                                      |
| **8**        | **Table**         | Generate numerical tables for one or two functions $f(x)$ and $g(x)$ given `Start`, `End`, and `Step` values.                                                                                                                                                                                                                      |
| **9**        | **Equation/Func** | **Simultaneous Linear Equations:** 2, 3, or 4 unknowns.<br>**Polynomial Equations:** Degree 2, 3, or 4 (supports real and complex roots, plus local extrema/vertex coordinates for quadratics/cubics).                                                                                                                             |
| **A**        | **Inequality**    | Solve quadratic, cubic, and quartic inequalities ($ax^2+bx+c > 0$, $< 0$, $\ge 0$, $\le 0$, up to degree 4).                                                                                                                                                                                                                       |
| **B**        | **Ratio**         | Solve proportions in the form $A : B = X : D$ or $A : B = C : X$.                                                                                                                                                                                                                                                                  |
| **C**        | **Spreadsheet**   | 45 rows $\times$ 5 columns (`A1:E45`). Supports cell formulas (`=A1+B1`), relative/absolute cell references (`$A$1`), and built-in functions (`Min`, `Max`, `Mean`, `Sum`).                                                                                                                                                        |

---

### B. Core Mathematical Functions & Special Keys (`Calculate` & `OPTN`)

1. **Basic Arithmetic & Fractions:**
   * Fraction template $\frac{\square}{\square}$, mixed fraction template $\square\frac{\square}{\square}$, `S⇔D` conversion (exact fraction/radical $\leftrightarrow$ decimal), and improper fraction $\leftrightarrow$ mixed fraction toggle (`SHIFT` + `S⇔D`).
   * Remainder division (`÷R`), Prime Factorization (`FACT`, `SHIFT` + `°' "` ).
   * Recurring decimals input/output (`SHIFT` + $\sqrt{\square}$).
2. **Powers, Roots & Logarithms:**
   * Square $x^2$, cube $x^3$, arbitrary power $x^\square$, square root $\sqrt{\square}$, cube root $\sqrt[3]{\square}$, $n$-th root $\sqrt[\square]{\square}$.
   * Common logarithm $\log_{10}$, natural logarithm $\ln$, arbitrary base logarithm $\log_\square \square$, exponential $10^\square$ and $e^\square$.
3. **Trigonometry & Hyperbolic (`OPTN`):**
   * $\sin, \cos, \tan$ and inverses $\sin^{-1}, \cos^{-1}, \tan^{-1}$ (strictly respecting `Deg`, `Rad`, `Gra` status).
   * Hyperbolic functions $\sinh, \cosh, \tanh, \sinh^{-1}, \cosh^{-1}, \tanh^{-1}$ via `OPTN`.
   * Angle unit conversion (`°`, `r`, `g`) and Sexagesimal (Degrees-Minutes-Seconds `° ' "`) $\leftrightarrow$ Decimal conversion.
4. **Calculus & Series:**
   * Numerical Definite Integral $\int_\square^\square f(x)\,dx$ (Gauss-Kronrod quadrature).
   * Numerical Derivative $\left.\frac{d}{dx}f(x)\right|_{x=\square}$ (central difference approximation).
   * Summation $\sum_{x=\square}^{\square} f(x)$ and Product $\prod_{x=\square}^{\square} f(x)$.
5. **Combinatorics, Probability & Number Functions:**
   * Factorial $x!$, Permutation $n\text{P}r$, Combination $n\text{C}r$.
   * Absolute value `Abs`, Rounding `Rnd`, Integer part `Int`, Fractional part `Intg`, Greatest Common Divisor `GCD`, Least Common Multiple `LCM`.
   * Random number generator `Ran#` and random integer `RanInt#(a, b)`.
6. **Equation Tools & Variables:**
   * `CALC`: Evaluates expressions with variables ($A, B, C, D, E, F, M, x, y$) by prompting for each variable's value.
   * `SOLVE` (`SHIFT` + `CALC`): Numerically solves $f(x) = g(x)$ for $x$ using Newton-Raphson / Brent's method from an initial guess.
   * Variable Memory: `STO` (store), `RCL` (recall), `M+`, `M-`, `Ans`, and `PreAns`.
7. **Scientific Constants & Unit Conversions:**
   * **47 Scientific Constants (`SHIFT` + `7`):** Universal ($c_0, G, h, \mu_0, \varepsilon_0$), Electromagnetic, Atomic & Nuclear ($m_p, m_n, m_e, e, a_0$), Physico-Chemical ($N_A, R, k, F$), Adopted ($g, \text{atm}$).
   * **40 Metric Conversions (`SHIFT` + `8`):** Length, Area, Volume, Mass, Velocity, Pressure, Energy, Power, Temperature ($^\circ\text{C} \leftrightarrow {}^\circ\text{F}$).

---

### C. System Settings (`SHIFT` + `MENU` / `SETUP`)

* **Input/Output:** `MathI/MathO`, `MathI/DecimalO`, `LineI/LineO`, `LineI/DecimalO`.
* **Angle Unit:** `Degree` (`D`), `Radian` (`R`), `Gradian` (`G`).
* **Number Format:** `Fix` (0–9 decimal places), `Sci` (1–10 significant digits), `Norm` (`Norm 1` / `Norm 2`).
* **Fraction Result:** `ab/c` (mixed) or `d/c` (improper).
* **Complex Format:** `a+bi` or `r∠θ`.
* **QR Code Generation (`SHIFT` + `OPTN`):** Encodes current expressions, tables, or statistical results into a QR code modal (matching ClassWiz's online visualization feature).

---

## 5. Phased Implementation Roadmap

### Phase 1: Hardware UI & State Machine (Days 1–3)

* Build the authentic Casio fx-580VN X layout using CSS Grid (4 distinct button zones: Top Function/Nav cluster, Scientific Function keys, Numeric/Operator pad).
* Implement the top LCD Status Bar displaying active indicators (`S`, `A`, `M`, `STO`, `D`/`R`/`G`, `FIX`/`SCI`, `Math`, `◀`/`▶`).
* Implement 3-layer key resolution (`Normal`, `SHIFT`, `ALPHA`) with automatic flag reset after key execution, plus full physical keyboard shortcuts.

### Phase 2: Natural Display & Core Calculate Engine (Days 4–8)

* Integrate `MathLive` (or custom AST renderer) for interactive 2D input of fractions, roots, exponents, and parenthetical grouping.
* Build the Casio expression parser (handling implicit multiplication like `2π`, `3sin(30)`, `2(3+4)`).
* Implement exact fraction/radical simplification and the `S⇔D` toggle button.
* Add variable storage (`STO`/`RCL` for `A–F, M, x, y`), `Ans`/`PreAns`, `CALC`, and numerical `SOLVE`.

### Phase 3: Calculus, Constants, Conversions & Setup (Days 9–12)

* Implement numerical integration ($\int$), numerical differentiation ($d/dx$), summation ($\sum$), and product ($\prod$).
* Populate lookup tables and selection menus for the 47 Scientific Constants and 40 Unit Conversions.
* Implement the `SETUP` menu (`SHIFT` + `MENU`) controlling `Math/Line` I/O, `Deg/Rad/Gra`, and `Fix/Sci/Norm` rounding.

### Phase 4: Advanced Calculation Modes (Days 13–22)

* **Sprint 4.1:** Mode 2 (`Complex`), Mode 3 (`Base-N`), Mode 8 (`Table`).
* **Sprint 4.2:** Mode 9 (`Equation/Func`), Mode A (`Inequality`), Mode B (`Ratio`).
* **Sprint 4.3:** Mode 4 (`Matrix`), Mode 5 (`Vector`).
* **Sprint 4.4:** Mode 6 (`Statistics`), Mode 7 (`Distribution`), Mode C (`Spreadsheet`).

### Phase 5: Web Deployment & Tauri v2 Desktop Build (Days 23–25)

* Configure `vite-plugin-pwa` for offline caching and mobile home-screen installation; deploy to Vercel/Netlify for instant link sharing.
* Initialize **Tauri v2** (`npx tauri init`), configure window dimensions (non-resizable authentic calculator aspect ratio, optional *Always on Top* pin toggle), and build native binaries (`.exe`, `.msi`, `.dmg`).

---

## 6. Coding Rules for AI Assistant (`AGENT` Directives)

1. **Zero `eval()` Policy:** Never use native JavaScript `eval()` or `new Function()`. All expressions must pass through the dedicated `parser.ts` and `evaluator.ts` pipeline.
2. **UI/Logic Isolation:** UI components in `src/components/` must never perform mathematical calculations directly; they only dispatch actions to `useCalcStore.ts` and invoke `src/engine/`.
3. **Authentic Error Messages:** Replicate exact Casio error prompts (`Math ERROR`, `Syntax ERROR`, `Stack ERROR`, `Dimension ERROR`, `Argument ERROR`, `Can't Solve`) with `[AC]:Cancel` and `[◀][▶]:Goto` recovery behavior.
4. **Precision Handling:** Guard against IEEE-754 floating-point artifacts (e.g., $\sin(180^\circ) = 0$, $\tan(90^\circ) \rightarrow \text{Math ERROR}$, $0.1 + 0.2 = 0.3$).