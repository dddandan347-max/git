/* 张宇概率 9 讲 · 题型卡（第 8—9 讲 + 附录）
   页码 = 书内页（PDF 页 = 书内页 + 11）
   第 8、9 讲是数理统计，公式密集；附录「条件数字特征」是数一重点
*/
window.KB_ZY_CH = window.KB_ZY_CH || {};

window.KB_ZY_CH['gl9-08'] = {
  id: 'gl9-08', book: 'gl9', title: '统计量及其分布', page: 63, ch: 'gl-6',
  intro: '统计部分的第一课：**统计量不能含未知参数**。这一讲三个目标层层递进——先会算统计量的数字特征，再会认三大抽样分布的构造式，最后用正态总体的六个结论直接判分布。三大分布的构造式必须背到能默写，因为判分布题就是「对号入座」。',
  goals: [
    { tag: 'O₁', name: '统计量及其数字特征', note: '$\\bar X$、$S^2$、$A_k$、$B_k$ 的定义与期望。$E(S^2)=\\sigma^2$ 是必背结论。' },
    { tag: 'O₂', name: '判别统计量的分布', note: '对号入座：平方和 → $\\chi^2$；标准正态除以根号下卡方商 → $t$；两个卡方商 → $F$。' },
    { tag: 'O₃', name: '用正态总体下的常用结论', note: '六个结论（单样本三个、双样本三个）。这是统计大题的开关。' }
  ],
  topics: [
    {
      id: 'gl9-08-01', goal: 0, no: '1', name: '统计量的数字特征', page: 63, ex: ['例8.1'],
      pointIds: ['gl-6-k1'],
      signal: '要求 $E(\\bar X)$、$D(\\bar X)$、$E(S^2)$、$E(S)$，或含这些量的表达式的期望。',
      steps: [
        '记住 $E(\\bar X)=\\mu$，$D(\\bar X)=\\dfrac{\\sigma^2}{n}$',
        '记住 $E(S^2)=\\sigma^2$（无偏性，注意分母是 $n-1$）',
        '若要求 $E(S)$，需先知道 $S$ 的分布（正态总体下用 $\\chi^2$ 换算）',
        '用期望的线性性拆开复杂表达式',
        '注意 $\\bar X$ 与 $S^2$ 独立（正态总体），故 $E(\\bar XS^2)=E(\\bar X)E(S^2)$'
      ],
      keys: [
        '$E(\\bar X)=\\mu$，$D(\\bar X)=\\dfrac{\\sigma^2}{n}$',
        '$S^2=\\dfrac{1}{n-1}\\sum_{i=1}^n(X_i-\\bar X)^2$，$E(S^2)=\\sigma^2$',
        '用分母 $n$ 的样本二阶中心矩 $B_2=\\frac1n\\sum(X_i-\\bar X)^2$ 有 $E(B_2)=\\frac{n-1}{n}\\sigma^2$（**有偏**）',
        '$A_k=\\frac1n\\sum X_i^k$ 是 $k$ 阶原点矩，$E(A_k)=\\mu_k$',
        '正态总体下 $\\bar X$ 与 $S^2$ 独立',
        '$\\sum(X_i-\\bar X)^2=\\sum X_i^2-n\\bar X^2$（计算常用）'
      ],
      traps: [
        '$S^2$ 的分母写成 $n$（那是 $B_2$，有偏）',
        '$D(\\bar X)$ 写成 $\\sigma^2$（要除以 $n$）',
        '忽略 $\\bar X$ 与 $S^2$ 独立的**前提**（正态总体）'
      ],
      eg: [{
        tag: '例8.1',
        q: '设 $X_1,\\dots,X_{10}$ 是来自 $N(\\mu,\\sigma^2)$ 的样本，求 $E(\\bar X)$、$D(\\bar X)$、$E(S^2)$',
        a: '$E(\\bar X)=\\mu$，$D(\\bar X)=\\dfrac{\\sigma^2}{10}$，$E(S^2)=\\sigma^2$。（注意 $S^2$ 是总体方差的无偏估计，与 $n$ 无关。）'
      }]
    },
    {
      id: 'gl9-08-02', goal: 0, no: '2', name: '顺序统计量', page: 63, ex: ['例8.2'],
      pointIds: ['gl-6-k1'],
      signal: '题目出现 $X_{(1)}$（最小）、$X_{(n)}$（最大）、$X_{(k)}$（第 $k$ 小）。',
      steps: [
        '把样本按从小到大排序得 $X_{(1)}\\le\\cdots\\le X_{(n)}$',
        '$X_{(1)}=\\min$、$X_{(n)}=\\max$',
        '求 $X_{(n)}$ 的分布：$F_{\\max}(z)=F^n(z)$',
        '求 $X_{(1)}$ 的分布：$F_{\\min}(z)=1-(1-F(z))^n$',
        '$X_{(k)}$ 的分布：$F_{(k)}(z)=\\sum_{j=k}^{n}\\binom nj F^j(z)(1-F(z))^{n-j}$',
        '求期望时用分布函数积分'
      ],
      keys: [
        '$F_{(n)}(z)=F^n(z)$，$f_{(n)}(z)=nF^{n-1}(z)f(z)$',
        '$F_{(1)}(z)=1-[1-F(z)]^n$，$f_{(1)}(z)=n[1-F(z)]^{n-1}f(z)$',
        '$X_{(k)}$ 的密度：$f_{(k)}(z)=\\dfrac{n!}{(k-1)!(n-k)!}F^{k-1}(z)[1-F(z)]^{n-k}f(z)$',
        '$U(0,1)$ 样本的 $X_{(k)}\\sim\\mathrm{Beta}(k,n-k+1)$，$E(X_{(k)})=\\dfrac{k}{n+1}$',
        '$E(X_{(1)})=\\dfrac{1}{n+1}$、$E(X_{(n)})=\\dfrac{n}{n+1}$（$U(0,1)$ 情形）'
      ],
      traps: [
        '$X_{(1)}$ 的分布忘记外层 $1-(\\cdot)$',
        '把 $X_{(n)}$ 与 $n$ 倍 $X$ 混淆',
        '$X_{(k)}$ 的密度漏掉组合系数'
      ],
      eg: [{
        tag: '例8.2',
        q: '设 $X_1,\\dots,X_n$ 独立同服从 $U(0,1)$，求 $E(X_{(1)})$ 与 $E(X_{(n)})$',
        a: '$F_{(n)}(z)=z^n$，$f_{(n)}=nz^{n-1}$，$E(X_{(n)})=\\int_0^1z\\cdot nz^{n-1}dz=\\frac{n}{n+1}$。$F_{(1)}(z)=1-(1-z)^n$，$f_{(1)}=n(1-z)^{n-1}$，$E(X_{(1)})=\\int_0^1z\\cdot n(1-z)^{n-1}dz=\\frac{1}{n+1}$。'
      }]
    },
    {
      id: 'gl9-08-03', goal: 1, no: '1', name: 'χ² 分布：平方和的构造', page: 64, ex: ['例8.3'],
      pointIds: ['gl-6-k2'],
      signal: '题目出现「若干个标准正态的平方和」「$\\sum X_i^2$」。',
      steps: [
        '确认每个分量都是标准正态 $N(0,1)$（若方差不为 1，先除以 $\\sigma$）',
        '确认各分量**相互独立**',
        '平方相加，自由度 = 项数',
        '记 $\\chi^2(n)$：$E=n$，$D=2n$',
        '若分量之间不独立（如含 $\\bar X$），自由度要减去约束个数',
        '常见：$\\sum(X_i-\\bar X)^2/\\sigma^2\\sim\\chi^2(n-1)$（用掉一个约束 $\\sum(X_i-\\bar X)=0$）'
      ],
      keys: [
        '$Z_1,\\dots,Z_n$ iid $N(0,1)\\Rightarrow\\sum Z_i^2\\sim\\chi^2(n)$',
        '$E(\\chi^2(n))=n$，$D(\\chi^2(n))=2n$',
        '$\\chi^2$ 可加：$\\chi^2(m)+\\chi^2(n)\\sim\\chi^2(m+n)$（要求独立）',
        '正态总体：$\\dfrac{(n-1)S^2}{\\sigma^2}=\\sum\\dfrac{(X_i-\\bar X)^2}{\\sigma^2}\\sim\\chi^2(n-1)$',
        '自由度 = 独立标准正态的个数 = 项数 $-$ 用掉的线性约束个数',
        '$X\\sim N(\\mu,\\sigma^2)\\Rightarrow\\left(\\frac{X-\\mu}{\\sigma}\\right)^2\\sim\\chi^2(1)$'
      ],
      traps: [
        '用 $X_i$ 本身（非标准正态）平方相加',
        '自由度算成 $n$ 而实际用了均值（应为 $n-1$）',
        '不独立的分量直接相加'
      ],
      eg: [{
        tag: '例8.3',
        q: '设 $X_1,\\dots,X_9$ 是来自 $N(0,1)$ 的样本，问 $\\sum_{i=1}^9X_i^2$ 服从什么分布，并求其期望',
        a: '各 $X_i$ iid $N(0,1)$，故 $\\sum X_i^2\\sim\\chi^2(9)$，$E=9$，$D=18$。'
      }]
    },
    {
      id: 'gl9-08-04', goal: 1, no: '2', name: 't 分布与 F 分布的构造', page: 65, ex: ['例8.4'],
      pointIds: ['gl-6-k2'],
      signal: '题目出现「标准正态 ÷ 根号下（卡方/自由度）」→ $t$；「两个卡方各除自由度再相除」→ $F$。',
      steps: [
        '识别分子：必须是 **$N(0,1)$**',
        '识别分母：$\\sqrt{Y/n}$，其中 $Y\\sim\\chi^2(n)$，且与分子**独立**',
        '组合即 $t(n)$：$t=\\dfrac{Z}{\\sqrt{Y/n}}$',
        '若分子分母都是「卡方除自由度」，则是 $F$ 分布：$F=\\dfrac{X/m}{Y/n}\\sim F(m,n)$',
        'F 的倒数关系：$\\dfrac{1}{F(m,n)}\\sim F(n,m)$',
        '注意 t 分布关于 0 对称：$t_{1-\\alpha}(n)=-t_\\alpha(n)$'
      ],
      keys: [
        '$t(n)=\\dfrac{Z}{\\sqrt{Y/n}}$，$Z\\sim N(0,1)$，$Y\\sim\\chi^2(n)$，独立',
        '$F(m,n)=\\dfrac{X/m}{Y/n}$，$X\\sim\\chi^2(m)$，$Y\\sim\\chi^2(n)$，独立',
        '$\\dfrac{1}{F(m,n)}\\sim F(n,m)$',
        '$t^2(n)=F(1,n)$',
        '正态总体：$\\dfrac{\\bar X-\\mu}{S/\\sqrt n}\\sim t(n-1)$（$\\sigma$ 未知时用 $S$ 替代）',
        '$t$ 分布当 $n\\to\\infty$ 时趋于 $N(0,1)$'
      ],
      traps: [
        '分子用了非标准正态（方差不为 1）',
        '忘记分子分母独立这一前提',
        'F 的两个自由度顺序写反（$F(m,n)\\neq F(n,m)$）'
      ],
      eg: [{
        tag: '例8.4',
        q: '设 $X_1,\\dots,X_9$ 是来自 $N(0,1)$ 的样本，$S^2$ 为样本方差，问 $\\dfrac{3\\bar X}{S}$ 服从什么分布',
        a: '$\\bar X\\sim N(0,\\frac19)$，故 $3\\bar X\\sim N(0,1)$。又 $\\dfrac{8S^2}{1}\\sim\\chi^2(8)$，且 $\\bar X$ 与 $S^2$ 独立。于是 $\\dfrac{3\\bar X}{\\sqrt{(8S^2)/8}}=\\dfrac{3\\bar X}{S}\\sim t(8)$。'
      }]
    },
    {
      id: 'gl9-08-05', goal: 2, no: '1', name: '用正态总体结论判别分布', page: 66, ex: ['例8.5', '例8.6'],
      pointIds: ['gl-6-k3'],
      signal: '题干是「设 $X_1,\\dots,X_n$ 来自 $N(\\mu,\\sigma^2)$」，然后给一个含 $\\bar X$、$S^2$、$\\mu$、$\\sigma$ 的统计量。这是统计大题的固定开场。',
      steps: [
        '一个总体：'
        ,'①$\\sigma$ 已知：$\\dfrac{\\bar X-\\mu}{\\sigma/\\sqrt n}\\sim N(0,1)$',
        '②$\\sigma$ 未知：$\\dfrac{\\bar X-\\mu}{S/\\sqrt n}\\sim t(n-1)$',
        '③$\\dfrac{(n-1)S^2}{\\sigma^2}\\sim\\chi^2(n-1)$',
        '两个总体（容量 $n_1,n_2$）：',
        '④$\\dfrac{(\bar X_1-\\bar X_2)-(\\mu_1-\\mu_2)}{\\sqrt{\\frac{\\sigma_1^2}{n_1}+\\frac{\\sigma_2^2}{n_2}}}\\sim N(0,1)$（方差已知）',
        '⑤$\\sigma_1=\\sigma_2=\\sigma$ 未知时，用合并方差 $S_w^2$ 得 $t(n_1+n_2-2)$',
        '⑥$\\dfrac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2}\\sim F(n_1-1,n_2-1)$',
        '组装技巧：把待判统计量「拆成」上面某个标准形式，多退少补地配系数'
      ],
      keys: [
        '单样本三结论：$\\frac{\\bar X-\\mu}{\\sigma/\\sqrt n}\\sim N(0,1)$、$\\frac{\\bar X-\\mu}{S/\\sqrt n}\\sim t(n-1)$、$\\frac{(n-1)S^2}{\\sigma^2}\\sim\\chi^2(n-1)$',
        '双样本：$\\frac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2}\\sim F(n_1-1,n_2-1)$',
        '合并方差 $S_w^2=\\dfrac{(n_1-1)S_1^2+(n_2-1)S_2^2}{n_1+n_2-2}$，$\\frac{(n_1+n_2-2)S_w^2}{\\sigma^2}\\sim\\chi^2(n_1+n_2-2)$',
        '$\\bar X$ 与 $S^2$ 独立（正态总体）——这是所有组装的前提',
        '判分布题的核心动作：**先看分母是 $\\sigma$ 还是 $S$**，决定用 $N$ 还是 $t$'
      ],
      traps: [
        '分母用 $S$ 却查标准正态表（应查 $t(n-1)$）',
        '自由度写成 $n$ 而非 $n-1$',
        '双样本时把 $\\sigma_1^2$、$\\sigma_2^2$ 直接相加而不除 $n_i$'
      ],
      eg: [{
        tag: '例8.5',
        q: '设 $X_1,\\dots,X_{16}$ 来自 $N(\\mu,\\sigma^2)$，$\\sigma^2$ 未知，求 $\\dfrac{\\bar X-\\mu}{S/4}$ 的分布',
        a: '$\\dfrac{\\bar X-\\mu}{S/\\sqrt{16}}=\\dfrac{\\bar X-\\mu}{S/4}\\sim t(15)$。即自由度 $n-1=15$ 的 $t$ 分布。'
      }]
    }
  ]
};

