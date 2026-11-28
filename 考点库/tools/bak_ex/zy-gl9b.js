/* 张宇概率 9 讲 · 题型卡（第 5—7 讲）
   页码 = 书内页（PDF 页 = 书内页 + 11）
*/
window.KB_ZY_CH = window.KB_ZY_CH || {};

window.KB_ZY_CH['gl9-05'] = {
  id: 'gl9-05', book: 'gl9', title: '多维随机变量函数的分布', page: 36, ch: 'gl-3',
  intro: '这一讲的分类轴特别干脆：**看输入几维、输出几维**。四个格子（多维→一维、一维→多维、多维→多维）各有固定套路。张宇强调的核心是「分布函数法再次成为万能工具」——卷积公式只是它在求和情形的简化，一旦不是求和（如 $XY$、$X/Y$）就必须回到分布函数。',
  goals: [
    { tag: 'O₁', name: '多维 → 一维', note: '求 $Z=g(X,Y)$ 的分布。求和用卷积，其他（积、商、最值）一律用分布函数法。' },
    { tag: 'O₂', name: '一维 → 多维', note: '由一个 $X$ 造出 $(X,X)$、$(X,2X)$ 这类。关键结论：**同源必不独立**。' },
    { tag: 'O₃', name: '多维 → 多维', note: '求 $(U,V)=(g_1,g_2)$ 的联合分布。先求联合分布函数，或做变量替换求联合密度。' }
  ],
  topics: [
    {
      id: 'gl9-05-01', goal: 0, no: '1', name: '（离散，离散）→ 离散：卷积', page: 37, ex: ['例5.1'],
      pointIds: ['gl-3-k5'],
      signal: '$X,Y$ 都是离散型，要求 $Z=X+Y$ 的分布律。',
      steps: [
        '列出 $X$ 与 $Y$ 各自的取值',
        '确定 $Z$ 的可能取值（最小到最大，可能有缺项）',
        '对每个 $z$：$P(Z=z)=\\sum_{x}P(X=x)P(Y=z-x)$，其中要求 $x$ 与 $z-x$ 都在各自取值范围内',
        '独立时直接用乘积；不独立时用 $P(X=x,Y=z-x)$',
        '检查 $\\sum_z P(Z=z)=1$'
      ],
      keys: [
        '离散卷积：$P(Z=z)=\\sum_{k}P(X=k)P(Y=z-k)$（要求独立）',
        '不独立时：$P(Z=z)=\\sum_k P(X=k,\\,Y=z-k)$',
        '泊松可加：$X\\sim P(\\lambda_1)$、$Y\\sim P(\\lambda_2)$ 独立 $\\Rightarrow X+Y\\sim P(\\lambda_1+\\lambda_2)$',
        '二项可加：同 $p$ 的 $B(n_1,p)+B(n_2,p)\\sim B(n_1+n_2,p)$',
        '求和范围要按「$X$ 的取值」逐个枚举，别漏端点'
      ],
      traps: [
        '求和时没限制 $z-x$ 落在 $Y$ 的取值范围内',
        '$Z$ 的可能取值漏了（以为一定连续）',
        '不独立却用乘积'
      ],
      eg: [{
        tag: '例5.1',
        q: '设 $X,Y$ 独立，均服从 $P(\\lambda)$，求 $Z=X+Y$ 的分布律',
        a: '$P(Z=k)=\\sum_{i=0}^{k}P(X=i)P(Y=k-i)=\\sum_{i=0}^k\\frac{\\lambda^i e^{-\\lambda}}{i!}\\cdot\\frac{\\lambda^{k-i}e^{-\\lambda}}{(k-i)!}=\\frac{e^{-2\\lambda}}{k!}\\sum_{i=0}^k\\binom ki\\lambda^k=\\frac{(2\\lambda)^k e^{-2\\lambda}}{k!}$。故 $Z\\sim P(2\\lambda)$。'
      }]
    },
    {
      id: 'gl9-05-02', goal: 0, no: '2', name: '（连续，连续）→ 连续：分布函数法与卷积', page: 38, ex: ['例5.2'],
      pointIds: ['gl-3-k5'],
      signal: '$X,Y$ 连续，求 $Z=X+Y$（或 $Z=X-Y$）的密度。这是概率大题的标准题型。',
      steps: [
        '**先画支撑集**与直线 $x+y=z$，看 $z$ 取不同值时交线的位置如何变化',
        '写 $F_Z(z)=P(X+Y\\le z)=\\iint_{x+y\\le z}f(x,y)\\,dxdy$',
        '按 $z$ 的区间分段（直线扫过支撑集的不同部分时积分限会变）',
        '求导得 $f_Z(z)=F_Z\'(z)$',
        '独立时也可直接用卷积：$f_Z(z)=\\int_{-\\infty}^{\\infty}f_X(x)f_Y(z-x)\\,dx$',
        '卷积的积分限由「$x$ 与 $z-x$ 同时在各自支撑集内」确定'
      ],
      keys: [
        '卷积公式（独立）：$f_Z(z)=\\int_{-\\infty}^{+\\infty}f_X(x)f_Y(z-x)dx$',
        '差的密度：$f_{X-Y}(z)=\\int_{-\\infty}^{+\\infty}f_X(x)f_Y(x-z)dx$',
        '正态可加：$X\\sim N(\\mu_1,\\sigma_1^2)$、$Y\\sim N(\\mu_2,\\sigma_2^2)$ 独立 $\\Rightarrow X+Y\\sim N(\\mu_1+\\mu_2,\\sigma_1^2+\\sigma_2^2)$',
        '均匀分布的卷积是「三角形/梯形」密度——$U(0,1)+U(0,1)$ 得三角分布',
        '分段的关键：$z$ 的临界值就是支撑集边界的「和」'
      ],
      traps: [
        '卷积积分限无条件写成 $-\\infty$ 到 $+\\infty$（实际由支撑集截断）',
        '不分段，只给一个表达式（$z$ 在中间段往往成立，两端不成立）',
        '求导时把积分上限的 $z$ 漏掉（莱布尼茨公式）'
      ],
      eg: [{
        tag: '例5.2',
        q: '设 $X,Y$ 独立同服从 $U(0,1)$，求 $Z=X+Y$ 的密度',
        a: '卷积：$f_Z(z)=\\int f_X(x)f_Y(z-x)dx$，要求 $0<x<1$ 且 $0<z-x<1$，即 $\\max(0,z-1)<x<\\min(1,z)$。$0<z<1$ 时积分区间长 $z$，得 $f_Z(z)=z$；$1\\le z<2$ 时区间长 $2-z$，得 $f_Z(z)=2-z$；其余为 $0$。即三角分布。'
      }]
    },
    {
      id: 'gl9-05-03', goal: 0, no: '3', name: '（离散，连续）→ 连续（混合型）', page: 42, ex: ['例5.3'],
      pointIds: ['gl-3-k5'],
      signal: '一个变量离散、一个连续（如 $X$ 取 0/1，$Y$ 连续），要求 $Z=X+Y$ 或 $Z=XY$。',
      steps: [
        '按离散变量的取值**分类讨论**（用全概率公式）',
        '$F_Z(z)=\\sum_k P(X=x_k)P(g(x_k,Y)\\le z\\mid X=x_k)$',
        '每一类内部变成「一维连续型函数的分布」问题',
        '若 $X,Y$ 独立，条件概率就是无条件概率',
        '求导得密度（通常是几个密度函数的加权和）',
        '注意结果可能仍是混合型（有跳跃点）'
      ],
      keys: [
        '按离散变量分类是全概率公式的直接应用',
        '$Z=X+Y$（$X$ 取 $0$ 或 $1$）：$f_Z(z)=P(X=0)f_Y(z)+P(X=1)f_Y(z-1)$',
        '$Z=XY$（$X$ 取 $0/1$）：在 $z=0$ 处有正概率 $P(X=0)$，其余部分为连续',
        '结果可能是「离散 + 连续」的混合型——要分段写出**分布律部分**和**密度部分**',
        '独立时 $f_{XY}(z)=\\int f_X(x)f_Y(z/x)\\frac{1}{|x|}dx$（$x\\neq0$，$X$ 连续时）'
      ],
      traps: [
        '忘记离散部分会贡献一个「点概率」（如 $X=0$ 时 $Z=0$ 的概率为正）',
        '分类时漏掉某个取值',
        '把混合型当成纯连续处理，导致密度积分不等于 1'
      ],
      eg: [{
        tag: '例5.3',
        q: '设 $X$ 取 $0,1$ 概率各 $\\frac12$，$Y\\sim U(0,1)$ 且与 $X$ 独立，求 $Z=X+Y$ 的分布',
        a: '$Z$ 取值在 $[0,2]$。$F_Z(z)=\\frac12P(Y\\le z)+\\frac12P(Y\\le z-1)$。故 $0\\le z<1$ 时 $F_Z=\\frac12 z$；$1\\le z<2$ 时 $F_Z=\\frac12+\\frac12(z-1)=\\frac z2$；$z\\ge2$ 时 $F_Z=1$。密度：$f_Z(z)=\\frac12$（$0<z<1$）与 $\\frac12$（$1<z<2$），即 $Z\\sim U(0,2)$。'
      }]
    },
    {
      id: 'gl9-05-04', goal: 1, no: '1', name: '一维 → 多维', page: 44, ex: ['例5.4'],
      pointIds: ['gl-3-k5'],
      signal: '由同一个 $X$ 构造出两个变量，如 $(X,X)$、$(X,2X)$、$(X,X^2)$，或由 $n$ 次独立重复试验造出 $(X_1,X_2)$。',
      steps: [
        '确认两个分量是否来自**同一次试验**',
        '同源（如 $(X,X)$）：联合分布集中在直线 $y=x$ 上，没有联合密度',
        '同源必不独立：$P(X\\le a, X\\le b)=P(X\\le\\min(a,b))\\neq F(a)F(b)$（一般情形）',
        '不同次试验（$X_1,X_2$ 独立）：联合分布 $=F(x_1)F(x_2)$，独立',
        '若要求 $P(g(X_1,X_2)\\le z)$，按独立处理即可'
      ],
      keys: [
        '**同源的随机变量一定不独立**（这是最容易被忽略的结论）',
        '$(X,X)$ 没有二维联合密度（支撑集是零面积直线）',
        '若 $X,Y$ 独立，则 $f(x,y)=f_X(x)f_Y(y)$，联合分布函数可分离',
        '「一维→多维」的常见考法：判断独立性、求 $P(X_1<X_2)$',
        '$X_1,\\dots,X_n$ 独立同分布时，$P(X_1=\\max)=P(X_1=\\min)=\\frac1n$（对称性）'
      ],
      traps: [
        '把 $(X,X)$ 当成独立同分布（同分布但不独立）',
        '对 $(X,X)$ 硬求联合密度并积分（应视为退化分布）',
        '混淆「同分布」与「独立」'
      ],
      eg: [{
        tag: '例5.4',
        q: '设 $X\\sim U(0,1)$，判断 $X$ 与 $X^2$ 是否独立',
        a: '不独立。取 $0<a,b<1$，$P(X\\le a,\\ X^2\\le b)=P(X\\le\\min(a,\\sqrt b))=\\min(a,\\sqrt b)$，而 $P(X\\le a)P(X^2\\le b)=a\\sqrt b$，两者一般不等（如 $a=b=\\frac14$ 时左边 $\\frac12$、右边 $\\frac18$）。'
      }]
    },
    {
      id: 'gl9-05-05', goal: 2, no: '1', name: '（多维）→（多维）：联合分布的求法', page: 45, ex: ['例5.5'],
      pointIds: ['gl-3-k5'],
      signal: '要求 $(U,V)=(g_1(X,Y),g_2(X,Y))$ 的联合分布或联合密度。',
      steps: [
        '写 $F_{UV}(u,v)=P(g_1\\le u,\\ g_2\\le v)$，化成 $(X,Y)$ 平面上的区域',
        '在区域上对联合密度积分',
        '或做变量替换：解出 $x=h_1(u,v)$、$y=h_2(u,v)$',
        '算雅可比 $J=\\dfrac{\\partial(x,y)}{\\partial(u,v)}$',
        '$f_{UV}(u,v)=f_{XY}(h_1,h_2)\\cdot|J|$',
        '给出 $(u,v)$ 的取值范围（原支撑集在变换下的像）'
      ],
      keys: [
        '变量替换公式：$f_{UV}(u,v)=f_{XY}(x(u,v),y(u,v))\\cdot|J|$',
        '雅可比 $J=\\begin{vmatrix}x_u&x_v\\\\y_u&y_v\\end{vmatrix}$，取绝对值',
        '常见变换：$U=X+Y,\\ V=X-Y$ 时 $|J|=\\frac12$',
        '先求分布函数再求导更稳妥（尤其区域形状复杂时）',
        '变换必须是一一对应（否则要分片求和）'
      ],
      traps: [
        '雅可比忘记取绝对值',
        '变换不一一对应时没分片',
        '算完联合密度不检查二重积分是否为 1'
      ],
      eg: [{
        tag: '例5.5',
        q: '设 $X,Y$ 独立同服从 $N(0,1)$，令 $U=X+Y$、$V=X-Y$，求 $(U,V)$ 的联合密度并判断独立性',
        a: '逆变换 $x=\\frac{u+v}{2}$、$y=\\frac{u-v}{2}$，$J=-\\frac12$，$|J|=\\frac12$。$f_{XY}=\\frac{1}{2\\pi}e^{-(x^2+y^2)/2}$，而 $x^2+y^2=\\frac{u^2+v^2}{2}$。故 $f_{UV}(u,v)=\\frac{1}{2\\pi}e^{-(u^2+v^2)/4}\\cdot\\frac12=\\frac{1}{4\\pi}e^{-u^2/4}e^{-v^2/4}$，可分离为 $u$ 与 $v$ 的函数之积，故 $U,V$ 独立，且 $U,V\\sim N(0,2)$。'
      }]
    },
    {
      id: 'gl9-05-06', goal: 2, no: '2', name: '最值函数 max / min 的分布', page: 45, ex: ['例5.6'],
      pointIds: ['gl-3-k5'],
      signal: '题目出现 $\\max(X_1,\\dots,X_n)$、$\\min(X_i)$，尤其是 $n$ 个独立同分布样本的最大值/最小值。',
      steps: [
        '用最值关系式转成交并：$\\{\\max\\le z\\}=\\bigcap\\{X_i\\le z\\}$',
        '独立时 $F_{\\max}(z)=\\prod_i F_i(z)$',
        '$F_{\\min}(z)=1-\\prod_i(1-F_i(z))$',
        '同分布时：$F_{\\max}=F^n$，$F_{\\min}=1-(1-F)^n$',
        '求期望：$E(\\max)=\\int_0^{+\\infty}(1-F_{\\max})dz-\\int_{-\\infty}^0F_{\\max}dz$（非负变量可简化为 $\\int_0^{+\\infty}(1-F_{\\max})dz$）',
        '也可先求密度再积分'
      ],
      keys: [
        '$F_{\\max}(z)=\\prod F_i(z)$；$F_{\\min}(z)=1-\\prod(1-F_i(z))$',
        '同分布：$f_{\\max}(z)=nF^{n-1}(z)f(z)$，$f_{\\min}(z)=n(1-F)^{n-1}f(z)$',
        '$Z=\\max$ 时 $P(Z\\le z)=F^n$；$Z=\\min$ 时 $P(Z>z)=(1-F)^n$',
        '$U(0,1)$ 的 $n$ 个样本：$E(\\max)=\\frac{n}{n+1}$，$E(\\min)=\\frac{1}{n+1}$',
        '$\\min$ 与「首次失效时间」的关系：指数分布的最小值仍是指数分布（参数相加）',
        '记忆口诀：**max 走乘积 $F$，min 走乘积 $1-F$**'
      ],
      traps: [
        '$F_{\\min}$ 忘记 $1-(\\cdot)$ 外层',
        '不独立时用乘积',
        '求 $E(\\max)$ 时积分区间用错（要按支撑集分段）'
      ],
      eg: [{
        tag: '例5.6',
        q: '设 $X_1,X_2$ 独立同服从 $U(0,1)$，求 $E[\\max(X_1,X_2)]$',
        a: '$F_{\\max}(z)=z^2$（$0<z<1$），$f_{\\max}(z)=2z$。$E[\\max]=\\int_0^1 z\\cdot2z\\,dz=\\frac23$。'
      }]
    }
  ]
};

