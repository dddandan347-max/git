/* 大雪深埋强化讲义 · 题型卡（专题 8—10）
   页码 = 书内页（PDF 页 = 书内页 + 9）
   专题8 不定积分与定积分 / 专题9 积分不等式 / 专题10 多元微分学
   ex 为原书例题号索引（按专题重新编号）；eg 为本库自拟示范题。
*/
(function () {
  var R = String.raw;
  window.KB_ZY_CH = window.KB_ZY_CH || {};

  /* ==================================================================
     专题 8  不定积分与定积分   p84—p108
     ================================================================== */
  window.KB_ZY_CH['daxue-08'] = {
    id: 'daxue-08', book: 'daxue', title: '不定积分与定积分', page: 84, ch: 'gs-3',
    intro: R`这一专题最容易失分的地方不在算，而在**概念层**：**「原函数存在」与「定积分存在（可积）」是两个不同的命题**。$f$ 有原函数不保证可积，可积也不保证有原函数。原书专门用一节讲这个区分。

第二个高频坑：**不定积分里的 $+C$ 与 $C_1,C_2$ 的处理**。分段函数求原函数时，各段常数不独立；由变限积分表达的 $F$ 与不定积分 $+C$ 之间的转换，是每年都有题的地方。

计算部分记住四条主线：**凑微分 → 换元 → 分部（双层结构）→ 对称性/周期性/分段**。反常积分则只需**一把尺子**（$p$ 积分）加**比较判别法**。`,
    goals: [
      { tag: 'O₁', name: '概念梳理', note: '原函数存在 vs 可积、变上限函数、定积分定义。' },
      { tag: 'O₂', name: '不定积分', note: '凑微分、换元、分部、$C$ 的处理、与变限积分互转。' },
      { tag: 'O₃', name: '定积分计算', note: '对称区间、周期、分段、比大小、积分中值定理。' },
      { tag: 'O₄', name: '反常积分', note: '$p$ 积分一把尺子、比较判别法的两种形式。' }
    ],
    topics: [
      {
        id: 'daxue-08-01', goal: 0, no: '1', name: '原函数存在与可积的判别', page: 93, ex: ['例1', '例2'],
        pointIds: ['gs-3-k1'],
        signal: R`「下列函数在 $[-1,1]$ 上是否存在原函数 / 是否可积」，选项里是 $\mathrm{sgn}\,x$、$|x|$、$\frac1x$、黎曼函数等。`,
        steps: [
          R`**先分清问的是哪一个**：原函数存在？还是定积分存在？两者判据完全不同。`,
          R`**原函数存在的充分条件**：$f$ 连续。**必要条件**：$f$ 具有**介值性**（达布定理）—— 所以有跳跃间断的函数一定没有原函数。`,
          R`**可积的充分条件**：$f$ 连续；或 $f$ 有界且只有有限个间断点；或 $f$ 单调。`,
          R`**可积的必要条件**：$f$ 有界（无界必不可积）。`,
          R`举反例时优先用 $\mathrm{sgn}\,x$（有界、可积、但无原函数）。`
        ],
        keys: [
          R`**连续 $\Rightarrow$ 有原函数**；**有原函数 $\not\Rightarrow$ 连续**（如 $f(x)=2x\sin\frac{1}{x^2}-\frac{2}{x}\cos\frac{1}{x^2}$ 型）。`,
          R`**有第一类（跳跃）间断 $\Rightarrow$ 无原函数**（因为原函数可导，导数有介值性）。`,
          R`$f$ 在 $[a,b]$ 上**有界且只有有限个间断点 $\Rightarrow$ 可积**。`,
          R`**无界 $\Rightarrow$ 不可积**（常义积分意义下）。`,
          R`$\mathrm{sgn}\,x$ 在 $[-1,1]$：可积（有界、一个跳跃点），**无原函数**。`,
          R`$|x|$ 在 $[-1,1]$：连续，既有原函数（$\frac{x|x|}{2}$）又可积。`,
          R`$\frac1x$ 在 $[-1,1]$：无界，**不可积**；原函数 $\ln|x|$ 在 $0$ 处无定义，故在 $[-1,1]$ 上也不存在（跨过奇点的区间）。`
        ],
        traps: [
          R`把「有原函数」与「可积」当成一回事。`,
          R`以为「可积」需要连续（只需有界 + 间断点有限）。`,
          R`忽略「区间是否跨过奇点」—— 跨过就既无原函数也不可积。`
        ],
        eg: [{
          tag: '示范题',
          q: R`判断 $f(x)=\mathrm{sgn}\,x$ 在 $[-1,1]$ 上：（1）是否可积；（2）是否存在原函数。`,
          a: R`**（1）可积**。$f$ 在 $[-1,1]$ 上有界（$|f|\le1$），且只有一个间断点 $x=0$（跳跃）。由「有界 + 有限个间断点 $\Rightarrow$ 可积」，$f$ 在 $[-1,1]$ 上可积，且
$$\int_{-1}^1\mathrm{sgn}\,x\,dx=\int_{-1}^0(-1)dx+\int_0^1 1\,dx=-1+1=0.$$

**（2）不存在原函数**。反证：若存在 $F$ 使 $F'(x)=f(x)$ 对一切 $x\in[-1,1]$ 成立，则 $F$ 在 $[-1,1]$ 上可导，故 $F'$ 具有**介值性**（达布定理）。

但 $F'=\mathrm{sgn}\,x$ 在 $[-1,1]$ 上的值域是 $\{-1,0,1\}$（在 $0$ 处 $F'(0)=0$），取不到 $\frac12$ —— 而 $F'$ 在 $-1$ 与 $1$ 之间应取遍 $[-1,1]$ 的所有值。矛盾。

故 $f$ **无原函数**。

**这个反例的价值**：它同时说明了两件事 —— 「可积」不蕴含「有原函数」，且「有界」不足以保证原函数存在。**只要函数有跳跃间断，就一定没有原函数**，这是达布定理的直接推论，考试常考。

**顺带记**：$F(x)=|x|$ 是 $\mathrm{sgn}\,x$ 的「几乎原函数」（除 $x=0$ 外 $F'=\mathrm{sgn}\,x$），但在 $0$ 处 $F$ 不可导，所以不算。`
        }]
      },
      {
        id: 'daxue-08-02', goal: 0, no: '2', name: '变上限函数与求导公式', page: 94, ex: ['例3', '例4'],
        pointIds: ['gs-3-k1'],
        signal: R`出现 $\displaystyle\int_a^{\varphi(x)}f(t)dt$，要求导、求极限、或求其极值。`,
        steps: [
          R`标准形式：$\dfrac{d}{dx}\displaystyle\int_a^{\varphi(x)}f(t)dt=f\!\left(\varphi(x)\right)\varphi'(x)$。`,
          R`若上下限都含 $x$：$\dfrac{d}{dx}\int_{\psi(x)}^{\varphi(x)}f=f(\varphi)\varphi'-f(\psi)\psi'$。`,
          R`若被积函数含 $x$：**先把 $x$ 提出来**（用换元或拆项），再求导。`,
          R`求极限时与洛必达配合（$\frac00$ 型）。`,
          R`求极值时令导数为 0，再用二阶导或符号表判断。`
        ],
        keys: [
          R`$\dfrac{d}{dx}\displaystyle\int_a^xf(t)dt=f(x)$（$f$ 连续）。`,
          R`$\dfrac{d}{dx}\displaystyle\int_a^{x^2}f(t)dt=2x\,f(x^2)$。`,
          R`$\dfrac{d}{dx}\displaystyle\int_{\sin x}^{\cos x}f(t)dt=f(\cos x)(-\sin x)-f(\sin x)\cos x$。`,
          R`**被积函数含 $x$ 的处理**：$\displaystyle\int_0^xtf(t)dt$ 求导 $=xf(x)$（$x$ 是上限不是被积变量，不用提）；但 $\displaystyle\int_0^1f(xt)dt$ 求导需先换元 $u=xt$，得 $\int_0^xf(u)du/x$，再求导。`,
          R`$\displaystyle\int_0^xf(x-t)dt$ 型：换元 $u=x-t$ 化成 $\int_0^xf(u)du$。`
        ],
        traps: [
          R`求导时漏乘上限的导数 $\varphi'(x)$。`,
          R`被积函数里的 $x$ 与积分变量 $t$ 混淆，直接对 $x$ 求导。`,
          R`下限含 $x$ 时漏掉负号。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $F(x)=\displaystyle\int_0^x(x-t)f(t)dt$，其中 $f$ 连续。求 $F'(x)$ 与 $F''(x)$。`,
          a: R`**先把 $x$ 提出来**（$x$ 是被积函数里的参数，不能直接对积分求导）：
$$F(x)=x\int_0^xf(t)dt-\int_0^xtf(t)dt.$$

**求一阶导**（用乘积法则 + 变上限求导）：
$$F'(x)=\int_0^xf(t)dt+xf(x)-xf(x)=\int_0^xf(t)dt.$$

$x f(x)$ 恰好抵消 —— 这不是巧合。

**求二阶导**：$F''(x)=f(x)$。

**为什么这个结果重要**：$F(x)=\int_0^x(x-t)f(t)dt$ 是**二阶可导**的，且 $F''=f$、$F(0)=0$、$F'(0)=0$。所以它常被用作「已知 $f$，构造一个二阶导等于 $f$ 且初值为零的函数」的工具。

**典型用法**：要证 $\exists\xi$ 使 $f''(\xi)=g(\xi)$ 且 $f(0)=f'(0)=0$，可令 $H(x)=f(x)-\int_0^x(x-t)g(t)dt$，则 $H''=f''-g$，$H(0)=H'(0)=0$，再用罗尔。

**另一条常见变形**：$F(x)=\int_0^1f(xt)dt$。先换元 $u=xt$（$t$ 从 $0$ 到 $1$ 时 $u$ 从 $0$ 到 $x$，$dt=du/x$），得 $F(x)=\frac1x\int_0^xf(u)du$。**这类「被积函数含 $x$」的题，第一步永远是换元把 $x$ 挪到上限。**`
        }]
      },
      {
        id: 'daxue-08-03', goal: 1, no: '1', name: '凑微分与换元法', page: 95, ex: ['例5', '例6'],
        pointIds: ['gs-3-k2'],
        signal: R`被积函数里有「某函数的导数 × 该函数」的结构，或含 $\sqrt{a^2-x^2}$、$\sqrt{x^2\pm a^2}$、$\frac{1}{x^2+a^2}$。`,
        steps: [
          R`**凑微分**：把 $\varphi'(x)dx$ 写成 $d\varphi(x)$，使积分变成 $\int g(\varphi)d\varphi$。`,
          R`**第一类换元**（凑微分法）：直接换 $u=\varphi(x)$。`,
          R`**第二类换元**（三角代换）：$\sqrt{a^2-x^2}$ 令 $x=a\sin t$；$\sqrt{x^2+a^2}$ 令 $x=a\tan t$；$\sqrt{x^2-a^2}$ 令 $x=a\sec t$。`,
          R`**倒代换**：分母次数高于分子时令 $x=\frac1t$。`,
          R`换元后记得**回代**（不定积分）或**换限**（定积分）。`
        ],
        keys: [
          R`$\displaystyle\int f(ax+b)dx=\frac1a\int f(u)du$（$u=ax+b$）。`,
          R`$\displaystyle\int\frac{f'(x)}{f(x)}dx=\ln|f(x)|+C$ —— 这是最高频的凑微分。`,
          R`$\displaystyle\int\frac{dx}{x^2+a^2}=\frac1a\arctan\frac xa+C$。`,
          R`$\displaystyle\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa+C$。`,
          R`$\displaystyle\int\frac{dx}{\sqrt{x^2+a^2}}=\ln\left(x+\sqrt{x^2+a^2}\right)+C$。`,
          R`$\displaystyle\int\frac{dx}{\sqrt{x^2-a^2}}=\ln\left|x+\sqrt{x^2-a^2}\right|+C$。`,
          R`**三角代换的本质**：用 $1-\sin^2=\cos^2$、$1+\tan^2=\sec^2$ 消根号。`
        ],
        traps: [
          R`三角代换后忘记乘 $dx$ 的雅可比（$dx=a\cos t\,dt$）。`,
          R`回代时 $\arcsin$ 与 $\arccos$ 混用导致符号错。`,
          R`定积分换元后忘记换上下限。`
        ],
        eg: [{
          tag: '示范题',
          q: R`求 $\displaystyle\int\frac{x}{\sqrt{1-x^2}}dx$ 与 $\displaystyle\int\frac{dx}{x^2+4x+13}$。`,
          a: R`**第一个：凑微分**。注意 $d(1-x^2)=-2x\,dx$，故 $x\,dx=-\frac12d(1-x^2)$。
$$\int\frac{x}{\sqrt{1-x^2}}dx=-\frac12\int(1-x^2)^{-1/2}d(1-x^2)=-\frac12\cdot2(1-x^2)^{1/2}+C=-\sqrt{1-x^2}+C.$$

验算：$\left(-\sqrt{1-x^2}\right)'=-\frac{1}{2\sqrt{1-x^2}}\cdot(-2x)=\frac{x}{\sqrt{1-x^2}}$ ✓。

**第二个：配方**。$x^2+4x+13=(x+2)^2+9=(x+2)^2+3^2$。
$$\int\frac{dx}{(x+2)^2+3^2}=\frac13\arctan\frac{x+2}{3}+C.$$

**方法论**：
- 见到 $\frac{x}{\sqrt{1-x^2}}$ 型（分子是分母根号内式子的导数），**直接凑微分**，不要三角代换。
- 见到二次式分母，**先配方**，再套 $\int\frac{du}{u^2+a^2}=\frac1a\arctan\frac ua$。

**三角代换的场合**：只有当根号内是 $a^2-x^2$ 且**没有现成的导数因子**时才用。例如 $\int\sqrt{1-x^2}dx$ 必须令 $x=\sin t$（因为凑不出微分）。**能用凑微分就不用三角代换** —— 前者快一个数量级。`
        }]
      },
      {
        id: 'daxue-08-04', goal: 1, no: '2', name: '分部积分与双层结构', page: 96, ex: ['例7'],
        pointIds: ['gs-3-k2'],
        signal: R`被积函数是**两类不同函数之积**（如 $x\sin x$、$xe^x$、$\ln x$、$x\arctan x$），或含变限积分的**双层结构**（$\int f(t)dt\cdot x$）。`,
        steps: [
          R`选 $u$ 的原则：**「反对幂指三」** —— 反三角、对数、幂、指数、三角，排在前面的取作 $u$。`,
          R`$\displaystyle\int u\,dv=uv-\int v\,du$。`,
          R`**双层结构**（$\int_0^1\left(\int_0^xf(t)dt\right)dx$ 型）：把外层积分的被积函数看作 $u=\int_0^xf$、$dv=dx$，分部一次就能脱掉一层。`,
          R`循环型（$\int e^x\sin x\,dx$）：分部两次回到原式，移项解出。`,
          R`定积分分部时注意**代上下限**，别只写 $uv$。`
        ],
        keys: [
          R`$\displaystyle\int x e^x dx=(x-1)e^x+C$`,
          R`$\displaystyle\int x\sin x\,dx=-x\cos x+\sin x+C$`,
          R`$\displaystyle\int\ln x\,dx=x\ln x-x+C$`,
          R`$\displaystyle\int x\arctan x\,dx=\frac{x^2+1}{2}\arctan x-\frac x2+C$`,
          R`**双层结构模板**：$\displaystyle\int_0^1\left(\int_0^xf(t)dt\right)dx=\int_0^1(1-t)f(t)dt$。`,
          R`**循环型**：$\displaystyle\int e^x\sin x\,dx=\frac{e^x(\sin x-\cos x)}{2}+C$。`,
          R`$\displaystyle\int_0^{\pi}xf(\sin x)dx=\frac{\pi}{2}\int_0^{\pi}f(\sin x)dx$（用 $x\to\pi-x$ 换元）。`
        ],
        traps: [
          R`$u$ 与 $dv$ 选反（如 $\int x e^x$ 取 $u=e^x$，越算越复杂）。`,
          R`双层结构分部时忘记 $v=x$ 要代上下限。`,
          R`循环型移项时系数算错（$\int I=I$ 前要除以 2）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`求 $\displaystyle\int_0^1\left(\int_0^xf(t)dt\right)dx$，其中 $f$ 连续。`,
          a: R`**这是典型的双层结构**。取 $u=\displaystyle\int_0^xf(t)dt$，$dv=dx$，则 $du=f(x)dx$，$v=x$。

分部积分：
$$\int_0^1\left(\int_0^xf(t)dt\right)dx=\left[x\int_0^xf(t)dt\right]_0^1-\int_0^1x f(x)dx.$$

第一项：$x=1$ 时 $1\cdot\int_0^1f(t)dt$；$x=0$ 时 $0$。故第一项 $=\displaystyle\int_0^1f(t)dt$。

所以
$$\int_0^1\left(\int_0^xf(t)dt\right)dx=\int_0^1f(t)dt-\int_0^1xf(x)dx=\int_0^1(1-x)f(x)dx.$$

（把哑变量统一成 $x$。）

**结论可以直接背**：$\displaystyle\int_0^1\left(\int_0^xf\right)dx=\int_0^1(1-x)f(x)dx$。

**这个公式的用途**：把「积分的积分」变成「单层积分」，从而可以用积分不等式/中值定理。原书例7 就是这个类型。

**一般形式**：$\displaystyle\int_0^a\left(\int_0^xf\right)dx=\int_0^a(a-x)f(x)dx$。

**几何解释**：这其实是**交换积分次序**的二维版本 —— 把区域 $\{0\le t\le x\le a\}$ 的两种遍历方式写成两个累次积分。所以「换序」和「分部」在这里是同一件事。`
        }]
      },
      {
        id: 'daxue-08-05', goal: 1, no: '3', name: '不定积分与变限积分的互转（+C 的处理）', page: 97, ex: ['例8', '例9'],
        pointIds: ['gs-3-k1'],
        signal: R`题目给出 $\int f(x)dx$ 的表达式，要求 $\int_a^xf(t)dt$ 或 $f(x)$；或含**分段**的原函数。`,
        steps: [
          R`**不定积分转变限积分**：$\displaystyle\int f(x)dx=F(x)+C$，则 $\displaystyle\int_a^xf(t)dt=F(x)-F(a)$，即 $C=-F(a)$。`,
          R`**由变限积分求 $f$**：若已知 $\int_a^xf=F(x)$，则 $f=F'$。`,
          R`**分段函数的原函数**：各段分别积分，再用**连续性**在分段点处定常数（各段常数不独立）。`,
          R`遇到含 $\int_0^1f(x)dx$ 的等式（$f$ 在等式两边），把该积分记成常数 $A$，解出后再回代求 $A$。`,
          R`检验：对结果求导看是否还原。`
        ],
        keys: [
          R`$\displaystyle\int_a^xf(t)dt=F(x)-F(a)$，$F$ 是任一原函数。`,
          R`**「积分当常数」技巧**：若 $f(x)=g(x)+A$ 且 $A=\int_0^1f$，则 $A=\frac{\int_0^1g}{1-\text{系数}}$。`,
          R`分段原函数的连续性条件：$F(x_0^-)=F(x_0^+)$，用来定一个常数。`,
          R`若 $f$ 连续，则 $\left(\int_a^xf\right)'=f$，这一步可以把积分方程转成微分方程。`,
          R`**注意**：$\int f(x)dx$ 表示一族函数（含 $C$），$\int_a^xf(t)dt$ 是**一个**函数（$F(a)=0$）。`
        ],
        traps: [
          R`分段积分时给每段独立的 $C$（应只差一个常数关系）。`,
          R`「积分当常数」时忘记回代求该常数。`,
          R`把 $\int_a^xf$ 与 $\int f\,dx$ 混用，导致 $C$ 的位置错。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $f$ 连续，且满足 $f(x)=x^2+2\displaystyle\int_0^1f(t)dt$，求 $f(x)$。`,
          a: R`**关键动作：把定积分记成常数**。令 $A=\displaystyle\int_0^1f(t)dt$（它是数，不是函数）。

则 $f(x)=x^2+2A$。

**回代求 $A$**：
$$A=\int_0^1\left(t^2+2A\right)dt=\frac13+2A.$$
解得 $A=-\frac13$。

故
$$f(x)=x^2-\frac23.$$

**验算**：$\int_0^1\left(t^2-\frac23\right)dt=\frac13-\frac23=-\frac13=A$ ✓；$f(x)=x^2+2\cdot\left(-\frac13\right)=x^2-\frac23$ ✓。

**这个技巧的适用范围**：只要等式里出现**定积分**（上下限都是常数），它就是个数，一律设成 $A,B,C$。若出现**变限积分**（$\int_0^x$），它就是函数，要求导转成微分方程。

**判别口诀**：**上下限都是常数 $\to$ 设数；上限含 $x\to$ 求导**。

**若题目是** $f(x)=x^2+2\int_0^xf(t)dt$，则两边求导得 $f'=2x+2f$，一阶线性方程，解出后用一个初值定常数。**两条路完全不同，看上下限。**`
        }]
      },
      {
        id: 'daxue-08-06', goal: 2, no: '1', name: '对称区间与周期函数的积分', page: 98, ex: ['例10', '例11'],
        pointIds: ['gs-3-k4'],
        signal: R`积分区间是 $[-a,a]$（或可平移成对称），或被积函数含 $\sin$、$\cos$ 的幂、$f(x)+f(-x)$ 型。`,
        steps: [
          R`**奇偶性**：$f$ 奇 $\Rightarrow\int_{-a}^af=0$；$f$ 偶 $\Rightarrow\int_{-a}^af=2\int_0^af$。`,
          R`先把被积函数**拆成奇部 + 偶部**：$f(x)=\frac{f(x)-f(-x)}{2}+\frac{f(x)+f(-x)}{2}$，奇部积分直接为 0。`,
          R`**周期函数**：$\int_a^{a+T}f=\int_0^Tf$（对任意 $a$）。`,
          R`**区间再现**：$\int_0^af(x)dx=\int_0^af(a-x)dx$。`,
          R`$\int_0^{\pi}xf(\sin x)dx=\frac\pi2\int_0^\pi f(\sin x)dx$。`
        ],
        keys: [
          R`$f$ 奇 $\Rightarrow\int_{-a}^af=0$；$f$ 偶 $\Rightarrow\int_{-a}^af=2\int_0^af$。`,
          R`$\displaystyle\int_{-a}^a\frac{f(x)}{1+e^x}dx=\int_0^a\frac{f(x)+f(-x)}{2}dx$（$f$ 偶时 $=\int_0^af$）。`,
          R`$\displaystyle\int_{-a}^a\frac{f(x)}{1+a^x}=\int_0^a f(x)dx$（$f$ 偶）。`,
          R`周期 $T$：$\int_0^{nT}f=n\int_0^Tf$。`,
          R`$\displaystyle\int_0^{\pi/2}\sin^nx\,dx=\int_0^{\pi/2}\cos^nx\,dx$（区间再现）。`,
          R`原书提醒：**Wallis 公式超纲**，用「$\int_0^{\pi/2}\sin^n$ 递推 + 夹逼」代替。`
        ],
        traps: [
          R`把非奇非偶的函数直接当奇函数用（如 $\frac{x}{1+e^x}$ 不是奇函数）。`,
          R`周期函数积分时区间长度不是整数倍周期。`,
          R`使用 $\int_{-a}^a\frac{f}{1+e^x}$ 公式时没验证 $f$ 的奇偶性。`
        ],
        eg: [{
          tag: '示范题',
          q: R`求 $\displaystyle\int_{-1}^1\frac{x^2}{1+e^x}dx$。`,
          a: R`**不能直接判奇偶**（$\frac{x^2}{1+e^x}$ 既非奇也非偶）。用**拆分技巧**。

令 $I=\displaystyle\int_{-1}^1\frac{x^2}{1+e^x}dx$，作换元 $x=-t$：
$$I=\int_{1}^{-1}\frac{t^2}{1+e^{-t}}(-dt)=\int_{-1}^{1}\frac{t^2}{1+e^{-t}}dt=\int_{-1}^1\frac{e^t\,t^2}{e^t+1}dt.$$

（用 $\frac{1}{1+e^{-t}}=\frac{e^t}{e^t+1}$。）

**两式相加**：
$$2I=\int_{-1}^1x^2\left(\frac{1}{1+e^x}+\frac{e^x}{1+e^x}\right)dx=\int_{-1}^1x^2\cdot\frac{1+e^x}{1+e^x}dx=\int_{-1}^1x^2dx=\frac23.$$

故 $I=\dfrac13$。

**这个技巧叫「配对法」**：设 $I$ 并用 $x\to-x$ 得到另一个表达式，两式相加后指数项**自动消掉**。

**通用结论**：对任意函数 $f$，
$$\int_{-a}^a\frac{f(x)}{1+e^x}dx=\int_0^a\frac{f(x)+f(-x)}{2}dx.$$
当 $f$ 偶时右边 $=\int_0^af(x)dx$。本题 $f=x^2$ 偶，故 $I=\int_0^1x^2dx=\frac13$ ✓ 与上面一致。

**为什么这个结论成立**：把 $f$ 拆成奇偶部，奇部被 $\frac{1}{1+e^x}$ 的「互补结构」消掉，只剩偶部。**本质还是「奇函数在对称区间积分为 0」**。`
        }]
      },
      {
        id: 'daxue-08-07', goal: 2, no: '2', name: '分段函数与绝对值的定积分', page: 99, ex: ['例12', '例13'],
        pointIds: ['gs-3-k4'],
        signal: R`被积函数含 $|x-a|$、$\max$、$\min$、$\mathrm{sgn}$，或在区间内变号、分段定义。`,
        steps: [
          R`找出**分界点**（零点、分段点）。`,
          R`按分界点把积分区间**拆开**，每段上去掉绝对值/取定表达式。`,
          R`各段分别积分后相加。`,
          R`若分界点含参数，要讨论参数的位置（分类讨论）。`,
          R`$\max/\min$ 型：先比较两函数的交点，再定各段的较大/较小者。`
        ],
        keys: [
          R`$|x-a|$ 在 $x=a$ 处分界。`,
          R`$\max\{f,g\}=\frac{f+g+|f-g|}{2}$，$\min\{f,g\}=\frac{f+g-|f-g|}{2}$。`,
          R`**含参数的绝对值**：$\int_0^1|x-t|dx$ 的结果依赖 $t$ 与 $[0,1]$ 的位置关系，要分三段。`,
          R`若被积函数是 $\int$ 上限函数，先把它化成显式再积分。`,
          R`拆分区间后可以用对称性进一步化简。`
        ],
        traps: [
          R`不拆区间直接对绝对值积分。`,
          R`分界点漏算（如 $\sin x$ 在 $[0,2\pi]$ 上有两个零点）。`,
          R`含参数时不讨论参数范围。`
        ],
        eg: [{
          tag: '示范题',
          q: R`求 $\displaystyle\int_0^2|x-1|\,dx$，并求 $\displaystyle\int_0^1|t-x|dx$（$t$ 为参数）。`,
          a: R`**第一问**：分界点 $x=1$。
$$\int_0^2|x-1|dx=\int_0^1(1-x)dx+\int_1^2(x-1)dx=\frac12+\frac12=1.$$

**第二问（含参数）**：被积函数 $|t-x|$ 的零点在 $x=t$。由于 $x\in[0,1]$，按 $t$ 的位置分三类：

**情形 1：$t\le0$**。对一切 $x\in[0,1]$ 有 $x\ge t$，故 $|t-x|=x-t$。
$$\int_0^1(x-t)dx=\frac12-t.$$

**情形 2：$0<t<1$**。分界点在区间内部。
$$\int_0^1|t-x|dx=\int_0^t(t-x)dx+\int_t^1(x-t)dx=\frac{t^2}{2}+\frac{(1-t)^2}{2}=\frac{2t^2-2t+1}{2}.$$

**情形 3：$t\ge1$**。对一切 $x\in[0,1]$ 有 $x\le t$，故 $|t-x|=t-x$。
$$\int_0^1(t-x)dx=t-\frac12.$$

**合并**：
$$g(t)=\begin{cases}\dfrac12-t,&t\le0\\[2mm]t^2-t+\dfrac12,&0<t<1\\[2mm]t-\dfrac12,&t\ge1\end{cases}$$

**验证连续性**：$t=0$ 处左边 $\frac12$、中间 $\frac12$ ✓；$t=1$ 处中间 $\frac12$、右边 $\frac12$ ✓。连续。

**$\min$ 在 $t=\frac12$ 取到**，值 $=\frac14-\frac12+\frac12=\frac14$？（应为 $t^2-t+\frac12$ 在 $t=\frac12$ 处 $=\frac14-\frac12+\frac12=\frac14$。）这也符合几何直觉：区间 $[0,1]$ 上到 $t$ 的平均距离，$t$ 在中心时最小。

**这类题的固定动作**：**看到绝对值就找零点、看到参数就分情况**。三个情形一个都不能少。`
        }]
      },
      {
        id: 'daxue-08-08', goal: 3, no: '1', name: 'p 积分与比较判别法', page: 101, ex: ['例15', '例16'],
        pointIds: ['gs-3-k5'],
        signal: R`判断反常积分（$\int_a^{+\infty}$ 或 $\int_a^b\frac{dx}{(x-a)^p}$）的敛散性。`,
        steps: [
          R`**认清类型**：无穷区间（$\int_a^{+\infty}$）还是瑕积分（被积函数在端点趋于 $\infty$）。`,
          R`**无穷区间**：与 $\frac{1}{x^p}$ 比，$p>1$ 收敛，$p\le1$ 发散。`,
          R`**瑕积分**（瑕点在 $a$）：与 $\frac{1}{(x-a)^p}$ 比，$p<1$ 收敛，$p\ge1$ 发散。`,
          R`**比较判别法（不等式形式）**：$0\le f\le g$ 时，$\int g$ 收敛 $\Rightarrow\int f$ 收敛；$\int f$ 发散 $\Rightarrow\int g$ 发散（大收小收，小散大散）。`,
          R`**极限形式**：$\lim\frac{f}{g}=c$（$0<c<+\infty$）则同敛散；$c=0$ 时 $\int g$ 收敛 $\Rightarrow\int f$ 收敛；$c=+\infty$ 时 $\int g$ 发散 $\Rightarrow\int f$ 发散。`
        ],
        keys: [
          R`$\displaystyle\int_1^{+\infty}\frac{dx}{x^p}$：$p>1$ 收敛，$p\le1$ 发散。`,
          R`$\displaystyle\int_0^1\frac{dx}{x^p}$：$p<1$ 收敛，$p\ge1$ 发散。`,
          R`**注意两个 $p$ 的方向相反**，这是最容易记反的地方。`,
          R`$\displaystyle\int_2^{+\infty}\frac{dx}{x\ln^px}$：$p>1$ 收敛（用 $u=\ln x$ 化成 $\int\frac{du}{u^p}$）。`,
          R`**「一把尺子」**：一切判敛都归结为「与 $x^{-p}$ 比」，比出 $p$ 就完事。`,
          R`极限形式只要求 $f,g$ **非负**（不变号）。`
        ],
        traps: [
          R`两个 $p$ 的方向记反。`,
          R`比较判别法用在变号函数上（必须先证非负）。`,
          R`瑕点不在端点时忘记拆成两个积分。`
        ],
        eg: [{
          tag: '示范题',
          q: R`判断下列反常积分的敛散性：（1）$\displaystyle\int_1^{+\infty}\frac{dx}{\sqrt{x^3+1}}$；（2）$\displaystyle\int_0^1\frac{dx}{x\ln x}$（说明为何无意义/发散）；（3）$\displaystyle\int_2^{+\infty}\frac{dx}{x\ln^2x}$。`,
          a: R`**（1）**。$x\to+\infty$ 时 $\frac{1}{\sqrt{x^3+1}}\sim\frac{1}{x^{3/2}}$。取 $p=\frac32>1$，故**收敛**。

严格用极限形式：$\lim_{x\to+\infty}\frac{1/\sqrt{x^3+1}}{1/x^{3/2}}=\lim\sqrt{\frac{x^3}{x^3+1}}=1$，同敛散。

**（2）**。被积函数 $\frac{1}{x\ln x}$ 在 $x\to1^+$ 时 $\ln x\to0^+$，故 **$x=1$ 是瑕点**；同时 $x\to0^+$ 时也需注意，但区间是 $(0,1)$，两端都是瑕点。

在 $x=1$ 附近，令 $u=x-1$，$\ln x\sim u$，故 $\frac{1}{x\ln x}\sim\frac1u$，即 $p=1$（瑕积分 $p\ge1$ 发散），故**发散**。

在 $x\to0^+$ 处，$\frac{1}{x\ln x}$ 的绝对值也发散（$\frac{1}{x}\to\infty$ 快于 $\ln x\to-\infty$），故**发散**。

结论：**发散**（两端都发散）。

**（3）**。令 $u=\ln x$，$du=\frac{dx}{x}$，$x=2$ 时 $u=\ln2$，$x\to+\infty$ 时 $u\to+\infty$：
$$\int_2^{+\infty}\frac{dx}{x\ln^2x}=\int_{\ln2}^{+\infty}\frac{du}{u^2}=\left[-\frac1u\right]_{\ln2}^{+\infty}=\frac{1}{\ln2}.$$
**收敛**，且值为 $\frac{1}{\ln2}$。

**方法论**：$p$ 判别法只看「$x\to$ 奇点时的等价阶」。**遇到 $\ln x$ 因子，一律考虑 $u=\ln x$ 换元**，$\ln$ 就被吸收成自变量，问题变成标准 $p$ 积分。`
        }]
      }
    ]
  };

  /* ==================================================================
     专题 9  积分不等式   p109—p118
     ================================================================== */
  window.KB_ZY_CH['daxue-09'] = {
    id: 'daxue-09', book: 'daxue', title: '积分不等式', page: 109, ch: 'gs-3',
    intro: R`原书直接把三板斧列成五种处理方式：**换元 + 放缩、拆分区间、$F(x)d(x-x_0)$ + 分部积分、逆用牛顿–莱布尼茨、泰勒展开**。并注明：这五种「时常需要结合在一起使用」。

真正要养成的反射是：**看到 $\int_a^b f$ 与 $\int_a^b g$ 比大小，先想能不能逐点比较（$f\le g$ 就完了）；逐点比不了，才动换元、分段、构造变限函数。**

这一专题的技术密度是全书最高的，因为每种手法都能单独出一道压轴题。但**判据只有一句**：你想要的是「函数值的关系」还是「积分值的关系」—— 前者用放缩，后者用构造变限函数（因为变限函数的导数就是函数值）。`,
    goals: [
      { tag: 'O₁', name: '五种基本处理', note: '换元 + 放缩、拆分区间、分部积分、逆用牛莱公式。' },
      { tag: 'O₂', name: '常用不等式', note: '绝对值不等式、柯西–施瓦茨、切比雪夫（排序）不等式。' },
      { tag: 'O₃', name: '构造变限函数与二重积分', note: '把积分不等式转成函数不等式。' },
      { tag: 'O₄', name: '中值定理与泰勒', note: '积分中值定理、泰勒余项放缩。' }
    ],
    topics: [
      {
        id: 'daxue-09-01', goal: 0, no: '1', name: '换元 + 放缩', page: 110, ex: ['例2'],
        pointIds: ['gs-3-k1'],
        signal: R`被积函数含 $\sin$、$\cos$、$\ln$ 等**难以直接比较**的因子，或区间不对称（如 $\int_1^2$）。`,
        steps: [
          R`**先换元把区间归一到 $[0,1]$ 或 $[0,\frac\pi2]$**，让两边的积分有共同结构。`,
          R`用基本不等式放缩被积函数：$|\sin x|\le1$、$\sin x\le x$、$\ln(1+x)\le x$、$e^x\ge1+x$。`,
          R`放缩后直接积分（被积函数变成简单的幂或常数）。`,
          R`检验不等号方向是否与放缩一致。`,
          R`若放缩过头（两边差太多），换更精细的放缩（如用二阶泰勒）。`
        ],
        keys: [
          R`$|\sin x|\le1$，$|\cos x|\le1$。`,
          R`$x>0$ 时 $\sin x<x$；$x\in\left(0,\frac\pi2\right)$ 时 $\sin x>\frac{2x}{\pi}$（琴生型下界）。`,
          R`$\ln(1+x)<x$（$x>0$）；$e^x>1+x$。`,
          R`$\displaystyle\int_0^1x^ndx=\frac{1}{n+1}$ —— 放缩成幂后积分极易算。`,
          R`**换元统一区间**：$\int_1^2f(x)dx=\int_0^1f(1+t)dt$。`
        ],
        traps: [
          R`放缩方向与不等号方向相反。`,
          R`在区间上 $\sin x$ 变号时用 $|\sin x|\le1$ 会丢掉符号信息。`,
          R`放缩过度导致结论不成立（两边差太多）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`证明 $\displaystyle 0<\int_0^1\frac{x}{1+x^2}dx<\frac12$，并求出该积分的精确值以验证。`,
          a: R`**放缩证明**：$x\in(0,1)$ 时，$0<x<1$，故 $1<1+x^2<2$，于是
$$\frac{x}{2}<\frac{x}{1+x^2}<x.$$
在 $[0,1]$ 上积分：
$$\int_0^1\frac{x}2dx<\int_0^1\frac{x}{1+x^2}dx<\int_0^1x\,dx,$$
即 $\dfrac14<I<1\cdot\frac12=\dfrac12$。

所以 $0<I<\frac12$ ✓（左端更精确地是 $I>\frac14$）。

**精确值**：
$$I=\int_0^1\frac{x}{1+x^2}dx=\frac12\ln(1+x^2)\Big|_0^1=\frac{\ln2}{2}\approx0.3466.$$
验证：$\frac14=0.25<0.3466<0.5=\frac12$ ✓。

**方法论总结**：
- **上界**：把分母变小（$1+x^2>1$）→ 分式变大。
- **下界**：把分母变大（$1+x^2<2$）→ 分式变小。
- 两边都落到「多项式」上，积分立刻可算。

**这就是「换元 + 放缩」里「放缩」的全部技术**：**分式看分母，乘积看因子**，把难的部分替换成常数界。`
        }]
      },
      {
        id: 'daxue-09-02', goal: 0, no: '2', name: '拆分区间 + 逆用牛莱公式', page: 111, ex: ['例3'],
        pointIds: ['gs-3-k1'],
        signal: R`被积函数在区间内**变号**或**分段光滑**（含 $|f|$、$\max$、$\min$），或要证 $\left|\int f\right|\le\int|f|$。`,
        steps: [
          R`找符号改变点，把区间拆成若干段使每段上 $f$ 定号。`,
          R`每段上用 $|f|$ 替换 $f$，把「积分的绝对值」放大成「绝对值的积分」。`,
          R`**逆用牛莱公式**：$f(b)-f(a)=\int_a^bf'$，把函数值差转成积分。`,
          R`再用放缩或柯西不等式处理。`,
          R`关键定理：$\left|\int_a^bf\right|\le\int_a^b|f|$（三角不等式的积分版）。`
        ],
        keys: [
          R`$\left|\displaystyle\int_a^bf(x)dx\right|\le\int_a^b|f(x)|dx$。`,
          R`$f(x)-f(a)=\displaystyle\int_a^xf'(t)dt$（逆用牛莱）。`,
          R`$|f(x)|\le\displaystyle\int_a^x|f'(t)|dt+|f(a)|$。`,
          R`**柯西–施瓦茨（积分版）**：$\left(\int_a^bfg\right)^2\le\int_a^bf^2\cdot\int_a^bg^2$。`,
          R`**切比雪夫（排序）不等式**：$f,g$ 同向单调时 $\frac{1}{b-a}\int fg\ge\frac{1}{b-a}\int f\cdot\frac{1}{b-a}\int g$。`
        ],
        traps: [
          R`把 $\left|\int f\right|$ 与 $\int|f|$ 相等对待（只有 $f$ 不变号时才等）。`,
          R`切比雪夫不等式用在**反向单调**的两个函数上（此时不等号反向）。`,
          R`柯西不等式忘记开方导致幂次错。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $f$ 在 $[0,1]$ 上连续可导，$f(0)=0$。证明：$\displaystyle\int_0^1f^2(x)dx\le\frac12\int_0^1\left(f'(x)\right)^2dx$。`,
          a: R`**第一步：逆用牛莱公式 + 柯西**。由 $f(0)=0$，
$$f(x)=\int_0^xf'(t)dt.$$
用柯西–施瓦茨（取 $g\equiv1$）：
$$f^2(x)=\left(\int_0^xf'(t)\cdot1\,dt\right)^2\le\int_0^x\left(f'(t)\right)^2dt\cdot\int_0^x1^2dt=x\int_0^x\left(f'(t)\right)^2dt.$$

**第二步：两边积分，再交换次序**。
$$\int_0^1f^2(x)dx\le\int_0^1x\left[\int_0^x\left(f'(t)\right)^2dt\right]dx.$$

右边是区域 $0\le t\le x\le1$ 上的二重积分。交换次序（先对 $x$ 积，$x$ 从 $t$ 到 $1$）：
$$\int_0^1\left(f'(t)\right)^2\left[\int_t^1x\,dx\right]dt=\int_0^1\left(f'(t)\right)^2\cdot\frac{1-t^2}{2}dt.$$

因 $\frac{1-t^2}{2}\le\frac12$（$t\in[0,1]$），故
$$\int_0^1f^2(x)dx\le\frac12\int_0^1\left(f'(t)\right)^2dt.$$
证毕。

**验算（取 $f(x)=x$）**：左边 $\int_0^1x^2dx=\frac13$；右边 $\frac12\int_0^11\,dx=\frac12$。$\frac13\le\frac12$ ✓。

**验算（取 $f(x)=x^2$）**：左边 $\int_0^1x^4=\frac15$；右边 $\frac12\int_0^14x^2=\frac12\cdot\frac43=\frac23$。$\frac15\le\frac23$ ✓。

**三步套路**：**逆用牛莱 $\to$ 柯西 $\to$ 换序积分**。凡是「$\int f^2$ 与 $\int(f')^2$ 比大小」，都是这个结构，属于 Poincaré 不等式的初等版本。

**为什么 $f(0)=0$ 不可少**：没有它就无法写出 $f(x)=\int_0^xf'$，整条链断掉。若题目给的是 $f(a)=0$（$a$ 在区间内），要分段处理。`
        }]
      },
      {
        id: 'daxue-09-03', goal: 2, no: '1', name: '构造变限函数证明不等式', page: 114, ex: ['例8', '例9'],
        pointIds: ['gs-3-k1', 'gs-4-k2'],
        signal: R`要证 $\displaystyle\int_a^bf>\int_a^bg$，且**逐点比较做不到**（$f$ 与 $g$ 的大小关系随 $x$ 变化）。`,
        steps: [
          R`令 $F(x)=\displaystyle\int_a^x\left[f(t)-g(t)\right]dt$，问题化为证 $F(b)>0$。`,
          R`$F(a)=0$，$F'(x)=f(x)-g(x)$。`,
          R`用 $F'$ 的符号判断 $F$ 的单调性。`,
          R`若 $F'\ge0$ 则 $F$ 递增，$F(b)>F(a)=0$。`,
          R`若 $F'$ 符号不定，再求 $F''$，逐阶上升到符号确定的阶。`
        ],
        keys: [
          R`**核心机制**：变限函数的导数 $=$ 被积函数，所以「积分不等式」被降维成「函数不等式」。`,
          R`$F(x)=\int_a^x(f-g)$，$F'=f-g$，$F''=f'-g'$。`,
          R`若 $F'(a)=0$ 且 $F''\ge0$，则 $F'\ge0$，从而 $F$ 递增。`,
          R`**多次升阶**：$F(a)=F'(a)=0$、$F''\ge0$ $\Rightarrow F\ge0$。`,
          R`**典型应用**：证 $\int_0^x\sin t\,dt<\int_0^xt\,dt$（即 $1-\cos x<\frac{x^2}{2}$）。`
        ],
        traps: [
          R`构造 $F$ 后忘记 $F(a)=0$ 这个起点。`,
          R`只算 $F'$ 的符号不定就放弃，不知道再求 $F''$。`,
          R`把 $F'$ 的符号与 $F$ 的符号混为一谈。`
        ],
        eg: [{
          tag: '示范题',
          q: R`证明：$x>0$ 时 $\displaystyle\int_0^x\sin t\,dt<\int_0^x t\,dt$，即 $1-\cos x<\frac{x^2}{2}$。`,
          a: R`**构造变限函数**：
$$F(x)=\int_0^x(t-\sin t)dt=\frac{x^2}{2}-\left(1-\cos x\right).$$
要证 $F(x)>0$（$x>0$）。

**求导看符号**：$F'(x)=x-\sin x$。

已知 $x>0$ 时 $\sin x<x$（因为 $g(x)=x-\sin x$ 有 $g(0)=0$、$g'(x)=1-\cos x\ge0$，故 $g(x)>0$）。所以 $F'(x)>0$。

**结论**：$F$ 在 $[0,+\infty)$ 上严格递增，且 $F(0)=0$，故 $x>0$ 时 $F(x)>F(0)=0$。

即 $\frac{x^2}{2}>1-\cos x$ ✓。

**这三步是固定的**：
1. 构造函数 $F(x)=\int_0^x(\text{大}-\text{小})$；
2. 求 $F'$，判断符号（这一步往往又归结为一个更简单的不等式，如 $x>\sin x$）；
3. 由 $F(0)=0$ 与 $F$ 递增得结论。

**注意**：这里的「小」其实还没证 —— $F'=t-\sin t>0$ 本身就是要证的。所以严格来说要**递归**：先证 $t>\sin t$（用同样的构造法，$G(t)=t-\sin t$，$G'=1-\cos t\ge0$）。**不等式证明是层层剥的**，最内层往往是 $\cos x\le1$ 这种显然的事实。`
        }]
      },
      {
        id: 'daxue-09-04', goal: 3, no: '1', name: '积分中值定理与泰勒余项', page: 116, ex: ['例12'],
        pointIds: ['gs-3-k1', 'gs-5-k3'],
        signal: R`结论含「存在 $\xi$ 使 $\int_a^bf=f(\xi)(b-a)$」或「$\int_a^bf=\frac{f(a)+f(b)}{2}(b-a)$」，或需要估计积分与函数值的差。`,
        steps: [
          R`**第一积分中值定理**：$f\in C[a,b]$，$g$ 不变号且在 $[a,b]$ 可积，则 $\exists\xi$，$\int_a^bfg=f(\xi)\int_a^bg$。`,
          R`**若结论要 $\xi$ 是具体的点**（如 $\xi=\frac{a+b}{2}$），把 $f$ 在 $x_0$ 处泰勒展开再积分。`,
          R`泰勒展开后逐项积分，$\int(x-x_0)^k$ 可直接算，余项用中值定理处理。`,
          R`比较两边，得到要证的等式或不等式。`,
          R`**常见目标**：$\left|\int_a^bf-f(x_0)(b-a)\right|\le M\frac{(b-a)^2}{2}$ 型。`
        ],
        keys: [
          R`**第一积分中值定理**：$\displaystyle\int_a^bf(x)dx=f(\xi)(b-a)$，$\xi\in[a,b]$（$f$ 连续）。`,
          R`**带权形式**：$\displaystyle\int_a^bf(x)g(x)dx=f(\xi)\int_a^bg(x)dx$（$g$ 不变号）。`,
          R`泰勒 + 积分：$\displaystyle\int_a^b\left[f(x_0)+f'(x_0)(x-x_0)+\frac{f''(\xi_x)}{2}(x-x_0)^2\right]dx$。`,
          R`$\displaystyle\int_a^b(x-x_0)dx=\frac{(b-x_0)^2-(a-x_0)^2}{2}$；取 $x_0=\frac{a+b}{2}$ 时 **$=0$**。`,
          R`**取 $x_0$ 为中点能让一阶项消失**，这是泰勒积分题的首选技巧。`
        ],
        traps: [
          R`积分中值定理的 $\xi$ 依赖 $g$，带权时忘记 $g$ 必须不变号。`,
          R`泰勒展开后忘记余项还有 $\xi_x$（依赖 $x$）。`,
          R`中点展开时一阶项没消掉，说明 $x_0$ 取错了。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $f$ 在 $[0,1]$ 上二阶连续可导，且 $|f''(x)|\le M$。证明：$\left|\displaystyle\int_0^1f(x)dx-f\!\left(\frac12\right)\right|\le\frac{M}{24}$。`,
          a: R`**在 $x_0=\frac12$ 处泰勒展开**（一阶项积分后会自动消失）：
$$f(x)=f\!\left(\tfrac12\right)+f'\!\left(\tfrac12\right)\left(x-\tfrac12\right)+\frac{f''(\xi_x)}{2}\left(x-\tfrac12\right)^2,$$
其中 $\xi_x$ 介于 $\frac12$ 与 $x$ 之间。

**两边在 $[0,1]$ 上积分**：
$$\int_0^1f(x)dx=f\!\left(\tfrac12\right)+f'\!\left(\tfrac12\right)\underbrace{\int_0^1\left(x-\tfrac12\right)dx}_{=0}+\frac12\int_0^1f''(\xi_x)\left(x-\tfrac12\right)^2dx.$$

中间项因为 $\int_0^1\left(x-\frac12\right)dx=\left[\frac{(x-1/2)^2}{2}\right]_0^1=0$ 而消失。

**估计余项**：
$$\left|\int_0^1f(x)dx-f\!\left(\tfrac12\right)\right|\le\frac{M}{2}\int_0^1\left(x-\tfrac12\right)^2dx=\frac{M}{2}\cdot\frac{1}{12}=\frac{M}{24}.$$

（因为 $\int_0^1\left(x-\frac12\right)^2dx=\left[\frac{(x-1/2)^3}{3}\right]_0^1=\frac{1}{24}+\frac{1}{24}=\frac{1}{12}$。）

证毕。

**为什么取中点**：只有 $x_0=\frac{a+b}{2}$ 时 $\int_a^b(x-x_0)dx=0$，一阶项才能消掉。若取 $x_0=0$，一阶项会留下 $f'(0)\cdot\frac12$，无法控制。

**系数 $\frac{1}{24}$ 的来源**：$\frac12\cdot\frac{1}{12}=\frac{1}{24}$。记住「中点泰勒积分」的标准估计式：**误差 $\le\frac{M(b-a)^2}{24}$**。`
        }]
      }
    ]
  };

  /* ==================================================================
     专题 10  多元微分学   p119—p133
     ================================================================== */
  window.KB_ZY_CH['daxue-10'] = {
    id: 'daxue-10', book: 'daxue', title: '多元微分学', page: 119, ch: 'gs-8',
    intro: R`多元微分学的第一个分水岭是**「先代后求」还是「先求后代」**。一元函数没有这个选择（只有一个变量），多元才有 —— 而且选错会多算一倍的工作量。**只要某个变量在求导点之后不再参与，就先代进去。**

第二个分水岭是**概念题的关系图**：连续、可偏导、可微、偏导连续，四者之间的蕴含关系与反例。这张图每年必考，且**一元与多元的结论完全不同**（多元里「可偏导」推不出「连续」）。

第三个是**变换求偏导**：把 $u=x+y$、$v=x-y$ 这类代换塞进偏微分方程，化简成可解形式。这一块技巧性强，但套路固定。`,
    goals: [
      { tag: 'O₁', name: '基本计算', note: '先代后求、链式法则、隐函数求导。' },
      { tag: 'O₂', name: '概念题', note: '二重极限、连续/可偏导/可微/偏导连续的关系。' },
      { tag: 'O₃', name: '变换与偏积分', note: '变量代换化简方程、由偏导反解 $f$。' },
      { tag: 'O₄', name: '极值与最值', note: '无条件极值、拉格朗日乘数法、闭区域最值。' }
    ],
    topics: [
      {
        id: 'daxue-10-01', goal: 0, no: '1', name: '先代后求 vs 先求后代', page: 123, ex: ['例1', '例2'],
        pointIds: ['gs-8-k3'],
        signal: R`求 $f_x(0,0)$、$f_y(1,0)$ 这类**具体点**的偏导，或求 $\left.\frac{\partial^2f}{\partial x\partial y}\right|_{(0,1)}$。`,
        steps: [
          R`**先代后求**：若求 $f_x(x_0,y_0)$，先把 $y=y_0$ 代入得 $f(x,y_0)$，再对 $x$ 求导，最后令 $x=x_0$。`,
          R`**适用条件**：求导后不再需要另一变量的信息，或函数在点附近对另一变量不光滑。`,
          R`**先求后代**：先算 $f_x(x,y)$ 的表达式，再代入点。适用于需要 $f_x$ 的完整表达式时。`,
          R`**判断依据**：若函数在点附近**关于另一变量不可导**（如含 $|y|$、$\sqrt{y}$），必须先代。`,
          R`混合偏导一般先对一个变量求、再对另一个求，最后代点。`
        ],
        keys: [
          R`$f_x(x_0,y_0)=\left.\dfrac{d}{dx}f(x,y_0)\right|_{x=x_0}$（**先代 $y=y_0$**）。`,
          R`若 $f(x,y)=x^2+|y|$，则 $f_x(0,0)=0$（先代 $y=0$ 得 $f(x,0)=x^2$，导数为 $2x$，在 0 处为 0）。`,
          R`若直接求 $f_x=x^2$ 的偏导再代，对 $|y|$ 求偏导会卡住 —— **这就是先代后求的价值**。`,
          R`**先求后代的场合**：$f$ 光滑且需要 $f_x$ 的一般表达式（如判断偏导是否连续）。`,
          R`混合偏导 $f_{xy}$ 与 $f_{yx}$：若二者连续则相等（克莱罗定理）。`
        ],
        traps: [
          R`对含 $|y|$ 的函数先求 $f_x$ 再代点，卡在 $|y|$ 的求导上。`,
          R`先代后求时把另一变量也当成常数以外的角色。`,
          R`求 $f_{xy}(0,0)$ 时先代 $y=0$ 求 $f_x$，再对 $y$ 求导 —— **顺序错了**，混合偏导不能这样代。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $f(x,y)=x^2y+|y|$，求 $f_x(0,0)$、$f_y(0,0)$、$f_{xy}(0,0)$。`,
          a: R`**$f_x(0,0)$：先代后求**。令 $y=0$，得 $f(x,0)=x^2\cdot0+0=0$，故 $f_x(x,0)=0$，$f_x(0,0)=0$。

**$f_y(0,0)$：先代后求**。令 $x=0$，得 $f(0,y)=|y|$，在 $y=0$ 处不可导。故 $f_y(0,0)$ **不存在**（左导 $-1$，右导 $1$）。

**$f_{xy}(0,0)$**：定义 $f_{xy}=\dfrac{\partial}{\partial y}\left(f_x\right)$ 在 $(0,0)$。需要 $f_x(x,y)$ 在 $y=0$ 附近的表达式。

$x\ne0$ 时（或 $y\ne0$ 时）：$f_x(x,y)=2xy$（$|y|$ 对 $x$ 是常数）。当 $y=0$ 时也一致。故 $f_x(x,y)=2xy$ 处处成立。

于是 $f_{xy}=\dfrac{\partial}{\partial y}(2xy)=2x$，在 $(0,0)$ 处 $f_{xy}(0,0)=0$。

**$f_{yx}(0,0)$**：$f_y(x,y)$ 在 $y\ne0$ 时为 $x^2+\mathrm{sgn}\,y$，在 $y=0$ 处不存在。故 $f_{yx}(0,0)$ **不存在**。

**结论**：$f_{xy}(0,0)=0$ 存在，$f_{yx}(0,0)$ 不存在 —— **两个混合偏导不相等，因为不满足「连续」这个前提**。

**这就是克莱罗定理的边界**：$f_{xy}=f_{yx}$ 需要二者**连续**。本题 $f_y$ 在 $y=0$ 处不存在，条件不满足。

**关键技巧**：求 $f_{xy}(0,0)$ 时，**先求出 $f_x(x,y)$ 的完整表达式**（不能先代 $y=0$，因为接下来还要对 $y$ 求导）。这就是「先求后代」的场合 —— **看下一步对谁求导，就保留谁的变量**。`
        }]
      },
      {
        id: 'daxue-10-02', goal: 1, no: '1', name: '连续、可偏导、可微、偏导连续的关系', page: 126, ex: ['例8', '例9', '例10'],
        pointIds: ['gs-8-k2'],
        signal: R`「下列命题正确的是」，选项涉及「$f$ 在点处连续 / 可偏导 / 可微 / 偏导连续」的推出关系。`,
        steps: [
          R`画出关系图：**偏导连续 $\Rightarrow$ 可微 $\Rightarrow$ 连续**；**可微 $\Rightarrow$ 可偏导**。`,
          R`牢记**推不出的方向**：可偏导 $\not\Rightarrow$ 连续，连续 $\not\Rightarrow$ 可偏导，可偏导 $\not\Rightarrow$ 可微。`,
          R`每个「推不出」都配一个反例。`,
          R`验证可微的定义式：$\Delta z-A\Delta x-B\Delta y=o\left(\sqrt{\Delta x^2+\Delta y^2}\right)$。`,
          R`验证偏导连续：先求 $f_x$ 的表达式，再看 $\lim_{(x,y)\to(x_0,y_0)}f_x$ 是否等于 $f_x(x_0,y_0)$。`
        ],
        keys: [
          R`**蕴含链**：偏导连续 $\Rightarrow$ 可微 $\Rightarrow$ 连续；可微 $\Rightarrow$ 可偏导。`,
          R`**反例 1（可偏导但不可微）**：$f(x,y)=\sqrt{|xy|}$ 在 $(0,0)$，$f_x(0,0)=f_y(0,0)=0$ 但不可微。`,
          R`**反例 2（可偏导但不连续）**：$f(x,y)=\begin{cases}\frac{xy}{x^2+y^2},&(x,y)\ne(0,0)\\0,&(x,y)=(0,0)\end{cases}$，$f_x(0,0)=f_y(0,0)=0$，但沿 $y=x$ 趋于 $\frac12\ne0$，不连续。`,
          R`**反例 3（连续但不可偏导）**：$f(x,y)=\sqrt{x^2+y^2}$ 在 $(0,0)$ 连续，但偏导不存在。`,
          R`**可微的充分条件**：$f_x,f_y$ 在点附近存在且在点处连续。`,
          R`**可微的定义式检验**：$\lim_{\rho\to0}\frac{f(x_0+\Delta x,y_0+\Delta y)-f(x_0,y_0)-f_x\Delta x-f_y\Delta y}{\rho}=0$，$\rho=\sqrt{\Delta x^2+\Delta y^2}$。`
        ],
        traps: [
          R`把一元的「可导 $\Rightarrow$ 连续」照搬到多元（可偏导推不出连续）。`,
          R`用「$f_x,f_y$ 存在」当可微的充分条件。`,
          R`验证可微时忘记除以 $\rho$（只算 $\Delta z-A\Delta x-B\Delta y\to0$ 不够）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $f(x,y)=\begin{cases}\dfrac{xy}{x^2+y^2},&(x,y)\ne(0,0)\\0,&(x,y)=(0,0)\end{cases}$。判断 $f$ 在 $(0,0)$ 处是否连续、是否可偏导、是否可微。`,
          a: R`**连续性**：沿 $y=kx$ 趋于原点，$f(x,kx)=\frac{kx^2}{x^2+k^2x^2}=\frac{k}{1+k^2}$。

当 $k=1$ 时极限为 $\frac12$，当 $k=0$ 时为 $0$。**不同路径给出不同极限**，故 $\lim_{(x,y)\to(0,0)}f$ 不存在，$f$ 在 $(0,0)$ **不连续**。

**可偏导性**：用定义。
$$f_x(0,0)=\lim_{\Delta x\to0}\frac{f(\Delta x,0)-f(0,0)}{\Delta x}=\lim_{\Delta x\to0}\frac{0-0}{\Delta x}=0.$$
（因为 $f(\Delta x,0)=\frac{\Delta x\cdot0}{\Delta x^2+0}=0$。）

同理 $f_y(0,0)=0$。故 $f$ 在 $(0,0)$ **可偏导**，且两个偏导都为 0。

**可微性**：可微必连续，而 $f$ 不连续，故**必不可微**。

**直接验证**（更彻底）：$\rho=\sqrt{\Delta x^2+\Delta y^2}$，
$$\frac{f(\Delta x,\Delta y)-0-0\cdot\Delta x-0\cdot\Delta y}{\rho}=\frac{\Delta x\Delta y}{\left(\Delta x^2+\Delta y^2\right)^{3/2}}.$$
沿 $\Delta y=\Delta x$ 得 $\frac{\Delta x^2}{(2\Delta x^2)^{3/2}}=\frac{1}{2\sqrt2|\Delta x|}\to\infty$，不发散到 0。故不可微。

**这道题是多元微分的「标准反例」**：它同时否定了两个方向 —— 可偏导 $\not\Rightarrow$ 连续，可偏导 $\not\Rightarrow$ 可微。

**记忆要点**：**「可偏导」只保证沿坐标轴方向的变化率存在**，完全不控制其他方向。这就是多元与一元的本质差别。`
        }]
      },
      {
        id: 'daxue-10-03', goal: 2, no: '1', name: '变量代换化简偏微分方程', page: 127, ex: ['例11', '例12'],
        pointIds: ['gs-8-k5'],
        signal: R`给出偏微分方程与代换（如 $u=x+y$、$v=x-y$），要求「化简方程」或「证明 $f$ 满足某式」。`,
        steps: [
          R`写出新变量 $u,v$ 与 $x,y$ 的关系，以及反关系。`,
          R`用链式法则把 $\frac{\partial z}{\partial x}$ 写成 $\frac{\partial z}{\partial u}\frac{\partial u}{\partial x}+\frac{\partial z}{\partial v}\frac{\partial v}{\partial x}$。`,
          R`二阶偏导要再链一次，注意 $\frac{\partial z}{\partial u}$ 仍是 $u,v$ 的函数。`,
          R`代入原方程，合并同类项，得到只含 $u,v$ 的方程。`,
          R`解出后回代得 $z(x,y)$。`
        ],
        keys: [
          R`链式法则：$z_x=z_u u_x+z_v v_x$，$z_y=z_u u_y+z_v v_y$。`,
          R`二阶：$z_{xx}=z_{uu}u_x^2+2z_{uv}u_xv_x+z_{vv}v_x^2+z_u u_{xx}+z_v v_{xx}$。`,
          R`**常见代换**：$u=x+y$、$v=x-y$ 时 $u_x=1,v_x=1$，$u_{xx}=v_{xx}=0$，公式大幅简化。`,
          R`$z_{xy}=z_{uu}u_xu_y+z_{uv}(u_xv_y+u_yv_x)+z_{vv}v_xv_y+(\cdots)$。`,
          R`方程化简成 $z_{uv}=0$ 后，解为 $z=\varphi(u)+\psi(v)$（$f,g$ 任意）。`
        ],
        traps: [
          R`二阶导数只链一次（漏掉 $z_{uu}$、$z_{uv}$、$z_{vv}$ 中的某些项）。`,
          R`把 $z_u$ 当常数处理。`,
          R`化简后忘记把 $u,v$ 换回 $x,y$。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $z=z(x,y)$ 二阶连续可偏导，作代换 $u=x+y$，$v=x-y$。证明方程 $z_{xx}-z_{yy}=0$ 化为 $z_{uv}=0$，并求 $z$ 的一般形式。`,
          a: R`**一阶**：
$$z_x=z_u\cdot1+z_v\cdot1=z_u+z_v,\qquad z_y=z_u\cdot1+z_v\cdot(-1)=z_u-z_v.$$

**二阶**：再对 $x$ 与 $y$ 求一次（注意 $z_u,z_v$ 仍是 $u,v$ 的函数，且 $u_x=v_x=1$、$u_y=1$、$v_y=-1$）：

$$z_{xx}=(z_u+z_v)_x=(z_{uu}+z_{uv})+(z_{vu}+z_{vv})=z_{uu}+2z_{uv}+z_{vv}.$$
$$z_{yy}=(z_u-z_v)_y=(z_{uu}-z_{uv})-(z_{vu}-z_{vv})=z_{uu}-2z_{uv}+z_{vv}.$$

**相减**：
$$z_{xx}-z_{yy}=4z_{uv}.$$

故 $z_{xx}-z_{yy}=0\iff z_{uv}=0$。

**求解**：$z_{uv}=0$ 意味着 $z_u$ 与 $v$ 无关，即 $z_u=\varphi(u)$（$\varphi$ 任意）。对 $u$ 积分：
$$z=\int\varphi(u)du+\psi(v)=\Phi(u)+\psi(v),$$
其中 $\Phi,\psi$ 任意二阶可导。

**回代**：
$$\boxed{z=\Phi(x+y)+\psi(x-y)}$$

**验证**：$z_{xx}=\Phi''+\psi''$，$z_{yy}=\Phi''+\psi''$，确实相等 ✓。

**这就是「行波解」的形式**：$\Phi(x+y)$ 表示向左传播的波，$\psi(x-y)$ 表示向右传播的波。$z_{xx}-z_{yy}=0$ 正是**一维波动方程**的稳态形式。

**技巧提示**：算 $z_{xx}$ 时不要跳步，把 $(z_u+z_v)$ 拆成两项分别链式，符号最不容易错。$z_{yy}$ 里 $v_y=-1$，负号要跟着走。`
        }]
      },
      {
        id: 'daxue-10-04', goal: 3, no: '1', name: '无条件极值与拉格朗日乘数法', page: 130, ex: ['例16', '例17'],
        pointIds: ['gs-8-k6'],
        signal: R`求「极值」「最值」，条件是 $f_x=f_y=0$（无条件）或 $g(x,y)=0$（条件）。`,
        steps: [
          R`**无条件**：解 $f_x=0$、$f_y=0$ 得驻点。`,
          R`用 $A=f_{xx}$、$B=f_{xy}$、$C=f_{yy}$ 判别：$AC-B^2>0$ 且 $A>0$ 极小，$A<0$ 极大；$AC-B^2<0$ 非极值；$=0$ 失效。`,
          R`**条件极值**：构造 $L=f+\lambda g$，解 $L_x=L_y=L_\lambda=0$。`,
          R`求出的点代回 $f$ 得极值。`,
          R`**几何直觉**：条件极值处，$f$ 的等值线与约束曲线**相切**（梯度平行）。`
        ],
        keys: [
          R`判别式：$\Delta=AC-B^2$，$A=f_{xx}(x_0,y_0)$、$B=f_{xy}$、$C=f_{yy}$。`,
          R`$\Delta>0,A>0$：极小；$\Delta>0,A<0$：极大；$\Delta<0$：非极值（鞍点）。`,
          R`拉格朗日：$\nabla f=\lambda\nabla g$，即 $f_x=\lambda g_x$、$f_y=\lambda g_y$、$g=0$。`,
          R`**消 $\lambda$ 的技巧**：两式相除得 $\frac{f_x}{g_x}=\frac{f_y}{g_y}$，常能直接解出 $x,y$ 的关系。`,
          R`若约束是 $g=h$ 型（等式），也可用「代入消元」（从 $g=0$ 解出一个变量）。`,
          R`**多个约束**：$L=f+\lambda g+\mu h$。`
        ],
        traps: [
          R`$AC-B^2=0$ 时直接判「非极值」（应说「判别法失效，需另法」）。`,
          R`拉格朗日只解出 $\lambda$ 不解 $x,y$。`,
          R`忘记把解代回原函数求极值。`,
          R`条件极值只找到一组解就停（可能有对称的多组）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`求 $f(x,y)=x^2+y^2$ 在约束 $x+y=1$ 下的最小值。`,
          a: R`**方法一：拉格朗日乘数法**。令
$$L=x^2+y^2+\lambda(x+y-1).$$
$$\begin{cases}L_x=2x+\lambda=0\\L_y=2y+\lambda=0\\L_\lambda=x+y-1=0\end{cases}$$

由前两式得 $2x=-\lambda=2y$，即 $x=y$。代入第三式：$2x=1$，$x=y=\frac12$。

故唯一驻点 $\left(\frac12,\frac12\right)$，此时 $f=\frac14+\frac14=\frac12$。

**方法二：代入消元**。由 $x+y=1$ 得 $y=1-x$，代入：
$$f=x^2+(1-x)^2=2x^2-2x+1=2\left(x-\tfrac12\right)^2+\frac12\ge\frac12.$$
等号在 $x=\frac12$ 成立。故最小值 $\frac12$。

**方法三：几何**。$x^2+y^2$ 是原点到点 $(x,y)$ 的距离平方；约束 $x+y=1$ 是直线。原点到直线的距离 $=\frac{|0+0-1|}{\sqrt2}=\frac{1}{\sqrt2}$，故最小距离平方 $=\frac12$ ✓。

**三种方法结论一致**。考试时：**约束简单就用代入消元（最快）；约束复杂（如 $x^2+xy+y^2=3$）用拉格朗日；能看出几何意义就直接写。**

**注意**：「最小值」与「极小值」不同。本题约束是直线（无界），$f$ 在约束上只有最小值没有最大值（$x\to\pm\infty$ 时 $f\to+\infty$，实际上有最小值 $\frac12$、无上界）。**求最值必须考虑约束集的边界行为。**`
        }]
      }
    ]
  };
})();