window.KB_ZY_CH['gl9-09'] = {
  id: 'gl9-09', book: 'gl9', title: '参数估计与假设检验', page: 70, ch: 'gl-7',
  intro: '统计的收官讲。张宇把它拆成四块：点估计（矩估计、最大似然）、评价（无偏/有效/一致）、区间估计、假设检验与两类错误。**数一和数三的考点不同**（数一要估计量的评价与两类错误，数三要估计量的数字特征），复习时要看清自己考哪边。',
  goals: [
    { tag: 'O₁', name: '点估计与评价', note: '矩估计（代样本矩）、最大似然（求导）、评价三标准（无偏、有效、一致）。' },
    { tag: 'O₂', name: '区间估计', note: '枢轴量法：找一个分布已知且不含未知参数的量，反解出区间。' },
    { tag: 'O₃', name: '假设检验', note: '原假设、备择假设、显著性水平、拒绝域。核心是「小概率原理」。' },
    { tag: 'O₄', name: '两类错误', note: '第一类「弃真」（概率 $\\alpha$）、第二类「取伪」（概率 $\\beta$）。$\\alpha$ 减小则 $\\beta$ 增大。' }
  ],
  topics: [
    {
      id: 'gl9-09-01', goal: 0, no: '1', name: '矩估计', page: 70, ex: ['例9.1'],
      pointIds: ['gl-7-k1'],
      signal: '题目说「用矩估计法求」「求矩估计量」。',
      steps: [
        '写出总体的一阶矩 $E(X)$（含未知参数）',
        '令其等于样本一阶矩 $\\bar X$：$E(X)=\\bar X$',
        '若有 $k$ 个参数，还需 $k$ 阶矩：$E(X^k)=\\frac1n\\sum X_i^k$',
        '解方程组得参数的矩估计量 $\\hat\\theta$',
        '把 $\\hat\\theta$ 中的 $\\bar X$ 写成 $\\bar X$（估计量）或代入观测值（估计值）',
        '检查估计量是否合理（如方差估计应为正）'
      ],
      keys: [
        '矩估计的核心等式：**总体矩 = 样本矩**',
        '一阶矩：$E(X)=\\bar X$；二阶矩：$E(X^2)=\\frac1n\\sum X_i^2$',
        '$k$ 个未知参数要列 $k$ 个方程',
        '理论依据是辛钦大数定律（样本矩依概率收敛于总体矩）',
        '矩估计不唯一（用一阶矩还是二阶矩可以选），但通常取低阶',
        '矩估计不一定无偏（如 $E(\\widehat{\\sigma^2})$ 常有偏）'
      ],
      traps: [
        '用二阶中心矩 $E(X-EX)^2$ 与 $B_2$ 配对时搞错（$E(X^2)$ 对 $\\frac1n\\sum X_i^2$）',
        '参数个数与方程个数不匹配',
        '把估计量写成估计值（题目问「估计量」时应保留 $\\bar X$）'
      ],
      eg: [{
        tag: '例9.1',
        q: '设 $X\\sim E(\\lambda)$，$X_1,\\dots,X_n$ 为样本，求 $\\lambda$ 的矩估计量',
        a: '$E(X)=\\dfrac1\\lambda$。令 $\\dfrac1\\lambda=\\bar X$，得 $\\hat\\lambda=\\dfrac{1}{\\bar X}$。'
      }]
    },
    {
      id: 'gl9-09-02', goal: 0, no: '2', name: '最大似然估计', page: 71, ex: ['例9.2', '例9.3'],
      pointIds: ['gl-7-k2'],
      signal: '题目说「求最大似然估计」「MLE」。这是数一、数三都必考的题型。',
      steps: [
        '写出似然函数 $L(\\theta)=\\prod_{i=1}^n f(x_i;\\theta)$（离散型用 $\\prod P(X=x_i)$）',
        '取对数：$\\ln L=\\sum\\ln f(x_i;\\theta)$',
        '对 $\\theta$ 求导，令 $\\dfrac{d\\ln L}{d\\theta}=0$',
        '解出 $\\hat\\theta$',
        '**必须验证**是最大值（二阶导 $<0$，或从单调性判断）',
        '若 $L$ 关于 $\\theta$ 单调（无驻点），则最大值在边界取到——这类题（如均匀分布 $U(0,\\theta)$）要单独处理'
      ],
      keys: [
        '似然函数 $L(\\theta)=\\prod f(x_i;\\theta)$，是「观测到这些样本的概率（密度）」',
        '取对数是标准操作：把乘积变成求和，求导更容易',
        '不变性：若 $\\hat\\theta$ 是 $\\theta$ 的 MLE，则 $g(\\hat\\theta)$ 是 $g(\\theta)$ 的 MLE',
        '$U(0,\\theta)$ 的 MLE 是 $\\hat\\theta=X_{(n)}$（最大值），不是 $2\\bar X$——因为 $L$ 关于 $\\theta$ 单调递减',
        'MLE 不一定无偏（$X_{(n)}$ 是 $\\theta$ 的有偏估计）',
        '指数族情形下 MLE 与矩估计常一致'
      ],
      traps: [
        '忘记取对数直接求导（计算量暴增且易错）',
        '求出驻点不验证是否为最大值',
        '支撑集依赖参数时仍用求导（如 $U(0,\\theta)$、$f(x)=\\theta x^{\\theta-1}$ 需注意 $x_i$ 的范围）'
      ],
      eg: [{
        tag: '例9.2',
        q: '设 $X\\sim E(\\lambda)$，$X_1,\\dots,X_n$ 为样本，求 $\\lambda$ 的最大似然估计',
        a: '$L(\\lambda)=\\prod\\lambda e^{-\\lambda x_i}=\\lambda^n e^{-\\lambda\\sum x_i}$。$\\ln L=n\\ln\\lambda-\\lambda\\sum x_i$。$\\dfrac{d\\ln L}{d\\lambda}=\\dfrac n\\lambda-\\sum x_i=0$，得 $\\hat\\lambda=\\dfrac{n}{\\sum x_i}=\\dfrac{1}{\\bar x}$。二阶导 $-\\frac{n}{\\lambda^2}<0$，确为最大值。'
      }]
    },
    {
      id: 'gl9-09-03', goal: 0, no: '3', name: '估计量的评价：无偏、有效、一致', page: 74, ex: ['例9.4'],
      pointIds: ['gl-7-k3'],
      signal: '题目问「是否为无偏估计」「哪个更有效」「是否一致」。数一重点。',
      steps: [
        '无偏：验证 $E(\\hat\\theta)=\\theta$',
        '有效：比较方差，方差小者更有效',
        '一致（相合）：验证 $\\hat\\theta\\xrightarrow{P}\\theta$（通常用 $E\\to\\theta$ 且 $D\\to0$）',
        '若 $\\hat\\theta$ 有偏，可修正为无偏（如 $\\frac{n}{n-1}S^2$ 型）',
        '求 $E(\\hat\\theta)$ 时常用 $E(\\bar X)=\\mu$、$E(S^2)=\\sigma^2$、$E(X_{(n)})=\\frac{n}{n+1}\\theta$',
        '判断「更有效」时只比较方差，不比较偏差'
      ],
      keys: [
        '无偏：$E(\\hat\\theta)=\\theta$',
        '有效：$\\hat\\theta_1$ 比 $\\hat\\theta_2$ 有效 $\\iff D(\\hat\\theta_1)<D(\\hat\\theta_2)$（且都无偏）',
        '一致：$\\hat\\theta\\xrightarrow{P}\\theta$；充分条件 $E(\\hat\\theta)\\to\\theta$ 且 $D(\\hat\\theta)\\to0$',
        '$\\bar X$ 是 $\\mu$ 的无偏、一致估计；$S^2$ 是 $\\sigma^2$ 的无偏估计',
        '$B_2=\\frac1n\\sum(X_i-\\bar X)^2$ 是 $\\sigma^2$ 的有偏估计（$E(B_2)=\\frac{n-1}{n}\\sigma^2$）',
        '$X_{(n)}$ 是 $\\theta$ 的有偏估计（$E=\\frac{n}{n+1}\\theta$），但修正后 $\\frac{n+1}{n}X_{(n)}$ 无偏',
        '一致估计不一定无偏（如 $B_2$ 一致但有偏）'
      ],
      traps: [
        '把「无偏」与「一致」混为一谈',
        '比较有效性时用有偏估计（应只比较无偏估计的方差）',
        '忘记 $B_2$ 的分母是 $n$（有偏）'
      ],
      eg: [{
        tag: '例9.4',
        q: '设 $X_1,\\dots,X_n$ 来自 $N(\\mu,\\sigma^2)$，判断 $S^2$ 与 $B_2$ 谁是 $\\sigma^2$ 的无偏估计',
        a: '$E(S^2)=\\sigma^2$，故 $S^2$ 无偏。$E(B_2)=\\dfrac{n-1}{n}\\sigma^2\\neq\\sigma^2$，故 $B_2$ 有偏（但 $B_2$ 是一致估计，因 $\\frac{n-1}{n}\\to1$）。'
      }]
    },
    {
      id: 'gl9-09-04', goal: 1, no: '1', name: '单个正态总体均值与方差的置信区间', page: 76, ex: ['例9.5'],
      pointIds: ['gl-7-k4'],
      signal: '题目给「置信度 $1-\\alpha$」「求置信区间」。数一、数三都考。',
      steps: [
        '选枢轴量：一个含待估参数但**分布已知且不含其他未知参数**的量',
        '情形一：$\\sigma$ 已知，估 $\\mu$ → 枢轴量 $\\dfrac{\\bar X-\\mu}{\\sigma/\\sqrt n}\\sim N(0,1)$',
        '情形二：$\\sigma$ 未知，估 $\\mu$ → 枢轴量 $\\dfrac{\\bar X-\\mu}{S/\\sqrt n}\\sim t(n-1)$',
        '情形三：估 $\\sigma^2$ → 枢轴量 $\\dfrac{(n-1)S^2}{\\sigma^2}\\sim\\chi^2(n-1)$',
        '写 $P(\\text{枢轴量落在两分位点之间})=1-\\alpha$',
        '反解出参数的区间',
        '注意双侧用 $\\alpha/2$ 分位点，单侧用 $\\alpha$'
      ],
      keys: [
        '$\\sigma$ 已知：$\\mu$ 的 $1-\\alpha$ 置信区间为 $\\bar X\\pm z_{\\alpha/2}\\dfrac{\\sigma}{\\sqrt n}$',
        '$\\sigma$ 未知：$\\bar X\\pm t_{\\alpha/2}(n-1)\\dfrac{S}{\\sqrt n}$',
        '$\\sigma^2$ 的置信区间：$\\left(\\dfrac{(n-1)S^2}{\\chi^2_{\\alpha/2}(n-1)},\\ \\dfrac{(n-1)S^2}{\\chi^2_{1-\\alpha/2}(n-1)}\\right)$（注意两个分位点位置**不对称**）',
        '置信区间长度 $\\propto\\dfrac{1}{\\sqrt n}$——样本量增大 4 倍，长度减半',
        '置信度越高，区间越宽（矛盾）',
        '$\\sigma^2$ 的区间上下限分母要「反着放」：上限用小的分位点'
      ],
      traps: [
        '$\\sigma^2$ 的置信区间两个分位点放反（这是最高频错误）',
        '$\\sigma$ 未知却用 $z$ 分位点（应查 $t(n-1)$）',
        '双侧写成 $z_\\alpha$ 而非 $z_{\\alpha/2}$'
      ],
      eg: [{
        tag: '例9.5',
        q: '设 $X\\sim N(\\mu,\\sigma^2)$，$n=16$，$\\bar x=10$，$\\sigma=2$，求 $\\mu$ 的 $95\\%$ 置信区间（$z_{0.025}=1.96$）',
        a: '$\\sigma$ 已知，用 $\\bar x\\pm z_{0.025}\\dfrac{\\sigma}{\\sqrt n}=10\\pm1.96\\times\\dfrac{2}{4}=10\\pm0.98$。即 $(9.02,\\ 10.98)$。'
      }]
    },
    {
      id: 'gl9-09-05', goal: 2, no: '1', name: '假设检验的基本思想与原假设', page: 78, ex: ['例9.6'],
      pointIds: ['gl-7-k5'],
      signal: '题目出现「检验是否成立」「显著性水平 $\\alpha$」「拒绝 $H_0$」。',
      steps: [
        '提出原假设 $H_0$（通常为「无差异」「等于某值」）与备择假设 $H_1$',
        '选择检验统计量（与置信区间用的是同一个枢轴量）',
        '在 $H_0$ 成立下确定统计量的分布',
        '由显著性水平 $\\alpha$ 定拒绝域（小概率事件发生的区域）',
        '代入样本值，看是否落入拒绝域',
        '下结论：拒绝 $H_0$（有显著证据）或不拒绝 $H_0$（证据不足）',
        '注意：**不拒绝 $H_0$ 不等于 $H_0$ 成立**'
      ],
      keys: [
        '小概率原理：小概率事件在一次试验中几乎不发生',
        '显著性水平 $\\alpha$：犯第一类错误的概率上限',
        '双侧检验拒绝域 $|t|>t_{\\alpha/2}$；单侧 $t>t_\\alpha$ 或 $t<-t_\\alpha$',
        '「不拒绝 $H_0$」只说明证据不足，**不能**说 $H_0$ 正确',
        '$H_0$ 与 $H_1$ 的地位不对等：$H_0$ 是「受保护」的假设',
        '检验与置信区间是对偶的：$\\mu_0$ 落在 $1-\\alpha$ 置信区间内 $\\iff$ 不拒绝 $H_0:\\mu=\\mu_0$'
      ],
      traps: [
        '把「不拒绝」说成「接受」（措辞上不等价）',
        '备择假设方向选错（题目说「是否偏高」应单侧）',
        '把 $\\alpha$ 当成立即错的概率（它是上限，且只在 $H_0$ 真时才有意义）'
      ],
      eg: [{
        tag: '例9.6',
        q: '设 $X\\sim N(\\mu,4)$，$n=16$，$\\bar x=10$，检验 $H_0:\\mu=9$ 与 $H_1:\\mu\\neq9$，$\\alpha=0.05$（$z_{0.025}=1.96$）',
        a: '检验统计量 $Z=\\dfrac{\\bar X-9}{2/4}=\\dfrac{\\bar X-9}{0.5}$。代入 $\\bar x=10$ 得 $Z=2$。双侧拒绝域 $|Z|>1.96$，$2>1.96$，故**拒绝** $H_0$。（等价地，$\\mu_0=9$ 不在 $(9.02,10.98)$ 内。）'
      }]
    },
    {
      id: 'gl9-09-06', goal: 2, no: '2', name: '两类错误', page: 80, ex: ['例9.7'],
      pointIds: ['gl-7-k6'],
      signal: '题目问「第一类错误」「第二类错误」「犯错误的概率」。数一重点。',
      steps: [
        '第一类错误（弃真）：$H_0$ 真但被拒绝，概率 $\\alpha$',
        '第二类错误（取伪）：$H_0$ 假但未被拒绝，概率 $\\beta$',
        '算 $\\beta$：在**具体的 $H_1$ 取值**下，求「统计量落在接受域」的概率',
        '写 $\\beta=P(\\text{不拒绝}H_0\\mid \\mu=\\mu_1)$，$\\mu_1$ 是 $H_1$ 中的具体值',
        '样本量固定时，$\\alpha$ 减小 $\\Rightarrow$ $\\beta$ 增大（此消彼长）',
        '要同时减小两类错误，只能增大样本量 $n$'
      ],
      keys: [
        '第一类错误「弃真」：$P(\\text{拒绝}H_0\\mid H_0\\text{真})=\\alpha$',
        '第二类错误「取伪」：$P(\\text{不拒绝}H_0\\mid H_0\\text{假})=\\beta$',
        '$\\beta$ 的计算必须指定 $H_1$ 的具体参数值（否则无法算）',
        '此消彼长：$\\alpha$ 减小则 $\\beta$ 增大（$n$ 固定）',
        '同时减小两类错误 $\\Rightarrow$ 增大 $n$',
        '「拒绝」是强结论（有证据），「不拒绝」是弱结论（无证据）',
        '功效函数 $=1-\\beta$（正确拒绝的概率）'
      ],
      traps: [
        '$\\beta$ 的计算不指定 $H_1$ 的具体值',
        '把 $\\alpha$ 与 $\\beta$ 的「条件」搞反',
        '认为 $\\alpha+\\beta=1$（不成立）'
      ],
      eg: [{
        tag: '例9.7',
        q: '设 $X\\sim N(\\mu,1)$，$n=9$，检验 $H_0:\\mu=0$ 与 $H_1:\\mu=1$，拒绝域为 $\\bar X>0.645$。求 $\\alpha$ 与 $\\beta$',
        a: '$\\bar X\\sim N(\\mu,\\frac19)$。$\\alpha=P(\\bar X>0.645\\mid\\mu=0)=P\\left(Z>\\frac{0.645}{1/3}\\right)=P(Z>1.935)\\approx0.0265$。$\\beta=P(\\bar X\\le0.645\\mid\\mu=1)=P\\left(Z\\le\\frac{0.645-1}{1/3}\\right)=P(Z\\le-1.065)\\approx0.143$。'
      }]
    }
  ]
};

