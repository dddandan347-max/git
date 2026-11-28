/* ============================================================
   prob-daxue13.js — 大雪深埋强化讲义 · 专题13「保号性」原书真题
   ------------------------------------------------------------
   12 道例题（例1—例12）全部为原书原题，逐页对照 PDF 誊录：
     书内页 = PDF 页 − 9，本讲对应 PDF 178—183 / 书内页 169—174。
   题面与解答按书还原，只做两件事：
     ① 把 OCR 丢失的符号补全（f、lim 下标、上标）；
     ② 书里的排版拆行合并成一句，不改逻辑。
   挂载：ch 为主章节，pts 为考点（可多个），pat 为李范常考题型。
   ============================================================ */
(function () {
  var R = String.raw;
  window.KB_PROB = window.KB_PROB || [];

  var BOOK = 'daxue', BNAME = '大雪深埋强化讲义', TAG = '保号性（专题13）';

  window.KB_PROB.push(

  /* ---------------- 例1 ---------------- */
  {
    id: 'dx13-01', book: BOOK, bookName: BNAME, tag: TAG,
    no: '例1', page: 169, ch: 'gs-1',
    pts: ['gs-1-k2', 'gs-11-k1'], pat: '',
    q: R`设 $x_1>0$，数列 $\{x_n\}$ 满足 $\lim_{n\to\infty}\frac{x_{n+1}}{x_n}=\frac12$，证明：$\lim_{n\to\infty}x_n=0$。`,
    a: R`由 $\lim_{n\to\infty}\frac{x_{n+1}}{x_n}=\frac12$，对 $\forall\varepsilon>0,\exists N\in\mathbb{N}^*$，当 $n>N$ 时 $\left|\frac{x_{n+1}}{x_n}-\frac12\right|<\varepsilon$。
不妨取 $\varepsilon=\frac16$，则 $\frac13<\frac{x_{n+1}}{x_n}<\frac23$。
$$\left|x_{n+1}\right|=\left|\frac{x_{n+1}}{x_n}\cdot\frac{x_n}{x_{n-1}}\cdots\frac{x_{N+2}}{x_{N+1}}\cdot x_{N+1}\right|<\left(\frac23\right)^{n-N}\left|x_{N+1}\right|$$
由夹挤原理 $\lim_{n\to\infty}\left|x_{n+1}\right|=0$，即 $\lim_{n\to\infty}x_{n+1}=0$，故 $\lim_{n\to\infty}x_n=0$。`,
    note: R`**这是模板题，必须背下来。** 本质是正项级数的达朗贝尔（比值）判别法：比值极限 $<1$ 则通项趋于 0。原书 Note 三点：① $N$ 是有限数；② 数列极限、无穷级数里都会考；③ 2023 年数二选择压轴题考的就是它。
**为什么取 $\varepsilon=\frac16$**：目标是把比值卡在某个 $q<1$ 以下。中心是 $\frac12$，取 $\varepsilon$ 后上界为 $\frac12+\varepsilon$，要 $<\frac23$ 只需 $\varepsilon<\frac16$，顺手取等号即可 —— $\varepsilon$ 只要「存在」一个够小的就行，不需要优雅。`
  },

  /* ---------------- 例2 ---------------- */
  {
    id: 'dx13-02', book: BOOK, bookName: BNAME, tag: TAG,
    no: '例2', page: 169, ch: 'gs-1',
    pts: ['gs-1-k4', 'gs-1-k2'], pat: 'gs-1-p10',
    q: R`设数列 $\{x_n\},\{y_n\}$ 满足 $x_1=y_1=\frac12$，$x_{n+1}=\sin x_n$，$y_{n+1}=y_n^2$。当 $n\to\infty$ 时，证明：$y_n$ 是 $x_n$ 的高阶无穷小。`,
    a: R`要证 $y_n$ 是 $x_n$ 的高阶无穷小，即证 $\lim_{n\to\infty}\frac{y_n}{x_n}=0$。
先证 $n\to\infty$ 时 $y_n$ 与 $x_n$ 均为无穷小量（用单调有界准则，此处略）。
设 $z_n=\frac{y_n}{x_n}$，则
$$\lim_{n\to\infty}\frac{z_{n+1}}{z_n}=\lim_{n\to\infty}\frac{y_{n+1}}{y_n}\cdot\frac{x_n}{\sin x_n}=\lim_{n\to\infty}y_n\cdot\frac{x_n}{\sin x_n}=0<\frac12$$
由保号性，$\exists N\in\mathbb{N}^*$，当 $n>N$ 时 $\frac{z_{n+1}}{z_n}<\frac12$。
$$z_n=\frac{z_n}{z_{n-1}}\cdot\frac{z_{n-1}}{z_{n-2}}\cdots\frac{z_{N+2}}{z_{N+1}}\cdot z_{N+1}<\left(\frac12\right)^{n-N-1}z_{N+1}$$
易知 $y_n>0,\ x_n>0$，则 $z_n>0$，于是
$$0<z_n<\left(\frac12\right)^{n-N-1}z_{N+1}$$
当 $n\to\infty$，由夹挤原理 $\lim_{n\to\infty}z_n=0$，即 $\lim_{n\to\infty}\frac{y_n}{x_n}=0$，证毕。`,
    note: R`**核心手法：造比值 $z_n=\frac{y_n}{x_n}$，对 $z_n$ 自己用一次例1的模板。** 
为什么能想到？因为「高阶无穷小」的定义就是 $\frac{y_n}{x_n}\to0$，那就直接把目标当做数列来研究；而 $z_{n+1}/z_n$ 恰好能把 $\frac{y_{n+1}}{y_n}$（$=y_n\to0$）和 $\frac{x_n}{x_{n+1}}=\frac{x_n}{\sin x_n}\to1$ 拆开 —— 一个趋 0、一个有界，乘积趋 0。
这里 $\lim\frac{z_{n+1}}{z_n}=0$ 的推导用的是 $\frac{x_n}{\sin x_n}\to1$（因为 $x_n\to0$，$\sin x_n\sim x_n$）。`
  },

  /* ---------------- 例3 ---------------- */
  {
    id: 'dx13-03', book: BOOK, bookName: BNAME, tag: TAG,
    no: '例3', page: 170, ch: 'gs-1',
    pts: ['gs-1-k4'], pat: 'gs-1-p10',
    q: R`已知数列 $\{x_n\},\{y_n\}$ 满足 $x_1=y_1=\frac12$，$x_{n+1}=1-\cos x_n$，$y_{n+1}=y_n^2\ (n=1,2,\cdots)$，则当 $n\to\infty$ 时，（ ）
A. $\lim_{n\to\infty}\frac{x_n-y_n}{y_n}=0$
B. $\lim_{n\to\infty}\frac{x_n+y_n}{y_n}=1$
C. $\lim_{n\to\infty}\frac{x_n-y_n}{x_n}=0$
D. $\lim_{n\to\infty}\frac{x_n+y_n}{x_n}=1$`,
    a: R`先证对任意正整数 $n$，$x_n\in(0,1)$。$n=1$ 时 $x_1=\frac12\in(0,1)$；假设 $x_n\in(0,1)$，则 $x_{n+1}=1-\cos x_n\in(0,1)$，故对任意正整数 $n$，$x_n\in(0,1)$。
由 $\cos x$ 的泰勒公式，存在 $\xi_n\in(0,x_n)$，使得
$$x_{n+1}=1-\cos x_n=\frac{x_n^2}{2}-\frac{\cos\xi_n}{24}x_n^4<\frac{x_n^2}{2}$$
由 $y_1=\frac12,\ y_{n+1}=y_n^2$ 可知 $y_n\ne0$。因此
$$0<\frac{x_{n+1}}{y_{n+1}}<\frac{x_n^2/2}{y_n^2}=\frac12\left(\frac{x_n}{y_n}\right)^2<\frac12\left[\frac12\left(\frac{x_{n-1}}{y_{n-1}}\right)^2\right]^2<\cdots<\left(\frac12\right)^{2^n-1}\left(\frac{x_1}{y_1}\right)^{2^n}$$
由于 $x_1=y_1=\frac12$，$\lim_{n\to\infty}\left(\frac12\right)^{2^n-1}=0$，故由夹逼准则可知 $\lim_{n\to\infty}\frac{x_{n+1}}{y_{n+1}}=0$，即 $\lim_{n\to\infty}\frac{x_n}{y_n}=0$，从而 $\lim_{n\to\infty}\frac{x_n+y_n}{y_n}=1$。故本题应选 B。`,
    note: R`**例2 的变式，但手法必须换。** 原书 Note 讲得很准：本题**不能**用「保号性放缩」。因为例2 里 $\lim\frac{z_{n+1}}{z_n}$ 是一个**确定的数** $0$，可以用保号性把它压到 $\frac12$ 以下；而本题一旦用等价无穷小 $x_{n+1}\sim\frac{x_n^2}{2}$ 去算比值，得到的是 $\frac12\left(\frac{x_n}{y_n}\right)$，极限还是 $0$，但这里 $z_{n+1}\approx\frac12 z_n^2$ —— 比值依赖于 $z_n$ 本身，不是常数，保号性无从下手。
所以只能走「不等式缩放 → 递推 → 迭代 → 夹逼」这条链。**判断标准：比值极限是常数就走保号性，是变数就走迭代夹逼。**`
  },

  /* ---------------- 例4 ---------------- */
  {
    id: 'dx13-04', book: BOOK, bookName: BNAME, tag: TAG,
    no: '例4', page: 170, ch: 'gs-4',
    pts: ['gs-4-k2', 'gs-3-k1'], pat: 'gs-4-p2',
    q: R`定义在实数域上的连续函数 $f(x)$ 满足 $f(2-x)=f(x)$，且 $x_0=2$ 为 $f(x)$ 在 $(1,+\infty)$ 上的唯一零点，$f'(0)<0$，则 $F(x)=\int_0^x f(t)\,dt$ 的严格单调递减区间为（ ）
A. $(0,2)$　B. $(2,+\infty)$　C. $(-\infty,0)$　D. 无法确定`,
    a: R`由 $f(x)=f(2-x)$ 可知 $f(x)$ 关于 $x=1$ 轴对称，故 $f(0)=f(2)$，$f(0)=f(2)=0$。
由 $f'(0)<0$，$\lim_{x\to0}\frac{f(x)-f(0)}{x-0}<0$，由保号性，$\exists\delta_1>0$，当 $x\in(0,\delta_1)$ 时 $\frac{f(x)-f(0)}{x-0}<0$，即 $f(x)<0$。
同理可知，$\exists\delta_2>0$，当 $x\in(2-\delta_2,2)$ 时 $f(x)<0$。
由 $x_0=2$ 为 $f(x)$ 在 $(1,+\infty)$ 上的唯一零点，$\forall x\in(1,2)$ 有 $f(x)<0$；同理 $\forall x\in(0,1)$ 有 $f(x)<0$。
故 $F'(x)=f(x)$ 在 $(0,2)$ 上恒满足 $F'(x)\le0$，且最多在 $x=0$ 处取等，故 $F(x)$ 在 $(0,2)$ 上严格递减。选 A。`,
    note: R`**这题的骨架是「对称性 → 局部符号 → 拼成全区间符号」。**
保号性只给你一个**很小的邻域** $(0,\delta_1)$ 上的符号，剩下 $(δ_1,1)$ 这一段怎么办？用对称 $f(2-x)=f(x)$ 把右半边的信息搬过来，再用「唯一零点」堵死中间可能变号的漏洞。三段一拼，$(0,2)$ 上全负。
**追问：为什么不选 C？** $x<0$ 时由对称性 $f$ 的符号与 $x>2$ 相同；而 $x>2$ 一侧题目没给信息（只说 2 是 $(1,+\infty)$ 上的唯一零点，之后符号未知），所以 $(-\infty,0)$ 上的符号不能确定。选项 D 是干扰项，因为 $(0,2)$ 这一段是能确定的。`
  },

  /* ---------------- 例5 ---------------- */
  {
    id: 'dx13-05', book: BOOK, bookName: BNAME, tag: TAG,
    no: '例5', page: 171, ch: 'gs-1',
    pts: ['gs-1-k1'], pat: '',
    q: R`设函数 $f(x)$ 在 $[0,+\infty)$ 上具有一阶连续导数，$f(0)=0$，且 $\lim_{x\to+\infty}\left[f(x)+f'(x)\right]=a>0$。证明：存在 $x_0>0$，使得当 $x>x_0$ 时，$f(x)>\frac{a}{2}$。`,
    a: R`由 $e^xf(x)-e^0f(0)=\int_0^x e^t\left[f(t)+f'(t)\right]dt$，得
$$f(x)=\frac{\int_0^x e^t\left[f(t)+f'(t)\right]dt+e^xf(0)}{e^x}$$
于是
$$\lim_{x\to+\infty}f(x)\overset{\text{洛必达}}{=}\lim_{x\to+\infty}\frac{e^x\left[f(x)+f'(x)\right]}{e^x}=a>\frac{a}{2}>0$$
由保号性，$\exists x_0>0$，当 $x>x_0$ 时 $f(x)>\frac{a}{2}$，命题得证。`,
    note: R`**「逆用牛顿-莱布尼茨」的经典构造。** 看到 $f+f'$ 就该条件反射想到 $(e^xf)'=e^x(f+f')$ —— 乘一个积分因子把「两项和」变成「一项的导数」，然后从 $0$ 积到 $x$ 就能把 $f(x)$ 单独解出来。
解出来以后是 $\frac{\infty}{\infty}$ 型，用洛必达把分子求导，$e^x$ 恰好约掉，剩下的正是题干给的极限 $a$。
**关键点：$f(0)=0$ 这个条件不是废话**，它让 $e^xf(0)$ 项消失，否则整除之后上下同阶，洛必达收不干净。`
  },

  /* ---------------- 例6 ---------------- */
  {
    id: 'dx13-06', book: BOOK, bookName: BNAME, tag: TAG,
    no: '例6', page: 171, ch: 'gs-1',
    pts: ['gs-1-k6', 'gs-1-k1'], pat: 'gs-1-p12',
    q: R`已知 $f(x)$ 为 $(0,+\infty)$ 上连续的有界函数，且满足 $\lim_{x\to0^+}\frac{f(x)}{x-\tan x}=6$。证明：方程 $f(x)+x^3=0$ 在 $(0,+\infty)$ 上必有一实根。`,
    a: R`令 $\varphi(x)=f(x)+x^3$。由 $\lim_{x\to0^+}\frac{f(x)}{x-\tan x}=6$ 可得
$$\lim_{x\to0^+}\frac{f(x)}{x-\tan x}=\lim_{x\to0^+}\frac{f(x)}{-\frac13x^3+o(x^3)}=-3\lim_{x\to0^+}\frac{f(x)}{x^3}=6$$
于是 $\lim_{x\to0^+}\frac{f(x)}{x^3}=-2$，从而 $\lim_{x\to0^+}\frac{f(x)+x^3}{x^3}=-1<0$。
由保号性可知，存在 $\delta>0$，使得当 $x\in(0,\delta)$ 时 $\frac{f(x)+x^3}{x^3}<0$，从而 $\varphi(x)=f(x)+x^3<0$。
另一方面，由于 $f(x)$ 有界，故 $\lim_{x\to+\infty}\frac{f(x)}{x^3}=0$，从而 $\lim_{x\to+\infty}\frac{f(x)+x^3}{x^3}=1$。
由保号性可知，存在 $X>0$，使得当 $x>X$ 时 $\frac{f(x)+x^3}{x^3}>0$，从而 $\varphi(x)=f(x)+x^3>0$。
由连续函数的零点定理可知，存在 $\xi\in(0,+\infty)$，使得 $\varphi(\xi)=0$，即 $f(\xi)+\xi^3=0$。
因此，方程 $f(x)+x^3=0$ 在 $(0,+\infty)$ 上必有一实根。命题得证。`,
    note: R`**两步保号性夹出一个零点，是「保号性 + 零点定理」的标准连招。**
为什么要把分母统一成 $x^3$？因为结论要证的是 $f(x)+x^3=0$，符号判断必须围绕 $\varphi=f+x^3$ 来做。题干给的分母是 $x-\tan x$，用泰勒 $x-\tan x\sim-\frac13x^3$ 换成 $x^3$，才能和 $\varphi$ 对上。
**为什么「有界」这个条件必不可少**：$x\to+\infty$ 时 $f(x)$ 有界 ⇒ $\frac{f(x)}{x^3}\to0$ ⇒ $\frac{\varphi}{x^3}\to1>0$。若 $f$ 无界（比如 $f(x)=x^3$），$\varphi$ 可能恒正，零点就没了。`
  },

  /* ---------------- 例7 ---------------- */
  {
    id: 'dx13-07', book: BOOK, bookName: BNAME, tag: TAG,
    no: '例7', page: 171, ch: 'gs-1',
    pts: ['gs-1-k2'], pat: '',
    q: R`$f(x)$ 在 $[0,+\infty)$ 上连续可导，且 $\lim_{x\to+\infty}f'(x)$ 存在，若 $f(x)$ 在 $[0,+\infty)$ 上有界，证明：$\lim_{x\to+\infty}f'(x)=0$。`,
    a: R`假设 $\lim_{x\to+\infty}f'(x)\ne0$，设 $\lim_{x\to+\infty}f'(x)=A$。
① $A>0$ 时，由保号性，$\exists X_1>0$，当 $x>X_1$ 时 $f'(x)>\frac{A}{2}$。
$$f(x)-f(X_1)=\int_{X_1}^x f'(t)\,dt>\int_{X_1}^x\frac{A}{2}\,dt=\frac{A}{2}(x-X_1)$$
$$f(x)>\frac{A}{2}(x-X_1)+f(X_1)$$
可知 $\lim_{x\to+\infty}f(x)=+\infty$，与 $f(x)$ 有界矛盾。
② $A<0$ 时，由保号性，$\exists X_2>0$，当 $x>X_2$ 时 $f'(x)<\frac{A}{2}$，同理
$$f(x)<\frac{A}{2}(x-X_2)+f(X_2)$$
可知 $\lim_{x\to+\infty}f(x)=-\infty$，与 $f(x)$ 有界矛盾。
综上 $\lim_{x\to+\infty}f'(x)=0$。`,
    note: R`**这是全书出现频率最高的一个套路，原书原话是「超级重点」。**
内核一句话：**导函数有正的极限 ⇒ 函数线性增长 ⇒ 必然无界。** 所以「有界」和「$\lim f'\ne0$」不可能共存。
**三个必须记住的边界：**
① 题干**必须**说 $\lim f'(x)$ 存在。只给「$f$ 在无穷区间有界」推不出 $\lim f'=0$（反例 $f=\sin x^2$，有界但 $f'=2x\cos x^2$ 无界且无极限）。
② 题干**必须**给 $f'$ 连续，否则不能逆用牛顿-莱布尼茨，只能改用拉格朗日中值定理：$f(x)-f(X)=f'(\xi)(x-X)>\frac{A}{2}(x-X)$，结论一样。
③ 取 $\frac{A}{2}$ 而不是 $A$，是为了留出「严格大于」的余量，让不等式方向在积分后仍然成立。`
  },

  /* ---------------- 例8 ---------------- */
  {
    id: 'dx13-08', book: BOOK, bookName: BNAME, tag: TAG,
    no: '例8', page: 172, ch: 'gs-1',
    pts: ['gs-1-k2'], pat: '',
    q: R`设函数 $f(x)$ 在区间 $(0,+\infty)$ 内有界且存在二阶导数，则下列说法正确的是（ ）
A. 若 $\lim_{x\to+\infty}f(x)$ 存在，则 $\lim_{x\to+\infty}f'(x)$ 存在
B. 若 $\lim_{x\to+\infty}f'(x)$ 存在，则 $\lim_{x\to+\infty}f(x)$ 存在
C. 若 $\lim_{x\to+\infty}f''(x)$ 存在，则 $\lim_{x\to+\infty}f''(x)=0$
D. 若 $\lim_{x\to+\infty}f(x)=0$ 存在，则 $\lim_{x\to+\infty}f''(x)=0$`,
    a: R`取 $f(x)=\frac{\sin x^2}{x}$，则 $f'(x)=2\cos x^2-\frac{\sin x^2}{x^2}$。
显然 $\lim_{x\to+\infty}f(x)=0$，但 $\lim_{x\to+\infty}f'(x)$ 不存在，故 A、D 错。
取 $f(x)=\sqrt{\sin x}$，$f'(x)=\frac{\cos x}{2\sqrt{\sin x}}$。
显然 $\lim_{x\to+\infty}f'(x)=0$，但 $\lim_{x\to+\infty}f(x)$ 不存在，故 B 错。
对于 C 项，假设 $\lim_{x\to+\infty}f''(x)=A\ne0$，不妨设 $A>0$。
由 $\lim_{x\to+\infty}f''(x)=A>\frac{A}{2}>0$，由保号性，$\exists X$，当 $x\ge X$ 时 $f''(x)\ge\frac{A}{2}$。
由带拉格朗日余项的泰勒公式
$$f(x)=f(X)+f'(X)(x-X)+\frac{f''(\xi)}{2}(x-X)^2\ge f(X)+f'(X)(x-X)+\frac{A}{4}(x-X)^2$$
其中 $\xi$ 介于 $X$ 与 $x$ 之间，故 $\lim_{x\to+\infty}f(x)=+\infty$，与 $f(x)$ 有界矛盾；若 $A<0$，同样也矛盾，故 $\lim_{x\to+\infty}f''(x)=0$。
故本题选 C。`,
    note: R`**这是道概念题，考的是「哪些东西推不出来」。**
A 错得最隐蔽：$f$ 有极限不代表 $f'$ 有极限。$\frac{\sin x^2}{x}$ 会趋于 0，但 $f'=2\cos x^2-\frac{\sin x^2}{x^2}$ 在 $[-2,2]$ 附近**剧烈振荡**永不收敛。
B 也错：$f'$ 有极限（比如 0）不代表 $f$ 有极限，$\sqrt{\sin x}$ 的导数趋于 0，可函数本身永远在 $[0,1]$ 里上下跳。
C 之所以对，用的还是例7 那个内核，只不过这次把「$f'$ 的极限」换成「$f''$ 的极限」，把「积分」换成「泰勒展开到二阶」—— 一旦 $f''$ 有正的极限，$f$ 就是**二次增长**，必然无界。
**一句总结：高阶导有非零极限 ⇒ 低阶「多项式增长」⇒ 与有界冲突。**`
  },

  /* ---------------- 例9 ---------------- */
  {
    id: 'dx13-09', book: BOOK, bookName: BNAME, tag: TAG,
    no: '例9', page: 172, ch: 'gs-1',
    pts: ['gs-1-k2', 'gs-1-k1'], pat: '',
    q: R`已知 $a_n=\frac{\sin n}{n}\ (n=1,2,\cdots)$，则数列 $\{a_n\}$（ ）
A. 有最大值，有最小值
B. 有最大值，没有最小值
C. 没有最大值，有最小值
D. 没有最大值，没有最小值`,
    a: R`由于 $|\sin n|\le1$，故 $\lim_{n\to\infty}\frac{\sin n}{n}=0$。由极限的定义可知，在区间 $(-0.01,0.01)$ 内，聚集了除有限项外的所有项，即存在正整数 $N$，对 $n>N$，$a_n\in(-0.01,0.01)$。
另一方面，$a_1=\sin1>\sin\frac{\pi}{6}=\frac12>0.01$；又 $\frac{7\pi}{6}<5<\frac{11\pi}{6}$，所以 $a_5=\frac{\sin5}{5}<\frac{\sin\frac{7\pi}{6}}{5}=-\frac{1}{10}<-0.01$。
故 $a_1,a_5$ 为落在 $(-0.01,0.01)$ 外的有限项中的两项，$\{a_n\}$ 的最值必在该区间外的有限项中取得。
因此 $\{a_n\}$ 必能取得最大值，也能取得最小值，且最大值不小于 $a_1$，最小值不大于 $a_5$。应选 A。`,
    note: R`**「极限存在 ⇒ 尾部挤进任意小邻域 ⇒ 最值只能在前面有限项里找」。**
这是「收敛数列必有最值」的标准证法。思路分三步：
① 极限是 0，所以尾部（$n>N$）全都挤进 $(-0.01,0.01)$；
② 只要**手工找出两项**跑出这个区间 —— 一项比 $0.01$ 大（$a_1$），一项比 $-0.01$ 小（$a_5$），说明 0 附近这一堆不可能是最值；
③ 最值既然不在尾部，就只能在**有限个**候选里比大小，而有限集必有最值。
**为什么必须举出「一正一负」两项**：只举正的，只能说明「最大值不在尾部」；最小值若恰好也在尾部、且尾部能无限逼近某个更小的值却取不到，就没最小值了。所以两侧都要各找一个跑出去的。
**追问：0.01 能不能换成别的？** 能，任何足够小的正数都行，只要你能构造出比它大和比它小的项。原书取 $0.01$ 是为了配合 $a_1>\frac12$ 和 $a_5<-\frac{1}{10}$ 这两个现成的界。`
  },

  /* ---------------- 例10 ---------------- */
  {
    id: 'dx13-10', book: BOOK, bookName: BNAME, tag: TAG,
    no: '例10', page: 173, ch: 'gs-2',
    pts: ['gs-2-k2', 'gs-1-k1'], pat: 'gs-2-p1',
    q: R`设函数 $f(x)$ 连续，给出下列四个条件：
① $\lim_{x\to0}\frac{|f(x)|-f(0)}{x}$ 存在；
② $\lim_{x\to0}\frac{f(x)-|f(0)|}{x}$ 存在；
③ $\lim_{x\to0}\frac{|f(x)|}{x}$ 存在；
④ $\lim_{x\to0}\frac{|f(x)|-|f(0)|}{x}$ 存在。
能得到"$f(x)$ 在 $x=0$ 处可导"的条件个数是（ ）
A. 1　B. 2　C. 3　D. 4`,
    a: R`对于①，若 $f(0)>0$，则 $x\to0$ 时 $f(x)>0$（保号性），此时 $\frac{|f(x)|-f(0)}{x}=\frac{f(x)-f(0)}{x}$，其极限存在，即 $f(x)$ 在 $x=0$ 处可导。
若 $f(0)=0$，则 $\lim_{x\to0}\frac{|f(x)|-f(0)}{x}=\lim_{x\to0}\frac{|f(x)|}{x}$ 存在，而 $\left|\frac{f(x)}{x}\right|=\left|\frac{|f(x)|}{x}\right|$，故 $\lim_{x\to0}\frac{f(x)-f(0)}{x}$ 存在，即 $f(x)$ 在 $x=0$ 处可导。
又由 $\lim_{x\to0}|f(x)|=f(0)$ 可知 $f(0)\ge0$，故 $f(0)<0$ 不可能出现。综上①可推出 $f(x)$ 在 $x=0$ 处可导。
对于②，$f(0)\ge0$ 时 $\frac{f(x)-|f(0)|}{x}=\frac{f(x)-f(0)}{x}$，极限存在即 $f(x)$ 在 $x=0$ 处可导；
$f(0)<0$ 时，若 $\lim_{x\to0}f(x)<0$ 则与 $\lim_{x\to0}|f(x)|=|f(0)|>0$ 矛盾，故 $f(0)<0$ 不能成立。故②可推出可导。
对于③，$\lim_{x\to0}\frac{|f(x)|}{x}$ 存在，则 $\lim_{x\to0}|f(x)|=|f(0)|=0$，所以 $\left|\frac{f(x)}{x}\right|=\left|\frac{|f(x)|}{x}\right|$ 极限存在，即 $\lim_{x\to0}\frac{f(x)}{x}=0$，故 $f(x)$ 在 $x=0$ 处可导。
对于④，$f(0)>0$ 或 $f(0)<0$ 时均可得到 $\lim_{x\to0}\frac{f(x)-f(0)}{x}$ 存在，即 $f(x)$ 在 $x=0$ 处可导；$f(0)=0$ 时，由③知 $f(x)$ 在 $x=0$ 处可导。
故④可推出 $f(x)$ 在 $x=0$ 处可导。答案选 D。`,
    note: R`**四个条件全都能推出来，考的是「绝对值到底吃掉了什么信息」。**
关键洞察：$\left|\frac{|f(x)|}{x}\right|=\left|\frac{f(x)}{x}\right|$。也就是说，**只要 $|f(x)|$ 那边的差商有极限，$f(x)$ 自己的差商也一定有极限**（因为加了绝对值只可能改变符号，不改变「有界 / 振荡」这个性质）。
于是四种情形都归结为一件事：把 $|f|$ 的差商换回 $f$ 的差商需要 $f(0)\ge0$，而 $f$ 连续且 $|f(x)|\to f(0)$ 本身就保证了 $f(0)\ge0$ —— 条件是白送的。
**这道题真正想让你记住的结论：若 $f$ 连续且 $\lim_{x\to0}\frac{|f(x)|-|f(0)|}{x}$ 存在，则 $f$ 在 $0$ 处可导。** 这在概念选择题里反复出现。`
  },

  /* ---------------- 例11 ---------------- */
  {
    id: 'dx13-11', book: BOOK, bookName: BNAME, tag: TAG,
    no: '例11', page: 173, ch: 'gs-4',
    pts: ['gs-4-k2'], pat: 'gs-4-p2',
    q: R`设 $f(x)$ 具有二阶连续导数，且 $f'(1)=0$，$\lim_{x\to1}\frac{f''(x)}{(x-1)^2}=\frac12$，则（ ）
A. $f(1)$ 是 $f(x)$ 的极大值
B. $f(1)$ 是 $f(x)$ 的极小值
C. $(1,f(1))$ 是曲线 $y=f(x)$ 的拐点
D. $f(1)$ 不是 $f(x)$ 的极值，$(1,f(1))$ 也不是曲线 $y=f(x)$ 的拐点`,
    a: R`由 $\lim_{x\to1}\frac{f''(x)}{(x-1)^2}=\frac12>0$，由保号性，$\exists\delta>0$，当 $x\in(1-\delta,1)\cup(1,1+\delta)$ 时 $\frac{f''(x)}{(x-1)^2}>0$，故 $f''(x)>0$。
又 $f''(x)$ 连续，故 $f'(x)$ 在 $(1-\delta,1+\delta)$ 上单增。
因为 $f'(1)=0$，故 $f(x)$ 在 $(1-\delta,1)$ 上单减，在 $(1,1+\delta)$ 上单增。
故 $f(1)$ 是 $f(x)$ 的极小值，选 B。`,
    note: R`**「偷鸡法」：直接构造一个满足条件的函数，5 秒出答案。**
取 $f''(x)=\frac12(x-1)^2$（显然满足那个极限），则 $f'(x)=\frac16(x-1)^3+C_1$，由 $f'(1)=0$ 得 $C_1=0$，故 $f'(x)=\frac16(x-1)^3$，$f(x)=\frac1{24}(x-1)^4+C$。一眼看出 $x=1$ 是极小值点。
**为什么这招能用**：题目只要求「存在这样的 $f$」，而所有选项中「极大 / 极小 / 拐点」都是**定性判断**，只要有一个满足条件的 $f$ 取到极小值，B 就成立、其他就不成立。
**注意 $(x-1)^2$ 这个分母**：它是偶次幂，两侧同号，所以 $f''$ 在两侧**不变号** ⇒ 是极值点不是拐点。这一点正是它和下面例12 的分水岭。`
  },

  /* ---------------- 例12 ---------------- */
  {
    id: 'dx13-12', book: BOOK, bookName: BNAME, tag: TAG,
    no: '例12', page: 174, ch: 'gs-4',
    pts: ['gs-4-k2'], pat: 'gs-4-p2',
    q: R`设函数 $f(x)$ 二阶可导，满足 $f'(a)=0$ 且 $\lim_{x\to a}\frac{f''(x)}{x-a}=1$，则（ ）
A. $x=a$ 是 $f(x)$ 的极小值点
B. $x=a$ 是 $f(x)$ 的极大值点
C. $(a,f(a))$ 是曲线 $y=f(x)$ 的拐点
D. $x=a$ 不是 $f(x)$ 的极值点，$(a,f(a))$ 也不是曲线 $y=f(x)$ 的拐点`,
    a: R`由 $\lim_{x\to a}\frac{f''(x)}{x-a}=1$，由极限的局部保号性，存在 $\delta>0$，当 $0<|x-a|<\delta$ 时 $\frac{f''(x)}{x-a}>0$。
于是当 $x\in(a-\delta,a)$ 时 $x-a<0$，$f''(x)<0$；当 $x\in(a,a+\delta)$ 时 $x-a>0$，$f''(x)>0$。
曲线 $y=f(x)$ 在 $(a-\delta,a)$ 上为凸，在 $(a,a+\delta)$ 上为凹，从而 $(a,f(a))$ 是曲线 $y=f(x)$ 的拐点。选项 C 正确，D 不正确。
下面说明 A、B 不正确。由于 $f'(a)=0$，由带拉格朗日余项的一阶泰勒公式
$$f(x)=f(a)+f'(a)(x-a)+\frac12f''(\xi)(x-a)^2=f(a)+\frac12f''(\xi)(x-a)^2$$
其中 $\xi$ 介于 $x$ 与 $a$ 之间。当 $x\in(a-\delta,a)$ 时 $f''(\xi)<0$，$f(x)-f(a)<0$；当 $x\in(a,a+\delta)$ 时 $f''(\xi)>0$，$f(x)-f(a)>0$，故 $f$ 在 $a$ 两侧都高于 $f(a)$，$x=a$ 不是极值点。`,
    note: R`**例11 和例12 是一对，必须对照着记。**
- 例11：分母 $(x-1)^2$ 是**偶次幂**，两侧同号，$f''$ 两侧**均为正**，不变号 ⇒ **极小值**。
- 例12：分母 $x-a$ 是**一次幂**，两侧异号，$f''$ 在 $a$ 左侧为负、右侧为正，**变号** ⇒ **拐点**。
**判断口诀：分母的幂次决定「变号还是不变号」。** 偶次幂 ⇒ 同号 ⇒ 只能是极值；一次幂 ⇒ 异号 ⇒ 拐点。
**为什么例12 里 $f'$ 两侧都正却不叫极值**：$f'$ 在 $a$ 左侧为正、右侧也为正，函数在两侧都是上升的，只是**上升速度**在 $a$ 处由「越来越慢」变成「越来越快」，所以既不是峰也不是谷，只是弯曲方向变了 —— 这正是拐点的几何含义。`
  }

  );
})();
