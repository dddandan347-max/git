/* 大雪深埋强化讲义 · 题型卡（专题 20）
   页码 = 书内页（PDF 页 = 书内页 + 9）
   专题20 相似理论 / ch = 李范线代第五章
   ex 为原书例题号索引（按专题重新编号）；eg 为本库自拟示范题。
*/
(function () {
  var R = String.raw;
  window.KB_ZY_CH = window.KB_ZY_CH || {};

  /* ==================================================================
     专题 20  相似理论   p300—p321
     ================================================================== */
  window.KB_ZY_CH['daxue-20'] = {
    id: 'daxue-20', book: 'daxue', title: '相似理论', page: 300, ch: 'xd-5',
    intro: R`原书这一专题开篇就画了一张「三板斧」流程图，值得抄下来：

**要将 $A$ 化为对角矩阵**：先问 $A$ 是不是实对称矩阵 ——
- 是 ⟹ 求特征值 → 求特征向量 → 正交化、单位化 → $Q=(c_1,c_2,c_3)$，$Q^TAQ=\Lambda$；
- 否 ⟹ 求特征值 → 求特征向量 → $P=(\alpha_1,\alpha_2,\alpha_3)$，$P^{-1}AP=\Lambda$。

**要将 $A$ 化为 $B$（$A\sim B$）**：
- $B$ 可对角化 ⟹ 各自对角化，$P_1^{-1}AP_1=P_2^{-1}BP_2=\Lambda$，取 $P=P_1P_2^{-1}$；
- $B$ 不可对角化 ⟹ 直接解方程 $AP=PB$。

整章的结构是：**特征值/特征向量是原料，相似是关系，对角化是目的**。所有难题都是这三者的组合，而所有技巧（方程组的解、矩阵多项式、秩 1 组合）都是在「绕开直接算特征多项式」——因为高阶矩阵展开特征多项式几乎必错。`,
    goals: [
      { tag: 'O₁', name: '特征值与特征向量', note: '常规法之外的四条捷径：方程组的解、矩阵多项式、秩 1 组合、实对称知一求二。' },
      { tag: 'O₂', name: '相似与可对角化', note: '相似的必要条件（排除法）、3 个充要 + 2 个充分、同时对角化。' },
      { tag: 'O₃', name: '相似对角化的计算', note: '反求 $A$、$P^TAP$ 与 $P^{-1}AP$ 的换算、把 $A$ 化为 $B$。' },
      { tag: 'O₄', name: '高次幂 $A^n$', note: '对角化求幂、$A^n\beta$ 的分解、第一问提示型综合题。' }
    ],
    topics: [
      {
        id: 'daxue-20-01', goal: 0, no: '1', name: '特征值与特征向量的定义与性质', page: 303,
        ex: ['例1', '例2'], pointIds: ['xd-5-k1'],
        signal: R`抽象矩阵，给 $A\alpha=\lambda\alpha$ 型条件，问「某向量是否为特征向量」「某数是否为特征值」，或要证两特征向量正交。`,
        steps: [
          R`**回到定义**：$A\alpha=\lambda\alpha$，$\alpha\ne0$。这是唯一判据，没有之一。`,
          R`**同值可加**：属于同一 $\lambda$ 的特征向量的任意非零线性组合，仍是该 $\lambda$ 的特征向量（因为特征子空间是子空间）。`,
          R`**异值不可加**：属于不同特征值的特征向量之和**一定不是**特征向量（用无关性证）。`,
          R`**两把尺子校验**：$\sum\lambda_i=\mathrm{tr}(A)$、$\prod\lambda_i=|A|$。`,
          R`**证正交**：若 $\alpha,\beta$ 分属不同 $\lambda,\mu$ 且 $A$ 对称，则 $\lambda\beta^T\alpha=(A\beta)^T\alpha=\beta^TA\alpha=\mu\beta^T\alpha$，故 $(\lambda-\mu)\beta^T\alpha=0$。`
        ],
        keys: [
          R`特征子空间 $V_\lambda=\{x:Ax=\lambda x\}=\ker(\lambda E-A)$，维数 $=n-r(\lambda E-A)$ = **几何重数**。`,
          R`**几何重数 $\le$ 代数重数**，这是全章最重要的一条不等式。`,
          R`不同特征值的特征向量**必线性无关**；同一特征值的特征向量不一定无关。`,
          R`$A$ 与 $A^T$ 特征值相同；$A$ 与 $f(A)$ 的特征向量相同（特征值变为 $f(\lambda)$）。`
        ],
        traps: [
          R`把 $k=0$ 也算进特征向量（定义要求 $\alpha\ne0$，但 $\lambda$ 可以是 0）。`,
          R`认为「属于不同特征值的两个特征向量之和」还是特征向量（这是最爱考的错误命题）。`,
          R`把「几何重数」与「代数重数」混着用，尤其在判断能否对角化时。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $\alpha_1,\alpha_2$ 分别是 $A$ 属于不同特征值 $\lambda_1,\lambda_2$ 的特征向量，证明 $\alpha_1+\alpha_2$ 不是 $A$ 的特征向量。`,
          a: R`反设 $\alpha_1+\alpha_2$ 是 $A$ 属于某 $\mu$ 的特征向量，则
$$A(\alpha_1+\alpha_2)=\lambda_1\alpha_1+\lambda_2\alpha_2=\mu(\alpha_1+\alpha_2).$$
移项得 $(\lambda_1-\mu)\alpha_1+(\lambda_2-\mu)\alpha_2=0$。

由 $\lambda_1\ne\lambda_2$ 知 $\alpha_1,\alpha_2$ 线性无关，故两个系数都为 0，即 $\mu=\lambda_1$ 且 $\mu=\lambda_2$，与 $\lambda_1\ne\lambda_2$ 矛盾。

所以 $\alpha_1+\alpha_2$ 不是特征向量。

**为什么这条结论这么重要**：它是「特征向量不能随便相加」的根据。反过来，**同一** $\lambda$ 的特征向量相加还是特征向量 —— 因为 $A(\alpha_1+\alpha_2)=\lambda(\alpha_1+\alpha_2)$ 直接成立。两条结论只差「是否同一个 $\lambda$」，却是完全相反的答案。`
        }]
      },
      {
        id: 'daxue-20-02', goal: 0, no: '2', name: '由 r(λE−A) 反读特征值重数', page: 305,
        ex: ['例3', '例4', '例5'], pointIds: ['xd-5-k1'],
        signal: R`给出 $r(2E-A)=1$、$r(A+E)=2$ 这类**秩条件**，要求特征值或行列式。`,
        steps: [
          R`**统一形式**：把 $r(A+E)$ 写成 $r(-E-A)=r(E+A)$，凑成 $r(\lambda E-A)$ 的形状，读出 $\lambda$。`,
          R`**算几何重数**：$n-r(\lambda E-A)$ 就是属于 $\lambda$ 的线性无关特征向量个数。`,
          R`**转代数重数**：几何重数 $\le$ 代数重数；若已知可对角化，则两者相等。`,
          R`**补齐剩余**：用 $\sum\lambda=\mathrm{tr}(A)$ 或 $\prod\lambda=|A|$，或题目另给的条件。`,
          R`**落到目标**：求 $|A|$、$|A^*|$、$|A+kE|$ 都要先有全部特征值。`
        ],
        keys: [
          R`$n-r(\lambda E-A)$ = 几何重数 $\le$ 代数重数。`,
          R`$r(\lambda E-A)=n-1$ ⟹ $\lambda$ 的几何重数为 1；$r=n-2$ ⟹ 几何重数为 2。`,
          R`**三阶**：若 $r(2E-A)=1$，则 $2$ 至少是二重特征值（几何重数 2）。`,
          R`求 $|A^*|$ 时 $|A^*|=|A|^{n-1}$，所以先把 $|A|=\prod\lambda$ 算出来。`
        ],
        traps: [
          R`把 $n-r(\lambda E-A)$ 直接当**代数**重数（只有可对角化时才成立）。`,
          R`$r(A+E)=2$ 时忘了先化成 $r(-E-A)$，导致 $\lambda$ 的符号取错。`,
          R`由两个秩条件得到「2 二重、−1 一重」后不检查总数是否等于 $n$。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $A$ 为 3 阶矩阵，$A^*$ 为其伴随矩阵。若 $r(2E-A)=1$，$r(A^*+E)=2$，求 $|A|$。`,
          a: R`**第一步：从 $r(2E-A)=1$ 读 $\lambda=2$**
$n-r(2E-A)=3-1=2$，说明属于 2 的线性无关特征向量有 2 个，故 2 至少是二重特征值。

**第二步：从 $r(A^*+E)=2$ 读 $\lambda=-1$**
把条件凑成 $r(\lambda E-A^*)$ 的形状：$A^*+E=(-1)\big((-1)E-A^*\big)$，故
$$r\big((-1)E-A^*\big)=r(A^*+E)=2,$$
于是 $-1$ 是 $A^*$ 的特征值，几何重数 $3-2=1$。

**第三步：在 $A$ 与 $A^*$ 之间转换**
$A$ 可逆（因为 $A^*+E$ 的秩条件说明 $-1$ 不是 $A^*$ 的「全部」，而 $A^*$ 的特征值是 $|A|/\lambda_i$，若 $|A|=0$ 则 $A^*=O$，此时 $r(A^*+E)=3\ne2$，矛盾）。故 $A$ 可逆，$A^*$ 的特征值为 $|A|/\lambda_i$。

设 $A$ 的特征值为 $2,2,\mu$，则 $A^*$ 的特征值为 $\frac{|A|}{2},\frac{|A|}{2},\frac{|A|}{\mu}$，其中 $|A|=4\mu$。
$-1$ 是 $A^*$ 的特征值：若 $\frac{4\mu}{2}=-1$ 则 $\mu=-\frac12$，此时 $|A|=-2$；若 $\frac{4\mu}{\mu}=4=-1$ 不可能。

于是 $A$ 的特征值为 $2,2,-\frac12$，$|A|=2\cdot2\cdot(-\frac12)=-2$。

**为什么必须先判 $A$ 可逆**：$A^*=|A|A^{-1}$ 只在 $A$ 可逆时成立。这一步不写清，后面的转换就是空中楼阁 —— 而 $A$ 不可逆时 $A^*$ 的秩至多 1，与 $r(A^*+E)=2$ 矛盾，正好排除。`
        }]
      },
      {
        id: 'daxue-20-03', goal: 0, no: '3', name: '常规法求特征值与特征向量', page: 306,
        ex: ['例6'], pointIds: ['xd-5-k1'],
        signal: R`给出具体数字矩阵，要求特征值与特征向量。这是所有题的兜底方法。`,
        steps: [
          R`**算特征多项式** $|\lambda E-A|$：先用行和相等、某两行成比例、秩 1 等结构把它降阶，**不要**直接展开。`,
          R`**解特征方程**，得全部 $\lambda$（含重数）。`,
          R`**逐个解 $(\lambda E-A)x=0$**：化成最简阶梯形，取基础解系。`,
          R`**写特征向量**：$k\xi$（$k\ne0$）；重根有两个向量时写成 $k_1\xi_1+k_2\xi_2$（$k_1,k_2$ 不全为 0）。`,
          R`**校验**：$\sum\lambda=\mathrm{tr}(A)$，$\prod\lambda=|A|$。`
        ],
        keys: [
          R`**行和相等** ⟹ 行和 $s$ 是一个特征值，对应特征向量 $(1,1,\dots,1)^T$。`,
          R`**$r(A)=1$** ⟹ 特征值为 $\mathrm{tr}(A),0,\dots,0$，不必算特征多项式。`,
          R`三阶特征多项式先试 $\lambda=0,\pm1,\pm2,\mathrm{tr}A$ 是否为根，比硬展开快。`,
          R`**特征向量的写法必须注明 $k\ne0$**；重根要写「不全为 0」的线性组合。`
        ],
        traps: [
          R`重根只给一个特征向量，漏掉另一个（几何重数可能等于代数重数）。`,
          R`忘记 $k\ne0$ 的限定，被扣分。`,
          R`直接展开三阶行列式（六项），符号极易错；有行和相等结构时一定要先提因子。`
        ],
        eg: [{
          tag: '示范题',
          q: R`求 $A=\begin{pmatrix}-2&1&1\\0&2&0\\-4&1&3\end{pmatrix}$ 的特征值与特征向量。`,
          a: R`**特征值**：第二行只有一个非零元，按第二行展开最快：
$$|\lambda E-A|=\begin{vmatrix}\lambda+2&-1&-1\\0&\lambda-2&0\\4&-1&\lambda-3\end{vmatrix}=(\lambda-2)\begin{vmatrix}\lambda+2&-1\\4&\lambda-3\end{vmatrix}$$
$$=(\lambda-2)\big[(\lambda+2)(\lambda-3)+4\big]=(\lambda-2)(\lambda^2-\lambda-2)=(\lambda-2)^2(\lambda+1).$$
故 $\lambda_1=\lambda_2=2$，$\lambda_3=-1$。

**校验**：$\mathrm{tr}(A)=-2+2+3=3=2+2-1$ ✓。

**$\lambda=-1$**：$(-E-A)=\begin{pmatrix}1&-1&-1\\0&-3&0\\4&-1&-4\end{pmatrix}\to$ 得 $x_2=0$、$x_1=x_3$，特征向量 $k(1,0,1)^T$，$k\ne0$。

**$\lambda=2$**：$(2E-A)=\begin{pmatrix}4&-1&-1\\0&0&0\\-4&1&1\end{pmatrix}$，即 $4x_1-x_2-x_3=0$，基础解系 $(1,4,0)^T$、$(1,0,4)^T$。
特征向量 $k_1(1,4,0)^T+k_2(1,0,4)^T$，$k_1,k_2$ 不全为 0。

**注意**：2 的几何重数为 $3-1=2$，等于代数重数 2，故 $A$ 可对角化。这道题如再加一问「能否对角化」，答案就是「能」，理由正是这句。`
        }]
      },
      {
        id: 'daxue-20-04', goal: 0, no: '4', name: '由方程组解的结构反读特征值', page: 307,
        ex: ['例7', '例8'], pointIds: ['xd-5-k1', 'xd-4-k3'],
        signal: R`给出 $Ax=b$ 的通解（含 $k_1\xi_1+k_2\xi_2+\eta$ 的形式），反求 $A$ 的特征值。`,
        steps: [
          R`**拆解通解**：齐次部分的基础解系 $\xi_1,\xi_2$ 满足 $A\xi_i=0$，即属于 $\lambda=0$ 的特征向量。`,
          R`**看个数**：基础解系有 $k$ 个向量 ⟹ 0 的几何重数 $\ge k$。`,
          R`**解读特解**：$A\eta=b$。若 $b$ 恰好等于 $\eta$ 的某个倍数 $c\eta$，则 $A\eta=c\eta$，$\eta$ 是属于 $c$ 的特征向量。`,
          R`**补齐**：用 $\sum\lambda=\mathrm{tr}(A)$ 或题目给的其它条件。`,
          R`**写答案**：把所有特征值列出，并注明对应的特征向量。`
        ],
        keys: [
          R`$Ax=0$ 的非零解 ⟺ 属于 $\lambda=0$ 的特征向量。`,
          R`$b=c\eta$ 型（如 $b=(3,3,3)^T$、$\eta=(1,1,1)^T$）是关键信号：此时 $A\eta=c\eta$ 立刻成立。`,
          R`基础解系含 $n-r(A)$ 个向量 = 0 的几何重数。`,
          R`若题目还给 $\mathrm{tr}(A)$，可用它验证剩余特征值。`
        ],
        traps: [
          R`把特解 $\eta$ 直接当特征向量（必须 $A\eta=c\eta$ 才成立）。`,
          R`把基础解系个数当 0 的**代数**重数（只是几何重数）。`,
          R`忘记 0 特征值可以有重数，只写一个 0。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $A$ 是 3 阶矩阵，$b=(3,3,3)^T$，方程组 $Ax=b$ 的通解为
$$x=k_1(-1,2,1)^T+k_2(0,-1,1)^T+(1,1,1)^T,$$
其中 $k_1,k_2$ 为任意常数，求 $A$ 的特征值。`,
          a: R`**解读齐次部分**
$\xi_1=(-1,2,1)^T$、$\xi_2=(0,-1,1)^T$ 是 $Ax=0$ 的基础解系，故 $A\xi_1=A\xi_2=0$：
$$\lambda=0\ \text{是特征值，几何重数为 } 2\ (\ge2).$$

**解读特解**
$\eta=(1,1,1)^T$ 满足 $A\eta=b=(3,3,3)^T=3\eta$，故
$$A\eta=3\eta\ \Longrightarrow\ \lambda=3\ \text{是特征值，对应特征向量 }\eta.$$

**结论**：$A$ 的特征值为 $0,0,3$。

**校验**：$0+0+3=3=\mathrm{tr}(A)$。这说明 $A$ 的对角元之和为 3，与「$A\eta=3\eta$ 且 $\eta=(1,1,1)$」相互印证（若 $A$ 的各行和都是 3，则 $\eta$ 自然是特征向量）。

**为什么「$b$ 是 $\eta$ 的倍数」这么好用**：一般情形 $A\eta=b$ 只说明 $\eta$ 是方程的特解，与特征向量无关；但当 $b=c\eta$ 时，$A\eta=c\eta$ 正好是特征方程。出题人给出 $b=(3,3,3)^T$ 这种"整齐"的向量，就是在提示你这个巧合。`
        }]
      },
      {
        id: 'daxue-20-05', goal: 0, no: '5', name: '实对称矩阵：知一求二', page: 308,
        ex: ['例9'], pointIds: ['xd-5-k4'],
        signal: R`$A$ 实对称，给一个特征值 $\lambda_1$ 和对应的特征向量 $\alpha_1$，求其余特征值与特征向量。`,
        steps: [
          R`**确定其余特征值**：$n$ 阶实对称且 $\lambda_1$ 一重时，其余 $n-1$ 个特征向量都在 $\alpha_1$ 的正交补里。用 $\mathrm{tr}(A)$ 或 $\prod\lambda=|A|$ 定具体数值。`,
          R`**求正交补**：解 $\alpha_1^Tx=0$，得到 $n-1$ 维解空间，取基础解系。`,
          R`**按重数分配**：若剩下的是重根，这几个基础解系就都是它的特征向量；若还有不同特征值，需进一步由题目条件区分。`,
          R`**需要正交矩阵时**：对重根的特征向量做 Gram-Schmidt 正交化，再全体单位化。`,
          R`**校验**：$\sum\lambda=\mathrm{tr}(A)$。`
        ],
        keys: [
          R`**实对称不同特征值的特征向量必正交** —— 这是「知一求二」的全部依据。`,
          R`$\alpha_1^Tx=0$ 的解空间维数 $=n-1$，恰好容纳其余全部特征向量。`,
          R`$r(A)=1$ 且实对称 ⟹ 特征值为 $\mathrm{tr}(A),0,\dots,0$。`,
          R`实对称矩阵必可**正交**对角化：$Q^TAQ=\Lambda$，$Q^{-1}=Q^T$。`
        ],
        traps: [
          R`对**非对称**矩阵用「特征向量正交」（不成立）。`,
          R`忘记实对称要求（题干只说「3 阶矩阵」，不能正交化）。`,
          R`重根的特征向量不做正交化就直接拼成 $Q$（此时 $Q$ 不正交）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $A$ 为 3 阶实对称矩阵，$r(A)=1$，且 $\lambda_1=9$ 对应的特征向量为 $\alpha_1=(1,-2,2)^T$。求 $A$ 的全部特征值与特征向量。`,
          a: R`**第一步：定特征值**
$r(A)=1$ 说明 $A$ 只有一个非零特征值（秩 1 矩阵的结论），故特征值为 $9,0,0$。
校验：$\mathrm{tr}(A)=9+0+0=9$，而 $r(A)=1$ 的实对称矩阵迹恰为非零特征值本身 ✓。

**第二步：求 $\lambda=0$ 的特征向量**
实对称矩阵不同特征值的特征向量正交，故属于 0 的向量满足
$$\alpha_1^Tx=x_1-2x_2+2x_3=0.$$
取基础解系：$(2,1,0)^T$、$(-2,0,1)^T$。

**结论**：
- $\lambda=9$ 的特征向量：$k(1,-2,2)^T$，$k\ne0$；
- $\lambda=0$ 的特征向量：$k_1(2,1,0)^T+k_2(-2,0,1)^T$，$k_1,k_2$ 不全为 0。

**追问：若要正交矩阵 $Q$**：先验内积 $(2,1,0)\cdot(-2,0,1)=-4+0+0=-4\ne0$，二者**并不正交**，必须做 Gram-Schmidt：
$$\beta_1=(2,1,0),\quad \beta_2=(-2,0,1)-\frac{(\beta_1,\gamma_2)}{(\beta_1,\beta_1)}\beta_1=(-2,0,1)+\frac45(2,1,0)=\left(-\tfrac25,\tfrac45,1\right).$$
这一步是「知一求二」唯一的额外工作量，也最容易被漏掉。`
        }]
      },
      {
        id: 'daxue-20-06', goal: 0, no: '6', name: '矩阵多项式 f(A)=O 定特征值', page: 308,
        ex: ['例10', '例11', '例12', '例13'], pointIds: ['xd-5-k1'],
        signal: R`给出 $A^2-A-2E=O$、$A^2=A$、$A^3=E$ 之类关系，要求特征值或某个行列式。`,
        steps: [
          R`**关键一步**：$A\alpha=\lambda\alpha$ ⟹ $f(A)\alpha=f(\lambda)\alpha$。若 $f(A)=O$，则 $f(\lambda)\alpha=0$，因 $\alpha\ne0$ 得 $f(\lambda)=0$。`,
          R`**解方程** $f(\lambda)=0$ 得候选特征值集合。`,
          R`**按重数分配**：候选值不一定都出现，要用 $|A|$、$\mathrm{tr}(A)$、$r(A)$ 逐一定重数。`,
          R`**落到目标量**：先得全部 $\lambda$，再算 $|A+kE|$、$|A^*|$ 等。`
        ],
        keys: [
          R`**$A\alpha=\lambda\alpha\Rightarrow f(A)\alpha=f(\lambda)\alpha$** —— 全章的万能钥匙。`,
          R`$A^2-A-2E=O\Rightarrow\lambda\in\{-1,2\}$；$A^2=A\Rightarrow\lambda\in\{0,1\}$；$A^2=E\Rightarrow\lambda=\pm1$。`,
          R`**反推不成立**：$f(\lambda)=0$ 不能推出 $f(A)=O$（如 $A$ 有重根时）。`,
          R`$|A+kE|=\prod(\lambda_i+k)$，所以拿到 $\lambda$ 后一步到位。`
        ],
        traps: [
          R`由 $f(A)=O$ 直接写「$\lambda$ 取遍 $f$ 的所有根」—— 必须用其它条件筛。`,
          R`忽略重数：三个特征值都是根的某种排列，$|A|$ 会给出唯一答案。`,
          R`把矩阵等式当数值等式去「解 $A$」（如 $A^2=A$ 得 $A=E$ 或 $O$，错）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $A$ 为 3 阶矩阵，$A^2-A-2E=O$，且 $|A|=2$，求 $|A+3E|$。`,
          a: R`**第一步：定候选特征值**
设 $A\alpha=\lambda\alpha$，则 $(A^2-A-2E)\alpha=(\lambda^2-\lambda-2)\alpha=0$，故 $\lambda^2-\lambda-2=0$，即 $\lambda=-1$ 或 $\lambda=2$。

**第二步：用 $|A|=2$ 定重数**
三个特征值各取 $-1$ 或 $2$，乘积为 $2$。
逐个试：$2\cdot2\cdot2=8\ne2$；$2\cdot2\cdot(-1)=-4\ne2$；$2\cdot(-1)\cdot(-1)=2$ ✓。

故特征值为 $2,-1,-1$，$|A|=2$ ✓。

**第三步：算目标**
$$|A+3E|=(2+3)(-1+3)(-1+3)=5\cdot2\cdot2=20.$$

**校验**：$A+3E$ 的特征值为 $5,2,2$，乘积 $20$。另可用 $\mathrm{tr}$：$\mathrm{tr}(A)=2-1-1=0$，若原题给出 $\mathrm{tr}(A)=0$ 就更省事 —— 这也是判断重数分配的第二种手段。

**为什么不能只用 $f(\lambda)=0$**：根只有 $-1$ 和 $2$，但三个特征值如何分配（$8,-4,2$ 三种乘积）会给出完全不同的 $|A|$。所以「$|A|$ 或 $\mathrm{tr}(A)$」是必须的第二个条件，缺了题目就不唯一。`
        }]
      },
      {
        id: 'daxue-20-07', goal: 0, no: '7', name: '秩 1 组合：αβᵀ+βαᵀ 型特征值', page: 309,
        ex: ['例14', '例15'], pointIds: ['xd-5-k1', 'xd-2-k4'],
        signal: R`$A=\alpha\beta^T+\beta\alpha^T$，或 $B=\alpha\alpha^T+\beta\beta^T$，其中 $\alpha,\beta$ 常是单位正交向量。`,
        steps: [
          R`**先判秩**：两个秩 1 矩阵之和，$r(A)\le2$，故 $n\ge3$ 时至少有一个 0 特征值。`,
          R`**直接作用**：算 $A\alpha$ 与 $A\beta$，若结果是它们的线性组合，就得到一个 2 维不变子空间。`,
          R`**读出特征值**：在 $\mathrm{span}\{\alpha,\beta\}$ 上解 $2\times2$ 小问题，剩下的全是 0。`,
          R`**定特征向量**：$\alpha\pm\beta$ 这类对称组合常直接是特征向量（当 $\alpha,\beta$ 单位正交时）。`
        ],
        keys: [
          R`$A=\alpha\beta^T+\beta\alpha^T$：$A\alpha=(\beta^T\alpha)\alpha+(\alpha^T\alpha)\beta$，$A\beta=(\alpha^T\beta)\alpha+(\beta^T\beta)\beta$。`,
          R`**$\alpha,\beta$ 单位正交**时：$A\alpha=\beta$，$A\beta=\alpha$，故 $A(\alpha+\beta)=\alpha+\beta$、$A(\alpha-\beta)=-(\alpha-\beta)$，特征值 $1,-1$。`,
          R`$r(A)\le2$ ⟹ 第三个特征值为 0（$n=3$ 时），用 $\mathrm{tr}(A)=0$ 印证。`,
          R`$B=\alpha\alpha^T+\beta\beta^T$（单位正交）时 $B\alpha=\alpha$、$B\beta=\beta$，特征值 $1,1,0$。`
        ],
        traps: [
          R`忘记 $r(A)\le2$，去算完整的三阶特征多项式。`,
          R`把 $\alpha\beta^T$ 的秩当成 2（它是秩 1）。`,
          R`$\alpha,\beta$ 不单位正交时仍套用「特征值 $1,-1$」。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $\alpha,\beta$ 为 3 维**单位正交**列向量，$\alpha^T\beta=0$，令 $A=\alpha\beta^T+\beta\alpha^T$。证明：$0$ 是 $A$ 的特征值；$\alpha+\beta$、$\alpha-\beta$ 都是 $A$ 的特征向量，并求全部特征值。`,
          a: R`**第一步：直接作用**
$$A\alpha=\alpha\beta^T\alpha+\beta\alpha^T\alpha=0+\beta\cdot1=\beta,\qquad A\beta=\alpha.$$
于是
$$A(\alpha+\beta)=\beta+\alpha=\alpha+\beta\ (\lambda=1),\qquad A(\alpha-\beta)=\beta-\alpha=-(\alpha-\beta)\ (\lambda=-1).$$

**第二步：秩判据给第三个特征值**
$\alpha\beta^T$ 与 $\beta\alpha^T$ 都是秩 1，故 $r(A)\le2<3$，$|A|=0$，所以 $\lambda=0$ 是特征值。

**第三步：全部特征值**
特征值为 $1,-1,0$。校验：$\mathrm{tr}(A)=\alpha^T\beta+\beta^T\alpha=0=1+(-1)+0$ ✓。

**为什么 $\mathrm{tr}$ 校验这么灵**：$\mathrm{tr}(\alpha\beta^T)=\beta^T\alpha$ 是秩 1 矩阵的标准结论，所以 $\mathrm{tr}(A)=2\alpha^T\beta$。本题 $\alpha^T\beta=0$，故 $\mathrm{tr}(A)=0$，与 $1+(-1)+0$ 一致。

**变式**：若把 $A$ 换成 $B=\alpha\alpha^T+\beta\beta^T$，则 $B\alpha=\alpha$、$B\beta=\beta$，特征值为 $1,1,0$（$\mathrm{tr}=1+1=2=\alpha^T\alpha+\beta^T\beta$ ✓）。$B$ 是投影矩阵，与 $A$ 的「旋转」性质完全不同。`
        }]
      },
      {
        id: 'daxue-20-08', goal: 1, no: '8', name: '相似的必要条件：排除法', page: 311,
        ex: ['例16', '例17', '例18'], pointIds: ['xd-5-k2'],
        signal: R`选择题「下列矩阵中与 $A$ 相似（或合同）的是」，或要证「$A$ 与 $B$ 不相似」。`,
        steps: [
          R`**第一道筛子：迹**。$\mathrm{tr}(A)\ne\mathrm{tr}(B)$ ⟹ 不相似。这一步能杀掉大部分错项。`,
          R`**第二道筛子：行列式**。$|A|\ne|B|$ ⟹ 不相似。`,
          R`**第三道筛子：秩**。$r(A)\ne r(B)$ ⟹ 不相似（秩 1 矩阵 vs 秩 2 矩阵）。`,
          R`**第四道筛子：$r(\lambda E-A)$**。具有相同特征值但重数结构不同的矩阵不相似 —— 这是杀伤力最强的一条。`,
          R`**全都相同才去构造 $P$**（考试中极少需要）。`
        ],
        keys: [
          R`相似 ⟹ $\mathrm{tr}$、$|A|$、$r(A)$、特征多项式、$r(\lambda E-A)$ 全部相同。`,
          R`相似 ⟹ $A^k\sim B^k$、$f(A)\sim f(B)$、$A^T\sim B^T$、$A^{-1}\sim B^{-1}$。`,
          R`**但都不充分**：$\mathrm{tr}$ 与 $|A|$ 相同只是必要条件。`,
          R`**合同与相似别混**：合同看正负惯性指数（二次型语言），相似看特征值（线性变换语言）；实对称时「相似 ⟹ 合同」，反过来不成立。`
        ],
        traps: [
          R`由 $\mathrm{tr}$、$|A|$ 相同就断言相似。`,
          R`判断「合同」时去比特征值（非实对称矩阵不谈惯性指数）。`,
          R`只比较特征值集合，不看 $r(\lambda E-A)$ —— 这正是区分「同特征值但不相似」的唯一手段。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $A=\begin{pmatrix}1&1&0\\0&1&0\\0&0&2\end{pmatrix}$，$B=\begin{pmatrix}1&0&0\\0&1&0\\0&0&2\end{pmatrix}$，判断 $A$ 与 $B$ 是否相似。`,
          a: R`**第一道筛子：迹** —— $\mathrm{tr}(A)=4=\mathrm{tr}(B)$，过。
**第二道筛子：行列式** —— $|A|=2=|B|$，过。
**第三道筛子：秩** —— $r(A)=3=r(B)$，过。
**第四道筛子：$r(E-A)$ 与 $r(E-B)$**
$$r(E-A)=r\begin{pmatrix}0&-1&0\\0&0&0\\0&0&-1\end{pmatrix}=2,\qquad r(E-B)=r\begin{pmatrix}0&0&0\\0&0&0\\0&0&-1\end{pmatrix}=1.$$
$2\ne1$，故 $A$ 与 $B$ **不相似**。

**这个差异说明什么**：$A$ 中 $\lambda=1$ 的几何重数为 $3-2=1<2$（代数重数），所以 **$A$ 不可对角化**；而 $B$ 已经是 diag$(1,1,2)$，几何重数为 2。一个不可对角化、一个可对角化，自然不相似。

**为什么前三道筛子全过**：$A$ 与 $B$ 的特征多项式都是 $(\lambda-1)^2(\lambda-2)$ —— 特征多项式相同**不足以**推出相似。这就是「必要条件不含充分性」的经典反例，必须用 $r(\lambda E-A)$ 才能分开。`
        }]
      },
      {
        id: 'daxue-20-09', goal: 1, no: '9', name: '可相似对角化的条件（3 充要 + 2 充分）', page: 312,
        ex: ['例19', '例20'], pointIds: ['xd-5-k3'],
        signal: R`问「能否对角化」「求 $a$ 使 $A$ 可对角化」「证明 $A$ 可对角化」。`,
        steps: [
          R`**先算特征值**，看有没有重根。**无重根 ⟹ 一定可对角化**，直接结束。`,
          R`**有 $k$ 重根**：算 $r(\lambda_0E-A)$，看 $n-r$ 是否等于 $k$。等于 ⟹ 可对角化；小于 ⟹ 不可。`,
          R`**含参时**：令 $n-r(\lambda_0E-A)=k$ 解出参数，注意行变换中不能随意除以含参量。`,
          R`**实对称直接可用**：不必验证，直接正交对角化。`,
          R`**要用「$r(A)=$ 非零特征值个数」这条结论时**，必须先确认可对角化。`
        ],
        keys: [
          R`**3 个充要**：① 有 $n$ 个线性无关的特征向量；② 每个 $k$ 重特征值满足 $r(\lambda E-A)=n-k$；③ 最小多项式无重根。`,
          R`**2 个充分**：① $n$ 个特征值互不相同；② $A$ 是实对称矩阵。`,
          R`**只要有一个重根的几何重数小于代数重数，就不可对角化** —— 一个反例足以否定。`,
          R`$A^2=A$、$A^2=E$ 等多项式方程无重根 ⟹ 可对角化（走最小多项式这条路）。`
        ],
        traps: [
          R`认为「$n$ 阶矩阵有 $n$ 个特征值」就可对角化（重根时可能不够）。`,
          R`用 $r(A)=$ 非零特征值个数去判断不可对角化的矩阵（该等式只在可对角化时成立）。`,
          R`含参题只解出参数不验证（有些参数下 $A$ 的特征值本身会变）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $A=\begin{pmatrix}1&a&0\\0&1&0\\0&0&2\end{pmatrix}$，求 $a$ 的值使 $A$ 可相似对角化。`,
          a: R`**第一步：特征值**
$A$ 是上三角，特征值为对角元 $1,1,2$，故 $\lambda=1$ 是二重根、$\lambda=2$ 是一重根。

**第二步：二重根必须满足几何重数 = 2**
$n-r(E-A)=2$，即 $r(E-A)=3-2=1$。
$$E-A=\begin{pmatrix}0&-a&0\\0&0&0\\0&0&-1\end{pmatrix}.$$
第三行 $(0,0,-1)$ 非零，故 $r\ge1$。要使 $r=1$，必须第一行 $(0,-a,0)$ 被消掉，即 $a=0$。

**第三步：验证**
$a=0$ 时 $E-A=\begin{pmatrix}0&0&0\\0&0&0\\0&0&-1\end{pmatrix}$，$r=1$，几何重数 $2$ = 代数重数 $2$ ✓。一重根 2 自动满足。故 $A$ 可对角化。

**结论**：$a=0$。

**为什么 "$r$ 必须等于 1"**：二重根要贡献 2 个线性无关的特征向量，而 $E-A$ 的零空间维数就是 $3-r$。要让 $3-r=2$ 就必须 $r=1$。**含参可对角化题的固定套路：写出 $\lambda E-A$，令它的秩等于 $n-k$，解出参数。**`
        }]
      },
      {
        id: 'daxue-20-10', goal: 2, no: '10', name: '反求 A：由标准形与特征向量', page: 314,
        ex: ['例21', '例22'], pointIds: ['xd-5-k3', 'xd-5-k4'],
        signal: R`给「二次型在正交变换下的标准形」+「$Q$ 的某一列」，求 $A$；或给 $A$ 的特征值与部分特征向量。`,
        steps: [
          R`**读特征值**：标准形 $d_1y_1^2+d_2y_2^2+d_3y_3^2$ 的系数就是 $A$ 的特征值（按顺序对应 $Q$ 的列）。`,
          R`**读特征向量**：$Q$ 的第 $i$ 列就是属于 $d_i$ 的单位特征向量。`,
          R`**补缺失的特征向量**：实对称时用正交补 $\alpha_i^Tx=0$；重根时在正交补内任取一组正交基。`,
          R`**拼公式**：正交情形 $A=Q\Lambda Q^T=\sum d_i\alpha_i\alpha_i^T$；非正交情形 $A=P\Lambda P^{-1}$。`,
          R`**校验**：$A$ 应为实对称、$\mathrm{tr}(A)=\sum d_i$。`
        ],
        keys: [
          R`**正交时用 $A=Q\Lambda Q^T$**（因 $Q^{-1}=Q^T$），这一步能把求逆全部省掉。`,
          R`**谱分解**：$A=\sum_i\lambda_i\alpha_i\alpha_i^T$（$\alpha_i$ 单位正交），重根就重复相加。`,
          R`重特征值的特征向量不唯一，但必须线性无关（正交矩阵要求正交）。`,
          R`$A$ 实对称 ⟹ $Q\Lambda Q^T$ 自动对称，可作为自查。`
        ],
        traps: [
          R`特征值与 $Q$ 的列对错位（标准形第 1 项对应第 1 列，顺序不能换）。`,
          R`非正交情形误用 $Q^T$ 代替 $P^{-1}$。`,
          R`重根只取一个特征向量，凑不满 3 列。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设二次型 $f(x_1,x_2,x_3)=x^TAx$ 在正交变换 $x=Qy$ 下的标准形为 $y_1^2+y_2^2$，且 $Q$ 的第 3 列为 $\left(\frac{1}{\sqrt2},0,\frac{1}{\sqrt2}\right)^T$，求 $A$。`,
          a: R`**第一步：读特征值**
标准形缺 $y_3^2$ 项，故特征值为 $\lambda_1=\lambda_2=1$，$\lambda_3=0$。

**第二步：读特征向量**
$Q$ 的第 3 列是 $\lambda_3=0$ 的单位特征向量：$\alpha_3=\left(\frac{1}{\sqrt2},0,\frac{1}{\sqrt2}\right)^T$。

**第三步：补 $\lambda=1$ 的特征向量**
要用两个与 $\alpha_3$ 正交、彼此正交的单位向量。由 $\alpha_3^Tx=0$ 得 $x_1+x_3=0$，取
$$\alpha_1=(0,1,0)^T,\qquad \alpha_2=\left(\frac{1}{\sqrt2},0,-\frac{1}{\sqrt2}\right)^T.$$
二者与 $\alpha_3$ 都正交，且 $\alpha_1\perp\alpha_2$ ✓。

**第四步：谱分解**
$$A=\lambda_1\alpha_1\alpha_1^T+\lambda_2\alpha_2\alpha_2^T+\lambda_3\alpha_3\alpha_3^T=\alpha_1\alpha_1^T+\alpha_2\alpha_2^T.$$
$$\alpha_1\alpha_1^T=\begin{pmatrix}0&0&0\\0&1&0\\0&0&0\end{pmatrix},\qquad \alpha_2\alpha_2^T=\begin{pmatrix}\frac12&0&-\frac12\\0&0&0\\-\frac12&0&\frac12\end{pmatrix}.$$
$$A=\begin{pmatrix}\frac12&0&-\frac12\\0&1&0\\-\frac12&0&\frac12\end{pmatrix}.$$

**校验**：$A$ 对称 ✓；$\mathrm{tr}(A)=\frac12+1+\frac12=2=1+1+0$ ✓；$A\alpha_3=\left(\frac12\cdot\frac{1}{\sqrt2}-\frac12\cdot\frac{1}{\sqrt2},\ 0,\ -\frac12\cdot\frac1{\sqrt2}+\frac12\cdot\frac1{\sqrt2}\right)^T=0$ ✓。

**为什么用谱分解而不是 $Q\Lambda Q^T$**：谱分解只需要「单位正交特征向量」这个信息，不必真的写出 $Q$ 再做两次矩阵乘法，少一次出错机会。尤其当 $\lambda=0$ 时那一项直接消失，计算量减半。`
        }]
      },
      {
        id: 'daxue-20-11', goal: 2, no: '11', name: 'P^TAP 与 P^{-1}AP 的换算（夹心原理）', page: 315,
        ex: ['例23'], pointIds: ['xd-5-k4'],
        signal: R`已知 $Q^TAQ=\Lambda$，令 $P=QC$（或 $P$ 是 $Q$ 的列的组合），求 $P^TAP$ 或 $P^{-1}AP$。`,
        steps: [
          R`**写出 $P=QC$**，把 $P$ 代进目标式。`,
          R`**夹心**：$P^TAP=(QC)^TA(QC)=C^TQ^TAQC=C^T\Lambda C$。`,
          R`**同理**：$P^{-1}AP=(QC)^{-1}A(QC)=C^{-1}Q^{-1}AQC=C^{-1}\Lambda C$。`,
          R`**算 $C^T\Lambda C$**：这是「对角矩阵被 $C$ 夹住」，按列算最快（第 $i$ 行第 $j$ 列 $=\lambda_i$ 相关的组合）。`,
          R`**核对对角元**：$C^T\Lambda C$ 的对角元应为 $\sum\lambda_k c_{ki}^2$，可用来验算。`
        ],
        keys: [
          R`**夹心原理**：$P^TAP=C^T\Lambda C$；$P^{-1}AP=C^{-1}\Lambda C$。$\Lambda$ 永远在中间。`,
          R`正交时 $Q^{-1}=Q^T$，两种变换只差「$C^T$ 还是 $C^{-1}$」。`,
          R`$P=QC$ 中 $C$ 在**右边**（列变换），这与「基变换」的方向一致。`,
          R`当 $C$ 是置换矩阵时，$C^T\Lambda C$ 就是「同时交换 $\Lambda$ 的行和列」，即重新排列对角元。`
        ],
        traps: [
          R`把 $P^TAP$ 写成 $C^{-1}\Lambda C$（插反了）。`,
          R`忘记 $P=QC$ 的 $C$ 在右，误把 $P$ 写成 $CQ$。`,
          R`算完不检查对角元，导致转置关系错位也发现不了。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $Q$ 为正交矩阵，$Q^TAQ=\Lambda=\mathrm{diag}(\lambda_1,\lambda_2,\lambda_3)$。令
$$P=(c_1+c_2,\ c_2,\ c_3)=QC,\qquad C=\begin{pmatrix}1&0&0\\1&1&0\\0&0&1\end{pmatrix},$$
求 $P^TAP$。`,
          a: R`按夹心原理：
$$P^TAP=C^T\Lambda C.$$
先算 $\Lambda C$（左乘对角矩阵 = 按行乘系数）：
$$\Lambda C=\begin{pmatrix}\lambda_1&0&0\\0&\lambda_2&0\\0&0&\lambda_3\end{pmatrix}\begin{pmatrix}1&0&0\\1&1&0\\0&0&1\end{pmatrix}=\begin{pmatrix}\lambda_1&0&0\\\lambda_2&\lambda_2&0\\0&0&\lambda_3\end{pmatrix}.$$
再左乘 $C^T=\begin{pmatrix}1&1&0\\0&1&0\\0&0&1\end{pmatrix}$：
$$P^TAP=\begin{pmatrix}\lambda_1+\lambda_2&\lambda_2&0\\\lambda_2&\lambda_2&0\\0&0&\lambda_3\end{pmatrix}.$$

**校验对角元**：$(1,1)$ 元 $=\lambda_1\cdot1^2+\lambda_2\cdot1^2+\lambda_3\cdot0=\lambda_1+\lambda_2$ ✓；$(2,2)$ 元 $=\lambda_2$ ✓。与上面一致。

**理解结论**：$P$ 的第 1 列是 $c_1+c_2$，所以 $(1,1)$ 元素变成 $\lambda_1+\lambda_2$ —— 相当于把两个特征方向「混合」了。若 $C$ 是置换矩阵（如交换第 1、2 列），则 $P^TAP$ 就是把 $\lambda_1,\lambda_2$ 换个位置。

**追问**：若题目问 $P^{-1}AP$，则答案是 $C^{-1}\Lambda C$，需先算 $C^{-1}=\begin{pmatrix}1&0&0\\-1&1&0\\0&0&1\end{pmatrix}$，结果中会出现 $\lambda_1-\lambda_2$ 之类的项，与 $C^T\Lambda C$ **不同**。这正是「合同」与「相似」的区别在计算上的体现。`
        }]
      },
      {
        id: 'daxue-20-12', goal: 1, no: '12', name: 'A、B 同时相似对角化', page: 315,
        ex: ['例24', '例25'], pointIds: ['xd-5-k3'],
        signal: R`「求可逆矩阵 $P$ 使 $P^{-1}AP$ 与 $P^{-1}BP$ 同时为对角矩阵」，常配 $AB=BA$。`,
        steps: [
          R`**先验证 $AB=BA$**（通常题给），这是能同时对角化的前提。`,
          R`**情形一：$A$ 的特征值互异**。$A$ 的特征向量矩阵 $P$ 已经够用，且可证 $B$ 的特征向量也是这些（因为 $AB=BA$ 时 $A$ 的特征子空间是 $B$ 的不变子空间）。`,
          R`**情形二：$A$ 有重特征值**。在 $A$ 的每个特征子空间内，把 $B$ 限制上去求特征向量，用这些向量细分。`,
          R`**拼接 $P$**：按特征值顺序排列各列，与两个对角矩阵的对角元顺序对应。`,
          R`**验证**：$P^{-1}AP$ 与 $P^{-1}BP$ 都应为对角矩阵。`
        ],
        keys: [
          R`$AB=BA$ 且 $A,B$ 都可对角化 ⟹ 可**同时**对角化。`,
          R`**重特征值时不能只用 $A$ 的特征向量** —— 在重特征子空间内有自由度，必须靠 $B$ 来细化。`,
          R`实对称且 $AB=BA$ ⟹ 可**用正交矩阵**同时对角化。`,
          R`$P$ 的列顺序必须与两个 $\Lambda$ 的对角元顺序一致，否则两边的对角矩阵会错位。`
        ],
        traps: [
          R`$A$ 有重根时直接取 $A$ 的特征向量矩阵（此时 $B$ 未必被对角化）。`,
          R`不验证 $AB=BA$ 就宣称能同时对角化。`,
          R`$P$ 的列顺序与 $\Lambda$ 不对应。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $A=\begin{pmatrix}2&0&0\\0&2&0\\0&0&3\end{pmatrix}$，$B=\begin{pmatrix}1&1&0\\1&1&0\\0&0&1\end{pmatrix}$，求可逆矩阵 $P$ 使 $P^{-1}AP$ 与 $P^{-1}BP$ 同时为对角矩阵。`,
          a: R`**第一步：验证可交换**
$A$ 是对角矩阵，与任何分块对角的同构矩阵都可交换，直接验：$AB=BA$ ✓（$A$ 在 $x_1x_2$ 平面上是 $2E$，与 $B$ 的左上块交换）。

**第二步：$A$ 的特征子空间**
$\lambda=2$：特征子空间是 $\mathrm{span}\{e_1,e_2\}$（二维，**这就是重根带来的自由度**）；
$\lambda=3$：$\mathrm{span}\{e_3\}$。

**第三步：在重特征子空间内用 $B$ 细化**
把 $B$ 限制到 $\mathrm{span}\{e_1,e_2\}$ 上，得到 $2\times2$ 矩阵 $B_{11}=\begin{pmatrix}1&1\\1&1\end{pmatrix}$，其特征值为 $2,0$，对应特征向量 $(1,1)^T$、$(1,-1)^T$。

**第四步：拼 $P$**
$$P=\begin{pmatrix}1&1&0\\1&-1&0\\0&0&1\end{pmatrix}.$$
于是
$$P^{-1}AP=\mathrm{diag}(2,2,3),\qquad P^{-1}BP=\mathrm{diag}(2,0,1).$$

**校验**：$P^{-1}BP$ 的第 1 列对应 $(1,1,0)$，$B(1,1,0)^T=(2,2,0)^T=2\cdot(1,1,0)^T$ ✓；第 2 列 $(1,-1,0)$：$B(1,-1,0)^T=(0,0,0)^T=0\cdot(1,-1,0)^T$ ✓。

**为什么必须细化**：若直接取 $P=(e_1,e_2,e_3)$，则 $P^{-1}AP$ 是对角的，但 $P^{-1}BP=B$ **不是**对角矩阵。重特征子空间里的向量只有「恰好落在 $B$ 的特征方向上」时才能被同时对角化 —— 这正是 $B$ 限制后的特征向量在起作用。`
        }]
      },
      {
        id: 'daxue-20-13', goal: 2, no: '13', name: '把 A 化为 B（含不可对角化情形）', page: 317,
        ex: ['例26', '例27'], pointIds: ['xd-5-k2', 'xd-5-k3'],
        signal: R`已知 $A\sim B$，求参数 $x,y$ 及可逆矩阵 $P$ 使 $P^{-1}AP=B$。`,
        steps: [
          R`**求参数**：用必要条件 $\mathrm{tr}(A)=\mathrm{tr}(B)$、$|A|=|B|$ 列方程，解出 $x,y$。`,
          R`**各自对角化**：$P_1^{-1}AP_1=\Lambda_1$，$P_2^{-1}BP_2=\Lambda_2$，**把 $\Lambda_1,\Lambda_2$ 的对角元排成同一顺序**。`,
          R`**取 $P=P_1P_2^{-1}$**：由 $P_1^{-1}AP_1=P_2^{-1}BP_2$ 推得 $B=(P_1P_2^{-1})^{-1}A(P_1P_2^{-1})$。`,
          R`**不可对角化时**：直接解 $AP=PB$（$n^2$ 个方程），取一组使 $|P|\ne0$ 的解。`,
          R`**验证**：算出 $P$ 后回代 $AP=PB$ 检查一遍。`
        ],
        keys: [
          R`**$P=P_1P_2^{-1}$**，不是 $P_2P_1^{-1}$ —— 方向由推导决定，别硬背。`,
          R`**对角元顺序必须对齐**：$A$ 的 $\lambda$ 顺序与 $B$ 的 $\lambda$ 顺序要一致。`,
          R`不可对角化时用 $AP=PB$，这是**恒成立**的等价条件（$A\sim B$ ⟺ 存在可逆 $P$ 使 $AP=PB$）。`,
          R`$B$ 是 Jordan 型（如 $\begin{pmatrix}2&1\\0&2\end{pmatrix}$）时，$P$ 的列就是「广义特征向量」链。`
        ],
        traps: [
          R`两个 $\Lambda$ 的顺序不匹配 —— 这是这类题最大的失分点。`,
          R`$P$ 写成 $P_2P_1^{-1}$。`,
          R`$B$ 不可对角化却硬用对角化公式。`
        ],
        eg: [{
          tag: '示范题',
          q: R`已知 $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$ 与 $B=\begin{pmatrix}2&0\\1&1\end{pmatrix}$ 相似，求可逆矩阵 $P$ 使 $P^{-1}AP=B$。`,
          a: R`**第一步：$A$ 对角化**
特征值 $1,2$。$\lambda=1$：$(E-A)x=0$ 得 $x=(1,0)^T$；$\lambda=2$：$(2E-A)x=0$ 得 $x=(1,1)^T$。
取 $P_1=\begin{pmatrix}1&1\\1&0\end{pmatrix}$（**列顺序：先 $\lambda=2$，后 $\lambda=1$**），则 $P_1^{-1}AP_1=\mathrm{diag}(2,1)$。

**第二步：$B$ 对角化**
特征值 $2,1$。$\lambda=2$：$(2E-B)x=0$ 得 $x=(1,1)^T$；$\lambda=1$：$(E-B)x=0$ 得 $x=(0,1)^T$。
取 $P_2=\begin{pmatrix}1&0\\1&1\end{pmatrix}$（同样先 2 后 1），则 $P_2^{-1}BP_2=\mathrm{diag}(2,1)$。

**第三步：取 $P=P_1P_2^{-1}$**
$$P_2^{-1}=\begin{pmatrix}1&0\\-1&1\end{pmatrix},\qquad P=\begin{pmatrix}1&1\\1&0\end{pmatrix}\begin{pmatrix}1&0\\-1&1\end{pmatrix}=\begin{pmatrix}0&1\\1&0\end{pmatrix}.$$

**第四步：验证**
$P^{-1}=P$，$AP=\begin{pmatrix}1&1\\0&2\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}1&1\\2&0\end{pmatrix}$，
$PB=\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}2&0\\1&1\end{pmatrix}=\begin{pmatrix}1&1\\2&0\end{pmatrix}$。
$AP=PB$ ✓，故 $P^{-1}AP=B$ 成立。

**为什么先排 $\lambda=2$**：如果 $P_1$ 排成 $(\lambda=1,\lambda=2)$ 而 $P_2$ 排成 $(\lambda=2,\lambda=1)$，则两个 $\Lambda$ 分别是 $\mathrm{diag}(1,2)$ 与 $\mathrm{diag}(2,1)$，**不相等**，$P_1P_2^{-1}$ 就不是答案了。这一步没有任何技巧，只有细心。`
        }]
      },
      {
        id: 'daxue-20-14', goal: 3, no: '14', name: '求矩阵高次幂 A^n（对角化）', page: 319,
        ex: ['例28'], pointIds: ['xd-5-k3'],
        signal: R`求 $A^n$；或给递推关系 $a_n=Aa_{n-1}$ 求通项。`,
        steps: [
          R`**对角化**：求特征值、特征向量，$P=(\xi_1,\dots,\xi_n)$，$P^{-1}AP=\Lambda$。`,
          R`**套公式**：$A^n=P\Lambda^nP^{-1}$，$\Lambda^n=\mathrm{diag}(\lambda_1^n,\dots,\lambda_n^n)$。`,
          R`**递推型**：把递推写成 $a_n=Aa_{n-1}$，则 $a_n=A^na_0$，最后把初值代入。`,
          R`**化简**：若某些 $\lambda=0$，对应项在 $n\ge1$ 时消失，可直接去掉。`,
          R`**验算**：取 $n=1$ 或 $n=2$，看结果是否等于 $A$ 或 $A^2$。`
        ],
        keys: [
          R`$A^n=P\Lambda^nP^{-1}$ —— 求幂的标准通道，$P$ 与 $P^{-1}$ 一个都不能少。`,
          R`递推型：把 $x_n,y_n,z_n$ 排成列向量 $a_n$，找出 $a_n=Aa_{n-1}$ 的 $A$，再 $a_n=A^na_0$。`,
          R`$\lambda=0$ 的项在 $n\ge1$ 时全部归零，$A^n$ 常因此大幅简化。`,
          R`先算 $P^{-1}$ 并验证 $P^{-1}AP=\Lambda$，比最后查错省时间。`
        ],
        traps: [
          R`只算 $\Lambda^n$，忘记左右夹 $P$ 与 $P^{-1}$。`,
          R`$P$ 的列顺序与 $\Lambda$ 对角元不对应。`,
          R`递推型忘记把初始条件写成向量的形式（如 $a_0=(x_0,y_0,z_0)^T$）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$，求 $A^n$。`,
          a: R`**第一步：特征值与特征向量**
$A$ 上三角，特征值为 $1,3$。
$\lambda=1$：$(E-A)=\begin{pmatrix}0&-2\\0&-2\end{pmatrix}$，得 $x=(1,0)^T$；
$\lambda=3$：$(3E-A)=\begin{pmatrix}2&-2\\0&0\end{pmatrix}$，得 $x=(1,1)^T$。

**第二步：拼 $P$ 与 $P^{-1}$**
$$P=\begin{pmatrix}1&1\\0&1\end{pmatrix}\ (\text{列顺序 }1,\ 3),\qquad P^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}.$$
验证：$P^{-1}AP=\begin{pmatrix}1&-1\\0&1\end{pmatrix}\begin{pmatrix}1&2\\0&3\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&-1\\0&3\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&0\\0&3\end{pmatrix}$ ✓。

**第三步：算 $A^n$**
$$A^n=P\begin{pmatrix}1&0\\0&3^n\end{pmatrix}P^{-1}=\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}1&0\\0&3^n\end{pmatrix}\begin{pmatrix}1&-1\\0&1\end{pmatrix}$$
$$=\begin{pmatrix}1&3^n\\0&3^n\end{pmatrix}\begin{pmatrix}1&-1\\0&1\end{pmatrix}=\begin{pmatrix}1&3^n-1\\0&3^n\end{pmatrix}.$$

**验算**：$n=1$ 时得 $\begin{pmatrix}1&2\\0&3\end{pmatrix}=A$ ✓；$n=2$ 时得 $\begin{pmatrix}1&8\\0&9\end{pmatrix}$，而 $A^2=\begin{pmatrix}1&8\\0&9\end{pmatrix}$ ✓。

**为什么结果一定是上三角**：$A$ 是上三角，三角矩阵的幂仍是同型三角矩阵。若答案里出现左下角非零，立刻可判错 —— 这类「结构自查」比数值验算更快。`
        }]
      },
      {
        id: 'daxue-20-15', goal: 3, no: '15', name: 'A^n β 与「第一问提示」型', page: 320,
        ex: ['例29', '例30'], pointIds: ['xd-5-k3'],
        signal: R`要求 $A^n\beta$（而不是 $A^n$）；或题目第一问先让你证某几个向量线性无关／某向量是特征向量。`,
        steps: [
          R`**分解 $\beta$**：$\beta=k_1\alpha_1+\cdots+k_n\alpha_n$（$\alpha_i$ 为特征向量），解方程组求 $k_i$。`,
          R`**直接作用**：$A^n\beta=k_1\lambda_1^n\alpha_1+\cdots+k_n\lambda_n^n\alpha_n$。`,
          R`**不要先算 $A^n$** —— 用上式可以完全跳过 $P$ 与 $P^{-1}$ 的乘法。`,
          R`**第一问的用法**：第一问通常在帮你「凑一组基」，把 $\beta$ 或所求向量写成它们的组合。`,
          R`**含 0 特征值时**：对应项在 $n\ge1$ 时直接消失，答案可能非常简洁。`
        ],
        keys: [
          R`$A^n\beta=\sum k_i\lambda_i^n\alpha_i$ —— 这是本专题最高效的一条公式。`,
          R`$k_i$ 就是 $\beta$ 在特征向量基下的坐标，用 $(\alpha_1,\dots,\alpha_n)k=\beta$ 解出。`,
          R`含 $\lambda=0$ 时 $A^n\beta$ 中该项消失（$n\ge1$），常使答案只剩一两项。`,
          R`第一问若让证「$\alpha,\beta,\eta_1,\eta_2$ 线性无关」，是在告诉你它们是 4 维空间的一组基，第二问必用坐标分解。`
        ],
        traps: [
          R`硬算 $A^n$ 再乘 $\beta$（计算量翻倍且易错）。`,
          R`$\beta$ 的分解系数算错（用错基或没解方程凭感觉猜）。`,
          R`忽略第一问的作用，直接硬算第二问。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $A=\begin{pmatrix}1&0\\1&2\end{pmatrix}$，$\beta=(2,1)^T$，求 $A^n\beta$。`,
          a: R`**第一步：特征向量**
$\lambda=1$：$(E-A)=\begin{pmatrix}0&0\\-1&-1\end{pmatrix}$，得 $\alpha_1=(1,-1)^T$；
$\lambda=2$：$(2E-A)=\begin{pmatrix}1&0\\-1&0\end{pmatrix}$，得 $\alpha_2=(0,1)^T$。

**第二步：分解 $\beta$**
设 $\beta=k_1\alpha_1+k_2\alpha_2$，即
$$k_1\begin{pmatrix}1\\-1\end{pmatrix}+k_2\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}\ \Rightarrow\ k_1=2,\ -k_1+k_2=1\ \Rightarrow\ k_2=3.$$
故 $\beta=2\alpha_1+3\alpha_2$。

**第三步：直接作用**
$$A^n\beta=2\cdot1^n\alpha_1+3\cdot2^n\alpha_2=2\begin{pmatrix}1\\-1\end{pmatrix}+3\cdot2^n\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}2\\3\cdot2^n-2\end{pmatrix}.$$

**验算**：$n=0$ 时得 $(2,1)^T=\beta$ ✓；$n=1$ 时得 $(2,4)^T$，而 $A\beta=(2, 2+2)^T=(2,4)^T$ ✓。

**对照硬算法**：若先求 $A^n=P\Lambda^nP^{-1}$，需要算 $P^{-1}$ 再做两次 $2\times2$ 乘法，至少多三步。而分解法只需解一个 $2\times2$ 方程组。**当题目只问 $A^n\beta$ 时，永远走分解这条路。**`
        }]
      }
    ]
  };
})();
