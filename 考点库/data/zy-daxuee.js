/* 大雪深埋强化讲义 · 题型卡（专题 11—14）
   页码 = 书内页（PDF 页 = 书内页 + 9）
   专题11 二重积分 / 专题12 微分方程 / 专题13 保号性 / 专题14 微积分应用
   ex 为原书例题号索引（按专题重新编号）；eg 为本库自拟示范题。
*/
(function () {
  var R = String.raw;
  window.KB_ZY_CH = window.KB_ZY_CH || {};

  /* ==================================================================
     专题 11  二重积分   p134—p155
     ================================================================== */
  window.KB_ZY_CH['daxue-11'] = {
    id: 'daxue-11', book: 'daxue', title: '二重积分', page: 134, ch: 'gs-9',
    intro: R`二重积分的第一原则：**先看对称性，再想坐标，最后才动笔算**。原书把「对称性」放在计算之前，因为它们能省掉 80% 的积分。

原书对换序的态度很直接：**「路边看见条狗都得换个序」**。意思是看到直角坐标下积不出来（如 $\int e^{y^2}dy$），别硬扛，立刻换序。

还要注意两件事：**区域可拆性**（一个积分拆成两个区域的和，常常一个为 0 一个有值）与 **二重积分是个数**（$\iint_D f\,d\sigma$ 的结果是常数，可以当参数设出来解方程）。后者是「二重积分 + 极限」「二重积分 + 方程」这类综合题的开关。`,
    goals: [
      { tag: 'O₁', name: '性质与对称性', note: '普通对称、轮换对称、区域可拆、中值定理。' },
      { tag: 'O₂', name: '计算方法', note: '直角坐标换序、极坐标、雅可比换元。' },
      { tag: 'O₃', name: '分段与综合', note: '含 $\max,\min,| \cdot|$ 的分段、定义式、构建方程。' }
    ],
    topics: [
      {
        id: 'daxue-11-01', goal: 0, no: '1', name: '普通对称性与轮换对称性', page: 139, ex: ['例1'],
        pointIds: ['gs-9-k1'],
        signal: R`积分区域**关于坐标轴对称**（$D$ 关于 $x$ 轴、$y$ 轴、原点对称），或区域表达式在 $x,y$ **互换后不变**（如 $x^2+y^2\le1$、$|x|+|y|\le1$）。`,
        steps: [
          R`**普通对称**：看区域关于哪条轴对称，再看被积函数关于该变量的奇偶性。`,
          R`$D$ 关于 $y$ 轴对称时：$f$ 关于 $x$ 为奇 $\Rightarrow$ 积分为 0；为偶 $\Rightarrow$ 积分 $=2\iint_{D_+}f$。`,
          R`$D$ 关于 $x$ 轴对称时：看 $f$ 关于 $y$ 的奇偶性。`,
          R`**轮换对称**：$D$ 在 $x\leftrightarrow y$ 下不变（如 $x^2+y^2\le R^2$、$0\le x\le1,0\le y\le1$）时，$\iint_Df(x,y)=\iint_Df(y,x)$。`,
          R`用轮换对称可把 $\iint x^2$ 换成 $\iint y^2$，从而 $\iint x^2=\frac12\iint(x^2+y^2)$，大幅简化。`
        ],
        keys: [
          R`$D$ 关于 $y$ 轴对称：$\iint_Df(x,y)d\sigma=\begin{cases}0,&f(-x,y)=-f(x,y)\\2\iint_{D_+}f,&f(-x,y)=f(x,y)\end{cases}$`,
          R`$D$ 关于原点对称：$\iint_Df=\begin{cases}0,&f(-x,-y)=-f(x,y)\\2\iint_{D_+}f,&f(-x,-y)=f(x,y)\end{cases}$`,
          R`**轮换对称的核心用法**：$\iint_D(x^2+y^2)=\iint_D2x^2$（当 $D$ 关于 $y=x$ 对称）。`,
          R`$\iint_Dxy\,d\sigma=0$（$D$ 为圆 $x^2+y^2\le R^2$），因为 $xy$ 关于 $x$ 为奇。`,
          R`**「$f$ 拆成奇部 + 偶部」**：$\iint f=\iint(\text{偶部})$，奇部自动消失。`
        ],
        traps: [
          R`区域有对称性，但被积函数既非奇也非偶，却硬套。`,
          R`轮换对称用于**不**满足 $x\leftrightarrow y$ 不变的区域（如 $0\le x\le1\le y\le2$）。`,
          R`把「关于 $y$ 轴对称」与「关于 $x$ 轴对称」的判据混用。`
        ],
        eg: [{
          tag: '示范题',
          q: R`求 $\displaystyle\iint_D(x+y)^2d\sigma$，其中 $D:x^2+y^2\le1$。`,
          a: R`**展开**：$(x+y)^2=x^2+2xy+y^2$，故
$$\iint_D(x+y)^2=\iint_Dx^2+2\iint_Dxy+\iint_Dy^2.$$

**处理三项**：
- $D$ 关于 $y$ 轴对称，$xy$ 关于 $x$ 为奇，故 $\iint_Dxy=0$。
- $D$ 关于 $y=x$ 对称（轮换），故 $\iint_Dx^2=\iint_Dy^2$。

于是
$$\iint_D(x+y)^2=2\iint_Dx^2=\iint_D(x^2+y^2).$$

（最后一步：$\iint_Dx^2+\iint_Dy^2=\iint_D(x^2+y^2)$。）

**用极坐标算 $\iint_D(x^2+y^2)$**：
$$\iint_D(x^2+y^2)d\sigma=\int_0^{2\pi}\int_0^1r^2\cdot r\,dr\,d\theta=2\pi\cdot\frac14=\frac{\pi}{2}.$$

故 $\displaystyle\iint_D(x+y)^2d\sigma=\frac{\pi}{2}$。

**核验（直接极坐标）**：$(x+y)^2=r^2(\cos\theta+\sin\theta)^2=r^2(1+\sin2\theta)$。
$$\int_0^{2\pi}\int_0^1r^3(1+\sin2\theta)dr\,d\theta=\frac14\int_0^{2\pi}(1+\sin2\theta)d\theta=\frac14\cdot2\pi=\frac{\pi}{2}✓$$

**方法论**：**先对称性后计算**。两个 $\iint x^2$ 用轮换对称合成一个，省掉一次积分。若不先用对称性，直接极坐标也能算出来 —— 但要多做一步。

**记住这个推论**：当 $D$ 关于 $y=x$ 对称时，$\iint_D(x+y)^2=2\iint_Dx^2$，**交叉项直接归零之外还能合并同类项**。`
        }]
      },
      {
        id: 'daxue-11-02', goal: 1, no: '1', name: '直角坐标：换序与选序', page: 142, ex: ['例4', '例5'],
        pointIds: ['gs-9-k2'],
        signal: R`积分区域是直角坐标下的区域，且**按给定次序积不出来**（内层积分没有初等原函数）。`,
        steps: [
          R`**先扫一眼内层能不能积**：$\int e^{y^2}dy$、$\int\frac{\sin y}{y}dy$、$\int\sqrt{1+y^3}dy$ 都积不出来。`,
          R`积不出来就**换序**：画出区域 $D$，重新写成另一种累次积分。`,
          R`换序的关键是**写对新的上下限**：把 $D$ 用另一种方式描述（$x$ 型区域 ↔ $y$ 型区域）。`,
          R`换序后内层变成对 $x$ 积（通常好算），外层对 $y$。`,
          R`若区域需要拆分才能换序，就拆成几块分别换。`
        ],
        keys: [
          R`**换序的价值**：$\displaystyle\int_0^1dx\int_x^1e^{y^2}dy=\int_0^1dy\int_0^ye^{y^2}dx=\int_0^1ye^{y^2}dy=\frac{e-1}{2}$。`,
          R`换序口诀：**原式 $x$ 从 $a$ 到 $b$、$y$ 从 $\varphi_1(x)$ 到 $\varphi_2(x)$，换序后 $y$ 从 $\min$ 到 $\max$、$x$ 从反解出的界到界。**`,
          R`$\displaystyle\int_0^1dy\int_y^1f\,dx$ 与 $\displaystyle\int_0^1dx\int_0^xf\,dy$ 是同一个区域（三角形 $0\le y\le x\le1$）。`,
          R`**「$X$ 型」区域**：竖条，外层 $x$、内层 $y$；**「$Y$ 型」区域**：横条，外层 $y$、内层 $x$。`,
          R`若内层是 $\int_0^{2x}$ 这类带系数的限，换序时注意解出 $x=\frac y2$。`
        ],
        traps: [
          R`换序后上下限写反（把 $x$ 的界写成 $y$ 的界）。`,
          R`区域需要拆分时没拆，导致上下限写不出来。`,
          R`换序后忘记内层变量已变，仍按原式代入。`
        ],
        eg: [{
          tag: '示范题',
          q: R`计算 $\displaystyle I=\int_0^1dx\int_x^1e^{y^2}dy$。`,
          a: R`**先试内层**：$\int_x^1e^{y^2}dy$ —— $e^{y^2}$ 没有初等原函数，**积不出来**。必须换序。

**画区域**：$0\le x\le1$，$x\le y\le1$。这是三角形区域 $D=\{(x,y):0\le x\le y\le1\}$。

**换序描述**：把 $D$ 看成 $Y$ 型区域 —— $y$ 从 $0$ 到 $1$，对固定的 $y$，$x$ 从 $0$ 到 $y$。

故
$$I=\int_0^1dy\int_0^ye^{y^2}dx=\int_0^1e^{y^2}\cdot y\,dy.$$

**算出来**：令 $u=y^2$，$du=2y\,dy$，
$$I=\frac12\int_0^1e^u du=\frac12(e-1).$$

**关键点**：换序后内层 $\int_0^ye^{y^2}dx=e^{y^2}\cdot y$ —— 因为 $e^{y^2}$ 对 $x$ 是常数，积分就是乘以上限长度 $y$。这个多出来的 $y$ 正好是 $d(y^2)$ 的一半，让外层积分变得可算。

**这类题的识别信号**：内层被积函数是 $e^{y^2}$、$\sin(y^2)$、$\frac{1}{\ln y}$、$\sqrt{1+y^3}$ 这些**「对 $y$ 无初等原函数」**的函数。看到它们，第一反应就是换序。

**注意**：换序后不一定立刻能积，要检查「换序后内层变量是否带来可用的因子」。本题的 $y$ 就是从上限长度来的。`
        }]
      },
      {
        id: 'daxue-11-03', goal: 1, no: '2', name: '极坐标计算', page: 143, ex: ['例6'],
        pointIds: ['gs-9-k2'],
        signal: R`区域是圆、圆环、扇形，或被积函数含 $x^2+y^2$、$\frac{y}{x}$、$\sqrt{x^2+y^2}$。`,
        steps: [
          R`令 $x=r\cos\theta$，$y=r\sin\theta$，$d\sigma=r\,dr\,d\theta$（**别忘那个 $r$**）。`,
          R`把区域边界用 $r,\theta$ 表示：圆 $x^2+y^2=2x$ 化为 $r=2\cos\theta$。`,
          R`定 $\theta$ 的范围：从原点出发的射线扫过区域的角度范围。`,
          R`定 $r$ 的范围：从内边界到外边界。`,
          R`被积函数化成 $r,\theta$ 的形式，逐层积分。`
        ],
        keys: [
          R`$d\sigma=r\,dr\,d\theta$ —— **漏掉 $r$ 是最常见的错误**。`,
          R`$x^2+y^2=r^2$，$\sqrt{x^2+y^2}=r$，$\frac{y}{x}=\tan\theta$。`,
          R`圆 $x^2+y^2=2ax$ $\Rightarrow$ $r=2a\cos\theta$，$\theta\in\left[-\frac\pi2,\frac\pi2\right]$。`,
          R`圆 $x^2+y^2=2ay$ $\Rightarrow$ $r=2a\sin\theta$，$\theta\in[0,\pi]$。`,
          R`$\displaystyle\int_0^{2\pi}\int_0^Rf(r)r\,dr\,d\theta=2\pi\int_0^Rf(r)r\,dr$。`,
          R`**好用的公式**：$\displaystyle\int_{-\pi/2}^{\pi/2}\cos^4\theta\,d\theta=\frac{3\pi}{8}$，$\displaystyle\int_0^{\pi}\sin^2\theta\,d\theta=\frac{\pi}{2}$。`
        ],
        traps: [
          R`$d\sigma$ 写成 $dr\,d\theta$（漏 $r$）。`,
          R`$\theta$ 的范围按「$0$ 到 $2\pi$」硬套，而区域只在某个扇区。`,
          R`圆 $r=2\cos\theta$ 的 $\theta$ 范围写成 $[0,2\pi]$（实际是 $\left[-\frac\pi2,\frac\pi2\right]$，因为 $r\ge0$ 要求 $\cos\theta\ge0$）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`计算 $\displaystyle\iint_D(x^2+y^2)d\sigma$，其中 $D:x^2+y^2\le2x$。`,
          a: R`**化极坐标**：$x^2+y^2\le2x\Rightarrow r^2\le2r\cos\theta\Rightarrow r\le2\cos\theta$。

因 $r\ge0$，需 $\cos\theta\ge0$，故 $\theta\in\left[-\frac\pi2,\frac\pi2\right]$。

**积分**：
$$\iint_D(x^2+y^2)d\sigma=\int_{-\pi/2}^{\pi/2}\int_0^{2\cos\theta}r^2\cdot r\,dr\,d\theta=\int_{-\pi/2}^{\pi/2}\frac{(2\cos\theta)^4}{4}d\theta=4\int_{-\pi/2}^{\pi/2}\cos^4\theta\,d\theta.$$

**算 $\int\cos^4$**：由对称性 $=8\int_0^{\pi/2}\cos^4\theta\,d\theta$。利用 $\int_0^{\pi/2}\cos^4\theta\,d\theta=\frac{3\pi}{16}$（可用倍角公式推出），得
$$4\cdot8\cdot\frac{3\pi}{16}=\frac{3\pi}{2}.$$

**验证另一种算法**：用普通对称性。区域 $D$ 关于 $x$ 轴对称，被积函数 $x^2+y^2$ 关于 $y$ 为偶，故
$$\iint_D=r2\iint_{D^+}$$
其中 $D^+$ 是上半部分。这不能省太多，还是极坐标最快。

**再验证（用平移）**：$D:(x-1)^2+y^2\le1$，圆心 $(1,0)$、半径 $1$。令 $u=x-1,v=y$，则
$$\iint_D(x^2+y^2)=\iint_{u^2+v^2\le1}\left[(u+1)^2+v^2\right]=\iint(u^2+v^2)+2\iint u+\iint1.$$
- $\iint_{u^2+v^2\le1}(u^2+v^2)=\frac{\pi}{2}$（标准结果）；
- $\iint u=0$（奇函数，圆对称）；
- $\iint1=\pi$。

合计 $\frac{\pi}{2}+\pi=\frac{3\pi}{2}$ ✓ **与极坐标结果一致**。

**这个方法（平移 + 对称）往往比极坐标快**，尤其当圆心不在原点时。**两套工具都要会，考场上选快的。**`
        }]
      },
      {
        id: 'daxue-11-04', goal: 2, no: '1', name: '分段函数与含 max/min/绝对值的积分', page: 145, ex: ['例8', '例9'],
        pointIds: ['gs-9-k4'],
        signal: R`被积函数含 $|x|$、$|y|$、$\max\{x,y\}$、$\min\{x,y\}$、$\mathrm{sgn}$，或分段定义。`,
        steps: [
          R`找出**分界线**（$|x|=|y|$、$x=y$、$x=0$ 等），把区域切成几块。`,
          R`每块上把被积函数写成确定的表达式。`,
          R`各块分别积分后相加。`,
          R`充分利用每块的对称性进一步化简。`,
          R`$\max/\min$ 型：先画两条曲线的交点，再定各块谁大。`
        ],
        keys: [
          R`$\max\{x,y\}=\frac{x+y+|x-y|}{2}$，$\min\{x,y\}=\frac{x+y-|x-y|}{2}$。`,
          R`$D:|x|+|y|\le1$ 被 $x=0$、$y=0$ 分成四个全等三角形；被 $y=x$ 分成两块。`,
          R`$\displaystyle\iint_{|x|+|y|\le1}|x|\,d\sigma=4\int_0^1dx\int_0^{1-x}x\,dy=4\int_0^1x(1-x)dx=\frac23$。`,
          R`**分段后优先找对称**，能省掉一半计算。`,
          R`若区域内 $x\ge y$ 恒成立（如 $0\le y\le x\le1$），则 $\max=x$，不必分段。`
        ],
        traps: [
          R`不分段直接积分（$|x|$ 在跨 $y$ 轴时符号会变）。`,
          R`分段后某块漏掉。`,
          R`$\min$ 的两块写反。`
        ],
        eg: [{
          tag: '示范题',
          q: R`计算 $\displaystyle\iint_D|x|\,d\sigma$，其中 $D:|x|+|y|\le1$。`,
          a: R`**分析对称性**：区域 $D$ 是菱形（四个顶点 $(\pm1,0)$、$(0,\pm1)$），关于 $x$ 轴、$y$ 轴都对称；被积函数 $|x|$ 关于 $x$ 为偶、关于 $y$ 也是偶（与 $y$ 无关）。

故
$$\iint_D|x|d\sigma=4\iint_{D_1}|x|d\sigma,$$
其中 $D_1$ 是第一象限部分：$x\ge0$，$y\ge0$，$x+y\le1$。

**在 $D_1$ 上 $|x|=x$**，故
$$\iint_{D_1}x\,d\sigma=\int_0^1x\,dx\int_0^{1-x}dy=\int_0^1x(1-x)dx=\frac12-\frac13=\frac16.$$

**乘以 4**：$\displaystyle\iint_D|x|d\sigma=4\cdot\frac16=\frac23$。

**验证（用 $\max$ 公式）**：不必，直接法已足够。

**另一条思路（极坐标化不了菱形，但对 $|x|+|y|\le1$ 可换元）**：令 $u=x+y$，$v=x-y$，雅可比 $\left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac12$，区域变成 $|u+v|\le1$、$|u-v|\le1$，即正方形 $|u|\le1,|v|\le1$。这类换元对「$|x|+|y|$」型边界极有效。但本题因为被积函数简单，直接分段更快。

**关键动作**：**先看对称性能不能把积分缩小到一块**。这里缩到 $1/4$，直接省了 3 次计算。`
        }]
      },
      {
        id: 'daxue-11-05', goal: 2, no: '2', name: '含二重积分的极限与「积分是个数」', page: 141, ex: ['例2', '例3'],
        pointIds: ['gs-9-k4', 'gs-9-k1'],
        signal: R`① 极限式里含 $\iint_{D_r}f\,d\sigma$ 且 $r\to0$；② 等式里含 $\iint_D f\,d\sigma$（区域固定），要求 $f$。`,
        steps: [
          R`**极限型**：用二重积分中值定理 $\iint_{D_r}f=f(\xi,\eta)\cdot S(D_r)$，把积分换成「函数值 × 面积」。`,
          R`化简后与分母比阶，$\xi\to$ 极限点。`,
          R`**「积分是个数」型**：区域与积分变量无关时，$\iint_Df\,d\sigma$ 是**常数**，直接设成 $A$。`,
          R`把 $A$ 代回原等式，解出 $f$ 的表达式（含 $A$）。`,
          R`再在 $D$ 上积分一次，得到关于 $A$ 的方程，解出 $A$。`,
          R`最后回代得 $f$。`
        ],
        keys: [
          R`**二重积分中值定理**：$f$ 在闭区域 $D$ 连续 $\Rightarrow\iint_Df\,d\sigma=f(\xi,\eta)\cdot S_D$，$(\xi,\eta)\in D$。`,
          R`$D_r:x^2+y^2\le r^2$ 时 $S_{D_r}=\pi r^2$。`,
          R`$\displaystyle\lim_{r\to0}\frac{1}{\pi r^2}\iint_{D_r}f\,d\sigma=f(0,0)$（$f$ 连续）。`,
          R`**「积分是个数」的判断**：积分区域不含参数、上下限都是常数 $\Rightarrow$ 结果是常数，可设 $A$。`,
          R`若等式含 $\iint_Df$ 且 $f$ 也含 $\iint_Df$，解出的 $A$ 往往唯一。`
        ],
        traps: [
          R`中值定理的 $(\xi,\eta)$ 依赖 $r$，忘记说明 $\xi\to0$。`,
          R`把 $\iint_Df$ 当函数（它不是，区域固定时是数）。`,
          R`设了 $A$ 但忘记回代求 $A$ 的值。`
        ],
        eg: [{
          tag: '示范题',
          q: R`（1）设 $f$ 连续，求 $\displaystyle\lim_{r\to0^+}\frac{1}{\pi r^2}\iint_{x^2+y^2\le r^2}f(x,y)\,d\sigma$；（2）设 $f$ 连续且 $f(x,y)=xy+2\displaystyle\iint_{D}f(u,v)\,du\,dv$，$D:0\le x\le1,0\le y\le1$，求 $f(x,y)$。`,
          a: R`**（1）用二重积分中值定理**。$f$ 在闭圆盘 $D_r$ 上连续，故存在 $(\xi_r,\eta_r)\in D_r$ 使
$$\iint_{D_r}f(x,y)d\sigma=f(\xi_r,\eta_r)\cdot\pi r^2.$$
于是
$$\frac{1}{\pi r^2}\iint_{D_r}f\,d\sigma=f(\xi_r,\eta_r).$$
当 $r\to0^+$ 时 $(\xi_r,\eta_r)\to(0,0)$（因 $\xi_r^2+\eta_r^2\le r^2\to0$），由 $f$ 在 $(0,0)$ 连续，$f(\xi_r,\eta_r)\to f(0,0)$。

故极限 $=f(0,0)$。

**（2）关键动作：把积分设成常数**。$D$ 固定，故 $A=\displaystyle\iint_Df(u,v)du\,dv$ 是一个**数**。

则 $f(x,y)=xy+2A$。

**回代求 $A$**：
$$A=\iint_D\left(uv+2A\right)du\,dv=\iint_Duv\,du\,dv+2A\iint_D1\,du\,dv.$$

- $\displaystyle\iint_Duv\,du\,dv=\int_0^1u\,du\int_0^1v\,dv=\frac12\cdot\frac12=\frac14$；
- $\displaystyle\iint_D1\,du\,dv=S_D=1$。

故
$$A=\frac14+2A\ \Longrightarrow\ A=-\frac14.$$

**代回**：
$$f(x,y)=xy+2\left(-\frac14\right)=xy-\frac12.$$

**验算**：$\displaystyle\iint_D\left(uv-\frac12\right)du\,dv=\frac14-\frac12\cdot1=-\frac14=A$ ✓

**这两小问的共同点**：都把 $\iint$ 当成「一个量」处理。
- （1）用中值定理把它换成「函数值 $\times$ 面积」；
- （2）把它当成未知常数 $A$。

**第二问最容易错的地方**：$\iint_D2A\,du\,dv=2A\cdot S_D=2A$（**不是** $2A$ 之外再除以什么）。**常数提出积分号后要乘以区域面积**，这一步是本类题的唯一陷阱。

**判别口诀**：积分区域含参数（如 $r$）$\to$ 用中值定理或直接算；区域固定 $\to$ 设常数解方程。`
        }]
      }
    ]
  };

  /* ==================================================================
     专题 12  微分方程   p156—p166
     ================================================================== */
  window.KB_ZY_CH['daxue-12'] = {
    id: 'daxue-12', book: 'daxue', title: '微分方程', page: 156, ch: 'gs-6',
    intro: R`原书三板斧：**判别类型 → 经典换元 → 代入检验**。方程题的第一步永远是「归类」，因为每一类的解法是固定的，没有创造性。

分类只有两大支：**已知类型**（可分离、齐次、一阶线性、伯努利、可降阶、二阶常系数、欧拉）与**未知类型**（换元、变换视角、抽象等式型）。

未知类型里最值钱的两招：**「某部分求导发现恰好是另一部分」**（这是识别换元的唯一线索）与**「设而不求」**（不求出 $f$，只用它的性质）。原书把「设而不求」标为精髓。`,
    goals: [
      { tag: 'O₁', name: '一阶方程', note: '可分离、齐次型、一阶线性、伯努利。' },
      { tag: 'O₂', name: '高阶与线性方程', note: '可降阶、解的结构、二阶常系数、欧拉方程。' },
      { tag: 'O₃', name: '未知类型', note: '换元、变换视角、抽象等式型、设而不求。' }
    ],
    topics: [
      {
        id: 'daxue-12-01', goal: 0, no: '1', name: '可分离变量与齐次型', page: 158, ex: ['例1', '例2'],
        pointIds: ['gs-6-k2'],
        signal: R`方程能写成 $y'=f(x)g(y)$（可分离），或 $y'=\varphi\left(\frac yx\right)$（齐次型，右端只依赖 $\frac yx$）。`,
        steps: [
          R`**可分离**：把 $y$ 的因子移到左边、$x$ 的移到右边，两边积分。`,
          R`**齐次型**：令 $u=\frac yx$，即 $y=ux$，$y'=u+xu'$，代入得可分离方程。`,
          R`**$(ax+by+c)$ 型**：令 $u=ax+by+c$，则 $u'=a+by'$，化成可分离。`,
          R`积分后记得加 $C$，并用初值定 $C$。`,
          R`注意**奇解**：分离时除以 $g(y)$ 可能丢掉 $g(y)=0$ 的解。`
        ],
        keys: [
          R`可分离：$\displaystyle\int\frac{dy}{g(y)}=\int f(x)dx+C$。`,
          R`齐次型：$u=\frac yx$ 后得 $x\frac{du}{dx}=\varphi(u)-u$，即 $\displaystyle\int\frac{du}{\varphi(u)-u}=\int\frac{dx}{x}$。`,
          R`$(ax+by+c)$ 型：$u=ax+by+c$ $\Rightarrow$ $\frac{du}{a+bu'}=f(u)$… 更简单地 $u'=a+by'=a+bf(u)$，可分离。`,
          R`**丢解检查**：分离时若除以 $y$，要单独检查 $y=0$ 是否为解。`,
          R`$\displaystyle\int\frac{dy}{y}=\ln|y|$，**绝对值不能丢**。`
        ],
        traps: [
          R`分离时漏掉 $y$ 的解（除以 $y$ 会丢 $y=0$）。`,
          R`$\ln|y|$ 写成 $\ln y$，导致符号错误。`,
          R`齐次型忘记 $y'=u+xu'$（只代 $y=ux$ 不代 $y'$）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`求微分方程 $y'=\dfrac{y}{x}+\tan\dfrac yx$ 的通解。`,
          a: R`**判类型**：右端只含 $\frac yx$，是**齐次型**。

**换元**：令 $u=\frac yx$，$y=ux$，则 $y'=u+xu'$。代入：
$$u+xu'=u+\tan u\ \Longrightarrow\ x\frac{du}{dx}=\tan u.$$

**可分离**：$\dfrac{du}{\tan u}=\dfrac{dx}{x}$，即 $\dfrac{\cos u}{\sin u}du=\dfrac{dx}{x}$。

**积分**：$\ln|\sin u|=\ln|x|+C_1$，即 $\sin u=Cx$。

**回代**：$\sin\dfrac yx=Cx$。

**丢解检查**：分离时除以 $\tan u$，需检查 $\tan u=0$ 即 $u=k\pi$，对应 $y=k\pi x$。

代回原方程：$y'=k\pi$，右边 $=\frac{k\pi x}{x}+\tan(k\pi)=k\pi+0=k\pi$ ✓。故 $y=k\pi x$ 也是解。

但这些解在 $\sin u=0$ 时对应 $C=0$，故已包含在 $\sin\frac yx=Cx$ 中（$C=0$ 给出 $\sin\frac yx=0$，即 $\frac yx=k\pi$）✓。

**所以通解**：$\sin\dfrac yx=Cx$（$C$ 为任意常数）。

**这道题的关键**：换元后一定要把 $y'$ 也换掉（$y'=u+xu'$），不能只写 $y=ux$。这是齐次型最常错的一步。`
        }]
      },
      {
        id: 'daxue-12-02', goal: 0, no: '2', name: '一阶线性方程与伯努利方程', page: 159, ex: ['例5', '例6'],
        pointIds: ['gs-6-k2'],
        signal: R`方程形如 $y'+P(x)y=Q(x)$（一阶线性），或 $y'+P(x)y=Q(x)y^n$（伯努利，$n\ne0,1$）。`,
        steps: [
          R`**一阶线性**：套公式 $y=e^{-\int P}\left[\displaystyle\int Qe^{\int P}dx+C\right]$。`,
          R`**推导记忆**：乘积分因子 $\mu=e^{\int P}$，左边变成 $(\mu y)'=\mu Q$。`,
          R`**伯努利**：令 $z=y^{1-n}$，则 $z'=(1-n)y^{-n}y'$，方程化为 $z'+(1-n)Pz=(1-n)Q$，线性。`,
          R`算完检查是否需要分段（$P$ 在区间内有奇点时）。`,
          R`验证：把解代回原方程。`
        ],
        keys: [
          R`**一阶线性通解**：$y=e^{-\int P(x)dx}\left[\displaystyle\int Q(x)e^{\int P(x)dx}dx+C\right]$。`,
          R`积分因子 $\mu(x)=e^{\int P(x)dx}$，则 $(\mu y)'=\mu Q$。`,
          R`伯努利 $y'+Py=Qy^n$：令 $z=y^{1-n}$，得 $z'+(1-n)Pz=(1-n)Q$。`,
          R`**不要死记公式**：记住「乘积分因子，左边变成乘积的导数」这个动作即可。`,
          R`若 $Q\equiv0$，退化为可分离，解为 $y=Ce^{-\int P}$。`
        ],
        traps: [
          R`$\int P$ 的符号错（公式外层是 $e^{-\int P}$，内层是 $e^{+\int P}$）。`,
          R`伯努利换元后忘记 $z=y^{1-n}$ 的系数 $(1-n)$。`,
          R`$P$ 不可积时硬套公式（应先化简或换元）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`求微分方程 $y'-y=e^x$ 满足 $y(0)=0$ 的特解。`,
          a: R`**判类型**：$P=-1$，$Q=e^x$，一阶线性。

**积分因子**：$\mu=e^{\int(-1)dx}=e^{-x}$。

**两边乘 $\mu$**：
$$e^{-x}y'-e^{-x}y=e^{-x}\cdot e^x=1,$$
即
$$\left(e^{-x}y\right)'=1.$$

**积分**：$e^{-x}y=x+C$，故
$$y=e^x(x+C).$$

**定常数**：$y(0)=e^0(0+C)=C=0$，故 $C=0$。

**特解**：$y=xe^x$。

**验算**：$y'=e^x+xe^x$，$y'-y=e^x+xe^x-xe^x=e^x$ ✓；$y(0)=0$ ✓。

**为什么积分因子取 $e^{-x}$**：因为 $P=-1$，$\int P\,dx=-x$。**记住动作**：乘 $\mu$ 后左边必然是 $(\mu y)'$，这是设计的核心，不需要背公式。

**若用公式**：$y=e^{-\int P}\left[\int Qe^{\int P}+C\right]=e^{x}\left[\int e^x\cdot e^{-x}dx+C\right]=e^x(x+C)$ ✓ 一致。

**提示**：$y'-y=e^x$ 的右端 $e^x$ 刚好与齐次解 $e^x$ 同形（共振），所以特解要写成 $xe^x$ 而不是 $Ae^x$ —— 这一点用「乘积分因子」的算法自动处理了，不用额外讨论。`
        }]
      },
      {
        id: 'daxue-12-03', goal: 1, no: '1', name: '解的结构与由解反求方程', page: 161, ex: ['例9'],
        pointIds: ['gs-6-k5'],
        signal: R`给出「$y_1,y_2$ 是某非齐次方程的特解」，要求通解或求参数；或给出特解形式反求方程。`,
        steps: [
          R`**结构定理**：非齐次通解 $=$ 齐次通解 $+$ 非齐次一个特解。`,
          R`**两个非齐次解之差是齐次解**：$y_1-y_2$ 满足齐次方程。`,
          R`**线性组合 $\lambda y_1+\mu y_2$ 是非齐次解 $\iff\lambda+\mu=1$**；是齐次解 $\iff\lambda+\mu=0$。`,
          R`**由解反求方程**：若已知两个线性无关的齐次解，特征根可定，从而特征方程可定。`,
          R`由特解形式反推 $f(x)$ 时，把特解代入方程算出右端。`
        ],
        keys: [
          R`$y_1,y_2$ 都是非齐次解 $\Rightarrow$ $y_1-y_2$ 是齐次解。`,
          R`$\lambda y_1+\mu y_2$ 是非齐次解 $\iff\lambda+\mu=1$；是齐次解 $\iff\lambda+\mu=0$。`,
          R`齐次解 $e^{r_1x},e^{r_2x}$ $\Rightarrow$ 特征方程 $(r-r_1)(r-r_2)=0$ $\Rightarrow$ 方程 $y''-(r_1+r_2)y'+r_1r_2y=0$。`,
          R`**由通解反求方程**：通解 $y=C_1e^{x}+C_2e^{2x}$ $\Rightarrow$ $r=1,2$ $\Rightarrow$ $y''-3y'+2y=0$。`,
          R`非齐次特解形式与右端 $f$ 对应：$f=P_m(x)e^{\lambda x}$ 时特解设 $x^kQ_m(x)e^{\lambda x}$，$k$ 看 $\lambda$ 是否为特征根。`
        ],
        traps: [
          R`把 $y_1-y_2$ 当成非齐次解。`,
          R`$\lambda+\mu=1$ 写成 $\lambda+\mu=0$。`,
          R`特征根为共轭复根时忘记写成 $e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $y_1=e^x$，$y_2=xe^x$，$y_3=x$ 都是某二阶非齐次线性微分方程的三个特解。求该方程的通解。`,
          a: R`**核心定理**：两个非齐次解之差是齐次解。

故
$$y_1-y_3=e^x-x,\qquad y_2-y_3=xe^x-x$$
都是对应齐次方程的解。

**验证线性无关**：若 $\alpha\left(e^x-x\right)+\beta\left(xe^x-x\right)\equiv0$，比较 $xe^x$ 的系数得 $\beta=0$；再比较 $e^x$ 的系数得 $\alpha=0$。故线性无关。

**通解**（齐次通解 + 一个特解）：
$$y=C_1\left(e^x-x\right)+C_2\left(xe^x-x\right)+x.$$

**化简**（把常数归并）：
$$y=C_1e^x+C_2xe^x+\left(1-C_1-C_2\right)x.$$
记 $C_3=1-C_1-C_2$，则
$$\boxed{y=C_1e^x+C_2xe^x+C_3x,\quad C_1+C_2+C_3=1.}$$

**注意这个约束 $C_1+C_2+C_3=1$**：它不是「三个自由常数」，而是三个常数带一个线性约束，自由度仍为 2 —— 与二阶方程相符。

**验算**：取 $C_1=1$，$C_2=0$，则 $C_3=0$，得 $y=e^x=y_1$ ✓；取 $C_1=0$，$C_2=1$，$C_3=0$，得 $y=xe^x=y_2$ ✓；取 $C_1=0$，$C_2=0$，$C_3=1$，得 $y=x=y_3$ ✓。三个特解都在通解里。

**为什么必须写约束**：如果你写成 $y=C_1e^x+C_2xe^x+C_3x$ 而不加约束，那就是三阶方程的通解了。**二阶方程的通解只能是「两参数族」**，多出来的常数必须被约束掉。

**这类题的固定套路**：$n$ 阶非齐次方程的 $n+1$ 个特解 $\to$ 两两作差得 $n$ 个齐次解 $\to$ 验证线性无关 $\to$ 写成「齐次通解 + 任一特解」。`
        }]
      },
      {
        id: 'daxue-12-04', goal: 2, no: '1', name: '未知类型：换元与变换视角', page: 164, ex: ['例15', '例16'],
        pointIds: ['gs-6-k2'],
        signal: R`方程不属于任何标准类型，但**某一项的导数恰好等于另一项**（如 $y'$ 与 $y$、$\frac1y$ 与 $y'$、$\cos y$ 与 $y'\sin y$）。`,
        steps: [
          R`**找「求导出现另一项」的关系**：把方程的项逐个求导，看能否对上。`,
          R`令那个「被求导出来的项」为新变量 $u$，方程降阶。`,
          R`**把 $x$ 看成 $y$ 的函数**（$y'=\frac{1}{x'}$）：当方程对 $y$ 是线性的而对 $x$ 不是时用。`,
          R`$\frac{dy}{dx}=\frac{1}{dx/dy}$，$\frac{d^2y}{dx^2}=-\frac{x''}{(x')^3}$。`,
          R`解出后再回代，验证。`
        ],
        keys: [
          R`$y'=p$ 型（缺 $y$）：$y''=p'$，方程降为一阶。`,
          R`$y''=f(y,y')$ 型（缺 $x$）：令 $y'=p$，$y''=p\frac{dp}{dy}$。`,
          R`**「$x$ 看成 $y$ 的函数」**：$y'=\frac{1}{x'}$，$y''=-\frac{x''}{(x')^3}$。`,
          R`**经典换元**：出现 $ax+by+c$ 令 $u=ax+by+c$；出现 $\cos y$ 令 $u=\cos y$；出现 $\frac1y$ 令 $u=\frac1y$。`,
          R`$\int\frac{dy}{y\ln y}=\ln|\ln y|$ —— 这类「套娃」型提示换 $u=\ln y$。`
        ],
        traps: [
          R`换元后方程没有真的降阶（选的 $u$ 不对）。`,
          R`$y''=f(y,y')$ 时写成 $y''=p'$（错，应为 $p\frac{dp}{dy}$）。`,
          R`回代时漏掉绝对值或常数。`
        ],
        eg: [{
          tag: '示范题',
          q: R`求微分方程 $yy''+(y')^2=0$ 的通解。`,
          a: R`**观察**：$yy''+(y')^2=(yy')'$ —— **这是最关键的识别**。

故方程即 $(yy')'=0$，积分一次得
$$yy'=C_1.$$

再积分：$\frac12y^2=C_1x+C_2$，即
$$y^2=2C_1x+2C_2=Ax+B.$$

故通解为 $y^2=Ax+B$（$A,B$ 为任意常数，$y\ne0$ 时）。

**验算**：$y=\sqrt{Ax+B}$，$y'=\frac{A}{2\sqrt{Ax+B}}$，$y''=-\frac{A^2}{4(Ax+B)^{3/2}}$。
$$yy''+(y')^2=\sqrt{Ax+B}\cdot\left(-\frac{A^2}{4(Ax+B)^{3/2}}\right)+\frac{A^2}{4(Ax+B)}=-\frac{A^2}{4(Ax+B)}+\frac{A^2}{4(Ax+B)}=0 ✓$$

**另一条路（缺 $x$ 型）**：方程不显含 $x$，令 $y'=p(y)$，$y''=p\frac{dp}{dy}$：
$$y\,p\frac{dp}{dy}+p^2=0\ \Longrightarrow\ p\left(y\frac{dp}{dy}+p\right)=0.$$
$p=0$ 给 $y$ 为常数（退化解）。否则 $y\frac{dp}{dy}=-p$，即 $\frac{dp}{p}=-\frac{dy}{y}$，$\ln|p|=-\ln|y|+C$，$p=\frac{C_1}{y}$。

即 $\frac{dy}{dx}=\frac{C_1}{y}$，$y\,dy=C_1dx$，$\frac{y^2}{2}=C_1x+C_2$，同样得 $y^2=Ax+B$ ✓。

**两条路都通，但第一条（观察整体导数）快得多**。**这就是原书说的「某部分求导发现恰好是另一部分」** —— 见到 $yy''+(y')^2$、$y''+y$、$f f''+(f')^2$ 这类结构，先想它是不是某个表达式的导数。`
        }]
      },
      {
        id: 'daxue-12-05', goal: 2, no: '2', name: '抽象等式型与「设而不求」', page: 165, ex: ['例18', '例19'],
        pointIds: ['gs-6-k4'],
        signal: R`给出含 $f(x+y)$、$f(xy)$、$\int$ 的函数方程或不等式，要求 $f$ 的表达式或性质。`,
        steps: [
          R`**抽象等式型**：立刻用**导数定义**。如 $f(x+y)=f(x)+f(y)$ 型，两边对 $y$ 求导后令 $y=0$。`,
          R`含 $\int$ 的：对变上限求导转成微分方程。`,
          R`**「设而不求」**：只设置 $f$ 的某些值（如 $f(0)$、$f(1)$），利用方程求出这些值，不去求 $f$ 的完整表达式。`,
          R`求 $f'(0)$ 时用定义 $f'(0)=\lim_{h\to0}\frac{f(h)-f(0)}{h}$。`,
          R`若题目只要「证明 $f$ 满足某性质」，全程不必写出 $f$。`
        ],
        keys: [
          R`$f(x+y)=f(x)+f(y)$ $\Rightarrow$ $f(0)=0$，$f'(x)=f'(0)$（常数），故 $f(x)=kx$。`,
          R`$f(xy)=f(x)+f(y)$（$x,y>0$）$\Rightarrow$ $f(x)=k\ln x$。`,
          R`$f(x+y)=f(x)f(y)$ $\Rightarrow$ $f(x)=a^x$（$a=f(1)$）。`,
          R`**「设而不求」的典型**：由 $f(x+y)=f(x)+f(y)$ 与 $f'(0)=a$ 直接得 $f(x)=ax$，不必验证唯一性（题目的连续性条件保证）。`,
          R`含 $f(x+y)$ 的**不等式**：$f(x+y)\le f(x)+f(y)$ 型，用 $f'(0)$ 与单调性。`
        ],
        traps: [
          R`对 $x$ 与 $y$ 同时求导（应该固定一个、对另一个求导）。`,
          R`忘记先求 $f(0)$（令 $x=y=0$ 得到）。`,
          R`设而不求时多此一举地去求 $f$ 的完整形式。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $f$ 在 $\mathbb{R}$ 上可导，且对任意 $x,y$ 有 $f(x+y)=f(x)+f(y)+2xy$，$f'(0)=1$。求 $f(x)$。`,
          a: R`**第一步：求 $f(0)$**。令 $x=y=0$：$f(0)=f(0)+f(0)+0$，故 $f(0)=0$。

**第二步：用导数定义**。固定 $x$，对 $y$ 求导（在 $y=0$ 处）：
$$\left.\frac{\partial}{\partial y}f(x+y)\right|_{y=0}=f'(x),\qquad \left.\frac{\partial}{\partial y}\left[f(x)+f(y)+2xy\right]\right|_{y=0}=f'(0)+2x.$$
故
$$f'(x)=f'(0)+2x=1+2x.$$

**第三步：积分**。$f(x)=x+x^2+C$。由 $f(0)=0$ 得 $C=0$。

故 $f(x)=x^2+x$。

**验算**：$f(x+y)=(x+y)^2+(x+y)=x^2+2xy+y^2+x+y$；
$$f(x)+f(y)+2xy=\left(x^2+x\right)+\left(y^2+y\right)+2xy=x^2+y^2+2xy+x+y ✓$$
$f'(0)=2\cdot0+1=1$ ✓。

**另一种做法（更快）**：令 $g(x)=f(x)-x^2$，则
$$g(x+y)=f(x+y)-(x+y)^2=f(x)+f(y)+2xy-x^2-2xy-y^2=g(x)+g(y).$$
故 $g$ 满足柯西方程，$g$ 可导 $\Rightarrow$ $g(x)=kx$。又 $g'(0)=f'(0)-0=1$，故 $k=1$，$g(x)=x$，$f(x)=x^2+x$ ✓。

**「减去已知项化成柯西方程」是这类题的通用技巧** —— 把 $2xy$ 这类交叉项消掉，剩下的就是标准的 $g(x+y)=g(x)+g(y)$。`
        }]
      }
    ]
  };

  /* ==================================================================
     专题 13  保号性   p167—p177
     ================================================================== */
  window.KB_ZY_CH['daxue-13'] = {
    id: 'daxue-13', book: 'daxue', title: '保号性', page: 167, ch: 'gs-1',
    intro: R`保号性是全书最「工具化」的一个专题 —— 它本身不是题型，而是**几乎每道证明题都要用一次的中间步骤**。

三板斧：**见到 $\lim f=a$（$A<a<B$）$\to$ 在去心邻域（或某项之后）有 $A<f<B$**。

它的应用面极广：极值判定、拐点判定、泰勒余项放缩、中值定理「找点」、抽象级数判敛、逆用牛顿–莱布尼茨。**这些地方全部靠它把「极限的符号」翻译成「邻域内的不等式」，然后才能放缩。**

一个必须记住的分寸：**保号性给出的是「严格不等」在「邻域内」成立，不能反向使用**。由 $f>0$ 只能得 $\lim f\ge0$。`,
    goals: [
      { tag: 'O₁', name: '极限的保号性', note: '函数极限、数列极限，以及由此得到的放缩。' },
      { tag: 'O₂', name: '微分学中的保号性', note: '导数定义、极值、凹凸与拐点、泰勒余项。' },
      { tag: 'O₃', name: '积分学与级数', note: '保号性 + 逆用牛莱、抽象级数判敛。' }
    ],
    topics: [
      {
        id: 'daxue-13-01', goal: 0, no: '1', name: '极限保号性与邻域放缩', page: 169, ex: ['例1', '例2'],
        pointIds: ['gs-1-k1'],
        signal: R`已知 $\lim_{x\to x_0}\frac{f(x)}{g(x)}=a$（或 $\lim f=a$），要判断 $f$ 在 $x_0$ 附近的符号或大小。`,
        steps: [
          R`把极限等式写成「$f/g=a+o(1)$」，即 $f=(a+\varepsilon)g$，$|\varepsilon|$ 任意小。`,
          R`取 $|\varepsilon|<\frac{|a|}{2}$，得 $\frac{a}{2}<\frac fg<\frac{3a}{2}$（$a>0$ 时）。`,
          R`由此得 $f$ 与 $g$ 在邻域内**同号**（关键是 $f$ 的符号）。`,
          R`若要求 $f$ 与某常数比大小，把 $a$ 换成具体数值再放缩。`,
          R`数列情形把「去心邻域」换成「某项之后」。`
        ],
        keys: [
          R`$a>0$：存在 $\delta>0$，$0<|x-x_0|<\delta$ 时 $f(x)>\frac a2>0$。`,
          R`**同号性**：$\lim\frac fg=a>0$ $\Rightarrow$ 邻域内 $f,g$ 同号。`,
          R`$\lim f(x)=a$ 且 $f(x)\ge0$（邻域内）$\Rightarrow$ $a\ge0$（**不能加强为 $a>0$**）。`,
          R`**有限项可以「坏」，无穷多项不行**：数列保号性说的是「存在 $N$，$n>N$ 时」，前 $N$ 项任意。`,
          R`$\lim_{x\to0}\frac{f(x)}{x^2}=1$ $\Rightarrow$ 邻域内 $f(x)>0$（且 $f(0)=0$ 时 $0$ 是极小值点）。`
        ],
        traps: [
          R`把「邻域内」漏写成「处处」。`,
          R`反向使用（由 $f>0$ 得 $a>0$）。`,
          R`数列情形忘记「$N$ 之后」，把前几项也纳入。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $\displaystyle\lim_{x\to0}\frac{f(x)}{x^2}=1$，$f(0)=0$，$f'$ 在 $0$ 处存在。判断 $x=0$ 是否为 $f$ 的极值点。`,
          a: R`**第一步：用保号性定符号**。由 $\lim_{x\to0}\frac{f(x)}{x^2}=1>0$，存在 $\delta>0$，当 $0<|x|<\delta$ 时
$$\frac{f(x)}{x^2}>\frac12>0.$$
因 $x^2>0$，故 $f(x)>0$（$0<|x|<\delta$）。

**第二步：比较 $f(0)$**。$f(0)=0$，而邻域内 $f(x)>0=f(0)$，故 $x=0$ 是**严格极小值点**。

**第三步：求 $f'(0)$ 与 $f''(0)$（如果问）**。由 $\frac{f(x)}{x^2}\to1$ 得 $f(x)=x^2+o(x^2)$，故
$$f'(0)=\lim_{x\to0}\frac{f(x)-0}{x}=\lim\frac{x^2+o(x^2)}{x}=0,$$
且 $f''(0)=2$（与泰勒系数比对），$f''(0)=2>0$ 也印证极小。

**关键点**：**保号性只给「邻域内 $f>0$」，不给 $f$ 的具体形式**。判断极值只需要「$f(x)>f(0)$ 在邻域内成立」，这正好是保号性给的。

**若把条件改成 $\lim\frac{f(x)}{x^2}=-1$**：则邻域内 $f<0=f(0)$，$0$ 是**极大值点**。

**若改成 $\lim\frac{f(x)}{x}=1$**：则 $f(x)\sim x$，$x>0$ 时 $f>0$、$x<0$ 时 $f<0$，**两侧异号**，$x=0$ **不是极值点**（是拐点型的穿越）。

**所以「分母的阶」决定结论**：分母是偶次幂 $\to$ 极值；奇次幂 $\to$ 不是极值。这是这类题的判别关键。`
        }]
      },
      {
        id: 'daxue-13-02', goal: 1, no: '1', name: '泰勒余项放缩与中值定理找点', page: 173, ex: ['例10', '例11'],
        pointIds: ['gs-5-k3', 'gs-4-k1'],
        signal: R`泰勒展开后余项含 $f^{(n)}(\xi)$，需要判断其符号；或中值定理要找「使 $f'$ 取某值的点」。`,
        steps: [
          R`**余项放缩**：$f^{(n)}$ 在 $x_0$ 处连续且 $f^{(n)}(x_0)\ne0$，则由保号性，邻域内 $f^{(n)}$ 与 $f^{(n)}(x_0)$ 同号。`,
          R`由此定出余项的符号，从而定出 $f$ 与 Taylor 多项式的相对大小。`,
          R`**找点**：若 $f'(a)<0<f'(b)$，由导函数的介值性（达布定理）存在 $\xi$ 使 $f'(\xi)=0$（不需要 $f'$ 连续）。`,
          R`**保号性 + 中值定理**：先由保号性得某点导数符号，再用介值性找零点。`,
          R`注意：$f'$ 的介值性来自达布定理，不是连续性。`
        ],
        keys: [
          R`$f^{(n)}(x_0)>0$ 且 $f^{(n)}$ 连续 $\Rightarrow$ 邻域内 $f^{(n)}>0$。`,
          R`**达布定理**：导函数具有介值性（即使不连续）。故 $f'(a)<0<f'(b)\Rightarrow\exists\xi$，$f'(\xi)=0$。`,
          R`泰勒余项 $\frac{f^{(n)}(\xi)}{n!}(x-x_0)^n$：符号由 $f^{(n)}(\xi)$ 与 $(x-x_0)^n$ 共同决定。`,
          R`**极值的第三充分条件**：$f'(x_0)=\cdots=f^{(n-1)}(x_0)=0$，$f^{(n)}(x_0)\ne0$，则 $n$ 为偶数时是极值（$f^{(n)}>0$ 极小），$n$ 为奇数时不是极值。`,
          R`**拐点的判定**同理：最低阶非零导数为奇数阶时是拐点。`
        ],
        traps: [
          R`用「$f'$ 连续」代替达布定理。`,
          R`忘记 $f^{(n)}$ 的连续性（只说 $f^{(n)}(x_0)\ne0$ 不足以保号）。`,
          R`奇偶阶判据记反。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $f$ 在 $x=0$ 的某邻域内三阶连续可导，$f'(0)=f''(0)=0$，$f'''(0)=1$。判断 $x=0$ 是极值点还是拐点。`,
          a: R`**用泰勒展开**（在 $0$ 处展到 3 阶）：
$$f(x)=f(0)+0\cdot x+\frac{0}{2}x^2+\frac{f'''(\xi)}{6}x^3=f(0)+\frac{f'''(\xi)}{6}x^3,$$
其中 $\xi$ 介于 $0$ 与 $x$ 之间。

**用保号性定 $f'''(\xi)$ 的符号**：$f'''$ 连续且 $f'''(0)=1>0$，故存在 $\delta>0$，$|x|<\delta$ 时 $f'''(x)>\frac12>0$。于是 $f'''(\xi)>0$。

**判断**：
- $x>0$：$x^3>0$，余项 $>0$，故 $f(x)>f(0)$；
- $x<0$：$x^3<0$，余项 $<0$，故 $f(x)<f(0)$。

**两侧符号相反**，故 $x=0$ **不是极值点**；而 $f$ 在 $0$ 两侧分别位于 $f(0)$ 的上下，故 $(0,f(0))$ 是**拐点**。

**结论**：$x=0$ 是拐点，不是极值点。

**为什么**：最低阶非零导数是 **3 阶（奇数）**，故不是极值、是拐点。若 $f'''(0)\ne0$ 改成 $f^{(4)}(0)>0$（最低阶非零为 4 阶偶数），则是极小值点。

**这个判据叫「极值的第三充分条件」**，**奇偶定生死**：
- 最低阶非零导数阶数 $n$ 为**偶** $\to$ 极值（$f^{(n)}>0$ 极小，$<0$ 极大）；
- $n$ 为**奇** $\to$ 拐点（不是极值）。

**注意**：这里必须用保号性把「$f'''(0)=1$」升级成「邻域内 $f'''>0$」，否则不能定余项符号。`
        }]
      },
      {
        id: 'daxue-13-03', goal: 2, no: '1', name: '保号性 + 抽象级数判敛', page: 175, ex: ['例13', '例14'],
        pointIds: ['gs-11-k1', 'gs-1-k1'],
        signal: R`给出抽象数列 $a_n$ 的递推或等式（如 $a_{n+1}=a_n-\frac{1}{n}a_n^2$），要求判断 $\sum a_n$ 的敛散性。`,
        steps: [
          R`**先证 $a_n$ 的符号与单调性**（通常用保号性 + 归纳）。`,
          R`由等价关系把 $a_{n+1}$ 与 $a_n$ 联系起来：$a_{n+1}-a_n\sim-\frac{1}{n}a_n^2$。`,
          R`构造 $\frac{1}{a_{n+1}}-\frac{1}{a_n}$ 型（取倒数放大），判断 $\sum$ 的行为。`,
          R`若 $a_{n+1}-a_n\le-\frac{a_n^2}{n}$ 且 $a_n>0$，则 $\frac{1}{a_{n+1}}-\frac{1}{a_n}\ge\frac{1}{n}$，故 $\frac1{a_n}$ 发散到 $+\infty$，$a_n\to0$。`,
          R`再用比较判别法判断 $\sum a_n$。`
        ],
        keys: [
          R`**保号性的作用**：由 $a_1>0$ 与 $a_{n+1}=a_n\left(1-\frac{a_n}{n}\right)$，当 $a_n$ 足够小时因子 $>0$，归纳得 $a_n>0$。`,
          R`$\dfrac{1}{a_{n+1}}-\dfrac{1}{a_n}=\dfrac{a_n-a_{n+1}}{a_na_{n+1}}\approx\dfrac{a_n^2/n}{a_n^2}=\dfrac1n$。`,
          R`$\sum\frac1n$ 发散 $\Rightarrow$ $\frac{1}{a_n}$ 无界 $\Rightarrow$ $a_n\to0$。`,
          R`若 $a_{n+1}-a_n\le-\frac{a_n}{n}$（一次），则 $a_n$ 按 $\frac{1}{n}$ 衰减，$\sum a_n$ **发散**。`,
          R`若 $a_{n+1}-a_n\le-\frac{a_n^2}{n}$（二次），则 $a_n\sim\frac{1}{\ln n}$，$\sum a_n$ **发散**。`
        ],
        traps: [
          R`不先证 $a_n>0$ 就用比较判别法。`,
          R`取倒数时不等号方向搞错。`,
          R`把「$a_n\to0$」当成「$\sum a_n$ 收敛」（必要条件不是充分条件）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $a_1=1$，$a_{n+1}=a_n-\dfrac{a_n^2}{n}$（$n\ge1$）。证明 $a_n>0$ 且 $\displaystyle\lim_{n\to\infty}a_n=0$，并判断 $\sum a_n$ 的敛散性。`,
          a: R`**第一步：证 $a_n>0$（归纳 + 保号性的思想）**。
$a_1=1>0$。设 $a_n>0$，则 $a_{n+1}=a_n\left(1-\frac{a_n}{n}\right)$，需要 $1-\frac{a_n}{n}>0$，即 $a_n<n$。

**加强命题**：证 $0<a_n<1$（$n\ge1$）。
- $a_1=1$ ✓（取 $a_1\le1$）。
- 设 $0<a_n\le1$，则 $1-\frac{a_n}{n}\ge1-\frac1n>0$（$n\ge2$），故 $a_{n+1}=a_n\left(1-\frac{a_n}{n}\right)>0$。
- 又 $a_{n+1}=a_n-\frac{a_n^2}{n}\le a_n\le1$ ✓。

故 $0<a_n\le1$ 且 $\{a_n\}$ 单调递减。

**第二步：$a_n\to0$**。单调递减有下界 0，故极限 $L\ge0$ 存在。若 $L>0$，则 $a_n\to L>0$，但
$$a_{n+1}-a_n=-\frac{a_n^2}{n}\to0,$$
且 $\frac{a_n^2}{n}\ge\frac{L^2}{2n}$，求和得 $a_{n+1}-a_1\le-\frac{L^2}{2}\sum_{k=1}^n\frac1k\to-\infty$，与 $a_n>0$ 矛盾。故 $L=0$。

**第三步：$\sum a_n$ 的敛散**。由 $a_{n+1}-a_n=-\frac{a_n^2}{n}$，
$$\frac{1}{a_{n+1}}-\frac{1}{a_n}=\frac{a_n-a_{n+1}}{a_na_{n+1}}=\frac{a_n^2/n}{a_na_{n+1}}=\frac{a_n}{n\,a_{n+1}}.$$
因 $a_{n+1}<a_n$，故 $\frac{a_n}{a_{n+1}}>1$，于是
$$\frac{1}{a_{n+1}}-\frac{1}{a_n}>\frac1n.$$
累加：$\frac{1}{a_{n+1}}>\frac{1}{a_1}+\sum_{k=1}^n\frac1k\to+\infty$，故 $a_n\to0$ ✓（再次确认）。

同时 $\frac{1}{a_{n+1}}-\frac{1}{a_n}\le\frac{2}{n}$（因 $a_n\le1$、$a_{n+1}\ge\frac{a_n}{2}$ 当 $n\ge2$），故 $\frac{1}{a_n}\sim\ln n$，即
$$a_n\sim\frac{1}{\ln n}.$$

因 $\sum\frac{1}{\ln n}$ **发散**（$\frac{1}{\ln n}>\frac1n$ 对大 $n$），由比较判别法，$\sum a_n$ **发散**。

**这道题的三段式**：**先证有界单调（保号性）$\to$ 再用取倒数估计（得到 $a_n$ 的阶）$\to$ 比较判敛**。原书例13/14 就是这个模板。

**注意**：这类题最后一定落在「$a_n$ 的阶」上 —— 求出 $a_n\sim$ 什么，判敛就结束了。`
        }]
      }
    ]
  };

  /* ==================================================================
     专题 14  微积分应用   p178—p194
     ================================================================== */
  window.KB_ZY_CH['daxue-14'] = {
    id: 'daxue-14', book: 'daxue', title: '微积分应用', page: 178, ch: 'gs-3',
    intro: R`应用题的共同点：**公式可以不背，但「微元」必须写对**。原书把这一块拆成一元（相关变化率、质心、静水压力、引力、变力做功）与多元（曲线曲面质量、转动惯量、通量）两大部分。

真正需要背的只有一个思路：**分割 $\to$ 近似 $\to$ 求和 $\to$ 取极限**，即 $dW=F\cdot ds$、$dM=\rho\,ds$、$dI=r^2dm$。**写出微元，积分就自动出来了。**

一个必须警惕的地方：**「对哪个变量积分」决定了积分的难易**。同一道题对 $x$ 积分和对 $y$ 积分，计算量可能差 10 倍。`,
    goals: [
      { tag: 'O₁', name: '一元应用', note: '相关变化率、质心形心、静水压力、引力、变力做功。' },
      { tag: 'O₂', name: '多元应用', note: '曲线曲面质量、质心、转动惯量、通量。' },
      { tag: 'O₃', name: '几何应用', note: '旋转体体积与侧面积、弧长。' }
    ],
    topics: [
      {
        id: 'daxue-14-01', goal: 0, no: '1', name: '相关变化率', page: 180, ex: ['例1', '例2'],
        pointIds: ['gs-2-k8'],
        signal: R`题目中出现「速率」「变化率」，如「水面上升速度」「影子长度变化率」「两船距离变化率」。`,
        steps: [
          R`**建立几何关系**：写出联系各量的方程（勾股定理、相似三角形、体积公式）。`,
          R`**对时间 $t$ 求导**（隐函数求导，各量都是 $t$ 的函数）。`,
          R`代入已知的瞬时值（**先代值再解，不要提前代**）。`,
          R`解出所求的变化率。`,
          R`注意**符号**：增加为正，减少为负，题目问「速度」时通常取绝对值。`
        ],
        keys: [
          R`**关键原则**：先求导，**后代入数值**。提前代入会把变量变成常数，导数归零。`,
          R`球体积 $V=\frac43\pi r^3$ $\Rightarrow$ $\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}$。`,
          R`圆锥（倒置）$V=\frac13\pi r^2h$，若 $\frac rh=\frac{R}{H}$（相似），则 $V=\frac{\pi R^2}{3H^2}h^3$，$\frac{dV}{dt}=\frac{\pi R^2}{H^2}h^2\frac{dh}{dt}$。`,
          R`相似三角形是「影子问题」的唯一工具。`,
          R`**链式法则**：$\frac{dA}{dt}=\frac{dA}{dx}\cdot\frac{dx}{dt}$。`
        ],
        traps: [
          R`先把数值代入方程再求导（导数变 0）。`,
          R`漏掉链式因子 $\frac{dx}{dt}$。`,
          R`正负号搞错（水位下降时 $\frac{dh}{dt}<0$）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`一个倒圆锥形水池，深 $10$ m，顶面半径 $4$ m。以 $2\ \mathrm{m^3/min}$ 的速率向池中注水。求水深 $5$ m 时水面上升的速率。`,
          a: R`**建立关系**。设水深 $h$，水面半径 $r$。由相似三角形：
$$\frac{r}{h}=\frac{4}{10}=\frac25\ \Longrightarrow\ r=\frac25h.$$

体积：
$$V=\frac13\pi r^2h=\frac13\pi\cdot\frac{4}{25}h^3=\frac{4\pi}{75}h^3.$$

**对 $t$ 求导**（**此时 $h$ 还是变量，不能代 $5$**）：
$$\frac{dV}{dt}=\frac{4\pi}{75}\cdot3h^2\frac{dh}{dt}=\frac{4\pi}{25}h^2\frac{dh}{dt}.$$

**代入瞬时值**：$\frac{dV}{dt}=2$，$h=5$：
$$2=\frac{4\pi}{25}\cdot25\cdot\frac{dh}{dt}=4\pi\frac{dh}{dt}.$$
故
$$\frac{dh}{dt}=\frac{2}{4\pi}=\frac{1}{2\pi}\approx0.159\ \mathrm{m/min}.$$

**易错点**：如果先把 $h=5$ 代进 $V=\frac{4\pi}{75}h^3$ 得 $V=\frac{100\pi}{3}$（常数），再求导就得到 $\frac{dV}{dt}=0$ —— **完全错了**。

**所以顺序必须是：先建关系 $\to$ 先求导 $\to$ 后代值。**

**检验量纲**：$\frac{dV}{dt}$ 是 $\mathrm{m^3/min}$，$h^2$ 是 $\mathrm{m^2}$，故 $\frac{dh}{dt}$ 是 $\mathrm{m/min}$ ✓。`
        }]
      },
      {
        id: 'daxue-14-02', goal: 0, no: '2', name: '质心、形心与静水压力', page: 182, ex: ['例4', '例5'],
        pointIds: ['gs-3-k8'],
        signal: R`求「质心」「形心」「静水压力」「水闸所受的力」。`,
        steps: [
          R`**微元法**：在位置 $x$ 处取宽 $dx$ 的窄条，写出它的质量（或面积）$dm=\rho\,f(x)dx$。`,
          R`**质心**：$\bar x=\dfrac{\int x\,dm}{\int dm}$，$\bar y=\dfrac{\int\frac{y}{2}dm}{\int dm}$（平面薄片）。`,
          R`**静水压力**：$dP=\rho g\cdot h(x)\cdot w(x)dx$，其中 $h$ 是深度、$w$ 是宽度。`,
          R`定积分求出总量。`,
          R`利用对称性可直接得 $\bar x$ 或 $\bar y$。`
        ],
        keys: [
          R`平面图形 $D$（由 $y=f(x)$、$x=a,b$、$y=0$ 围成）：$\bar x=\dfrac{\int_a^bxf(x)dx}{\int_a^bf(x)dx}$，$\bar y=\dfrac{\frac12\int_a^bf^2(x)dx}{\int_a^bf(x)dx}$。`,
          R`**静水压力** $P=\displaystyle\int_a^b\rho g\,h(x)w(x)dx$（$h$ 为深度）。`,
          R`常见情形：矩形闸门宽 $b$、高 $h$，上沿与水面齐平，则 $P=\frac12\rho gbh^2$。`,
          R`**三角形薄片的形心在距底边 $\frac13$ 高**处（这是可直引的结论）。`,
          R`对称图形（圆、椭圆）的形心就是几何中心。`
        ],
        traps: [
          R`$h(x)$ 写成「距底面的高度」而不是「深度」。`,
          R`$\bar y$ 的公式漏掉 $\frac12$（因为窄条自身的形心在 $\frac y2$）。`,
          R`密度 $\rho$ 与重度 $\rho g$ 混用。`
        ],
        eg: [{
          tag: '示范题',
          q: R`求由 $y=x^2$、$x=1$ 与 $x$ 轴围成的图形的形心坐标。`,
          a: R`**面积**：
$$A=\int_0^1x^2dx=\frac13.$$

**$\bar x$**：
$$\bar x=\frac{1}{A}\int_0^1x\cdot x^2dx=3\int_0^1x^3dx=3\cdot\frac14=\frac34.$$

**$\bar y$**：
$$\bar y=\frac{1}{A}\int_0^1\frac{1}{2}\left(x^2\right)^2dx=3\cdot\frac12\int_0^1x^4dx=\frac32\cdot\frac15=\frac{3}{10}.$$

**形心**：$\left(\dfrac34,\dfrac{3}{10}\right)$。

**说明 $\bar y$ 的 $\frac12$ 从哪来**：在 $x$ 处取宽 $dx$ 的竖条，其高为 $y=x^2$，该竖条**自身**的形心在高度 $\frac y2$ 处。所以积分是 $\int\frac{y}{2}\cdot y\,dx=\frac12\int y^2dx$。

**验证合理性**：图形在 $0\le x\le1$、$0\le y\le1$ 的方块内，且「下宽上窄」，所以形心应偏右下：$\bar x=\frac34>0.5$ ✓，$\bar y=\frac{3}{10}<0.5$ ✓。**几何直觉与计算结果一致。**

**若用另一条公式**（对 $y$ 积分）：$x=\sqrt y$，$y$ 从 $0$ 到 $1$，
$$\bar y=\frac{1}{A}\int_0^1y\left(1-\sqrt y\right)dy=3\left[\frac12-\frac25\right]=3\cdot\frac{1}{10}=\frac{3}{10}✓$$

**两种算法一致**，但**选哪个变量积分**要看哪个的被积函数简单。本题对 $x$ 积分更直接。`
        }]
      },
      {
        id: 'daxue-14-03', goal: 2, no: '1', name: '旋转体体积与侧面积', page: 186, ex: ['例13'],
        pointIds: ['gs-3-k7'],
        signal: R`「绕 $x$ 轴 / $y$ 轴旋转所得旋转体的体积」，或「旋转曲面的侧面积」。`,
        steps: [
          R`**绕 $x$ 轴**：$V=\pi\displaystyle\int_a^by^2dx$。`,
          R`**绕 $y$ 轴**（柱壳法）：$V=2\pi\displaystyle\int_a^bx\,y\,dx$。`,
          R`**绕一般直线**：用二重积分或 Pappus 定理 $V=2\pi\bar r\cdot A$（$\bar r$ 是形心到轴的距离）。`,
          R`**侧面积**：$S=2\pi\displaystyle\int_a^b|y|\sqrt{1+(y')^2}dx$。`,
          R`先画出区域，确认上下边界与旋转轴的位置关系。`
        ],
        keys: [
          R`绕 $x$ 轴：$V_x=\pi\displaystyle\int_a^by^2dx$。`,
          R`绕 $y$ 轴（柱壳）：$V_y=2\pi\displaystyle\int_a^bxy\,dx$。`,
          R`**Pappus 定理**：$V=2\pi\bar r\,A$，$S=2\pi\bar r\,L$（$\bar r$ 为形心到轴距离）。`,
          R`侧面积：$S=2\pi\displaystyle\int_a^b|y|\sqrt{1+(y')^2}dx$。`,
          R`参数方程：$V_x=\pi\displaystyle\int_{t_1}^{t_2}y^2(t)x'(t)dt$。`,
          R`极坐标：$V=2\pi\displaystyle\int_{\theta_1}^{\theta_2}\frac{2}{3}r^3\sin\theta\,d\theta$（绕极轴）。`
        ],
        traps: [
          R`绕 $y$ 轴时误用 $\pi\int x^2dy$（那要求能解出 $x=g(y)$）。`,
          R`侧面积公式漏掉 $\sqrt{1+(y')^2}$。`,
          R`Pappus 定理中 $\bar r$ 用错（应是形心到**轴**的距离，不是到原点的距离）。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设区域 $D$ 由 $y=x^2$、$y=0$、$x=1$ 围成。求 $D$ 绕 $x$ 轴与绕 $y$ 轴旋转所得旋转体的体积。`,
          a: R`**绕 $x$ 轴（圆盘法）**：
$$V_x=\pi\int_0^1\left(x^2\right)^2dx=\pi\int_0^1x^4dx=\frac{\pi}{5}.$$

**绕 $y$ 轴（柱壳法）**：
$$V_y=2\pi\int_0^1x\cdot x^2dx=2\pi\int_0^1x^3dx=2\pi\cdot\frac14=\frac{\pi}{2}.$$

**用 Pappus 验证 $V_y$**：形心 $\bar x=\frac34$（上一张卡算过），面积 $A=\frac13$，故
$$V_y=2\pi\bar x\,A=2\pi\cdot\frac34\cdot\frac13=\frac{\pi}{2}✓$$

**用 Pappus 验证 $V_x$**：形心 $\bar y=\frac{3}{10}$，
$$V_x=2\pi\bar y\,A=2\pi\cdot\frac{3}{10}\cdot\frac13=\frac{\pi}{5}✓$$

**两个都验证通过**，说明公式与形心计算都对。

**柱壳法的来源**：在位置 $x$ 处取宽 $dx$ 的竖条，绕 $y$ 轴转一圈形成一个**薄圆柱壳**，半径 $x$、高 $y=x^2$、厚度 $dx$。故 $dV=2\pi x\cdot y\,dx$。

**这个方法的价值**：绕 $y$ 轴时若解不出 $x=g(y)$（如 $y=x^2+\sin x$），圆盘法失效，柱壳法仍可用。**所以「绕 $y$ 轴优先想柱壳法」。**

**注意**：$V_y>V_x$（$\frac{\pi}{2}>\frac{\pi}{5}$），符合直觉 —— 图形离 $y$ 轴更远（$x$ 到 $1$），转出的体积更大。`
        }]
      }
    ]
  };
})();
