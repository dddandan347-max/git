/* 大雪深埋强化讲义 · 题型卡（专题 15—17）
   页码 = 书内页（PDF 页 = 书内页 + 9）
   专题15 无穷级数 / 专题16 三重积分 / 专题17 曲线曲面积分
   ex 为原书例题号索引（按专题重新编号）；eg 为本库自拟示范题。
*/
(function () {
  var R = String.raw;
  window.KB_ZY_CH = window.KB_ZY_CH || {};

  /* ==================================================================
     专题 15  无穷级数   p195—p221
     ================================================================== */
  window.KB_ZY_CH['daxue-15'] = {
    id: 'daxue-15', book: 'daxue', title: '无穷级数', page: 195, ch: 'gs-11',
    intro: R`级数的判敛只有一个原则：**「跟别人比」还是「跟自己比」**。

- **跟别人比** → 比较判别法（找 $b_n$，$p$ 级数、几何级数是经典尺子）；
- **跟自己比** → 比值法（达朗贝尔）、根值法（柯西）。

原书的比喻很精准：比较法是「大收小收，小散大散」，比值法是「后项比前项小于 1 就收」。

幂级数部分只需记住两条主线：**求和靠「求导 / 积分把系数消掉」**，**展开靠「套已有展开式」**。原书推荐的「小猪佩奇法」就是后者 —— 别硬算系数，套公式。`,
    goals: [
      { tag: 'O₁', name: '常数项级数判敛', note: '正项、交错、任意项，以及抽象级数证明题。' },
      { tag: 'O₂', name: '幂级数', note: '收敛半径与收敛域、求和、数项级数求和。' },
      { tag: 'O₃', name: '函数展开', note: '套已有展开式、级数结合微分方程。' }
    ],
    topics: [
      {
        id: 'daxue-15-01', goal: 0, no: '1', name: '正项级数：比较、比值、根值', page: 200, ex: ['例3'],
        pointIds: ['gs-11-k1'],
        signal: R`$\sum u_n$ 且 $u_n>0$，要求判敛。含 $n!$、$a^n$、$n^n$ 的优先考虑比值/根值法。`,
        steps: [
          R`**先看通项阶**：$u_n\sim\frac{1}{n^p}$ 时用比较法（$p>1$ 收敛）。`,
          R`**比值法**：$\lim\frac{u_{n+1}}{u_n}=q$，$q<1$ 收敛，$q>1$ 发散，$q=1$ 失效。`,
          R`**根值法**：$\lim\sqrt[n]{u_n}=q$，判据同上。`,
          R`**比较法**：找已知敛散的 $v_n$，用极限形式 $\lim\frac{u_n}{v_n}=c$（$0<c<\infty$）同敛散。`,
          R`$q=1$ 时必须换法，不能下结论。`
        ],
        keys: [
          R`**$p$ 级数**：$\sum\frac{1}{n^p}$，$p>1$ 收敛，$p\le1$ 发散。`,
          R`**几何级数**：$\sum aq^n$，$|q|<1$ 收敛。`,
          R`**比值法适用**：含 $n!$、$n^n$、$a^n$（阶乘与指数最能被比掉）。`,
          R`**根值法适用**：含 $(\cdot)^n$ 的幂塔结构（如 $\left(\frac{n}{2n+1}\right)^n$）。`,
          R`**比较法适用**：通项是 $n$ 的幂或含 $\ln n$（$\sum\frac{1}{n\ln^pn}$，$p>1$ 收敛）。`,
          R`$\sum\frac{n^2}{2^n}$：比值 $\to\frac12<1$，收敛。`,
          R`$\sum\frac{1}{n\ln n}$：与 $\frac1n$ 比，但因 $\frac{1}{n\ln n}<\frac1n$ 且 $\sum\frac1n$ 发散，比较法**失效**；用积分判别法（$p=1$ 发散）。`
        ],
        traps: [
          R`比值法得 $q=1$ 就下「收敛」或「发散」的结论。`,
          R`比较法用于**发散**判断时方向搞反（应是「小散大散」，即 $u_n\ge v_n$ 且 $\sum v_n$ 发散）。`,
          R`$\sum\frac{1}{n\ln n}$ 用比较法误判为收敛（因为 $\frac{1}{n\ln n}<\frac1n$ 只说明「比发散的小」，不能得收敛）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`判断 $\displaystyle\sum_{n=1}^{\infty}\frac{n^2}{2^n}$ 与 $\displaystyle\sum_{n=2}^{\infty}\frac{1}{n\ln n}$ 的敛散性。`,
          a: R`**第一题：比值法**。$u_n=\frac{n^2}{2^n}$，
$$\frac{u_{n+1}}{u_n}=\frac{(n+1)^2}{2^{n+1}}\cdot\frac{2^n}{n^2}=\frac12\left(\frac{n+1}{n}\right)^2\to\frac12<1.$$
故**收敛**。

**第二题：比较法失效，用积分判别法**。$f(x)=\frac{1}{x\ln x}$ 在 $[2,+\infty)$ 上正、连续、递减。

$$\int_2^{+\infty}\frac{dx}{x\ln x}=\int_2^{+\infty}\frac{d(\ln x)}{\ln x}=\left[\ln\ln x\right]_2^{+\infty}=+\infty.$$
积分发散，故级数**发散**。

**为什么比较法在这里失效**：$\frac{1}{n\ln n}<\frac1n$，而 $\sum\frac1n$ 发散。用「大散小散」需要 $u_n\ge v_n$，方向不符；用「大收小收」需要找一个收敛的 $v_n\ge u_n$，但 $\frac{1}{n\ln n}$ 比 $\frac{1}{n^{1+\varepsilon}}$ **大**（对数因子衰减慢），找不到。

**正确判据**：$\displaystyle\sum_{n=2}^{\infty}\frac{1}{n\ln^pn}$ 当 $p>1$ 收敛、$p\le1$ 发散。这与 $\int\frac{dx}{x\ln^px}$ 一致（令 $u=\ln x$ 化成 $\int\frac{du}{u^p}$）。

**方法论**：见 $\ln n$ 因子先想积分判别法；见 $n!$ 或 $a^n$ 先想比值法。**选错工具比算错更致命。**`
        }]
      },
      {
        id: 'daxue-15-02', goal: 0, no: '2', name: '交错级数与绝对收敛', page: 202, ex: ['例6', '例7'],
        pointIds: ['gs-11-k1'],
        signal: R`级数含 $(-1)^n$、$(-1)^{n-1}$，或要判断「绝对收敛 / 条件收敛 / 发散」。`,
        steps: [
          R`**先判 $\sum|u_n|$**：若收敛，则绝对收敛，结束。`,
          R`若 $\sum|u_n|$ 发散，再判 $\sum u_n$ 本身：用莱布尼茨判别法（$|u_n|$ 递减且趋于 0）。`,
          R`若莱布尼茨成立 → **条件收敛**；若不成立 → 再想别的办法（泰勒展开、拆项）。`,
          R`**注意**：交错级数的莱布尼茨判别法要求「$|u_n|$ 单调递减」。`,
          R`**拆项法**：$u_n$ 复杂时把 $(-1)^n$ 拆成 $\cos n\pi$、$e^{in\pi}$，或用 $\sin$、$\cos$ 的差。`
        ],
        keys: [
          R`**莱布尼茨判别法**：$|u_n|$ 单调递减且 $\lim|u_n|=0$ $\Rightarrow$ $\sum(-1)^{n-1}u_n$ 收敛。`,
          R`$\sum\frac{(-1)^{n-1}}{n^p}$：$p>0$ 时收敛（$p>1$ 绝对收敛，$0<p\le1$ 条件收敛）。`,
          R`$\sum\frac{(-1)^{n-1}}{\sqrt n}$：**条件收敛**（$\sum\frac{1}{\sqrt n}$ 发散）。`,
          R`$\sum\frac{(-1)^{n-1}}{n}$：**条件收敛**（调和级数发散）。`,
          R`**调和级数的变体**：$\sum\frac{(-1)^{n-1}}{n}$ 收敛，但 $\sum\frac{1}{n}$ 发散 —— 这是「条件收敛」的原型。`,
          R`若 $|u_n|$ **不单调**（如 $\frac{2+(-1)^n}{n}$），莱布尼茨失效，需拆项或另证。`
        ],
        traps: [
          R`只判 $\sum|u_n|$ 发散就下「发散」结论（交错级数可能条件收敛）。`,
          R`莱布尼茨判别法不检查单调性。`,
          R`把 $\sum\frac{(-1)^{n-1}}{n}$ 判成绝对收敛。`
        ],
        eg: [{
          tag: '示范题',
          q: R`判断 $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{\sqrt n}$ 的收敛性，并说明是绝对收敛还是条件收敛。`,
          a: R`**第一步：判 $\sum|u_n|$**。$\sum\frac{1}{\sqrt n}$ 是 $p=\frac12\le1$ 的 $p$ 级数，**发散**。故不是绝对收敛。

**第二步：莱布尼茨判别法**。令 $a_n=\frac{1}{\sqrt n}$。

- **单调递减**：$a_{n+1}=\frac{1}{\sqrt{n+1}}<\frac{1}{\sqrt n}=a_n$ ✓
- **趋于 0**：$\lim\frac{1}{\sqrt n}=0$ ✓

故由莱布尼茨判别法，$\sum\frac{(-1)^{n-1}}{\sqrt n}$ **收敛**。

**结论**：收敛但非绝对收敛，即**条件收敛**。

**为什么这题值得记**：它说明了「条件收敛」的机制 —— 通项本身衰减到 0，但**不够快**（$\frac{1}{\sqrt n}$ 比 $\frac1n$ 衰减还慢），所以绝对值级数发散；正负交错才把和「拉」回有限。

**对照表**：
| 级数 | $\sum|u_n|$ | 本身 | 类型 |
|---|---|---|---|
| $\sum\frac{(-1)^{n-1}}{n^2}$ | 收敛 | 收敛 | 绝对收敛 |
| $\sum\frac{(-1)^{n-1}}{n}$ | 发散 | 收敛 | 条件收敛 |
| $\sum\frac{(-1)^{n-1}}{\sqrt n}$ | 发散 | 收敛 | 条件收敛 |
| $\sum(-1)^{n-1}\frac{n}{n+1}$ | 发散 | 发散（通项不趋 0） | 发散 |

**最后一行提醒**：先看 $\lim u_n$ 是否为 0。不为 0 直接发散，不必走判别法。`
        }]
      },
      {
        id: 'daxue-15-03', goal: 1, no: '1', name: '收敛半径与收敛域', page: 207, ex: ['例15'],
        pointIds: ['gs-11-k2'],
        signal: R`求 $\sum a_n(x-x_0)^n$ 的收敛半径 $R$、收敛区间、收敛域。`,
        steps: [
          R`用比值法：$\lim\left|\frac{a_{n+1}}{a_n}\right|=\rho$，则 $R=\frac1\rho$。`,
          R`或用 $R=\lim\left|\frac{a_n}{a_{n+1}}\right|$。`,
          R`得**收敛区间** $(x_0-R,x_0+R)$。`,
          R`**端点单独讨论**：把 $x=x_0\pm R$ 代回，得到两个数项级数，各自判敛。`,
          R`合并得**收敛域**（可能含端点，可能是开区间）。`
        ],
        keys: [
          R`$R=\dfrac{1}{\rho}$，$\rho=\displaystyle\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|$。`,
          R`若 $\rho=0$，$R=+\infty$（全平面收敛）；若 $\rho=+\infty$，$R=0$（只在 $x_0$ 收敛）。`,
          R`**缺项级数**（如 $\sum a_nx^{2n}$）不能用 $a_{n+1}/a_n$，要把 $x^{2n}$ 整体当 $u$，或直接用比值法对通项做。`,
          R`**端点判敛**常用的结论：$\sum\frac{1}{n^p}$（$p>1$ 收）、$\sum\frac{(-1)^n}{n^p}$（$p>0$ 收）。`,
          R`收敛域可能是一个点、一个区间、半边含端点、整个 $\mathbb{R}$。`
        ],
        traps: [
          R`只写收敛区间不讨论端点。`,
          R`缺项级数套 $a_{n+1}/a_n$ 公式（漏掉 $x^2$）。`,
          R`两个端点的敛散性用一个结论套（$x=R$ 与 $x=-R$ 可能一个收敛一个发散）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`求幂级数 $\displaystyle\sum_{n=1}^{\infty}\frac{(x-1)^n}{n\cdot 3^n}$ 的收敛域。`,
          a: R`**系数与收敛半径**：$a_n=\frac{1}{n3^n}$，
$$\rho=\lim\left|\frac{a_{n+1}}{a_n}\right|=\lim\frac{n3^n}{(n+1)3^{n+1}}=\frac13.$$
故 $R=\frac1\rho=3$，收敛区间为 $|x-1|<3$，即 $x\in(-2,4)$。

**端点 $x=4$**：代入得 $\sum\frac{3^n}{n3^n}=\sum\frac1n$，**发散**（调和级数）。

**端点 $x=-2$**：代入得 $\sum\frac{(-3)^n}{n3^n}=\sum\frac{(-1)^n}{n}$，由莱布尼茨判别法**收敛**（条件收敛）。

**收敛域**：$[-2,4)$。

**两个端点结论不同的原因**：$x-1=3$ 时各项同号（正），是调和级数；$x-1=-3$ 时各项交错，莱布尼茨收敛。**「同号发散、交错收敛」是端点判敛最常见的模式。**

**注意**：$x=-2$ 是**条件收敛**（$\sum\frac1n$ 发散），所以收敛域含端点但只是条件收敛 —— 这不影响「收敛域」的写法，但若要讨论「绝对收敛域」，则 $-2$ 要排除，绝对收敛域是 $(-2,4)$。

**答案写清两个概念**：收敛域 $[-2,4)$，绝对收敛域 $(-2,4)$。`
        }]
      },
      {
        id: 'daxue-15-04', goal: 1, no: '2', name: '幂级数求和：求导与积分消系数', page: 209, ex: ['例17', '例18'],
        pointIds: ['gs-11-k2'],
        signal: R`求 $\sum a_nx^n$ 的和函数 $S(x)$，且 $a_n$ 含 $n$、$n(n+1)$、$\frac{1}{n}$ 这类**能被求导或积分消掉**的因子。`,
        steps: [
          R`**系数含 $n$**（如 $a_n=n$、$n+1$）：**先积分**，把 $n$ 消掉，再用已知和函数。`,
          R`**系数含 $\frac{1}{n}$**（如 $\frac{1}{n}$、$\frac{1}{n+1}$）：**先求导**，把分母消掉。`,
          R`操作后得到几何级数 $\sum x^n=\frac{1}{1-x}$（$|x|<1$），再还原（积分回去或求导回去）。`,
          R`**还原时注意常数**：积分要定下限（常取 $0$），用 $S(0)$ 定。`,
          R`最后写出和函数并注明收敛域。`
        ],
        keys: [
          R`$\displaystyle\sum_{n=0}^{\infty}x^n=\frac{1}{1-x}$（$|x|<1$）。`,
          R`$\displaystyle\sum_{n=1}^{\infty}nx^{n-1}=\frac{1}{(1-x)^2}$（对上一式求导）。`,
          R`$\displaystyle\sum_{n=1}^{\infty}nx^n=\frac{x}{(1-x)^2}$。`,
          R`$\displaystyle\sum_{n=1}^{\infty}\frac{x^n}{n}=-\ln(1-x)$（对 $\frac{1}{1-x}$ 积分）。`,
          R`$\displaystyle\sum_{n=1}^{\infty}\frac{x^n}{n+1}=\frac{1}{x}\left[-\ln(1-x)-x\right]$（$x\ne0$）。`,
          R`**口诀**：**分母有 $n$ 就求导，分子有 $n$ 就积分。**`
        ],
        traps: [
          R`求导/积分后忘记还原。`,
          R`积分时漏掉常数（$S(0)$ 不为 0 的情形）。`,
          R`和函数写出来但没写收敛域。`,
          R`$\sum nx^{n}$ 与 $\sum nx^{n-1}$ 混淆（差一个 $x$）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`求幂级数 $\displaystyle\sum_{n=1}^{\infty}nx^n$ 的和函数。`,
          a: R`**判类型**：系数含 $n$（分子有 $n$），故**先积分**。

设 $S(x)=\sum_{n=1}^{\infty}nx^n$（$|x|<1$）。先提出一个 $x$：
$$S(x)=x\sum_{n=1}^{\infty}nx^{n-1}.$$
令 $T(x)=\sum_{n=1}^{\infty}nx^{n-1}$，则 $S=xT$。

**对 $T$ 积分**：
$$\int_0^xT(t)dt=\sum_{n=1}^{\infty}\int_0^xnt^{n-1}dt=\sum_{n=1}^{\infty}x^n=\frac{x}{1-x}.$$

**再求导还原**：
$$T(x)=\left(\frac{x}{1-x}\right)'=\frac{(1-x)+x}{(1-x)^2}=\frac{1}{(1-x)^2}.$$

故
$$S(x)=\frac{x}{(1-x)^2}\quad(|x|<1).$$

**验算（$x=\frac12$）**：$S=\frac{1/2}{(1/2)^2}=2$。
直接算：$\sum\frac{n}{2^n}=\frac12\sum n\left(\frac12\right)^{n-1}$，而 $\sum nq^{n-1}=\frac{1}{(1-q)^2}=4$（$q=\frac12$），故 $S=\frac12\cdot4=2$ ✓。

**另一条路（先积分原级数）**：
$$\int_0^xS(t)dt=\sum_{n=1}^{\infty}\frac{nx^{n+1}}{n+1}.$$
这个式子**没有变简单**（分母多了 $n+1$）。**所以「先提 $x$ 再积分」是关键技巧** —— 提出 $x$ 后剩下 $nx^{n-1}$，积分恰好变成 $\sum x^n$，干净利落。

**记忆**：见到 $\sum nx^n$，**先提出一个 $x$**，再对 $\sum nx^{n-1}$ 积分。这一步不做，直接积分会把系数变成 $\frac{n}{n+1}$，卡死。`
        }]
      },
      {
        id: 'daxue-15-05', goal: 2, no: '1', name: '函数展开与数项级数求和', page: 213, ex: ['例20', '例24'],
        pointIds: ['gs-11-k2'],
        signal: R`「将 $f(x)$ 展开成 $x$ 的幂级数」，或「求 $\sum\frac{1}{n2^n}$ 这类数项级数的和」。`,
        steps: [
          R`**展开**：套已有展开式（$e^x$、$\sin x$、$\cos x$、$\ln(1+x)$、$\frac{1}{1-x}$、$(1+x)^\alpha$），通过**代换、求导、积分**改造。`,
          R`**数项级数求和**：构造幂级数 $S(x)=\sum a_nx^n$，把数项级数看成 $S(x_0)$，求出 $S$ 后代 $x_0$。`,
          R`**关键**：怎样从数项级数猜出 $x_0$？看通项里的「几何部分」（如 $\frac{1}{2^n}$ 提示 $x=\frac12$）。`,
          R`展开后写出**收敛域**。`,
          R`数项级数求和时，$x_0$ 必须在收敛域内。`
        ],
        keys: [
          R`$e^x=\sum\frac{x^n}{n!}$（$x\in\mathbb{R}$），$\frac{1}{1-x}=\sum x^n$（$|x|<1$）。`,
          R`$\ln(1+x)=\sum(-1)^{n-1}\frac{x^n}{n}$（$-1<x\le1$）。`,
          R`$\arctan x=\sum(-1)^n\frac{x^{2n+1}}{2n+1}$（$|x|\le1$）。`,
          R`**数项求和模板**：$\sum\frac{1}{n2^n}=\left[-\ln(1-x)\right]_{x=1/2}=\ln2$。`,
          R`$\sum\frac{n}{2^n}=\left[\frac{x}{(1-x)^2}\right]_{x=1/2}=2$。`,
          R`$\sum\frac{1}{(2n+1)2^{2n+1}}=\arctan\frac12$（用 $\arctan$ 展开）。`
        ],
        traps: [
          R`代 $x_0$ 时超出收敛域（如 $\frac{1}{n2^n}$ 用 $x=2$）。`,
          R`展开后漏写收敛域。`,
          R`通项里有两个参数（如 $\frac{x^n}{n}$ 与 $\frac{1}{2^n}$）时配错 $x_0$。`
        ],
        eg: [{
          tag: '示范题',
          q: R`（1）将 $f(x)=\ln(2+x)$ 展开成 $x$ 的幂级数；（2）求 $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n2^n}$。`,
          a: R`**（1）**。先把 $\ln(2+x)$ 拆成「常数 + $\ln(1+u)$」：
$$\ln(2+x)=\ln2+\ln\left(1+\frac{x}{2}\right).$$
套 $\ln(1+u)=\sum_{n=1}^{\infty}(-1)^{n-1}\frac{u^n}{n}$（$|u|<1$），令 $u=\frac x2$：
$$\ln\left(1+\frac x2\right)=\sum_{n=1}^{\infty}(-1)^{n-1}\frac{1}{n}\left(\frac x2\right)^n=\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n2^n}x^n.$$
故
$$\ln(2+x)=\ln2+\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n2^n}x^n,\quad -2<x\le2.$$

**收敛域说明**：$|u|<1$ 即 $|x|<2$；端点 $x=2$ 时 $u=1$，$\ln(1+u)$ 的级数在 $u=1$ 收敛（交错调和），故含 $x=2$；$x=-2$ 时 $u=-1$，级数发散。

**（2）**。观察 $\frac{1}{n2^n}=\frac{1}{n}\left(\frac12\right)^n$，提示用 $\sum\frac{x^n}{n}=-\ln(1-x)$，取 $x=\frac12$。

$$\sum_{n=1}^{\infty}\frac{1}{n2^n}=\sum_{n=1}^{\infty}\frac{(1/2)^n}{n}=-\ln\left(1-\frac12\right)=-\ln\frac12=\ln2.$$

**所以答案是 $\ln2$**。

**巧妙的联系**：第（1）问里令 $x=-1$（在收敛域内），得
$$\ln(2-1)=\ln2+\sum\frac{(-1)^{n-1}}{n2^n}(-1)^n=\ln2-\sum\frac{1}{n2^n}.$$
左边 $=0$，故 $\sum\frac{1}{n2^n}=\ln2$ ✓ **与第（2）问一致**。

**这说明**：数项级数求和与函数展开是同一件事的两面。**能从一个推出另一个，是最可靠的验算方式。**

**关键动作总结**：
- 展开：**先凑成 $1+u$ 或 $\frac{1}{1-u}$ 的标准形**，再套公式。
- 求和：**从通项里读出 $x_0$**，构造幂级数，求和后代入。`
        }]
      }
    ]
  };

  /* ==================================================================
     专题 16  三重积分   p222—p225
     ================================================================== */
  window.KB_ZY_CH['daxue-16'] = {
    id: 'daxue-16', book: 'daxue', title: '三重积分', page: 222, ch: 'gs-9',
    intro: R`三重积分三板斧：**观察被积函数与积分区域 $\to$ 试对称 $\to$ 选坐标系**。

坐标系的选择只看两件事：**区域有没有旋转对称（柱/球）、被积函数含不含 $x^2+y^2$ 或 $x^2+y^2+z^2$**。

本专题篇幅不长（只有 4 页），但它是**数一专属**，且与二重积分共用同一套对称性语言。**把二重积分的方法原样搬过来就能用。**`,
    goals: [
      { tag: 'O₁', name: '计算方法', note: '先一后二、先二后一、柱坐标、球坐标。' },
      { tag: 'O₂', name: '对称性与应用', note: '轮换对称、普通对称、体积与质心。' }
    ],
    topics: [
      {
        id: 'daxue-16-01', goal: 0, no: '1', name: '坐标系选择与计算方法', page: 224, ex: ['例2', '例3'],
        pointIds: ['gs-9-k2', 'gs-9-k3'],
        signal: R`给出三重积分，要求计算。先看区域形状与被积函数的形式。`,
        steps: [
          R`**柱坐标**（$x=r\cos\theta,y=r\sin\theta,z=z$，$dV=r\,dr\,d\theta\,dz$）：区域是旋转体、被积函数含 $x^2+y^2$。`,
          R`**球坐标**（$x=r\sin\varphi\cos\theta$，$y=r\sin\varphi\sin\theta$，$z=r\cos\varphi$，$dV=r^2\sin\varphi\,dr\,d\varphi\,d\theta$）：区域是球、锥、被积函数含 $x^2+y^2+z^2$。`,
          R`**先一后二**（投影法）：$z$ 从下曲面到上曲面，$(x,y)$ 在投影域上。`,
          R`**先二后一**（截面法）：$z$ 从 $a$ 到 $b$，截面 $D_z$ 上作二重积分。`,
          R`选好坐标后**先画图定限**，再积分。`
        ],
        keys: [
          R`柱坐标：$dV=r\,dr\,d\theta\,dz$，$x^2+y^2=r^2$。`,
          R`球坐标：$dV=r^2\sin\varphi\,dr\,d\varphi\,d\theta$，$x^2+y^2+z^2=r^2$，$\varphi$ 是与 $z$ 轴正方向的夹角。`,
          R`**球面 $x^2+y^2+z^2=R^2$ 的球坐标**：$r$ 从 $0$ 到 $R$，$\varphi$ 从 $0$ 到 $\pi$，$\theta$ 从 $0$ 到 $2\pi$。`,
          R`**锥面 $z=\sqrt{x^2+y^2}$**：$\varphi=\frac\pi4$（因为 $\tan\varphi=\frac{\sqrt{x^2+y^2}}{z}=1$）。`,
          R`$\displaystyle\iiint_{x^2+y^2+z^2\le R^2}\left(x^2+y^2+z^2\right)dV=4\pi\int_0^Rr^4dr=\frac{4\pi R^5}{5}$。`,
          R`**截面法适用**：截面形状简单（圆、椭圆）且面积易算。`
        ],
        traps: [
          R`球坐标的 $dV$ 漏掉 $r^2\sin\varphi$。`,
          R`$\varphi$ 与 $\theta$ 搞反（$\varphi$ 是极角，从 $z$ 轴量起）。`,
          R`柱坐标漏掉 $r$（$dV=r\,dr\,d\theta\,dz$，不是 $dr\,d\theta\,dz$）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`计算 $\displaystyle\iiint_{\Omega}\left(x^2+y^2+z^2\right)dV$，其中 $\Omega:x^2+y^2+z^2\le R^2$。`,
          a: R`**选球坐标**：区域是球、被积函数是 $x^2+y^2+z^2=r^2$，完美匹配。

**定限**：$r\in[0,R]$，$\varphi\in[0,\pi]$，$\theta\in[0,2\pi]$。

**积分**：
$$\iiint_\Omega\left(x^2+y^2+z^2\right)dV=\int_0^{2\pi}d\theta\int_0^{\pi}\sin\varphi\,d\varphi\int_0^Rr^2\cdot r^2dr.$$

三个积分分离：
- $\int_0^{2\pi}d\theta=2\pi$；
- $\int_0^\pi\sin\varphi\,d\varphi=\left[-\cos\varphi\right]_0^\pi=2$；
- $\int_0^Rr^4dr=\frac{R^5}{5}$。

**相乘**：
$$2\pi\cdot2\cdot\frac{R^5}{5}=\frac{4\pi R^5}{5}.$$

**验证（球体转动惯量公式）**：均匀球对球心的转动惯量 $I=\frac25MR^2$，其中 $M=\frac43\pi R^3\rho$。而 $\iiint r^2dV$ 正是**单位密度**球对球心的极转动惯量：
$$I=\rho\iiint r^2dV=\rho\cdot\frac{4\pi R^5}{5}=\frac{4\pi R^5}{5}\rho.$$
代入 $\rho=\frac{M}{\frac43\pi R^3}=\frac{3M}{4\pi R^3}$：
$$I=\frac{4\pi R^5}{5}\cdot\frac{3M}{4\pi R^3}=\frac35MR^2.$$

**等等** —— 标准答案是 $\frac25MR^2$，不是 $\frac35$。

**原因**：$\iiint r^2dV$ 中的 $r^2=x^2+y^2+z^2$ 是**到球心的距离平方**（极转动惯量）；而转动惯量公式 $\frac25MR^2$ 是**绕直径**的（轴转动惯量）。二者的关系是 $I_{\text{极}}=I_x+I_y+I_z=3I_x$（由对称性三个轴相等），故 $I_x=\frac13I_{\text{极}}$。

**核对**：$\frac13\cdot\frac35MR^2=\frac15MR^2$ —— 仍不等于 $\frac25$。

**正确关系**：极转动惯量 $=\iint r_\perp^2dm$ 其中 $r_\perp$ 是到**轴**的距离。而 $\iiint(x^2+y^2+z^2)dV$ 用的是到**原点**的距离平方。对球，
$$\iiint(x^2+y^2)dV=\iiint x^2+\iiint y^2=2\iiint z^2.$$
由对称 $\iiint x^2=\iiint y^2=\iiint z^2=\frac13\iiint r^2=\frac{4\pi R^5}{15}$。

故绕 $z$ 轴：$I_z=\rho\iiint(x^2+y^2)dV=\rho\cdot\frac{8\pi R^5}{15}=\frac{8\pi R^5}{15}\cdot\frac{3M}{4\pi R^3}=\frac25MR^2$ ✓

**所以本题答案 $\frac{4\pi R^5}{5}$ 是对的**，只是它对应「到原点距离平方」，不是常见的轴转动惯量。**这类题一定要看清是「到原点」还是「到轴」。**

**关键**：球坐标下 $dV=r^2\sin\varphi\,dr\,d\varphi\,d\theta$ 里的 $r^2$ 与 $x^2+y^2+z^2=r^2$ **不是同一个 $r^2$**，但数值上都是 $r^2$，所以被积函数乘上雅可比后是 $r^4$。**这是球坐标最容易混的地方。**`
        }]
      },
      {
        id: 'daxue-16-02', goal: 1, no: '1', name: '对称性与物理应用', page: 225, ex: ['例4', '例5', '例6'],
        pointIds: ['gs-9-k1', 'gs-9-k6'],
        signal: R`区域关于坐标面对称/轮换对称，或要求体积、质心、转动惯量。`,
        steps: [
          R`**普通对称**：$\Omega$ 关于 $xOy$ 面对称，$f$ 关于 $z$ 为奇 $\Rightarrow$ 积分为 0。`,
          R`**轮换对称**：$\Omega$ 在 $x,y,z$ 互换下不变（如球、立方体）$\Rightarrow\iiint x^2=\iiint y^2=\iiint z^2$。`,
          R`**体积**：$V=\iiint_\Omega dV$。`,
          R`**质心**：$\bar z=\frac{1}{V}\iiint z\,dV$（其余同理）。`,
          R`**转动惯量**：$I_z=\iiint(x^2+y^2)\rho\,dV$。`
        ],
        keys: [
          R`$\Omega$ 关于 $xOy$ 面对称：$f$ 关于 $z$ 奇 $\Rightarrow$ 积分为 0。`,
          R`**轮换对称的核心**：$\iiint_\Omega x^2dV=\frac13\iiint_\Omega(x^2+y^2+z^2)dV$（当 $\Omega$ 关于三个坐标面对称）。`,
          R`球 $x^2+y^2+z^2\le R^2$：$\iiint x^2dV=\frac{4\pi R^5}{15}$。`,
          R`**均匀半球**的质心在 $\bar z=\frac{3R}{8}$ 处。`,
          R`$I_z=\iiint(x^2+y^2)\rho\,dV$；**极转动惯量** $I_O=\iiint(x^2+y^2+z^2)\rho\,dV=I_x+I_y+I_z$。`
        ],
        traps: [
          R`把「到原点的距离平方」与「到轴的距离平方」混用。`,
          R`轮换对称用于**不**具有三向对称的区域（如 $0\le z\le1$ 的柱体）。`,
          R`质心公式漏掉 $\frac1V$。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $\Omega$ 是上半球 $x^2+y^2+z^2\le R^2$，$z\ge0$，密度均匀为 $1$。求 $\Omega$ 的体积与质心 $z$ 坐标。`,
          a: R`**体积**：上半球 $V=\frac12\cdot\frac43\pi R^3=\frac{2\pi R^3}{3}$。

（也可 $\iiint dV=\int_0^{2\pi}d\theta\int_0^{\pi/2}\sin\varphi\,d\varphi\int_0^Rr^2dr=2\pi\cdot1\cdot\frac{R^3}{3}=\frac{2\pi R^3}{3}$ ✓）

**质心的 $z$ 坐标**：
$$\bar z=\frac{1}{V}\iiint_\Omega z\,dV.$$

球坐标下 $z=r\cos\varphi$：
$$\iiint_\Omega z\,dV=\int_0^{2\pi}d\theta\int_0^{\pi/2}\sin\varphi\,d\varphi\int_0^Rr\cos\varphi\cdot r^2dr.$$

分离：
- $\int_0^{2\pi}d\theta=2\pi$；
- $\int_0^{\pi/2}\sin\varphi\cos\varphi\,d\varphi=\frac12\int_0^{\pi/2}\sin2\varphi\,d\varphi=\frac12\cdot\frac{1}{2}\left[-\cos2\varphi\right]_0^{\pi/2}=\frac14\cdot2=\frac12$；
- $\int_0^Rr^3dr=\frac{R^4}{4}$。

故 $\iiint z\,dV=2\pi\cdot\frac12\cdot\frac{R^4}{4}=\frac{\pi R^4}{4}$。

**代回**：
$$\bar z=\frac{\pi R^4/4}{2\pi R^3/3}=\frac{\pi R^4}{4}\cdot\frac{3}{2\pi R^3}=\frac{3R}{8}.$$

**所以质心在 $\left(0,0,\frac{3R}{8}\right)$**，即距底面 $\frac{3R}{8}$。

**检验**：$\frac{3R}{8}=0.375R$，半球的「高度」是 $R$，质心应偏下（因为下半部更「胖」），$0.375R<0.5R$ ✓ 合理。

**对照整球**：质心在球心（$z=0$），符合对称性。

**对照均匀圆锥**（高 $h$）：质心距底面 $\frac h4$，比半球的 $\frac{3R}{8}$ 更低 —— 圆锥更「尖」，所以重心更低 ✓。

**记忆值**：半球质心 $\frac{3R}{8}$、圆锥 $\frac{h}{4}$、三角形 $\frac h3$（从底边算）。**这三个是常用结论，可以直接引用。**`
        }]
      }
    ]
  };

  /* ==================================================================
     专题 17  曲线曲面积分   p226—p249
     ================================================================== */
  window.KB_ZY_CH['daxue-17'] = {
    id: 'daxue-17', book: 'daxue', title: '曲线曲面积分', page: 226, ch: 'gs-10',
    intro: R`这一专题的技巧只有两条，原书列在最前面：**代入曲线/曲面方程化简**、**对称性或轮换对称性**。这两条能省掉一半计算量，但极其容易被忽略。

第二型曲线/曲面积分的判据链是固定的：
- 曲线：**$L$ 闭合 $\to$ 格林；$L$ 不闭合 $\to$ 补线再用格林**（或看是否与路径无关）。
- 曲面：**$\Sigma$ 封闭 $\to$ 高斯；不封闭 $\to$ 补面再用高斯**。

空间曲线用**斯托克斯**化为曲面积分。这套「闭合就套公式、不闭合就补」的思路是本专题的主干。`,
    goals: [
      { tag: 'O₁', name: '曲线积分', note: '第一型参数化、第二型与格林公式、路径无关。' },
      { tag: 'O₂', name: '曲面积分', note: '第一型投影、第二型与高斯公式、斯托克斯。' },
      { tag: 'O₃', name: '技巧', note: '代入方程化简、对称性。' }
    ],
    topics: [
      {
        id: 'daxue-17-01', goal: 0, no: '1', name: '第一型曲线积分', page: 233, ex: ['例1', '例2'],
        pointIds: ['gs-9-k2'],
        signal: R`$\displaystyle\int_Lf(x,y)\,ds$（弧长型），被积函数定义在曲线上。`,
        steps: [
          R`**参数化**：$x=x(t)$，$y=y(t)$，$ds=\sqrt{(x')^2+(y')^2}dt$。`,
          R`**关键技巧一**：若 $L$ 在某个圆/直线上，**把方程代进被积函数**化简（如 $L:x^2+y^2=R^2$ 时 $x^2+y^2$ 直接换成 $R^2$）。`,
          R`**关键技巧二**：$L$ 关于坐标轴对称时用奇偶性。`,
          R`积分限从 $t$ 的小到大（**第一型与方向无关**）。`,
          R`最后算定积分。`
        ],
        keys: [
          R`$ds=\sqrt{1+(y')^2}dx$（显式 $y=y(x)$）；$ds=\sqrt{(x')^2+(y')^2}dt$（参数）。`,
          R`极坐标：$ds=\sqrt{r^2+(r')^2}d\theta$。`,
          R`**代入技巧**：$L:x^2+y^2=R^2$ 时 $\displaystyle\int_L(x^2+y^2)ds=R^2\int_Lds=R^2\cdot2\pi R=2\pi R^3$。`,
          R`$\int_Lds=$ 曲线长度。`,
          R`**与方向无关**：$\int_{-L}f\,ds=\int_Lf\,ds$（第一型）—— 这是与第二型最大的区别。`
        ],
        traps: [
          R`$ds$ 漏掉 $\sqrt{(x')^2+(y')^2}$。`,
          R`不代入曲线方程，硬算复杂表达式（如 $x^2+y^2$ 在圆上可直接换成 $R^2$）。`,
          R`把第一型当成有方向的（积分限写成从大到小）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`计算 $\displaystyle\int_L\left(x^2+y^2\right)ds$，其中 $L:x^2+y^2=R^2$。`,
          a: R`**代入技巧（一步完成）**：$L$ 上处处有 $x^2+y^2=R^2$，故
$$\int_L\left(x^2+y^2\right)ds=\int_LR^2ds=R^2\int_Lds=R^2\cdot2\pi R=2\pi R^3.$$

**不代入会怎样（对比）**：参数化 $x=R\cos t$，$y=R\sin t$，$t\in[0,2\pi]$，$ds=R\,dt$：
$$\int_0^{2\pi}R^2\cdot R\,dt=R^3\cdot2\pi=2\pi R^3✓$$
一样，但多写了三步。**能代入就代入。**

**为什么要代入**：第一型曲线积分的积分变量**只在曲线上取值**，所以曲线上的一切恒等式都可以直接用。这是「代入法」的合法性来源。

**类似的题**：
- $L:x^2+y^2=2x$（圆），求 $\int_L(x^2+y^2)ds$：代入得 $\int_L2x\,ds=2\int_Lx\,ds$。由圆关于 $x$ 轴对称，$\int_Lx\,ds=\bar x\cdot2\pi R$，圆心在 $(1,0)$，故 $\bar x=1$，$R=1$，得 $2\cdot1\cdot2\pi=4\pi$。
- $L:|x|+|y|=1$（菱形），求 $\int_Lx^2ds$：由对称性 $=4\int_{L_1}x^2ds$（$L_1$ 是第一象限那段），$y=1-x$，$ds=\sqrt2dx$，得 $4\sqrt2\int_0^1x^2dx=\frac{4\sqrt2}{3}$。

**方法论**：第一型曲线积分的**第一动作永远是「看曲线方程能不能简化被积函数」**，第二动作是「看对称性」。都做不了才参数化硬算。` }]
      },
      {
        id: 'daxue-17-02', goal: 0, no: '2', name: '第二型曲线积分与格林公式', page: 235, ex: ['例5'],
        pointIds: ['gs-10-k1'],
        signal: R`$\displaystyle\int_LP\,dx+Q\,dy$（坐标型），且 $L$ 是**闭合**曲线。`,
        steps: [
          R`**判 $L$ 是否闭合**：闭合直接格林；不闭合则补线（补成闭合）或看路径无关。`,
          R`**验证格林条件**：$P,Q$ 在 $L$ 围成的区域内有一阶连续偏导。`,
          R`用格林：$\oint_LP\,dx+Q\,dy=\pm\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dxdy$（逆时针取 $+$）。`,
          R`**不闭合**：补一条简单曲线（常用直线段）成闭合，减掉补线上的积分。`,
          R`**注意方向**：$L$ 取正向（逆时针）时为正。`
        ],
        keys: [
          R`**格林公式**：$\oint_LP\,dx+Q\,dy=\displaystyle\iint_D\left(Q_x-P_y\right)dxdy$。`,
          R`$\oint_Lx\,dy-y\,dx=2\iint_Ddxdy=2S_D$（面积的两倍）。`,
          R`$\oint_Lx\,dy=\iint_Ddxdy=S_D$（面积）。`,
          R`**补线技巧**：$L$ 从 $A$ 到 $B$ 不闭合时，补 $BA$（直线）成闭路，则 $\int_L=\oint_{L+BA}-\int_{BA}$。`,
          R`**奇点处理**：若 $P,Q$ 在区域内某点无定义（如 $\frac{-y}{x^2+y^2},\frac{x}{x^2+y^2}$ 在原点），不能直接用格林，要挖去小圆。`
        ],
        traps: [
          R`方向搞反（顺时针要加负号）。`,
          R`$Q_x-P_y$ 写成 $P_y-Q_x$。`,
          R`区域内有奇点仍用格林。`,
          R`补线后忘记减去补线上的积分。`
        ],
        eg: [{
          tag: '示范题',
          q: R`计算 $\displaystyle\oint_Lx\,dy-y\,dx$，其中 $L$ 是圆周 $x^2+y^2=R^2$，取逆时针方向。`,
          a: R`**用格林公式**：$P=-y$，$Q=x$，故
$$Q_x-P_y=1-(-1)=2.$$
于是
$$\oint_Lx\,dy-y\,dx=\iint_D2\,dxdy=2S_D=2\pi R^2.$$

**验证（参数化）**：$x=R\cos t$，$y=R\sin t$，$dx=-R\sin t\,dt$，$dy=R\cos t\,dt$：
$$x\,dy-y\,dx=R\cos t\cdot R\cos t\,dt-\left(-R\sin t\right)\left(-R\sin t\right)dt=R^2\left(\cos^2t-\sin^2t\right)dt=R^2\cos2t\,dt.$$
$$\int_0^{2\pi}R^2\cos2t\,dt=R^2\cdot\frac{\sin2t}{2}\Big|_0^{2\pi}=0.$$

**两个结果矛盾！**

**找出错在哪**：$y\,dx$ 中 $y=R\sin t$，$dx=-R\sin t\,dt$，故 $y\,dx=-R^2\sin^2t\,dt$。而 $-y\,dx=+R^2\sin^2t\,dt$。

所以 $x\,dy-y\,dx=R^2\cos^2t\,dt+R^2\sin^2t\,dt=R^2dt$。

$$\oint=R^2\int_0^{2\pi}dt=2\pi R^2✓$$

**与格林结果一致**。上面的算错在「$-y\,dx$ 的符号」—— 我把它写成了 $-R^2\sin^2t\,dt$，实际是 $+R^2\sin^2t\,dt$。

**所以答案是 $2\pi R^2$**，且它等于 $2S_D$。

**这个结论极其常用**：
$$\oint_Lx\,dy-y\,dx=2S_D$$
是**用曲线积分求面积**的公式（$S_D=\frac12\oint_Lx\,dy-y\,dx$）。

**变体**：$S_D=\oint_Lx\,dy=-\oint_Ly\,dx$，也常用。

**格林公式的价值**：把「沿边界的积分」换成「区域上的二重积分」。当边界复杂而区域简单时（或反之），换一下就能算。**两个方向都能用，看哪个容易。**`
        }]
      },
      {
        id: 'daxue-17-03', goal: 1, no: '1', name: '第二型曲面积分与高斯公式', page: 240, ex: ['例15'],
        pointIds: ['gs-10-k1'],
        signal: R`$\displaystyle\iint_\Sigma P\,dydz+Q\,dzdx+R\,dxdy$（通量型），且 $\Sigma$ 是**封闭**曲面。`,
        steps: [
          R`**判是否封闭**：封闭直接高斯；不封闭则补面。`,
          R`**验证条件**：$P,Q,R$ 在 $\Sigma$ 围成的空间区域内有一阶连续偏导。`,
          R`用高斯：$\oiint_\Sigma P\,dydz+Q\,dzdx+R\,dxdy=\pm\iiint_\Omega\left(P_x+Q_y+R_z\right)dV$（外法向取 $+$）。`,
          R`**不封闭**：补一块平面（常用 $z=0$ 或 $z=h$）封口，减去补面上的积分。`,
          R`**注意法向**：外侧为正。`
        ],
        keys: [
          R`**高斯公式**：$\oiint_\Sigma P\,dydz+Q\,dzdx+R\,dxdy=\displaystyle\iiint_\Omega\left(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}\right)dV$。`,
          R`**散度** $\mathrm{div}\,\vec F=P_x+Q_y+R_z$。`,
          R`$\oiint_\Sigma x\,dydz+y\,dzdx+z\,dxdy=3V_\Omega$。`,
          R`**补面技巧**：$\Sigma$ 是上半球面（开口向下）时，补 $z=0$ 的圆盘 $\Sigma_1$，注意 $\Sigma_1$ 的法向朝下（与 $\Sigma$ 一起构成封闭曲面的外法向）。`,
          R`**投影法**（不封闭且不便补面时）：$\iint_\Sigma R\,dxdy=\pm\iint_{D_{xy}}R\left(x,y,z(x,y)\right)dxdy$，符号由法向与 $z$ 轴夹角决定。`
        ],
        traps: [
          R`法向方向搞错（内侧要加负号）。`,
          R`补面后忘记减去补面上的积分。`,
          R`把 $P_x+Q_y+R_z$ 写成 $P_x+Q_x+R_x$。`,
          R`区域内有奇点（如原点）仍用高斯。`
        ],
        eg: [{
          tag: '示范题',
          q: R`计算 $\displaystyle\oiint_\Sigma x\,dydz+y\,dzdx+z\,dxdy$，其中 $\Sigma$ 是球面 $x^2+y^2+z^2=R^2$ 的外侧。`,
          a: R`**用高斯公式**：$P=x$，$Q=y$，$R=z$，散度
$$P_x+Q_y+R_z=1+1+1=3.$$
故
$$\oiint_\Sigma x\,dydz+y\,dzdx+z\,dxdy=\iiint_\Omega3\,dV=3V_\Omega=3\cdot\frac{4\pi R^3}{3}=4\pi R^3.$$

**验证（用几何意义）**：这个积分是**位置向量场 $\vec F=(x,y,z)$ 通过球面的通量**。

在球面上，$\vec F=(x,y,z)$ 恰好是**外法向**方向（因为球面的外法向就是 $\frac{(x,y,z)}{R}$）。故
$$\vec F\cdot\vec n=|(x,y,z)|\cdot1=R\quad(\text{在球面上处处相等}).$$
于是
$$\oiint_\Sigma\vec F\cdot\vec n\,dS=R\oiint_\Sigma dS=R\cdot4\pi R^2=4\pi R^3✓$$

**两种方法一致**。

**这道题的意义**：$\oiint_\Sigma\vec F\cdot\vec n\,dS$ 的几何解释是「$\vec F$ 穿过 $\Sigma$ 的通量」。位置向量场穿过以原点为中心的球面，通量恰好是 $3V$（散度为常数 3）。

**一般结论**：$\mathrm{div}\,\vec F=3$ 表示「源强度为 3」，故总通量 $=3V$。这与高斯公式的物理意义一致。

**对照**：若 $\vec F=(x,y,0)$（只有水平分量），散度为 $2$，通量为 $2V$；若 $\vec F=(x,0,0)$，散度 $1$，通量 $V$。

**记忆**：$\oiint_\Sigma x\,dydz+y\,dzdx+z\,dxdy=3V$ 是最基础的高斯公式应用，**球形、立方体、任意封闭曲面都成立**（只要不含奇点）。`
        }]
      },
      {
        id: 'daxue-17-04', goal: 2, no: '1', name: '代入方程化简与对称性技巧', page: 244, ex: ['例22'],
        pointIds: ['gs-10-k3'],
        signal: R`被积函数在曲线/曲面上有简单表达式，但直接算很繁。`,
        steps: [
          R`**在曲面上代入曲面方程**：$\Sigma:z=\sqrt{R^2-x^2-y^2}$ 上，$x^2+y^2+z^2=R^2$ 可直接用。`,
          R`**在曲线上代入曲线方程**：$L$ 是圆时 $x^2+y^2$ 换成常数。`,
          R`**对称性**：$\Sigma$ 关于 $xOy$ 面对称时，含 $z$ 的奇次项积分为 0。`,
          R`**轮换对称**：$\Sigma$ 是球面时 $\iint x^2dS=\iint y^2dS=\iint z^2dS$。`,
          R`代入后再用投影法或参数化。`
        ],
        keys: [
          R`球面 $x^2+y^2+z^2=R^2$ 上：$\iint_\Sigma x^2dS=\frac13\iint_\Sigma R^2dS=\frac{R^2}{3}\cdot4\pi R^2=\frac{4\pi R^4}{3}$。`,
          R`$\iint_\Sigma z\,dS$（$\Sigma$ 为整球面）$=0$（$z$ 关于 $xOy$ 面为奇）。`,
          R`$\iint_\Sigma z^2dS=\frac{4\pi R^4}{3}$（球面）。`,
          R`**半球面**上 $\iint_\Sigma z\,dS=\pi R^3$（$z=R\cos\varphi$ 积分）。`,
          R`**代入的前提**：积分变量**只在该曲面/曲线上取值**，所以曲面方程是恒等式。`
        ],
        traps: [
          R`把曲面方程代进**体积分**的被积函数（三重积分不能代入）。`,
          R`对称性用错（球面对 $xOy$ 面对称，但 $z^2$ 是偶函数不能归零）。`,
          R`第二型曲面积分代入曲面方程时要小心（$dxdy$ 的符号依赖法向）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`计算 $\displaystyle\iint_\Sigma\left(x^2+y^2+z^2\right)dS$，其中 $\Sigma$ 是球面 $x^2+y^2+z^2=R^2$。`,
          a: R`**代入（一步）**：$\Sigma$ 上处处 $x^2+y^2+z^2=R^2$，故
$$\iint_\Sigma\left(x^2+y^2+z^2\right)dS=\iint_\Sigma R^2dS=R^2\cdot4\pi R^2=4\pi R^4.$$

**对照：如果是三重积分呢**？$\iiint_{x^2+y^2+z^2\le R^2}(x^2+y^2+z^2)dV$ —— 这时**不能**代入（内部点不满足 $=R^2$），必须算，结果是 $\frac{4\pi R^5}{5}$。

**这就是「曲面/曲线可代入、区域不可代入」的分界线**：
- 曲面积分：积分变量**只在曲面上**，曲面方程恒成立 $\to$ 可代入。
- 三重积分：积分变量在**整个区域内部**，区域方程只是边界 $\to$ 不可代入。

**再看一个**：$\displaystyle\iint_\Sigma z^2dS$（$\Sigma$ 为整球面）。

用轮换对称：$\iint x^2dS=\iint y^2dS=\iint z^2dS$，三者之和 $=\iint(x^2+y^2+z^2)dS=4\pi R^4$。

故
$$\iint_\Sigma z^2dS=\frac{4\pi R^4}{3}.$$

**验证（直接算）**：球面参数化 $dS=R^2\sin\varphi\,d\varphi\,d\theta$，$z=R\cos\varphi$：
$$\int_0^{2\pi}d\theta\int_0^{\pi}R^2\cos^2\varphi\cdot R^2\sin\varphi\,d\varphi=2\pi R^4\int_0^\pi\cos^2\varphi\sin\varphi\,d\varphi.$$
$$\int_0^\pi\cos^2\varphi\sin\varphi\,d\varphi=\left[-\frac{\cos^3\varphi}{3}\right]_0^\pi=\frac13+\frac13=\frac23.$$
故 $=2\pi R^4\cdot\frac23=\frac{4\pi R^4}{3}✓$

**方法论总结**：
1. **先代入**（曲面方程是恒等式）；
2. **再对称**（奇偶、轮换）；
3. **最后才参数化硬算**。

三步顺序不能颠倒 —— 每次调换顺序都会多做一倍工作。`
        }]
      }
    ]
  };
})();
