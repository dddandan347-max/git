/* 大雪深埋强化讲义 · 题型卡（专题 1—4）
   页码 = 书内页（PDF 页 = 书内页 + 9）
   专题1 函数极限 / 专题2 数列极限 / 专题3 一元微分学 / 专题4 方程根与零点
   说明：ex 为原书例题号索引（该书例题按专题重新编号，如「例3」指本专题第 3 题）；
        eg 为本库自拟教学示范题，非原书题目。
*/
(function () {
  var R = String.raw;
  window.KB_ZY_CH = window.KB_ZY_CH || {};

  /* ==================================================================
     专题 1  函数极限   p1—p7
     ================================================================== */
  window.KB_ZY_CH['daxue-01'] = {
    id: 'daxue-01', book: 'daxue', title: '函数极限', page: 1, ch: 'gs-1',
    intro: R`大雪的三板斧是：**判别类型 → 选工具 → 整理**。类型只有五类（$\frac00$、$\frac\infty\infty$、$0\cdot\infty$、$\infty-\infty$、$1^\infty$ 一族），工具只有三把（等价代换、泰勒、洛必达）。

原书那句批注值得记住：「**洛必达是大哥**」——但大哥是**最后**出场的。当你能等价代换时用洛必达，是拿大炮打蚊子；当既不能等价也不能泰勒时，洛必达再出场，**且一般不超过 2 个循环**。超过两次说明你阶数没找对，该回泰勒。

这一专题真正的难点不在算，而在**概念题**：等价无穷小的命题辨析、无穷小比阶、间断点计数。这些题靠的是对定义的精确把握，不是计算技巧。`,
    goals: [
      { tag: 'O₁', name: '三板斧基本计算', note: '等价代换 → 泰勒 → 洛必达的顺序问题。' },
      { tag: 'O₂', name: '无穷小的比较', note: '等价关系的性质（能不能平方、能不能相减）与最高阶判定。' },
      { tag: 'O₃', name: '连续与间断', note: '可去间断点、第一类间断点计数、间断点的传递性。' },
      { tag: 'O₄', name: '已知极限反求', note: '从极限等式反解出 $f(x)$ 或参数。' },
      { tag: 'O₅', name: '存在性证明', note: '单调有界准则证函数极限存在。' }
    ],
    topics: [
      {
        id: 'daxue-01-01', goal: 0, no: '1', name: '0/0 与 ∞/∞：等价代换的优先级', page: 2, ex: ['例1'],
        pointIds: ['gs-1-k3'],
        signal: R`分子分母同时趋于 0 或同时趋于 $\infty$，且都是初等函数（幂、指、对、三角）的组合。`,
        steps: [
          R`**先代入确认类型**。不要看形式猜，直接把 $x\to0$ 代进去，看是不是 $\frac00$。很多时候代进去是 $\frac{0}{1}=0$，根本不是未定式。`,
          R`在**乘除因子**上找等价无穷小，先把不贡献主部的因子换掉。例如 $\frac{\sin x\ln(1+x)}{x^2}$ 直接换成 $\frac{x\cdot x}{x^2}=1$，一步完成。`,
          R`加减结构**不能**直接代换。此时看两项的阶：若同阶且系数抵消，说明主部被消掉了，必须用泰勒展到出现差异的那一阶。`,
          R`泰勒也搞不定（如含变限积分、含 $|x|$），再上洛必达。洛必达之后**必须整理**：约分、合并同类项、提公因子，把式子变简单再决定下一步。`,
          R`循环不超过两次。两次后仍复杂，回到第 3 步重新定阶。`
        ],
        keys: [
          R`等价无穷小（$x\to0$）：$\sin x\sim\tan x\sim\arcsin x\sim\arctan x\sim\ln(1+x)\sim e^x-1\sim x$`,
          R`$1-\cos x\sim\frac{x^2}{2}$，$(1+x)^\alpha-1\sim\alpha x$，$a^x-1\sim x\ln a$`,
          R`二阶修正：$x-\sin x\sim\frac{x^3}{6}$，$\tan x-x\sim\frac{x^3}{3}$，$\arcsin x-x\sim\frac{x^3}{6}$，$x-\arctan x\sim\frac{x^3}{3}$`,
          R`$\ln(1+x)-x\sim-\frac{x^2}{2}$，$e^x-1-x\sim\frac{x^2}{2}$`,
          R`洛必达三前提：$\frac00$ 或 $\frac\infty\infty$、去心邻域内可导且 $g'\ne0$、$\lim\frac{f'}{g'}$ 存在或为 $\infty$。第三条不验算就用，是错的。`,
          R`等价代换的合法范围：**乘除可换，加减不可换**（除非能证明换掉后不改变主部）。`
        ],
        traps: [
          R`加减中直接代换：求 $\lim_{x\to0}\frac{\sin x-\tan x}{x^3}$，把两个都换成 $x$ 得 0，实际答案是 $-\frac12$。`,
          R`洛必达后不算理就接着洛必达，分母求导越来越乱，两次之后彻底失控。`,
          R`$\frac\infty\infty$ 型忘记先做「抓大头」（分子分母同除最高阶项），直接洛必达会引入一堆无用的项。`,
          R`把 $\ln(1+x)$ 在 $x\to1$ 时代换成 $x$ —— 等价无穷小只在 $x\to0$ 成立。`
        ],
        eg: [{
          tag: '示范题',
          q: R`求 $\displaystyle\lim_{x\to0}\frac{\tan x-\sin x}{x^3}$。`,
          a: R`代入是 $\frac00$。**陷阱**：若把 $\tan x$、$\sin x$ 都换成 $x$，得 $\frac00$ 的假象 —— 说明主部抵消了，必须展到三阶。

用三阶展开：$\tan x=x+\frac{x^3}{3}+o(x^3)$，$\sin x=x-\frac{x^3}{6}+o(x^3)$，相减得 $\frac{x^3}{3}+\frac{x^3}{6}+o(x^3)=\frac{x^2}{2}\cdot x+o(x^3)$。

故极限 $=\frac{1}{3}+\frac{1}{6}=\frac12$。

**另一种看法**（更值得记）：$\tan x-\sin x=\tan x(1-\cos x)$，而 $\tan x\sim x$、$1-\cos x\sim\frac{x^2}{2}$，**都是乘除因子**，可以直接代换，立刻得 $\frac{x\cdot\frac{x^2}{2}}{x^3}=\frac12$。同一个题，先做恒等变形（提公因子）就能绕开泰勒 —— 这就是「整理」的价值。`
        }]
      },
      {
        id: 'daxue-01-02', goal: 0, no: '2', name: '泰勒公式兜底：脱帽法', page: 4, ex: ['例5'],
        pointIds: ['gs-1-k3', 'gs-5-k1'],
        signal: R`极限等式的分子里出现**抽象函数** $f(x)$（不知道表达式），或出现加减抵消后仍为 $\frac00$。原书把这类叫「脱帽」——把 $f$ 外面那层壳剥掉。`,
        steps: [
          R`把已知的极限等式写成 $A(x)+B(x)f(x)\sim C x^k$ 的形式（$C\ne0$ 为常数）。`,
          R`解出 $f(x)$ 的**主部**：$f(x)\sim-\frac{A(x)}{B(x)}$，这一步就是「脱帽」。`,
          R`若题目还要求 $\lim\frac{f(x)}{x^m}$，直接代主部即可；若要更高阶信息，把 $f$ 展到 $x^k$ 项。`,
          R`对 $f(\sin x)$ 这类复合，先脱内层的帽：令 $u=\sin x\sim x$，$f(u)$ 的主部直接继承。`,
          R`验算：把解出的 $f$ 代回原式，看是否恰好得到给定极限。`
        ],
        keys: [
          R`核心恒等式：若 $\lim\frac{g(x)}{x^k}=c\ne0$，则 $g(x)=cx^k+o(x^k)$。`,
          R`脱帽可**逐层剥**：$f(\sin x)$ 在 $x\to0$ 时与 $f(x)$ 同阶（因为 $\sin x\sim x$），但要注意 $f$ 在 $0$ 附近的可导性。`,
          R`若已知 $\lim\frac{f(x)-2-2\cos x}{x+f(\sin x)}=0$，注意**分母含未知** $f(\sin x)$，不能直接当常数处理 —— 这类题必须联立。`,
          R`泰勒唯一性：$f(x)=\sum a_kx^k$ 的展开式系数唯一，可用来反解。`
        ],
        traps: [
          R`看到分母含 $f$ 就当作无穷小丢掉，导致方程不闭合。`,
          R`用洛必达去处理含抽象函数的式子 —— 你不知道 $f'$ 是否存在。`,
          R`脱帽后忘记说明 $o(x^k)$ 的量级，导致高阶题（求 $f''(0)$）无法继续。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $\displaystyle\lim_{x\to0}\frac{f(x)-2+2\cos x}{x^2}=0$，且 $f$ 在 $0$ 附近二阶可导，求 $f(0)$、$f'(0)$、$f''(0)$。`,
          a: R`由 $\lim\frac{f(x)-2+2\cos x}{x^2}=0$ 得 $f(x)-2+2\cos x=o(x^2)$，即
$$f(x)=2-2\cos x+o(x^2)=2-2\left(1-\frac{x^2}{2}+o(x^2)\right)+o(x^2)=x^2+o(x^2).$$

于是 $f(0)=0$；由可导性 $f'(0)=\lim_{x\to0}\frac{f(x)-f(0)}{x}=\lim\frac{x^2+o(x^2)}{x}=0$；
再由 $f(x)=f(0)+f'(0)x+\frac{f''(0)}{2}x^2+o(x^2)=\frac{f''(0)}{2}x^2+o(x^2)$ 与上式比对，得 $\frac{f''(0)}{2}=1$，即 $f''(0)=2$。

**关键点**：$2-2\cos x$ 的常数项恰好抵消掉 $2$，所以 $f$ 的最低阶是 $x^2$ —— 这正是题目设成 $\cos$ 而不设成 $\sin$ 的原因。`
        }]
      },
      {
        id: 'daxue-01-03', goal: 1, no: '1', name: '等价无穷小的命题辨析', page: 3, ex: ['例3'],
        pointIds: ['gs-1-k4'],
        signal: R`题干出现「$\alpha(x)\sim\beta(x)$ 时下列命题正确的有几个」，选项是一串 ①②③④。`,
        steps: [
          R`把每个命题**翻译成极限式**：$\alpha\sim\beta\iff\lim\frac{\alpha}{\beta}=1$。`,
          R`逐条检验。凡是「平方/开方」「相减」的，先想反例。`,
          R`找反例的原则：取 $\alpha,\beta$ 使 $\lim\frac{\alpha}{\beta}=1$ 但**符号相反**（如 $\alpha=-x,\beta=x$）或相差高阶项。`,
          R`遇到 $\alpha-\beta=o(\alpha)$ 这类，等价改写为 $\frac{\alpha-\beta}{\alpha}\to0\iff1-\frac{\beta}{\alpha}\to0\iff\frac{\beta}{\alpha}\to1$，直接判定。`
        ],
        keys: [
          R`$\alpha\sim\beta\Rightarrow\alpha^2\sim\beta^2$ ✔（因为 $\frac{\alpha^2}{\beta^2}=\left(\frac{\alpha}{\beta}\right)^2\to1$）`,
          R`$\alpha^2\sim\beta^2\not\Rightarrow\alpha\sim\beta$ ✘（反例 $\alpha=-x,\beta=x$：$\alpha^2=\beta^2$ 但 $\frac{\alpha}{\beta}=-1$）`,
          R`$\alpha\sim\beta\Rightarrow\alpha-\beta=o(\alpha)$ ✔（$\frac{\alpha-\beta}{\alpha}=1-\frac{\beta}{\alpha}\to0$）`,
          R`$\alpha-\beta=o(\alpha)\Rightarrow\alpha\sim\beta$ ✔（同上，反向也成立）`,
          R`$\alpha\sim\beta\Rightarrow\alpha-\beta=o(1)$？✘ 只能说 $o(\alpha)$，而 $\alpha\to0$ 时 $o(\alpha)$ 确实是 $o(1)$，所以这条其实成立 —— 但要看清题目写的是 $o(\alpha)$ 还是 $o(\beta)$。`,
          R`**乘除保等价，加减不保**：$\alpha\sim\beta$ 不能推出 $\alpha+\gamma\sim\beta+\gamma$（反例 $\alpha=x+x^2$，$\beta=x$，$\gamma=-x$）。`
        ],
        traps: [
          R`把「$\alpha^2\sim\beta^2$」当成「$\alpha\sim\beta$」的等价条件，忽略符号。`,
          R`在加减中替换等价无穷小，这是最高频的错误。`,
          R`忽略前提「$\alpha,\beta$ 是**非零**无穷小」—— 若 $\beta$ 取零值，$\frac{\alpha}{\beta}$ 无意义。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $x\to0$ 时 $\alpha(x),\beta(x)$ 是非零无穷小，判断：① $\alpha\sim\beta\Rightarrow\alpha^2\sim\beta^2$；② $\alpha^2\sim\beta^2\Rightarrow\alpha\sim\beta$；③ $\alpha\sim\beta\Rightarrow\alpha-\beta=o(\alpha)$；④ $\alpha-\beta=o(\alpha)\Rightarrow\alpha\sim\beta$。`,
          a: R`① 对：$\frac{\alpha^2}{\beta^2}=\left(\frac{\alpha}{\beta}\right)^2\to1^2=1$。

② 错：取 $\alpha(x)=-x$，$\beta(x)=x$，则 $\alpha^2=\beta^2$（比值 1），但 $\frac{\alpha}{\beta}=-1\ne1$。

③ 对：$\frac{\alpha-\beta}{\alpha}=1-\frac{\beta}{\alpha}\to1-1=0$。

④ 对：由 $\frac{\alpha-\beta}{\alpha}\to0$ 得 $\frac{\beta}{\alpha}\to1$，即 $\alpha\sim\beta$。

故真命题为 ①③④，共 3 个。

**记住一句话**：等价是「比值趋于 1」，所以**能平方、能取倒数、能相除**；但不能**相加**，因为加法会破坏比值结构。`
        }]
      },
      {
        id: 'daxue-01-04', goal: 1, no: '2', name: '无穷小比阶与最高阶判定', page: 3, ex: ['例2', '例4'],
        pointIds: ['gs-1-k4'],
        signal: R`问「下列无穷小量中最高阶/最低阶的是」，或「$\alpha$ 是 $\beta$ 的几阶无穷小」。`,
        steps: [
          R`每个选项**独立**算出它的阶（即求出 $\lim\frac{\text{选项}}{x^k}=c\ne0$ 中的 $k$）。`,
          R`含变限积分的：先用「积分上下限同阶则积分与上限同阶」的结论定阶，即 $\int_0^{\varphi(x)}g(t)dt$ 的阶 $=$ $\varphi(x)$ 的阶 $\times$ $g$ 在 0 处的值的非零性。`,
          R`更精确的：若 $g(t)\sim ct^m$，则 $\int_0^{\varphi(x)}g(t)dt\sim\frac{c}{m+1}\varphi^{m+1}(x)$。`,
          R`阶数越大越高阶。比较时统一成 $x^k$ 形式，看 $k$。`,
          R`含 $\sin\frac1x$、$\cos\frac1x$ 的振荡型，往往**不是**无穷小（无极限），直接排除。`
        ],
        keys: [
          R`变限积分定阶公式：$g(t)\sim ct^m\ (t\to0)\Rightarrow\int_0^{\varphi(x)}g(t)dt\sim\frac{c}{m+1}\left[\varphi(x)\right]^{m+1}$`,
          R`$\int_0^x\sin t\,dt=1-\cos x\sim\frac{x^2}{2}$，即 $m=0$ 时得 $1$ 阶 —— 但要乘 $\varphi$ 的阶，此处 $\varphi=x$，故 $x^1$ 阶？**注意**：实际是 $x^2$ 阶。原因是 $\int_0^x\sin t\,dt$ 的被积函数 $\sin t\sim t$ 是 $m=1$，不是 $m=0$。**先定 $g$ 的阶，再加 1。**`,
          R`$\int_0^x(e^{t^2}-1)dt$：$e^{t^2}-1\sim t^2$（$m=2$），故积分 $\sim\frac{x^3}{3}$，是 $3$ 阶。`,
          R`$\int_0^x\ln(1+t^3)dt\sim\int_0^xt^3dt=\frac{x^4}{4}$，$4$ 阶。`,
          R`$\int_0^x\arcsin t\,dt\sim\frac{x^2}{2}$，$2$ 阶。`,
          R`$\left(\int_0^x\sin t\,dt\right)^2=\left(\frac{x^2}{2}\right)^2$，$4$ 阶 —— **积分外面套幂次，阶数要乘上去**。`
        ],
        traps: [
          R`把 $\int_0^x\sin t\,dt$ 当成 $1$ 阶（误以为「积分与上限同阶」），实际是 $2$ 阶。`,
          R`忘记积分外的幂次会放大阶数。`,
          R`把 $\sin\frac1x$ 型当成无穷小参与比阶。`
        ],
        eg: [{
          tag: '示范题',
          q: R`当 $x\to0$ 时，比较下列无穷小的阶：$\int_0^x\sin t\,dt$，$\int_0^x\ln(1+t^3)dt$，$\left(\int_0^x\sin t\,dt\right)^2$，$\int_0^x(e^{t^2}-1)dt$，指出最高阶者。`,
          a: R`逐个定阶（用公式 $g(t)\sim ct^m\Rightarrow\int_0^{\varphi}g\sim\frac{c}{m+1}\varphi^{m+1}$）：

$\sin t\sim t$（$m=1$）$\Rightarrow\int_0^x\sin t\,dt\sim\frac{x^2}{2}$，**2 阶**。

$\ln(1+t^3)\sim t^3$（$m=3$）$\Rightarrow\int_0^x\ln(1+t^3)dt\sim\frac{x^4}{4}$，**4 阶**。

$\left(\int_0^x\sin t\,dt\right)^2\sim\left(\frac{x^2}{2}\right)^2=\frac{x^4}{4}$，**4 阶**。

$e^{t^2}-1\sim t^2$（$m=2$）$\Rightarrow\int_0^x(e^{t^2}-1)dt\sim\frac{x^3}{3}$，**3 阶**。

最高阶是 4 阶，有两个并列：$\int_0^x\ln(1+t^3)dt$ 与 $\left(\int_0^x\sin t\,dt\right)^2$。

**方法论**：这道题一个积分都不用真算。定阶只是「被积函数定阶 + 阶数加一（再乘以上限的阶）」，**幂次则乘上去**。考场上如果真去积分，时间就没了。`
        }]
      },
      {
        id: 'daxue-01-05', goal: 2, no: '1', name: '可去间断点与参数范围', page: 4, ex: ['例6'],
        pointIds: ['gs-1-k5'],
        signal: R`「$f(x)=\dfrac{\cdots}{\cdots}$ 有可去间断点，求参数的取值范围」。注意**只说了「有」，没说在哪个点**。`,
        steps: [
          R`先找**可疑点**：分母为零的点，以及分子分母同时为零的点。`,
          R`对每个可疑点单独判断：若分母趋于 0 而分子不趋于 0 → 无穷间断点，**不可能是**可去；若分子分母同时趋于 0 → 可能是可去。`,
          R`把「分子也为 0」写成方程，解出参数之间的关系（如 $b=e^a$）。`,
          R`把关系代回目标式（如 $ab=ae^a$），转化为**一元函数的值域问题**。`,
          R`求该一元函数的最值（求导定单调性），得到范围。注意开闭端点要看极限是否取到。`
        ],
        keys: [
          R`可去间断点的判定：$\lim_{x\to x_0}f(x)$ 存在但 $f$ 在 $x_0$ 无定义或取值不等。`,
          R`分式 $\frac{u(x)}{v(x)}$ 在 $v(x_0)=0$ 处极限有限 $\Rightarrow u(x_0)=0$。这是列方程的根据。`,
          R`$y=ae^a$ 的最小值：$y'=(a+1)e^a$，在 $a=-1$ 处取最小值 $-e^{-1}$，且 $a\to+\infty$ 时 $y\to+\infty$，$a\to-\infty$ 时 $y\to0^-$。故值域为 $\left[-e^{-1},+\infty\right)$。`,
          R`端点取不取：能取到最小值 $-e^{-1}$（$a=-1$ 是允许的），故左端闭；$+\infty$ 取不到，故右端开。`
        ],
        traps: [
          R`只检验一个可疑点。题目说「有」可去间断点，任何一个点满足就算，但若某点注定是无穷间断点就应排除，转而看别的点。`,
          R`求出 $b=e^a$ 就停手，忘记题目问的是 $ab$ 的范围。`,
          R`求导后不算端点极限，直接写 $[-e^{-1},+\infty)$ 或 $(-e^{-1},+\infty)$ 时不做论证。`
        ],
        eg: [{
          tag: '示范题',
          q: R`若函数 $f(x)=\dfrac{e^x-b}{(x-a)(x-b)}$ 有可去间断点，求 $ab$ 的取值范围。`,
          a: R`可疑点：$x=a$ 与 $x=b$。

**在 $x=b$ 处**：分母 $(x-a)(x-b)\to0$。若分子 $e^b-b\ne0$，则 $f\to\infty$，是无穷间断点，不可能可去。故必须 $e^b-b=0$，即 $b=e^b$。

**在 $x=a$ 处**：分子 $e^a-b$。若要可去需 $e^a-b=0$，即 $b=e^a$。由于 $e^b=b$ 无实解（$e^b>b$ 恒成立），只能走 $x=a$ 这条路，于是 $b=e^a$。

此时 $ab=ae^a$。令 $\varphi(a)=ae^a$，$\varphi'(a)=(a+1)e^a$，得 $\varphi$ 在 $(-\infty,-1)$ 递减、$(-1,+\infty)$ 递增，最小值 $\varphi(-1)=-e^{-1}$；又 $\lim_{a\to+\infty}\varphi=+\infty$。

故 $ab\in\left[-e^{-1},+\infty\right)$，选 D。

**为什么 $b=e^b$ 无解**：这是关键一步，说明 $x=b$ 永远是无穷间断点，可去性只能由 $x=a$ 提供。若跳过这个判断，会多出一条分类讨论。`
        }]
      },
      {
        id: 'daxue-01-06', goal: 2, no: '2', name: '第一类间断点个数的计数', page: 5, ex: ['例7'],
        pointIds: ['gs-1-k5'],
        signal: R`给出参数方程或分段定义的 $y=f(x)$，问「第一类间断点的个数」。`,
        steps: [
          R`把参数范围**端点**全部列出来（如 $t=0,\pm1,\infty$），逐个对应出 $x$ 与 $y$ 的极限。`,
          R`对每个 $t_0$，算 $\lim_{t\to t_0}x(t)$ 与 $\lim_{t\to t_0}y(t)$，得到对应的 $(x,y)$ 极限。`,
          R`判断 $x_0=\lim x$ 处 $y$ 的左右极限：$t\to t_0^-$ 与 $t\to t_0^+$ 分别给出一侧。`,
          R`左右极限都存在且有限 → 第一类；至少一侧为 $\infty$ → 第二类（无穷）；振荡 → 第二类。`,
          R`注意 **$x_0$ 处可能根本无定义**，此时只要极限存在就是可去间断点，也算第一类。`
        ],
        keys: [
          R`第一类 $=$ 可去（左右极限相等但无定义/不等值）$+$ 跳跃（左右极限不等但都有限）。`,
          R`参数方程里 $x(t)$ 的驻点、$x(t)$ 的无穷远、$t$ 的取值范围端点，是最容易漏的三处。`,
          R`$t\to\infty$ 时若 $x\to0$，则 $x=0$ 是可疑点（函数在 0 可能无定义）。`,
          R`计数题必须**逐点写结论**，不能只写个数 —— 写结论才能保证不重不漏。`
        ],
        traps: [
          R`只算 $x$ 的极限不算 $y$ 的，导致无法判断类型。`,
          R`把第二类（无穷）也算进第一类。`,
          R`漏掉 $t\to\infty$ 对应的点。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $y=f(x)$ 由 $\begin{cases}x=\dfrac{1-t^2}{1+t^2}\\[2mm] y=\dfrac{t}{1+t^2}\end{cases}$（$t\in\mathbb{R}$）确定，求 $f$ 的第一类间断点个数。`,
          a: R`先找可疑点。注意 $x=\frac{1-t^2}{1+t^2}=1-\frac{2}{1+t^2}\in(-1,1]$，且 $x=1$ 只在 $t=0$ 取到，$x\to-1^+$ 当 $t\to\pm\infty$。

**$t=0$（即 $x=1$）**：$t\to0$ 时 $x\to1$，$y\to0$，故 $f(1)=0$，连续，不是间断点。

**$t\to\pm\infty$（即 $x\to-1^+$）**：$t\to+\infty$ 时 $y\to0^+$；$t\to-\infty$ 时 $y\to0^-$。但对应的是同一个 $x\to-1$，而 $-1$ 不在定义域内 —— 这里 $x$ 是单调趋于 $-1$ 的，两侧的 $y$ 极限不一样说明**沿着 $x$ 的两侧**（$x\to-1^+$ 只有一侧）。

严格说 $-1$ 是定义域的端点，不是间断点（区间端点不算间断点）。

**结论**：$f$ 在 $(-1,1]$ 上连续，无第一类间断点，个数为 0。

**这道题的价值**：它逼你注意「定义域端点不是间断点」。很多同学看到 $x\to-1$ 时 $y$ 不收敛就判间断，其实 $-1$ 根本不在定义域内。判断间断点前先写定义域。`
        }]
      },
      {
        id: 'daxue-01-07', goal: 2, no: '3', name: '间断点的传递性（复合与四则）', page: 5, ex: ['例8'],
        pointIds: ['gs-1-k5', 'gs-1-k6'],
        signal: R`「若 $f$ 有间断点，则下列哪个**必有**间断点」，选项是 $g(f(x))$、$[f(x)]^2$、$|f(x)|$、$\frac{1}{g(x)}$ 之类。`,
        steps: [
          R`**先算清楚 $g(x)$ 的表达式**（常常是一个含参数的极限，要分情况讨论 $x$ 的范围）。`,
          R`「必有」类题目用**反证法**：假设该复合函数连续，推出 $f$ 连续，与已知矛盾。`,
          R`「未必有」类题目用**举反例**：构造 $f$ 使其间断点被 $g$ 抹平。`,
          R`常见的抹平手段：平方（符号信息丢失）、取绝对值、外层函数在该点连续且为常数。`
        ],
        keys: [
          R`$f$ 连续 $\Rightarrow|f|$、$f^2$ 连续；反之不成立（$f=\mathrm{sgn}\,x$ 间断但 $f^2\equiv1$ 连续）。`,
          R`若 $g$ 连续且 $g\circ f$ 连续，**不能**推出 $f$ 连续 —— 除非 $g$ 是单射（严格单调）。`,
          R`$\frac{1}{g(x)}$ 型：若 $g$ 连续且 $g\ne0$，则 $\frac1g$ 连续。所以「$\frac{f}{g}$ 必间断」等价于「$f$ 必间断」，可用反证。`,
          R`含 $x$ 的极限 $g(x)=\lim_{n\to\infty}(\cdot)$ 要先分段写出，分界点往往就是 $e$ 或 $1$ 这种特殊值。`
        ],
        traps: [
          R`不先算出 $g(x)$ 就凭直觉选。`,
          R`忘记 $g$ 本身可能不连续。`,
          R`反证时只说「矛盾」而不指出与哪个已知条件矛盾。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $f(x)$ 在 $(0,+\infty)$ 内有定义且恰有一个间断点，$g(x)=\lim_{n\to\infty}\sqrt[n]{e^{nx}+x^n}\ (x>0)$。判断 $\frac{f(x)}{g(x)}$ 是否必有间断点。`,
          a: R`先求 $g$。$\sqrt[n]{e^{nx}+x^n}=e^x\sqrt[n]{1+\left(\frac{x}{e^x}\right)^n}$。

当 $x<e$ 时 $\frac{x}{e^x}<1$，$\left(\frac{x}{e^x}\right)^n\to0$，$g=e^x$；
当 $x>e$ 时 $\frac{x}{e^x}<1$？注意 $x=e$ 时 $\frac{e}{e^e}=e^{1-e}<1$，且 $h(x)=\frac{x}{e^x}$ 在 $x=1$ 取最大 $\frac1e<1$，故**对一切 $x>0$ 都有 $\frac{x}{e^x}\le\frac1e<1$**，于是 $g(x)=e^x$，在全 $(0,+\infty)$ 连续。

现在反证：若 $\frac{f}{g}$ 在 $(0,+\infty)$ 连续，因 $g=e^x$ 连续且 $g\ne0$，则 $f=g\cdot\frac fg$ 连续，与「$f$ 有间断点」矛盾。故 $\frac{f}{g}$ **必有**间断点。

**这道题的关键**是 $g$ 必须先算出来并证明它连续、非零。若 $g$ 本身有零点，$f=g\cdot\frac fg$ 的推理就断了。`
        }]
      },
      {
        id: 'daxue-01-08', goal: 3, no: '1', name: '已知极限反求 f(x)（微分方程型）', page: 6, ex: ['例9'],
        pointIds: ['gs-1-k3', 'gs-6-k4'],
        signal: R`给出一个含 $f$ 的极限等式（常含 $f(x+h\sin x)$ 这类），要求 $f(x)$，还要证有界性。`,
        steps: [
          R`把极限式**改写成 $1^\infty$ 标准形**：$\lim_{h\to0}\left[1+u(h)\right]^{1/u(h)\cdot u(h)\cdot v(h)}=e^{\lim u v}$。`,
          R`整理出 $f'(x)/f(x)$ 或 $f(x)$ 与 $x$ 的关系式。`,
          R`若得到 $\frac{f'}{f}=\varphi(x)$ 型，直接积分得 $\ln|f|=\int\varphi$。`,
          R`用初值（如 $f\!\left(\frac\pi2\right)=\frac\pi2$）定常数。`,
          R`证有界时：分别看**两端**（$x\to0^+$、$x\to\pi^-$，用局部有界性）与**中间闭区间**（连续函数在闭区间上有界），再用有限覆盖思想拼接。`
        ],
        keys: [
          R`$1^\infty$ 公式：$\lim\left[1+u\right]^{v}=e^{\lim uv}$（$u\to0$，$v\to\infty$）。`,
          R`$\dfrac{f'(x)}{f(x)}=\varphi(x)\Rightarrow f(x)=Ce^{\int\varphi(x)dx}$。`,
          R`对 $h$ 求导的关键一步：$\left.\dfrac{d}{dh}f(x+h\sin x)\right|_{h=0}=f'(x)\sin x$（链式法则，内层导数 $\sin x$ 是常数）。`,
          R`本例得 $\dfrac{2f'(x)}{f(x)}=2\cot x$，即 $f(x)=C\sin x$，再用初值定 $C$。`,
          R`有界性三段论：$x\to0^+$ 与 $x\to\pi^-$ 两端用**局部有界性**（极限存在即有界），中间闭区间 $[\delta_1,\pi-\delta_2]$ 用**闭区间上连续函数有界**。`,
          R`**局部有界性定理**是有界性证明的唯一合法出口，不能只算极限就说「所以有界」。`
        ],
        traps: [
          R`$1^\infty$ 公式里指数漏乘，导致 $f'$ 的系数错。`,
          R`积分 $\int\frac{\cos x}{\sin x}dx=\ln|\sin x|$ 与 $\int\frac{1}{x}dx=\ln|x|$ 的符号搞反。`,
          R`只用「$\lim f$ 存在 ⇒ 有界」—— 错的，极限存在只保证**局部**有界。`
        ],
        eg: [{
          tag: '示范题',
          q: R`设 $f(t)$ 在 $(0,\pi)$ 内可导，$f(t)>0$，$f\!\left(\frac\pi2\right)=\frac\pi2$，且 $\displaystyle\lim_{h\to0}\left[\frac{f(x+h\sin x)}{f(x)}\right]^{\frac{2}{h\sin x}}=e^{2\cot x}$，$x\in(0,\pi)$。求 $f(x)$，并证 $f$ 在 $(0,\pi)$ 上有界。`,
          a: R`**第一问**。设 $u(h)=\frac{f(x+h\sin x)}{f(x)}-1\to0$，$v(h)=\frac{2}{h\sin x}$，这是 $1^\infty$ 型。由 $e^{\lim uv}=e^{2\cot x}$，取对数得
$$\lim_{h\to0}\frac{2}{h\sin x}\cdot\ln\frac{f(x+h\sin x)}{f(x)}=2\cot x.$$
用 $\ln(1+u)\sim u$，即化为
$$\lim_{h\to0}\frac{2}{h\sin x}\cdot\frac{f(x+h\sin x)-f(x)}{f(x)}=2\cot x.$$
而 $\dfrac{f(x+h\sin x)-f(x)}{h\sin x}\to f'(x)$（因为 $h\sin x\to0$，$\sin x\ne0$），故
$$\frac{2f'(x)}{f(x)}=2\cot x\ \Longrightarrow\ \frac{f'(x)}{f(x)}=\cot x.$$
积分得 $\ln f(x)=\ln\sin x+C_1$，即 $f(x)=C\sin x$。代入 $f\!\left(\frac\pi2\right)=\frac\pi2$ 得 $C=\frac\pi2$。

所以 $f(x)=\dfrac{\pi}{2}\sin x$。

**第二问**。$f(x)=\frac\pi2\sin x$ 在 $(0,\pi)$ 上：$x\to0^+$ 时 $f\to0$，由**局部有界性**存在 $\delta_1>0$ 使 $f$ 在 $(0,\delta_1]$ 有界；$x\to\pi^-$ 时 $f\to0$，同理在 $[\pi-\delta_2,\pi)$ 有界；中间闭区间 $[\delta_1,\pi-\delta_2]$ 上 $f$ 连续，由闭区间连续函数性质有界。三段合并，$f$ 在 $(0,\pi)$ 上有界。

**为什么必须三段**：局部有界性只管端点附近，闭区间有界只管中间，两者都不覆盖全区间。少写一段就是逻辑缺口。`
        }]
      },
      {
        id: 'daxue-01-09', goal: 4, no: '1', name: '单调有界准则证函数极限存在', page: 6, ex: ['例10'],
        pointIds: ['gs-1-k2', 'gs-4-k1'],
        signal: R`「证明 $\lim_{x\to+\infty}f(x)$ 存在」，且题目前一问是某个**不等式**（用拉格朗日中值定理或积分得到）。`,
        steps: [
          R`用前问的不等式凑出 $f'(x)\le\varphi(x)$ 或 $f(x+1)-f(x)\le\varphi(x)$。`,
          R`对不等式在 $[1,x]$ 上积分，得到 $f(x)\le f(1)+\int_1^x\varphi$。`,
          R`算出 $\int_1^x\varphi$ 的**上界**（常常是一个收敛的反常积分或可直接求出的定积分）。`,
          R`说明单调性：若能得 $f'(x)\ge0$，则 $f$ 递增。`,
          R`由「单调 + 有上界」用单调有界准则下结论。`
        ],
        keys: [
          R`原书前问的核心不等式：$x\ge1$ 时 $\dfrac{1}{x+1}<\ln\left(1+\dfrac1x\right)<\dfrac1x$，即 $\dfrac{1}{1+x}<\ln(x+1)-\ln x<\dfrac1x$。`,
          R`由它得 $0<\ln\left(1+\frac1x\right)<\frac1x$，故 $\ln\left(1+\frac1x\right)$ 是正的无穷小。`,
          R`$\int_1^x\frac{dt}{t^{3/2}}=\left[-2t^{-1/2}\right]_1^x=2\left(1-\frac{1}{\sqrt x}\right)<2$，这类「积分有上界」是证有界的关键。`,
          R`单调有界准则两个前提缺一不可，答题时必须分别写「$f$ 单调递增」与「$f$ 有上界」。`
        ],
        traps: [
          R`只证有界不证单调（或反之）。`,
          R`积分上限写错，导致 $\int$ 发散还以为有界。`,
          R`把「$f'$ 有界」当成「$f$ 有界」—— 错的，$f'$ 有界只能得 Lipschitz 连续。`
        ],
        eg: [{
          tag: '示范题',
          q: R`（1）证明 $x\ge1$ 时 $\dfrac{1}{x+1}<\ln\left(1+\dfrac1x\right)<\dfrac1x$；（2）设 $f$ 在 $[1,+\infty)$ 上可导，$f'(x)\ge0$，且对一切 $x\ge1$ 有 $f(x+1)-f(x)\le\dfrac{1}{x^2}$，证明 $\lim_{x\to+\infty}f(x)$ 存在。`,
          a: R`（1）在 $[x,x+1]$ 上对 $\ln t$ 用拉格朗日中值定理：$\ln(x+1)-\ln x=\dfrac{1}{\xi}$，$\xi\in(x,x+1)$。由 $\dfrac{1}{x+1}<\dfrac1\xi<\dfrac1x$ 即得。

（2）**单调性**：由 $f'(x)\ge0$ 知 $f$ 在 $[1,+\infty)$ 上单调不减。

**有界性**：利用不等式 $f(x+1)-f(x)\le\dfrac{1}{x^2}$ 累加。对 $n\ge2$，
$$f(n)-f(1)=\sum_{k=1}^{n-1}\left[f(k+1)-f(k)\right]\le\sum_{k=1}^{n-1}\frac{1}{k^2}\le1+\int_1^{n-1}\frac{dt}{t^2}<1+1=2.$$
故 $f(n)<f(1)+2$ 对所有整数 $n$ 成立。

对任意实数 $x\ge1$，取 $n=\lfloor x\rfloor+1$，由单调性 $f(x)\le f(n)<f(1)+2$。所以 $f$ 有上界。

**结论**：$f$ 单调不减且有上界，由单调有界准则，$\lim_{x\to+\infty}f(x)$ 存在。

**关键判断**：这里用的是 $\sum\frac{1}{k^2}$，而 $\int_1^\infty t^{-2}dt$ 收敛（$p=2>1$）。若题目给的是 $f(x+1)-f(x)\le\frac1x$，则 $\sum\frac1k$ 发散，$f$ 可以无界（取 $f=\ln x$），此时「极限存在」是**假**的。

**所以看到这类题先做一件事**：把给定的递减量改成级数，用 $p$ 积分判一下收不收敛。$p\le1$ 就直接怀疑题目结论，$p>1$ 才动笔。`
        }]
      }
    ]
  };
})();
