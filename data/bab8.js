window.CHAPTERS.push({
  number: 8,
  title: "Ordinary Differential Equations: Initial Value Problem",
  summary: "Transformasi ODE orde-n menjadi sistem orde-1, IVP vs BVP, Taylor Series Method, Euler (RK1), Runge-Kutta Orde 2 (Modified Euler, Heun, Ralston), Runge-Kutta Orde 4 (RK4), serta Akurasi & Instabilitas Numerik (Pendulum).",
  subbabs: [
    {
      id: "8-1",
      code: "8.1",
      title: "Pengenalan ODE (IVP vs BVP) & Taylor Series Method",
      conceptMap: [
        "ODE Orde-n → n ODE Orde-1",
        "IVP vs BVP",
        "Taylor Series Method",
        "Finite Difference Error Estimate"
      ],
      sections: [
        {
          title: "IVP vs BVP & Rumus Taylor Series Method",
          content: `
            <p>ODE orde-$n$ $y^{(n)} = f(x, y, y', \\dots, y^{(n-1)})$ selalu bisa diubah menjadi $n$ ODE orde-1 ($y'_0=y_1, \\dots, y'_{n-1}=f$). Jika semua syarat awal diketahui di satu nilai $x=a$, disebut <strong>IVP</strong>; jika di nilai $x$ berbeda, disebut <strong>BVP</strong>.</p>
            <div class="formula-card">
              $$\\mathbf{y}(x+h) \\approx \\mathbf{y}(x) + \\mathbf{y}'(x)h + \\frac{1}{2!}\\mathbf{y}''(x)h^2 + \\cdots + \\frac{1}{m!}\\mathbf{y}^{(m)}(x)h^m$$
              $$\\mathbf{E} \\approx \\frac{h^m}{(m+1)!}\\left[\\mathbf{y}^{(m)}(x+h) - \\mathbf{y}^{(m)}(x)\\right]$$
            </div>
          `
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Taylor Series Orde 4 untuk y' + 4y = x² (Example 1 Slide 6–8)",
          scope: ["Taylor Series Method", "Error Estimation"],
          skill: "Medium",
          source: "Slide",
          problem: "Diketahui $y' + 4y = x^2$, $y(0) = 1$. Hitung $y(0.1)$ dengan Taylor orde 4 ($h = 0.1$), estimasi error, dan bandingkan dengan solusi eksak $0.670623$.",
          solution: `
            <p><strong>Langkah 1 — Turunan berulang:</strong></p>
            $$\\begin{aligned}
            y' &= -4y + x^2 \\\\
            y'' &= 16y - 4x^2 + 2x \\\\
            y''' &= -64y + 16x^2 - 8x + 2 \\\\
            y^{(4)} &= 256y - 64x^2 + 32x - 8
            \\end{aligned}$$
            <p><strong>Langkah 2 — Evaluasi di $x=0, y=1$:</strong></p>
            $$\\begin{aligned}
            y'(0) &= -4 \\\\
            y''(0) &= 16 \\\\
            y'''(0) &= -62 \\\\
            y^{(4)}(0) &= 248
            \\end{aligned}$$
            <p><strong>Langkah 3 — Substitusi Taylor orde 4 ($h=0.1$):</strong></p>
            $$y(0.1) = 1 - 0.4 + 0.08 - 0.010333 + 0.001033 = \\mathbf{0.670700}$$
            <p><strong>Langkah 4 — Error:</strong> $y^{(4)}(0.1) = 166.259 \\implies E \\approx \\frac{0.1^4}{120}(166.259 - 248) = -6.8\\times 10^{-5}$ (error aktual $= -7.7\\times 10^{-5}$).</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Mengubah ODE Orde-2 Menjadi Sistem 2 ODE Orde-1",
          scope: ["ODE Transformation", "IVP"],
          skill: "Super Easy",
          source: "Tambahan",
          problem: "Ubahlah ODE orde-2 $y'' + 3y' + 2y = \\sin(x)$ dengan $y(0) = 1, y'(0) = 0$ menjadi sistem ODE orde-1.",
          solution: `
            <p><strong>Langkah 1 — Definisikan variabel state:</strong> $y_0 = y$ dan $y_1 = y'$.</p>
            <p><strong>Langkah 2 — Tulis turunannya:</strong></p>
            $$\\begin{aligned} y'_0 &= y_1, & y_0(0) &= 1 \\\\ y'_1 &= \\sin(x) - 3y_1 - 2y_0, & y_1(0) &= 0 \\end{aligned}$$
            <p>Karena kedua syarat diketahui pada titik yang sama ($x = 0$), ini adalah <strong>Initial Value Problem (IVP)</strong>.</p>
          `
        },
        {
          no: "Contoh 3",
          title: "Taylor Series Orde 3 untuk y' = x + y, y(0) = 1",
          scope: ["Taylor Series Method"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Hitung $y(0.2)$ untuk $y' = x + y$, $y(0) = 1$ dengan metode Deret Taylor orde 3 dalam 1 langkah ($h = 0.2$).",
          solution: `
            <p><strong>1. Turunan dan evaluasi di $x = 0$:</strong></p>
            $$\\begin{aligned}
            y' &= x + y \\implies y'(0) = 1 \\\\
            y'' &= 1 + y' \\implies y''(0) = 2 \\\\
            y''' &= y'' \\implies y'''(0) = 2
            \\end{aligned}$$
            <p><strong>2. Evaluasi:</strong> $y(0.2) = 1 + 1(0.2) + \\frac{2}{2!}(0.2)^2 + \\frac{2}{3!}(0.2)^3 = 1 + 0.2 + 0.04 + 0.002667 = \\mathbf{1.242667}$ (eksak $2e^{0.2}-1.2 = 1.242806$).</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 17 No. 1) — Taylor Orde 2 dalam 2 Langkah",
          skill: "Medium",
          source: "Slide",
          problem: "Untuk $y' + 4y = x^2$, $y(0) = 1$, hitung $y(0.1)$ dengan 2 langkah Taylor orde 2 ($h = 0.05$).",
          solution: `
            <p><strong>Rumus turunan:</strong></p>
            $$\\begin{aligned}
            y' &= -4y + x^2 \\\\
            y'' &= 16y - 4x^2 + 2x
            \\end{aligned}$$
            <p><strong>Langkah 1 ($x = 0 \\to 0.05$, dengan $y(0) = 1$ dan $h = 0.05$):</strong></p>
            $$\\begin{aligned}
            y'(0) &= -4(1) + 0 = -4 \\\\
            y''(0) &= 16(1) - 0 + 0 = 16 \\\\
            y(0.05) &= 1 + (-4)(0.05) + \\frac{16}{2!}(0.05)^2 = 1 - 0.2 + 0.02 = 0.8200
            \\end{aligned}$$
            <p><strong>Langkah 2 ($x = 0.05 \\to 0.10$, dengan $y(0.05) = 0.8200$ dan $h = 0.05$):</strong></p>
            $$\\begin{aligned}
            y'(0.05) &= -4(0.82) + (0.05)^2 = -3.2775 \\\\
            y''(0.05) &= 16(0.82) - 4(0.05)^2 + 2(0.05) = 13.2100 \\\\
            y(0.10) &= 0.8200 + (-3.2775)(0.05) + \\frac{13.2100}{2!}(0.05)^2 \\\\
            &= 0.8200 - 0.163875 + 0.016513 = \\mathbf{0.672638}
            \\end{aligned}$$
          `
        }
      ]
    },
    {
      id: "8-2",
      code: "8.2",
      title: "Metode Euler (RK1) & Runge-Kutta Orde 2 (RK2)",
      conceptMap: [
        "Euler's Method (RK1)",
        "Penurunan RK2 (c₀, c₁, p, q)",
        "Modified Euler, Heun, Ralston",
        "Langkah K₀, K₁ → y(x+h)"
      ],
      sections: [
        {
          title: "Euler (RK1) & Tiga Varian Populer RK2",
          content: `
            <div class="formula-card">
              $$\\text{Euler (RK1): } \\mathbf{y}(x+h) = \\mathbf{y}(x) + h\\mathbf{F}(x, \\mathbf{y})$$
              $$\\text{RK2 (Modified Euler): } \\mathbf{K}_0 = h\\mathbf{F}(x,\\mathbf{y}), \\quad \\mathbf{K}_1 = h\\mathbf{F}\\left(x+\\frac{h}{2},\\; \\mathbf{y}+\\frac{\\mathbf{K}_0}{2}\\right), \\quad \\mathbf{y}(x+h) = \\mathbf{y}(x) + \\mathbf{K}_1$$
            </div>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Varian RK2 ($c_0+c_1=1, c_1p=c_1q=\\frac{1}{2}$)</th><th>$c_0$</th><th>$c_1$</th><th>$p$</th><th>$q$</th></tr></thead>
                <tbody>
                  <tr><td><strong>Modified Euler</strong></td><td>$0$</td><td>$1$</td><td>$1/2$</td><td>$1/2$</td></tr>
                  <tr><td><strong>Heun's Method</strong></td><td>$1/2$</td><td>$1/2$</td><td>$1$</td><td>$1$</td></tr>
                  <tr><td><strong>Ralston's Method</strong></td><td>$1/3$</td><td>$2/3$</td><td>$3/4$</td><td>$3/4$</td></tr>
                </tbody>
              </table>
            </div>
          `,
          python: `import numpy as np
x, y, h = 0.0, 1.0, 0.1
for _ in range(5):
    K0 = h * np.sin(y)
    K1 = h * np.sin(y + 0.5*K0)
    y += K1; x += h
    print(f"x={x:.1f}, y={y:.4f}")`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "RK2 (Modified Euler) untuk y' = sin(y) (Example 2 Slide 13–14)",
          scope: ["RK2", "Modified Euler"],
          skill: "Easy",
          source: "Slide",
          problem: "Integralkan $y' = \\sin y$, $y(0) = 1$ dari $x=0$ ke $0.5$ dengan $h=0.1$ memakai RK2 (Modified Euler).",
          solution: `
            <p><strong>Rumus operasional (Modified Euler):</strong></p>
            $$\\begin{aligned}
            K_0 &= 0.1\\sin y \\\\
            K_1 &= 0.1\\sin(y + 0.5K_0) \\\\
            y_{\\text{baru}} &= y + K_1
            \\end{aligned}$$
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>$x$</th><th>$y$</th><th>$K_0$</th><th>$K_1$</th></tr></thead>
                <tbody>
                  <tr><td>$0.0$</td><td>$1.0000$</td><td>$0.0841$</td><td>$0.0863$</td></tr>
                  <tr><td>$0.1$</td><td>$1.0863$</td><td>$0.0885$</td><td>$0.0905$</td></tr>
                  <tr><td>$0.2$</td><td>$1.1768$</td><td>$0.0923$</td><td>$0.0940$</td></tr>
                  <tr><td>$0.3$</td><td>$1.2708$</td><td>$0.0955$</td><td>$0.0968$</td></tr>
                  <tr><td>$0.4$</td><td>$1.3676$</td><td>$0.0979$</td><td>$0.0988$</td></tr>
                  <tr><td>$0.5$</td><td><strong>$1.4664$</strong></td><td></td><td></td></tr>
                </tbody>
              </table>
            </div>
            <p>Verifikasi eksak $x(1.4664) = 0.5000$ tepat!</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Perbandingan Euler (RK1) vs Modified Euler vs Heun pada y' = y",
          scope: ["Euler Method", "Modified Euler", "Heun's Method"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Untuk $y' = y$, $y(0) = 1$, hitung $y(0.2)$ dalam 1 langkah ($h = 0.2$) memakai Euler, Modified Euler, dan Heun, lalu bandingkan dengan $e^{0.2} = 1.22140$.",
          solution: `
            <ul class="step-list">
              <li><strong>Euler (RK1):</strong> $y(0.2) = 1 + 0.2(1) = \\mathbf{1.20000}$ (error $= 0.0214$)</li>
              <li><strong>Modified Euler:</strong> $K_0 = 0.2(1) = 0.2$, $K_1 = 0.2(1 + 0.1) = 0.22 \\implies y(0.2) = 1 + 0.22 = \\mathbf{1.22000}$ (error $= 0.0014$)</li>
              <li><strong>Heun ($c_0=c_1=\\frac{1}{2}, p=q=1$):</strong> $K_0 = 0.2(1) = 0.2$, $K_1 = 0.2(1 + 0.2) = 0.24 \\implies y(0.2) = 1 + \\frac{1}{2}(0.2 + 0.24) = \\mathbf{1.22000}$ (15× lebih akurat dari Euler!)</li>
            </ul>
          `
        },
        {
          no: "Contoh 3",
          title: "RK2 Metode Ralston pada y' = x + y, y(0) = 1",
          scope: ["Ralston's Method"],
          skill: "Medium",
          source: "Tambahan",
          problem: "Gunakan Ralston's Method ($c_0=\\frac{1}{3}, c_1=\\frac{2}{3}, p=q=\\frac{3}{4}$) untuk menghitung $y(0.2)$ dari $y' = x + y$, $y(0)=1$, $h=0.2$.",
          solution: `
            <p>$K_0 = 0.2(0 + 1) = 0.20$.<br/>
            $K_1 = 0.2\\cdot F(0 + \\frac{3}{4}(0.2),\\; 1 + \\frac{3}{4}(0.20)) = 0.2(0.15 + 1.15) = 0.26$.<br/>
            $y(0.2) = 1 + \\frac{1}{3}(0.20) + \\frac{2}{3}(0.26) = 1 + 0.06667 + 0.17333 = \\mathbf{1.24000}$ (eksak $1.24281$).</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 17 No. 2a) — RK2 untuk y' + 4y = x²",
          skill: "Easy",
          source: "Slide",
          problem: "Hitung $y(0.1)$ dari $y' + 4y = x^2$, $y(0)=1$ dalam 1 langkah ($h=0.1$) dengan RK2 (Modified Euler).",
          solution: `
            <p><strong>Perhitungan:</strong></p>
            $$\\begin{aligned}
            K_0 &= 0.1(0 - 4) = -0.4 \\\\
            K_1 &= 0.1(0.05^2 - 4(0.8)) = -0.31975 \\\\
            y(0.1) &= 1 + (-0.31975) = \\mathbf{0.68025}
            \\end{aligned}$$
          `
        }
      ]
    },
    {
      id: "8-3",
      code: "8.3",
      title: "Fourth-Order Runge-Kutta (RK4) & Numerical Instability",
      conceptMap: [
        "RK4 (K₀, K₁, K₂, K₃)",
        "Accuracy O(hᵖ) vs Stability",
        "Explicit vs Implicit Euler",
        "Trapezoidal Method (Pendulum)"
      ],
      sections: [
        {
          title: "RK4 Klasik & Analisis Instabilitas (Persamaan Pendulum)",
          content: `
            <div class="formula-card">
              $$\\mathbf{K}_0 = h\\mathbf{F}(x,\\mathbf{y}), \\quad \\mathbf{K}_1 = h\\mathbf{F}\\left(x+\\frac{h}{2}, \\mathbf{y}+\\frac{\\mathbf{K}_0}{2}\\right), \\quad \\mathbf{K}_2 = h\\mathbf{F}\\left(x+\\frac{h}{2}, \\mathbf{y}+\\frac{\\mathbf{K}_1}{2}\\right), \\quad \\mathbf{K}_3 = h\\mathbf{F}(x+h, \\mathbf{y}+\\mathbf{K}_2)$$
              $$\\mathbf{y}(x+h) = \\mathbf{y}(x) + \\frac{1}{6}(\\mathbf{K}_0 + 2\\mathbf{K}_1 + 2\\mathbf{K}_2 + \\mathbf{K}_3)$$
            </div>
            <p><strong>Akurasi vs Stabilitas (Slide 18–19):</strong> Pada persamaan pendulum ($\\sqrt{g/l}=4, S_0=[1,0]^T, h=0.1$, solusi eksak $\\cos(4t)$): <strong>Explicit Euler</strong> tidak stabil (meledak), <strong>Implicit Euler</strong> meluruh eksponensial (salah secara fisis), sedangkan <strong>Trapezoidal Method</strong> menjaga amplitudo gelombang dengan benar (hanya sedikit pergeseran fase).</p>
          `,
          python: `def rk4_step(F, x, y, h):
    K0 = h * F(x, y)
    K1 = h * F(x + 0.5*h, y + 0.5*K0)
    K2 = h * F(x + 0.5*h, y + 0.5*K1)
    K3 = h * F(x + h, y + K2)
    return y + (K0 + 2*K1 + 2*K2 + K3) / 6.0`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "RK4 untuk dy/dx = y - x² (Example 3 Slide 16)",
          scope: ["RK4"],
          skill: "Easy",
          source: "Slide",
          problem: "Diberikan $\\frac{dy}{dx} = y - x^2$, $y(0) = 1$, $\\Delta h = 0.1$. Hitung $y(0.1)$ dengan RK4.",
          solution: `
            $$\\begin{aligned}
            k_1 &= 0.1(1 - 0^2) = 0.100000 \\\\
            k_2 &= 0.1(1.05 - 0.05^2) = 0.104750 \\\\
            k_3 &= 0.1(1.052375 - 0.05^2) = 0.104988 \\\\
            k_4 &= 0.1(1.104988 - 0.1^2) = 0.109499 \\\\
            y(0.1) &= 1 + \\frac{1}{6}[0.1 + 2(0.10475) + 2(0.104988) + 0.109499] = \\mathbf{1.104829}
            \\end{aligned}$$
          `
        },
        {
          no: "Contoh 2",
          title: "RK4 Dua Langkah pada y' = x + y, y(0) = 1 (h = 0.1)",
          scope: ["RK4"],
          skill: "Medium",
          source: "Tambahan",
          problem: "Hitung $y(0.2)$ untuk $y' = x + y$, $y(0)=1$ dengan 2 langkah RK4 ($h = 0.1$).",
          solution: `
            <p><strong>Langkah 1 ($x=0 \\to 0.1,\\; y=1$):</strong></p>
            $$\\begin{aligned}
            K_0 &= 0.1(0 + 1) = 0.100000 \\\\
            K_1 &= 0.1(0.05 + 1.05) = 0.110000 \\\\
            K_2 &= 0.1(0.05 + 1.055) = 0.110500 \\\\
            K_3 &= 0.1(0.1 + 1.1105) = 0.121050 \\\\
            y(0.1) &= 1 + \\frac{1}{6}(0.1 + 0.22 + 0.221 + 0.12105) = 1.110342
            \\end{aligned}$$
            <p><strong>Langkah 2 ($x=0.1 \\to 0.2,\\; y=1.110342$):</strong></p>
            $$\\begin{aligned}
            K_0 &= 0.121034 \\\\
            K_1 &= 0.132086 \\\\
            K_2 &= 0.132638 \\\\
            K_3 &= 0.144298 \\\\
            y(0.2) &= 1.110342 + 0.132463 = \\mathbf{1.242805} \\quad (\\text{eksak } 1.242806)
            \\end{aligned}$$
          `
        },
        {
          no: "Contoh 3",
          title: "Bukti Numerik Instabilitas Pendulum: Explicit vs Implicit vs Trapezoidal (Slide 19)",
          scope: ["Stability", "Pendulum"],
          skill: "Medium",
          source: "Slide",
          problem: "Untuk pendulum $S' = \\begin{bmatrix} 0 & 1 \\\\ -16 & 0 \\end{bmatrix} S$ dengan $S_0 = [1, 0]^T$ dan $h = 0.1$, hitung nilai energi/norma amplifikasi $|\\lambda|$ untuk Explicit Euler, Implicit Euler, dan Trapezoidal.",
          solution: `
            <p>Nilai eigen matriks sistem adalah $\\lambda = \\pm 4i$ (murni imajiner). Faktor amplifikasi amplitudo $|G|$ tiap langkah:</p>
            <ul class="step-list">
              <li><strong>Explicit Euler:</strong> $|1 + h\\lambda| = |1 + 0.4i| = \\sqrt{1 + 0.16} = \\mathbf{1.077 > 1}$ $\\implies$ amplitudo membesar $7.7\\%$ setiap langkah (<strong>meledak!</strong>).</li>
              <li><strong>Implicit Euler:</strong> $|(1 - h\\lambda)^{-1}| = \\frac{1}{\\sqrt{1 + 0.16}} = \\mathbf{0.928 < 1}$ $\\implies$ amplitudo menyusut $7.2\\%$ setiap langkah (<strong>meluruh ke 0!</strong>).</li>
              <li><strong>Trapezoidal:</strong> $\\left|\\frac{1 + 0.5h\\lambda}{1 - 0.5h\\lambda}\\right| = \\left|\\frac{1 + 0.2i}{1 - 0.2i}\\right| = \\mathbf{1.0000}$ $\\implies$ amplitudo <strong>terjaga konstan sempurna!</strong></li>
            </ul>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 17 No. 2b) — RK4 untuk y' + 4y = x²",
          skill: "Medium",
          source: "Slide",
          problem: "Hitung $y(0.1)$ dari $y' + 4y = x^2$, $y(0)=1$ dalam 1 langkah ($h=0.1$) dengan RK4.",
          solution: `
            $$\\begin{aligned}
            K_0 &= -0.40000 \\\\
            K_1 &= -0.31975 \\\\
            K_2 &= -0.33580 \\\\
            K_3 &= -0.26468 \\\\
            y(0.1) &= 1 - 0.329297 = \\mathbf{0.670703} \\quad (\\text{eksak } 0.670623)
            \\end{aligned}$$
          `
        }
      ]
    }
  ]
});