window.KB_ZY_CH['gl9-06'] = {
  id: 'gl9-06', book: 'gl9', title: '数字特征', page: 47, ch: 'gl-4',
  intro: '这一讲五个目标，张宇把「独立性 vs 不相关性」单独列成一个目标（O₄），说明这是命题人最爱设坑的地方。核心认知：**独立是分布层面的无关，不相关只是线性无关**。只有二维正态时两者才等价。',
  goals: [
    { tag: 'O₁', name: '数学期望', note: '定义算、$E[g(X)]$ 的公式、分解法、性质。分解法（把 $X$ 拆成指示变量之和）是最省力的技巧。' },
    { tag: 'O₂', name: '方差', note: '$D(X)=E(X^2)-[E(X)]^2$。求 $D$ 的关键是先算 $E(X^2)$，别硬套定义。' },
    { tag: 'O₃', name: '协方差与相关系数', note: '$\\mathrm{Cov}=E(XY)-E(X)E(Y)$，$\\rho=\\frac{\\mathrm{Cov}}{\\sigma_X\\sigma_Y}$，$|\\rho|\\le1$。' },
    { tag: 'O₄', name: '独立性与不相关性的判定', note: '独立 $\\Rightarrow$ 不相关，反之一般**不成立**；二维正态下两者等价。这是选择题的必考点。' },
    { tag: 'O₅', name: '切比雪夫不等式', note: '已知 $E,D$ 估概率上界。$P(|X-EX|\\ge\\varepsilon)\\le\\frac{D(X)}{\\varepsilon^2}$。' }
  ],
  topics: [
    {
      id: 'gl9-06-01', goal: 0, no: '1', name: '用定义求 E(X)', page: 47, ex: ['例6.1'],
      pointIds: ['gl-4-k1'],
      signal: '给分布律或密度，直接求期望。或者给的是「分段密度」「带绝对值的密度」。',
      steps: [
        '离散：$E(X)=\\sum_i x_ip_i$（绝对收敛才存在）',
        '连续：$E(X)=\\int_{-\\infty}^{+\\infty}xf(x)dx$',
        '按密度分段把积分拆开',
        '含绝对值时按正负分段（$\\int|x|f$）',
        '核对：期望必须落在 $X$ 的取值范围内',
        '注意「期望不存在」的情形（如柯西分布 $\\int|x|f=\\infty$）'
      ],
      keys: [
        '$E(X)=\\sum x_ip_i$（离散）；$E(X)=\\int xf(x)dx$（连续）',
        '期望存在的条件：$\\sum|x_i|p_i<\\infty$ 或 $\\int|x|f(x)dx<\\infty$（**绝对收敛**）',
        '$E(aX+b)=aE(X)+b$',
        '$E(X+Y)=E(X)+E(Y)$（**无需独立**，这是期望最重要的性质）',
        '柯西分布（$f=\\frac{1}{\\pi(1+x^2)}$）的期望不存在，虽然密度关于 0 对称'
      ],
      traps: [
        '用「对称性」断言期望为 0——必须先验证期望存在',
        '分段密度只在中间段积分，漏掉某段',
        '把 $E(X^2)$ 与 $[E(X)]^2$ 混用'
      ],
      eg: [{
        tag: '例6.1',
        q: '设 $X$ 的密度为 $f(x)=\\begin{cases}\\frac x2,&0<x<2\\\\0,&\\text{其他}\\end{cases}$，求 $E(X)$',
        a: '$E(X)=\\int_0^2 x\\cdot\\frac x2\\,dx=\\frac12\\left[\\frac{x^3}{3}\\right]_0^2=\\frac12\\cdot\\frac83=\\frac43$。'
      }]
    },
    {
      id: 'gl9-06-02', goal: 0, no: '2', name: '求 E[g(X)]（无意识统计学家公式）', page: 48, ex: ['例6.2'],
      pointIds: ['gl-4-k1'],
      signal: '要求 $E(X^2)$、$E(e^{X})$、$E\\left(\\frac{1}{X}\\right)$ 等 $X$ 的函数的期望。',
      steps: [
        '离散：$E[g(X)]=\\sum_i g(x_i)p_i$',
        '连续：$E[g(X)]=\\int_{-\\infty}^{+\\infty}g(x)f(x)dx$',
        '**不需要**先求 $g(X)$ 的分布——这是这个公式最大的价值',
        '二元情形：$E[g(X,Y)]=\\iint g(x,y)f(x,y)dxdy$',
        '若 $g$ 分段或含绝对值，按区间拆分积分',
        '特例：$E(X^2)$ 就用 $g(x)=x^2$'
      ],
      keys: [
        'LOTUS：$E[g(X)]=\\int g(x)f(x)dx$，直接对 $x$ 积分',
        '$E(X^2)=\\int x^2f(x)dx$，与 $[E(X)]^2$ 不同',
        '$E[g(X,Y)]=\\iint g(x,y)f(x,y)dxdy$，同样无需先求 $(g)$ 的分布',
        '$D(X)=E(X^2)-[E(X)]^2$，这是求方差的**首选**路径',
        '若 $g$ 非负，可交换积分次序（Tonelli）'
      ],
      traps: [
        '先求 $g(X)$ 的分布再算期望——多绕一大圈且易错',
        '$E(X^2)$ 写成 $[E(X)]^2$',
        '二元情形把 $f(x,y)$ 错写成 $f_X(x)f_Y(y)$（不独立时）'
      ],
      eg: [{
        tag: '例6.2',
        q: '设 $X$ 的密度同例6.1（$f=\\frac x2$，$0<x<2$），求 $D(X)$',
        a: '$E(X^2)=\\int_0^2x^2\\cdot\\frac x2 dx=\\frac12\\cdot\\frac{16}{4}=2$。又 $E(X)=\\frac43$，故 $D(X)=2-\\frac{16}{9}=\\frac29$。'
      }]
    },
    {
      id: 'gl9-06-03', goal: 0, no: '3', name: '用分解法求期望与最值的期望', page: 49, ex: ['例6.3'],
      pointIds: ['gl-4-k1'],
      signal: '计数型问题：「$n$ 个中成功的个数」「配对问题」「至少……」的期望。或要求 $E(\\max)$、$E(\\min)$。',
      steps: [
        '把计数量 $X$ 拆成 $n$ 个指示变量之和：$X=\\sum I_i$',
        '$I_i$ 为第 $i$ 件事发生的示性变量，$E(I_i)=P(A_i)$',
        '用 $E(X)=\\sum E(I_i)=\\sum P(A_i)$——**无需独立性**',
        '对最值：先求 $F_{\\max}$ 或 $F_{\\min}$，再积分求期望',
        '对配对问题：$P(\\text{第 }i\\text{ 个配对})=1/n$，故 $E=\\sum1/n=1$'
      ],
      keys: [
        '$X=\\sum_{i=1}^n I_i\\Rightarrow E(X)=\\sum P(A_i)$——期望的可加性不需要独立',
        '配对问题（$n$ 封信随机装入 $n$ 个信封）：配对数的期望恒为 $1$',
        '$E(\\max)$ 用 $\\int_0^{\\infty}(1-F_{\\max})dz$（非负变量）',
        '$n$ 个 $U(0,1)$ 样本：$E(\\max)=\\frac{n}{n+1}$，$E(\\min)=\\frac{1}{n+1}$',
        '分解法的威力：把「复杂计数」变成「简单概率求和」'
      ],
      traps: [
        '以为分解法需要独立性（其实不需要，这正是它的优势）',
        '示性变量的概率算错',
        '求最值期望时忘了先求分布函数'
      ],
      eg: [{
        tag: '例6.3',
        q: '$n$ 个人随机戴 $n$ 顶帽子，求「戴对自己帽子的人数」的期望',
        a: '设 $X$ 为戴对的人数，$X=\\sum_{i=1}^n I_i$，$I_i$ 表示第 $i$ 人戴对。$P(I_i=1)=\\frac1n$。故 $E(X)=\\sum\\frac1n=n\\cdot\\frac1n=1$，与 $n$ 无关。'
      }]
    },
    {
      id: 'gl9-06-04', goal: 1, no: '1', name: '求方差与方差的性质', page: 50, ex: ['例6.4'],
      pointIds: ['gl-4-k2'],
      signal: '要求 $D(X)$、$D(aX+bY)$，或比较两个变量的稳定性。',
      steps: [
        '先算 $E(X)$ 与 $E(X^2)$',
        '$D(X)=E(X^2)-[E(X)]^2$',
        '线性组合：$D(aX+bY)=a^2D(X)+b^2D(Y)+2ab\\,\\mathrm{Cov}(X,Y)$',
        '独立（或不相关）时交叉项为 0',
        '$D(aX+b)=a^2D(X)$（常数 $b$ 不影响方差）',
        '求 $D(S^2)$ 等复杂量时用 $\\chi^2$ 分布的方差公式'
      ],
      keys: [
        '$D(X)=E(X^2)-[E(X)]^2$',
        '$D(aX+b)=a^2D(X)$（**不是** $a^2D(X)+b$）',
        '$D(X\\pm Y)=D(X)+D(Y)\\pm2\\mathrm{Cov}(X,Y)$',
        '独立时 $D(X\\pm Y)=D(X)+D(Y)$（**加号**，与符号无关）',
        '$D(X)=0\\iff X$ 以概率 1 等于常数 $E(X)$',
        '$D(\\bar X)=\\frac{\\sigma^2}{n}$（样本均值的方差）'
      ],
      traps: [
        '$D(X-Y)$ 写成 $D(X)-D(Y)$——方差永远相加减时是「加」',
        '$D(aX+b)$ 写成 $a^2D(X)+b$',
        '不相关还没确认就用 $D(X+Y)=D(X)+D(Y)$'
      ],
      eg: [{
        tag: '例6.4',
        q: '设 $X,Y$ 独立，$D(X)=2$，$D(Y)=3$，求 $D(2X-3Y+1)$',
        a: '$D(2X-3Y+1)=4D(X)+9D(Y)+0=4\\times2+9\\times3=8+27=35$。（常数 $1$ 不影响；交叉项因独立而为零；系数要平方。）'
      }]
    },
    {
      id: 'gl9-06-05', goal: 2, no: '1', name: '协方差与相关系数', page: 51, ex: ['例6.5'],
      pointIds: ['gl-4-k3'],
      signal: '题目出现 $\\mathrm{Cov}(X,Y)$、$\\rho_{XY}$、或问「线性相关程度」。',
      steps: [
        '算 $E(X)$、$E(Y)$、$E(XY)$',
        '$\\mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y)$',
        '算 $D(X)$、$D(Y)$',
        '$\\rho=\\dfrac{\\mathrm{Cov}(X,Y)}{\\sqrt{D(X)D(Y)}}$',
        '验证 $|\\rho|\\le1$',
        '由 $\\rho$ 的符号判断正/负相关'
      ],
      keys: [
        '$\\mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y)$',
        '$\\rho_{XY}=\\dfrac{\\mathrm{Cov}(X,Y)}{\\sigma_X\\sigma_Y}\\in[-1,1]$',
        '$|\\rho|=1\\iff$ $X,Y$ 以概率 1 成线性关系',
        '$\\mathrm{Cov}(X,X)=D(X)$；$\\mathrm{Cov}(aX+b,cY+d)=ac\\,\\mathrm{Cov}(X,Y)$',
        '$\\mathrm{Cov}(X+Y,Z)=\\mathrm{Cov}(X,Z)+\\mathrm{Cov}(Y,Z)$',
        '$D(X\\pm Y)=D(X)+D(Y)\\pm2\\mathrm{Cov}(X,Y)$（可反解 Cov）',
        '$\\rho$ 只度量**线性**相关，$\\rho=0$ 不代表无关系（如 $Y=X^2$、$X$ 对称）'
      ],
      traps: [
        '$\\rho=0$ 说成「$X,Y$ 独立」——只说明无线性相关',
        '分母用 $D(X)D(Y)$ 而不是 $\\sqrt{D(X)D(Y)}$',
        '忘记 $\\rho$ 的绝对值不超过 1，算出 $1.2$ 也不知有错'
      ],
      eg: [{
        tag: '例6.5',
        q: '设 $X\\sim U(-1,1)$，$Y=X^2$，求 $\\rho_{XY}$',
        a: '$E(X)=0$，$E(Y)=E(X^2)=\\frac13$，$E(XY)=E(X^3)=0$（奇函数对称）。故 $\\mathrm{Cov}(X,Y)=0-0=0$，$\\rho=0$。但 $Y$ 完全由 $X$ 决定，故 $X,Y$ **不独立**。这是「不相关但不独立」的标准反例。'
      }]
    },
    {
      id: 'gl9-06-06', goal: 3, no: '1', name: '独立性与不相关性的判定', page: 52, ex: ['例6.6'],
      pointIds: ['gl-4-k4'],
      signal: '选择题：给出若干断言让判断「独立」「不相关」的关系；或给二维正态参数问独立性。',
      steps: [
        '先明确逻辑链：独立 $\\Rightarrow$ 不相关；不相关 $\\nRightarrow$ 独立',
        '唯一例外：**二维正态**下，不相关 $\\iff$ 独立',
        '判独立：查 $f(x,y)=f_Xf_Y$ 或 $p_{ij}=p_ip_j$（对一切）',
        '判不相关：只需算 $\\mathrm{Cov}=0$',
        '要证「不相关但不独立」，找一个 $Y=g(X)$ 且 $E(X)=0$ 的例子即可',
        '要证「独立必不相关」，用 $E(XY)=E(X)E(Y)$ 直接推'
      ],
      keys: [
        '独立 $\\Rightarrow$ 不相关（即 $\\mathrm{Cov}=0$）——**恒成立**',
        '不相关 $\\nRightarrow$ 独立——反例 $X\\sim U(-1,1)$、$Y=X^2$',
        '二维正态：$\\rho=0\\iff$ 独立（唯一的等价情形）',
        '独立 $\\Rightarrow$ $E(XY)=E(X)E(Y)$，但反之不成立',
        '若 $X,Y$ 独立且同分布，则 $D(X+Y)=2D(X)$',
        '「独立」是分布层面的概念，「不相关」只涉及二阶矩'
      ],
      traps: [
        '把「不相关」当「独立」——最高频的错',
        '忘记「二维正态」这个前提就用等价关系',
        '认为「独立」与「互斥」有关——两者完全不同层次'
      ],
      eg: [{
        tag: '例6.6',
        q: '设 $X\\sim N(0,1)$，$Y=X^2$，判断 $X,Y$ 的独立性与相关性',
        a: '$E(X)=0$，$E(XY)=E(X^3)=0$（正态的三阶矩为 0），$\\mathrm{Cov}=0$，故**不相关**。但 $Y=X^2$ 由 $X$ 唯一决定，显然**不独立**。说明不相关推不出独立。'
      }]
    },
    {
      id: 'gl9-06-07', goal: 4, no: '1', name: '切比雪夫不等式', page: 54, ex: ['例6.7'],
      pointIds: ['gl-4-k5'],
      signal: '题目只给 $E(X)$ 与 $D(X)$（分布未知），要求估计某个概率的上下界。',
      steps: [
        '写出 $P(|X-E(X)|\\ge\\varepsilon)\\le\\dfrac{D(X)}{\\varepsilon^2}$',
        '把题目要估的概率化成 $|X-E(X)|\\ge\\varepsilon$ 的形式',
        '确定 $\\varepsilon$',
        '代入得**上界**；若要下界用 $P(|X-EX|<\\varepsilon)\\ge1-\\dfrac{D(X)}{\\varepsilon^2}$',
        '若要估 $P(X>a)$（单侧），可用 $P(X-E(X)\\ge\\varepsilon)\\le\\dfrac{D(X)}{\\varepsilon^2}$（单侧更紧）',
        '注意：这是**粗糙**估计，不要指望很精确'
      ],
      keys: [
        '切比雪夫：$P(|X-\\mu|\\ge\\varepsilon)\\le\\dfrac{\\sigma^2}{\\varepsilon^2}$',
        '等价形式：$P(|X-\\mu|<\\varepsilon)\\ge1-\\dfrac{\\sigma^2}{\\varepsilon^2}$',
        '单侧版本（马尔可夫型）：$P(X-\\mu\\ge\\varepsilon)\\le\\dfrac{\\sigma^2}{\\sigma^2+\\varepsilon^2}$（更紧，但教材多只考双侧）',
        '要求「至少多少」时，令 $1-\\frac{\\sigma^2}{\\varepsilon^2}\\ge p$ 反解 $\\varepsilon$',
        '切比雪夫不需要知道分布，只需要 $E,D$ 存在',
        '它是大数定律的证明工具（见第 7 讲）'
      ],
      traps: [
        '把不等号方向写反',
        '用切比雪夫去算精确概率（它只是界）',
        '$\\varepsilon$ 与 $\\sigma$ 的单位不匹配（如说「偏离 $2\\sigma$」时 $\\varepsilon=2\\sigma$）'
      ],
      eg: [{
        tag: '例6.7',
        q: '设 $E(X)=10$，$D(X)=4$，用切比雪夫不等式估计 $P(6<X<14)$ 的下界',
        a: '$P(6<X<14)=P(|X-10|<4)\\ge1-\\dfrac{4}{4^2}=1-\\frac14=\\frac34$。故概率至少为 $0.75$。'
      }]
    }
  ]
};