window.KB_ZY_CH['gl9-ap'] = {
  id: 'gl9-ap', book: 'gl9', title: '附录：条件数字特征', page: 82, ch: 'gl-4',
  intro: '张宇把这个内容放到附录，但它是数一的**必考点**（数三也常考）。核心是两个公式：全期望公式 $E(X)=E[E(X\\mid Y)]$ 和全方差公式 $D(X)=E[D(X\\mid Y)]+D[E(X\\mid Y)]$。前者的直观含义是「分情况加权平均」，后者是「总波动 = 组内波动 + 组间波动」。',
  goals: [
    { tag: 'O₁', name: '条件期望', note: '给定 $Y=y$ 后 $X$ 的期望。它是 $y$ 的函数，记作 $E(X\\mid Y=y)$；把 $y$ 换成 $Y$ 得随机变量 $E(X\\mid Y)$。' },
    { tag: 'O₂', name: '全期望公式与条件方差', note: '$E(X)=E[E(X\\mid Y)]$；$D(X)=E[D(X\\mid Y)]+D[E(X\\mid Y)]$。这两个公式能省掉大量二重积分。' }
  ],
  topics: [
    {
      id: 'gl9-ap-01', goal: 0, no: '1', name: '条件期望的定义与计算', page: 82, ex: ['例A.1'],
      pointIds: ['gl-4-k6'],
      signal: '题目出现 $E(X\\mid Y=y)$、$E(X\\mid Y)$。可能是离散（条件分布律）、连续（条件密度），也可能只是「已知 $Y=y$ 时 $X$ 的分布类型」。',
      steps: [
        '离散：$E(X\\mid Y=y_j)=\\sum_i x_i\\,P(X=x_i\\mid Y=y_j)$',
        '连续：$E(X\\mid Y=y)=\\int_{-\\infty}^{+\\infty}x\\,f_{X\\mid Y}(x\\mid y)dx$',
        '若题目直接说「给定 $Y=y$ 时 $X\\sim$ 某分布」，直接用该分布的期望公式即可（不必积分）',
        '把结果中的 $y$ 换成 $Y$，得随机变量 $E(X\\mid Y)$',
        '再求 $E[E(X\\mid Y)]$ 时可用全期望公式',
        '注意 $E(X\\mid Y)$ 是 $Y$ 的函数，不是常数'
      ],
      keys: [
        '$E(X\\mid Y=y)=\\int xf_{X\\mid Y}(x\\mid y)dx$（连续）；$=\\sum x_ip_{i\\mid j}$（离散）',
        '$E(X\\mid Y)$ 是**随机变量**（$Y$ 的函数），$E(X\\mid Y=y)$ 是**数**',
        '$E(X\\mid Y=y)$ 关于 $y$ 线性 $\\iff$ 二维正态（此时是回归直线）',
        '条件期望的性质：$E(aX+b\\mid Y)=aE(X\\mid Y)+b$',
        '若 $X,Y$ 独立，则 $E(X\\mid Y)=E(X)$（条件期望退化为无条件）',
        '$E(g(Y)X\\mid Y)=g(Y)E(X\\mid Y)$（「已知的可以提出来」）'
      ],
      traps: [
        '把 $E(X\\mid Y)$ 当成常数',
        '独立时仍去算条件密度（应直接用 $E(X)$）',
        '条件密度的分母用错（应为边缘密度）'
      ],
      eg: [{
        tag: '例A.1',
        q: '设 $X\\sim U(0,1)$，给定 $X=x$ 时 $Y\\sim U(0,x)$，求 $E(Y\\mid X=x)$',
        a: '给定 $X=x$，$Y\\sim U(0,x)$，故 $E(Y\\mid X=x)=\\dfrac{0+x}{2}=\\dfrac x2$。于是 $E(Y\\mid X)=\\dfrac X2$（这是随机变量）。'
      }]
    },
    {
      id: 'gl9-ap-02', goal: 1, no: '1', name: '全期望公式', page: 83, ex: ['例A.2'],
      pointIds: ['gl-4-k6'],
      signal: '要求 $E(X)$ 但 $X$ 的分布难求，而「给定 $Y$ 后 $X$ 的分布」容易写出。典型：分层、分阶段、随机个数的和。',
      steps: [
        '找一个「中间变量」$Y$，使得给定 $Y$ 后 $X$ 的分布已知',
        '算 $E(X\\mid Y)$（含 $Y$ 的表达式）',
        '再对 $Y$ 求期望：$E(X)=E[E(X\\mid Y)]$',
        '离散 $Y$：$E(X)=\\sum_j E(X\\mid Y=y_j)P(Y=y_j)$',
        '连续 $Y$：$E(X)=\\int E(X\\mid Y=y)f_Y(y)dy$',
        '随机和的情形：$E\\left(\\sum_{i=1}^N X_i\\right)=E(N)E(X)$（$N$ 与 $X_i$ 独立）'
      ],
      keys: [
        '全期望：$E(X)=E[E(X\\mid Y)]=\\sum_j E(X\\mid Y=y_j)P(Y=y_j)$',
        '随机和：$N$ 与 $\\{X_i\\}$ 独立时 $E\\left(\\sum_{i=1}^N X_i\\right)=E(N)E(X_1)$',
        '全期望公式也常写成「分层加权平均」——这正是它直观的来源',
        '它避免了直接求 $X$ 的边缘分布',
        '若 $X,Y$ 独立，$E(X\\mid Y)=E(X)$，公式退化为恒等式',
        '全期望对任意函数也成立：$E[g(X)]=E[E(g(X)\\mid Y)]$'
      ],
      traps: [
        '把 $E[E(X\\mid Y)]$ 算成 $E(X\\mid Y)$',
        '中间变量 $Y$ 选得不合适，导致 $E(X\\mid Y)$ 仍难算',
        '随机和公式忘记 $N$ 与 $X_i$ 独立的前提'
      ],
      eg: [{
        tag: '例A.2',
        q: '设 $X\\sim U(0,1)$，给定 $X=x$ 时 $Y\\sim U(0,x)$，求 $E(Y)$',
        a: '由例A.1，$E(Y\\mid X)=\\dfrac X2$。由全期望公式：$E(Y)=E\\left(\\dfrac X2\\right)=\\dfrac12E(X)=\\dfrac12\\cdot\\dfrac12=\\dfrac14$。'
      }]
    },
    {
      id: 'gl9-ap-03', goal: 1, no: '2', name: '条件方差与全方差公式', page: 85, ex: ['例A.3'],
      pointIds: ['gl-4-k6'],
      signal: '题目要求 $D(X)$ 而 $X$ 的分布难求，但「给定 $Y$ 后 $X$ 的分布」已知。或要求 $D(X\\mid Y)$。',
      steps: [
        '算 $D(X\\mid Y)=E(X^2\\mid Y)-[E(X\\mid Y)]^2$',
        '算 $E[D(X\\mid Y)]$（先对 $X$ 求条件方差，再对 $Y$ 求期望）',
        '算 $D[E(X\\mid Y)]$（把 $E(X\\mid Y)$ 当作 $Y$ 的函数求方差）',
        '$D(X)=E[D(X\\mid Y)]+D[E(X\\mid Y)]$',
        '直观含义：总波动 = 组内波动（平均）+ 组间波动',
        '也可用 $D(X)=E(X^2)-[E(X)]^2$，其中 $E(X^2)=E[E(X^2\\mid Y)]$'
      ],
      keys: [
        '$D(X\\mid Y)=E(X^2\\mid Y)-[E(X\\mid Y)]^2$',
        '全方差公式：$D(X)=E[D(X\\mid Y)]+D[E(X\\mid Y)]$',
        '两项都非负，故 $D(X)\\ge D[E(X\\mid Y)]$（条件期望只会「压缩」方差）',
        '$E(X^2)=E[E(X^2\\mid Y)]$（全期望公式用在 $X^2$ 上）',
        '随机和的方差：$D\\left(\\sum_{i=1}^N X_i\\right)=E(N)D(X)+D(N)[E(X)]^2$',
        '「组内 + 组间」的分解是方差分析的理论基础'
      ],
      traps: [
        '把 $E[D(X\\mid Y)]$ 与 $D[E(X\\mid Y)]$ 搞反',
        '忘记 $D[E(X\\mid Y)]$ 是对 $Y$ 求方差',
        '随机和方差公式漏掉第二项 $D(N)[E(X)]^2$'
      ],
      eg: [{
        tag: '例A.3',
        q: '设 $X\\sim U(0,1)$，给定 $X=x$ 时 $Y\\sim U(0,x)$，求 $D(Y)$',
        a: '$D(Y\\mid X=x)=\\dfrac{x^2}{12}$，故 $E[D(Y\\mid X)]=E\\left(\\dfrac{X^2}{12}\\right)=\\dfrac{1}{12}E(X^2)=\\dfrac{1}{12}\\cdot\\dfrac13=\\dfrac1{36}$。又 $E(Y\\mid X)=\\dfrac X2$，故 $D[E(Y\\mid X)]=D\\left(\\dfrac X2\\right)=\\dfrac14\\cdot\\dfrac1{12}=\\dfrac1{48}$。于是 $D(Y)=\\dfrac1{36}+\\dfrac1{48}=\\dfrac{4+3}{144}=\\dfrac7{144}$。'
      }]
    }
  ]
};