window.KB_ZY_CH['gl9-07'] = {
  id: 'gl9-07', book: 'gl9', title: '大数定律与中心极限定理', page: 57, ch: 'gl-5',
  intro: '这一讲只有 6 页，但概念密度极高。张宇把它压成三句话：**大数定律管「收敛到哪」，中心极限定理管「近似成正态」**。三个大数定律的区别只有一个——条件不同（方差有界 / 伯努利 / 期望存在）。记不住条件就记不住该用哪个。',
  goals: [
    { tag: 'O₁', name: '判别或证明依概率收敛', note: '定义法：$\\forall\\varepsilon>0$，$\\lim P(|X_n-X|\\ge\\varepsilon)=0$。或用切比雪夫不等式作工具。' },
    { tag: 'O₂', name: '用大数定律计算收敛值', note: '三个定律条件不同，别用错：切比雪夫要方差有界、辛钦只要期望存在、伯努利是频率收敛到概率。' },
    { tag: 'O₃', name: '用中心极限定理求概率', note: '标准化 $\\frac{\\sum X_i-n\\mu}{\\sqrt n\\sigma}\\to N(0,1)$。二项分布用棣莫弗–拉普拉斯。' }
  ],
  topics: [
    {
      id: 'gl9-07-01', goal: 0, no: '1', name: '依概率收敛的判别与证明', page: 57, ex: ['例7.1'],
      pointIds: ['gl-5-k1'],
      signal: '题目出现「依概率收敛于」「$X_n\\xrightarrow{P}$」，或要证明某统计量收敛。',
      steps: [
        '写出定义：$\\forall\\varepsilon>0$，$\\lim_{n\\to\\infty}P(|X_n-a|\\ge\\varepsilon)=0$',
        '若要证收敛，通常用切比雪夫：$P(|X_n-a|\\ge\\varepsilon)\\le\\dfrac{E(X_n-a)^2}{\\varepsilon^2}$',
        '只需证 $E(X_n)\\to a$ 且 $D(X_n)\\to0$',
        '若要证**不**收敛，找一个 $\\varepsilon$ 使概率不趋于 0',
        '依概率收敛 $\\Rightarrow$ 依分布收敛；反之不然',
        '连续函数保持依概率收敛：$X_n\\xrightarrow{P}a\\Rightarrow g(X_n)\\xrightarrow{P}g(a)$'
      ],
      keys: [
        '依概率收敛定义：$\\forall\\varepsilon>0$，$P(|X_n-a|\\ge\\varepsilon)\\to0$',
        '充分条件：$E(X_n)\\to a$ 且 $D(X_n)\\to0$（切比雪夫）',
        '依概率收敛是「大概率接近」，不保证「一定接近」',
        '依概率收敛 $\\Rightarrow$ 依分布收敛；反之不成立',
        '若 $X_n\\xrightarrow{P}a$、$Y_n\\xrightarrow{P}b$，则 $X_n\\pm Y_n\\xrightarrow{P}a\\pm b$、$X_nY_n\\xrightarrow{P}ab$',
        '$X_n\\xrightarrow{P}a\\iff$ 对任意 $\\varepsilon$，$P(|X_n-a|<\\varepsilon)\\to1$'
      ],
      traps: [
        '把「依概率收敛」与「几乎必然收敛」混为一谈',
        '用 $D(X_n)\\to0$ 而不用 $E(X_n)\\to a$',
        '只验证 $E(X_n)\\to a$ 就断言收敛（还需方差趋于 0 或其他条件）'
      ],
      eg: [{
        tag: '例7.1',
        q: '设 $X_1,\\dots,X_n$ 独立同分布，$E(X_i)=\\mu$，$D(X_i)=\\sigma^2$，证明 $\\bar X\\xrightarrow{P}\\mu$',
        a: '$E(\\bar X)=\\mu$，$D(\\bar X)=\\frac{\\sigma^2}{n}\\to0$。由切比雪夫：$P(|\\bar X-\\mu|\\ge\\varepsilon)\\le\\dfrac{\\sigma^2}{n\\varepsilon^2}\\to0$。故 $\\bar X\\xrightarrow{P}\\mu$。'
      }]
    },
    {
      id: 'gl9-07-02', goal: 1, no: '1', name: '切比雪夫大数定律', page: 57, ex: ['例7.2'],
      pointIds: ['gl-5-k2'],
      signal: '独立（或不相关）序列、方差**一致有界**，要证样本均值收敛到期望均值。',
      steps: [
        '检查条件：$X_i$ 两两不相关（独立更强），$D(X_i)\\le C$（一致有界）',
        '由不相关性得 $D(\\bar X)=\\dfrac{1}{n^2}\\sum D(X_i)\\le\\dfrac{C}{n}\\to0$',
        '由 $E(\\bar X)=\\dfrac1n\\sum E(X_i)$',
        '用切比雪夫得 $\\bar X-\\dfrac1n\\sum E(X_i)\\xrightarrow{P}0$',
        '若期望相同（不必同分布），则 $\\bar X\\xrightarrow{P}\\mu$'
      ],
      keys: [
        '条件：**两两不相关** + **方差一致有界**',
        '结论：$\\bar X-\\frac1n\\sum E(X_i)\\xrightarrow{P}0$',
        '不要求同分布，只要求期望存在、方差有界',
        '同分布情形退化为辛钦定律',
        '这是三个大数定律中条件最宽（关于分布）但需要方差的'
      ],
      traps: [
        '把「独立」当成必需条件（其实不相关就够）',
        '忘记「方差一致有界」这一条',
        '要求同分布（切比雪夫不需要）'
      ],
      eg: [{
        tag: '例7.2',
        q: '设 $X_i$ 两两不相关，$E(X_i)=0$，$D(X_i)\\le1$，证明 $\\frac1n\\sum X_i\\xrightarrow{P}0$',
        a: '$D\\left(\\frac1n\\sum X_i\\right)=\\frac{1}{n^2}\\sum D(X_i)\\le\\frac{n}{n^2}=\\frac1n\\to0$，且 $E\\left(\\frac1n\\sum X_i\\right)=0$。由切比雪夫：$P\\left(\\left|\\frac1n\\sum X_i\\right|\\ge\\varepsilon\\right)\\le\\frac{1}{n\\varepsilon^2}\\to0$，故收敛于 0。'
      }]
    },
    {
      id: 'gl9-07-03', goal: 1, no: '2', name: '伯努利大数定律（频率收敛于概率）', page: 57, ex: ['例7.3'],
      pointIds: ['gl-5-k2'],
      signal: '题目说「$n$ 次试验中事件 $A$ 发生的频率」，或 $n_A/n$。',
      steps: [
        '设 $n_A$ 为 $A$ 发生的次数，$n_A\\sim B(n,p)$',
        '频率 $\\dfrac{n_A}{n}$ 的期望为 $p$，方差为 $\\dfrac{p(1-p)}{n}$',
        '方差 $\\to0$，故 $\\dfrac{n_A}{n}\\xrightarrow{P}p$',
        '这就是「频率稳定于概率」的严格表述',
        '应用：可用频率估计概率（大样本）'
      ],
      keys: [
        '伯努利大数定律：$\\dfrac{n_A}{n}\\xrightarrow{P}p$',
        '$E\\left(\\dfrac{n_A}{n}\\right)=p$，$D\\left(\\dfrac{n_A}{n}\\right)=\\dfrac{p(1-p)}{n}$',
        '这是切比雪夫定律在二项分布上的特例',
        '为「频率估计概率」提供理论依据',
        '不要求 $p$ 已知'
      ],
      traps: [
        '把「依概率收敛」说成「必然相等」（大数定律不是「$n$ 大就一定等于 $p$」）',
        '方差写成 $\\frac{p(1-p)}{n^2}$',
        '与中心极限定理混用（后者给的是分布近似）'
      ],
      eg: [{
        tag: '例7.3',
        q: '抛硬币 $n$ 次，正面频率 $n_H/n$，问当 $n\\to\\infty$ 时它收敛到什么',
        a: '$n_H\\sim B(n,\\frac12)$，由伯努利大数定律 $\\dfrac{n_H}{n}\\xrightarrow{P}\\dfrac12$。即频率依概率收敛于概率 $\\frac12$。'
      }]
    },
    {
      id: 'gl9-07-04', goal: 1, no: '3', name: '辛钦大数定律', page: 58, ex: ['例7.4'],
      pointIds: ['gl-5-k2'],
      signal: '独立**同分布**，只要求期望存在（方差可以不存在）。',
      steps: [
        '检查条件：独立、同分布、$E(X_i)=\\mu$ 存在',
        '结论：$\\bar X\\xrightarrow{P}\\mu$',
        '不需要方差存在——这是它比切比雪夫强的地方',
        '应用：$\\frac1n\\sum g(X_i)\\xrightarrow{P}E[g(X)]$（只要 $E[g(X)]$ 存在）',
        '矩估计的理论依据就是辛钦定律（用样本矩代替总体矩）'
      ],
      keys: [
        '辛钦：独立同分布 + 期望存在 $\\Rightarrow\\bar X\\xrightarrow{P}\\mu$',
        '不需要方差存在（对比切比雪夫需要方差有界）',
        '推广：$\\frac1n\\sum g(X_i)\\xrightarrow{P}E[g(X)]$',
        '矩估计、频率估计都以它为依据',
        '条件最弱（只要一阶矩），但必须**同分布**'
      ],
      traps: [
        '要求方差存在（辛钦不需要）',
        '忘记「同分布」这一条（切比雪夫反而不需要同分布）',
        '把 $\\bar X\\xrightarrow{P}\\mu$ 写成依分布收敛'
      ],
      eg: [{
        tag: '例7.4',
        q: '设 $X_i$ 独立同服从柯西分布（期望不存在），问 $\\bar X$ 是否依概率收敛',
        a: '不收敛。柯西分布的一阶矩不存在，辛钦定律的条件不满足。事实上柯西分布的样本均值 $\\bar X$ 仍服从柯西分布（与 $n$ 无关），不会退化。这说明「期望存在」这个条件不能省。'
      }]
    },
    {
      id: 'gl9-07-05', goal: 2, no: '1', name: '用中心极限定理近似计算概率', page: 59, ex: ['例7.5'],
      pointIds: ['gl-5-k3'],
      signal: '题目给 $n$ 个独立同分布变量的和，$n$ 较大（$n\\ge30$），要求概率的近似值。',
      steps: [
        '算出单个变量的 $\\mu$ 与 $\\sigma^2$',
        '$\\sum_{i=1}^nX_i$ 的期望为 $n\\mu$，方差为 $n\\sigma^2$',
        '标准化：$\\dfrac{\\sum X_i-n\\mu}{\\sqrt n\\sigma}\\approx N(0,1)$',
        '把要求的概率化成标准正态的区间',
        '用 $\\Phi$ 查表（注意 $\\Phi(-z)=1-\\Phi(z)$）',
        '二项分布 $B(n,p)$：$\\sum$ 就是成功次数，直接用 $\\mu=p$、$\\sigma^2=p(1-p)$'
      ],
      keys: [
        '林德伯格–列维（独立同分布）CLT：$\\dfrac{\\sum X_i-n\\mu}{\\sqrt n\\sigma}\\xrightarrow{d}N(0,1)$',
        '等价形式：$\\dfrac{\\bar X-\\mu}{\\sigma/\\sqrt n}\\approx N(0,1)$',
        '棣莫弗–拉普拉斯（二项）：$\\dfrac{n_A-np}{\\sqrt{np(1-p)}}\\approx N(0,1)$',
        '一般要求 $n\\ge30$；二项分布要求 $np\\ge5$ 且 $n(1-p)\\ge5$',
        '连续性修正：二项用正态近似时，$P(X\\le k)\\approx\\Phi\\left(\\frac{k+0.5-np}{\\sqrt{np(1-p)}}\\right)$',
        'CLT 只给分布近似，不给收敛值（收敛值靠大数定律）'
      ],
      traps: [
        '方差用 $\\sigma^2$ 而不是 $n\\sigma^2$（和的方差要乘 $n$）',
        '分母写成 $\\sigma$ 而非 $\\sqrt n\\sigma$',
        '二项近似时忘记连续性修正（题目若要求精确度高）'
      ],
      eg: [{
        tag: '例7.5',
        q: '设 $X_1,\\dots,X_{100}$ 独立同分布，$E(X_i)=1$，$D(X_i)=4$，用中心极限定理近似求 $P\\left(\\sum X_i>120\\right)$',
        a: '$\\sum X_i$ 的期望 $100$，标准差 $\\sqrt{100\\times4}=20$。$P\\left(\\sum X_i>120\\right)=P\\left(Z>\\frac{120-100}{20}\\right)=P(Z>1)=1-\\Phi(1)=1-0.8413=0.1587$。'
      }]
    },
    {
      id: 'gl9-07-06', goal: 2, no: '2', name: '经验分布函数（仅数学三）', page: 59, ex: ['例7.6'],
      pointIds: ['gl-5-k4'],
      signal: '题目出现「经验分布函数 $F_n(x)$」。数三专有，数一不考。',
      steps: [
        '把 $n$ 个观测值从小到大排序：$X_{(1)}\\le\\cdots\\le X_{(n)}$',
        '$F_n(x)=\\dfrac{\\#\\{i:X_i\\le x\\}}{n}$，即「不超过 $x$ 的观测值所占比例」',
        '分段写：$x<X_{(1)}$ 时为 $0$；$X_{(k)}\\le x<X_{(k+1)}$ 时为 $\\frac kn$；$x\\ge X_{(n)}$ 时为 $1$',
        '格利文科定理：$\\sup_x|F_n(x)-F(x)|\\xrightarrow{P}0$（经验分布一致收敛于真实分布）',
        '数一考生可跳过此题型'
      ],
      keys: [
        '$F_n(x)=\\dfrac1n\\sum_{i=1}^n I(X_i\\le x)$',
        '格利文科定理：$F_n$ 一致依概率收敛于 $F$',
        '这是「用样本推断总体分布」的理论基础',
        '$F_n(x)$ 是阶梯函数，跳跃高度为 $\\frac1n$（有重复观测时更高）',
        '仅数三要求'
      ],
      traps: [
        '把 $F_n(x)$ 与真实 $F(x)$ 混为一谈',
        '排序后分段点写错',
        '数一考生花时间学这一节'
      ],
      eg: [{
        tag: '例7.6',
        q: '样本观测值为 $1,2,2,3$，写出经验分布函数 $F_4(x)$',
        a: '排序后 $1,2,2,3$。$x<1$ 时 $F_4=0$；$1\\le x<2$ 时 $F_4=\\frac14$；$2\\le x<3$ 时 $F_4=\\frac34$（两个 $2$）；$x\\ge3$ 时 $F_4=1$。'
      }]
    }
  ]
};
