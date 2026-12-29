window.CHAPTERS.push({
  number: 8,
  title: "Ordinary Differential Equations: Initial Value Problem",
  summary: "Transformasi ODE orde-n menjadi sistem orde-1, IVP vs BVP, Metode Deret Taylor untuk ODE, Metode Euler (RK1), Runge-Kutta Orde 2 (Modified Euler, Heun, Ralston), Runge-Kutta Orde 4 (RK4), serta analisis Akurasi & Instabilitas Numerik.",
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
          title: "Transformasi ODE Orde-n, IVP & BVP",
          content: `
            <p>Sebuah <strong>Ordinary Differential Equation (ODE) orde-$n$</strong>:</p>
            <div class="formula-card">
              $$y^{(n)} = f(x, y, y', \\dots, y^{(n-1)})$$
            </div>
            <p>selalu dapat diubah menjadi sistem yang terdiri dari <strong>$n$ persamaan ODE orde-1</strong> dengan mendefinisikan $y_0 = y, y_1 = y', y_2 = y'', \\dots$:</p>
            $$y'_0 = y_1, \\quad y'_1 = y_2, \\quad y'_2 = y_3, \\quad \\dots, \\quad y'_{n-1} = f(x, y_0, y_1, \\dots, y_{n-1})$$
            <div class="quote-block">
              <strong>Initial Value Problem (IVP):</strong> jika seluruh kondisi tambahan (<em>initial conditions</em>) diberikan pada <strong>satu nilai $x$ yang sama</strong>: $y_0(a) = \\alpha_0,\\; y_1(a) = \\alpha_1,\\; \\dots,\\; y_{n-1}(a) = \\alpha_{n-1}$.<br/>
              <strong>Boundary Value Problem (BVP):</strong> jika kondisi-kondisi $y_i$ diberikan pada <strong>nilai $x$ yang berbeda</strong>.
            </div>
          `
        },
        {
          title: "Taylor Series Method & Estimasi Truncation Error",
          content: `
            <p>Metode Deret Taylor untuk ODE melangkah maju dari $x$ ke $x+h$ menggunakan deret Taylor terpotong orde-$m$:</p>
            <div class="formula-card">
              <div class="formula-card-title">Rumus Taylor Series Method (Orde m)</div>
              $$\\mathbf{y}(x+h) \\approx \\mathbf{y}(x) + \\mathbf{y}'(x)h + \\frac{1}{2!}\\mathbf{y}''(x)h^2 + \\frac{1}{3!}\\mathbf{y}'''(x)h^3 + \\cdots + \\frac{1}{m!}\\mathbf{y}^{(m)}(x)h^m$$
            </div>
            <p><strong>Truncation Error</strong> akibat membuang suku setelah $h^m$ adalah:</p>
            $$\\mathbf{E} = \\frac{1}{(m+1)!}\\mathbf{y}^{(m+1)}(\\xi)h^{m+1}, \\qquad x < \\xi < x + h$$
            <p>Karena $\\mathbf{y}^{(m+1)}(\\xi)$ biasanya tidak diketahui, kita gunakan hampiran <em>finite difference</em> $\\mathbf{y}^{(m+1)}(\\xi) \\approx \\frac{\\mathbf{y}^{(m)}(x+h) - \\mathbf{y}^{(m)}(x)}{h}$ sehingga diperoleh rumus praktis untuk memantau error di tiap langkah:</p>
            <div class="formula-card">
              $$\\mathbf{E} \\approx \\frac{h^m}{(m+1)!} \\left[ \\mathbf{y}^{(m)}(x+h) - \\mathbf{y}^{(m)}(x) \\right]$$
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
          problem: "Diketahui $y' + 4y = x^2$ dengan $y(0) = 1$. Tentukan $y(0.1)$ dengan <em>fourth-order Taylor series method</em> dalam 1 langkah ($h = 0.1$). Hitung estimasi error-nya lalu bandingkan dengan solusi analitik $y = \\frac{31}{32}e^{-4x} + \\frac{1}{4}x^2 - \\frac{1}{8}x + \\frac{1}{32}$.",
          solution: `
            <p><strong>Langkah 1 — Cari turunan sampai orde 4 dengan menurunkan ODE berulang kali:</strong></p>
            $$\\begin{aligned}
            y' &= -4y + x^2 \\\\
            y'' &= -4y' + 2x = -4(-4y + x^2) + 2x = 16y - 4x^2 + 2x \\\\
            y''' &= 16y' - 8x + 2 = -64y + 16x^2 - 8x + 2 \\\\
            y^{(4)} &= -64y' + 32x - 8 = 256y - 64x^2 + 32x - 8
            \\end{aligned}$$
            <p><strong>Langkah 2 — Evaluasi di $x = 0$ (dengan $y(0) = 1$):</strong><br/>
            $y'(0) = -4$, $y''(0) = 16$, $y'''(0) = -62$, $y^{(4)}(0) = 248$.</p>
            <p><strong>Langkah 3 — Substitusi ke Deret Taylor orde 4 dengan $h = 0.1$:</strong> <em>(catatan: di slide tertulis typo y(0.2), seharusnya y(0.1))</em></p>
            $$y(0.1) = 1 + (-4)(0.1) + \\frac{1}{2!}(16)(0.1)^2 + \\frac{1}{3!}(-62)(0.1)^3 + \\frac{1}{4!}(248)(0.1)^4 = \\mathbf{0.670700}$$
            <p><strong>Langkah 4 — Estimasi error vs Error aktual:</strong><br/>
            Hitung $y^{(4)}(0.1) = 256(0.670700) - 64(0.01) + 32(0.1) - 8 = 166.259$.<br/>
            Estimasi error: $E \\approx \\frac{(0.1)^4}{5!}[166.259 - 248] = -6.8 \\times 10^{-5}$.<br/>
            Solusi analitik: $y(0.1) = 0.670623 \\implies$ Error aktual $= 0.670623 - 0.670700 = -7.7 \\times 10^{-5}$ (sangat cocok!).</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 17 No. 1) — Taylor Orde 2 dalam 2 Langkah",
          skill: "Medium",
          source: "Slide",
          problem: "Diketahui $y' + 4y = x^2$, $y(0) = 1$. Hitung $y(0.1)$ menggunakan <strong>2 langkah</strong> metode Deret Taylor <strong>orde 2</strong> (jadi $h = 0.05$).",
          solution: `
            <p>Rumus turunan: $y' = -4y + x^2$, $y'' = 16y - 4x^2 + 2x$.</p>
            <p><strong>Langkah 1 ($x=0 \\to 0.05$, $y=1$):</strong><br/>
            $y'(0) = -4$, $y''(0) = 16$.<br/>
            $y(0.05) = 1 + (-4)(0.05) + \\frac{1}{2}(16)(0.05)^2 = 1 - 0.2 + 0.02 = 0.8200$.</p>
            <p><strong>Langkah 2 ($x=0.05 \\to 0.10$, $y=0.8200$):</strong><br/>
            $y'(0.05) = -4(0.82) + 0.0025 = -3.2775$.<br/>
            $y''(0.05) = 16(0.82) - 4(0.0025) + 2(0.05) = 13.2100$.<br/>
            $y(0.10) = 0.8200 + (-3.2775)(0.05) + \\frac{1}{2}(13.2100)(0.05)^2 = 0.8200 - 0.163875 + 0.0165125 = \\mathbf{0.672638}$.</p>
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
        "Modified Euler, Heun & Ralston",
        "Langkah K₀, K₁ → y(x+h)"
      ],
      sections: [
        {
          title: "Euler's Method (First-Order Runge-Kutta)",
          content: `
            <p>Kelemahan metode Taylor adalah kita harus mencari turunan $y'', y''', y^{(4)}$ secara manual yang sering sangat rumit. <strong>Metode Runge-Kutta</strong> menghilangkan kebutuhan menurunkan persamaan diferensial berkali-kali!</p>
            <p>Bentuk paling sederhana adalah Deret Taylor orde-1, yang disebut <strong>Euler's Method (RK1)</strong>:</p>
            <div class="formula-card">
              $$\\mathbf{y}(x+h) = \\mathbf{y}(x) + \\mathbf{y}'(x)h = \\mathbf{y}(x) + \\mathbf{F}(x, \\mathbf{y})h$$
            </div>
            <p>Secara geometris, karena perubahan eksak adalah $y(x+h) - y(x) = \\int_x^{x+h} f(x,y)\\,dx$, rumus Euler menghampiri luas kurva tersebut dengan <strong>satu persegi panjang</strong> setinggi $f(x, y)$ dan selebar $h$.</p>
          `
        },
        {
          title: "Second-Order Runge-Kutta (RK2) — Penurunan & 3 Varian Populer",
          content: `
            <p>Kita asumsikan bentuk rumus RK2 dengan 4 parameter $(c_0, c_1, p, q)$:</p>
            $$\\mathbf{y}(x+h) = \\mathbf{y}(x) + c_0 \\mathbf{F}(x, \\mathbf{y})h + c_1 \\mathbf{F}[x + ph,\\; \\mathbf{y} + qh\\mathbf{F}(x, \\mathbf{y})]h$$
            <p>Dengan mengekspansi suku terakhir memakai Deret Taylor multivariabel lalu mencocokkannya dengan Deret Taylor orde-2 ($\\mathbf{y}(x+h) = \\mathbf{y}(x) + \\mathbf{F}h + \\frac{1}{2}\\mathbf{F}'h^2 + O(h^3)$), diperoleh <strong>3 persamaan untuk 4 parameter</strong>:</p>
            <div class="formula-card">
              $$c_0 + c_1 = 1, \\qquad c_1 p = \\frac{1}{2}, \\qquad c_1 q = \\frac{1}{2}$$
            </div>
            <p>Karena ada 1 derajat kebebasan, kita bisa memilih satu nilai parameter. Tiga pilihan paling terkenal (Slide 11):</p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Metode</th><th>$c_0$</th><th>$c_1$</th><th>$p$</th><th>$q$</th></tr></thead>
                <tbody>
                  <tr><td><strong>Modified Euler's Method</strong></td><td>$0$</td><td>$1$</td><td>$1/2$</td><td>$1/2$</td></tr>
                  <tr><td><strong>Heun's Method</strong></td><td>$1/2$</td><td>$1/2$</td><td>$1$</td><td>$1$</td></tr>
                  <tr><td><strong>Ralston's Method</strong></td><td>$1/3$</td><td>$2/3$</td><td>$3/4$</td><td>$3/4$</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Urutan perhitungan Modified Euler (RK2 standar di slide):</strong></p>
            <div class="formula-card">
              $$\\begin{aligned}
              \\mathbf{K}_0 &= h \\mathbf{F}(x, \\mathbf{y}) \\\\
              \\mathbf{K}_1 &= h \\mathbf{F}\\left(x + \\frac{h}{2},\\; \\mathbf{y} + \\frac{1}{2}\\mathbf{K}_0\\right) \\\\
              \\mathbf{y}(x+h) &= \\mathbf{y}(x) + \\mathbf{K}_1
              \\end{aligned}$$
            </div>
          `,
          python: `import numpy as np

def rk2_modified_euler(F, x0, y0, h, steps):
    x, y = x0, y0
    print(f"x={x:.1f}, y={y:.4f}")
    for _ in range(steps):
        K0 = h * F(x, y)
        K1 = h * F(x + 0.5*h, y + 0.5*K0)
        y = y + K1
        x = x + h
        print(f"x={x:.1f}, y={y:.4f} (K0={K0:.4f}, K1={K1:.4f})")

rk2_modified_euler(lambda x, y: np.sin(y), 0.0, 1.0, 0.1, 5)`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "RK2 (Modified Euler) untuk y' = sin(y) (Example 2 Slide 13–14)",
          scope: ["RK2", "Modified Euler"],
          skill: "Easy",
          source: "Slide",
          problem: "Gunakan metode Runge-Kutta orde-2 (Modified Euler) untuk mengintegralkan $y' = \\sin y$, $y(0) = 1$ dari $x = 0$ sampai $0.5$ dengan langkah $h = 0.1$ (4 angka di belakang koma).",
          solution: `
            <p>Di sini $F(x, y) = \\sin y$ dan $h = 0.1$, sehingga $K_0 = 0.1\\sin y$, $K_1 = 0.1\\sin(y + \\frac{1}{2}K_0)$, dan $y(x+0.1) = y(x) + K_1$.</p>
            <p><strong>Langkah 1 ($x=0 \\to 0.1$):</strong><br/>
            $K_0 = 0.1\\sin(1.0000) = 0.0841$, $K_1 = 0.1\\sin(1.0000 + 0.0841/2) = 0.0863 \\implies y(0.1) = 1.0 + 0.0863 = 1.0863$.</p>
            <p><strong>Langkah 2 ($x=0.1 \\to 0.2$):</strong><br/>
            $K_0 = 0.1\\sin(1.0863) = 0.0885$, $K_1 = 0.1\\sin(1.0863 + 0.0885/2) = 0.0905 \\implies y(0.2) = 1.0863 + 0.0905 = 1.1768$.</p>
            <p><strong>Tabel lengkap hingga $x = 0.5$:</strong></p>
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
            <p>Verifikasi dengan solusi eksak $x(y) = \\ln(\\csc y - \\cot y) + 0.604582$: substitusi $y = 1.4664$ memberi $x = 0.5000$ tepat!</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 17 No. 2a) — RK2 untuk y' + 4y = x²",
          skill: "Easy",
          source: "Slide",
          problem: "Selesaikan $y' + 4y = x^2$, $y(0) = 1$ untuk mencari $y(0.1)$ dalam 1 langkah ($h = 0.1$) menggunakan RK2 (Modified Euler).",
          solution: `
            <p>Tulis $F(x, y) = x^2 - 4y$:</p>
            $$\\begin{aligned}
            K_0 &= 0.1 \\cdot F(0, 1) = 0.1(0 - 4) = -0.4 \\\\
            K_1 &= 0.1 \\cdot F(0 + 0.05,\\; 1 + (-0.4)/2) = 0.1 \\cdot F(0.05,\\; 0.8) = 0.1(0.0025 - 3.2) = -0.31975 \\\\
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
        "Rumus Klasik RK4 (K₀..K₃)",
        "Accuracy O(hᵖ) vs Stability",
        "Explicit vs Implicit Euler",
        "Trapezoidal Method (Pendulum)"
      ],
      sections: [
        {
          title: "Fourth-Order Runge-Kutta Method (RK4)",
          content: `
            <p>Versi paling populer di seluruh komputasi ilmiah adalah <strong>RK4 klasik</strong> (error lokal $O(h^5)$, error global $O(h^4)$), yang menggunakan rata-rata terbobot dari 4 kemiringan ($K_0, K_1, K_2, K_3$):</p>
            <div class="formula-card">
              <div class="formula-card-title">Urutan Operasi RK4 (Standar Emas ODE)</div>
              $$\\begin{aligned}
              \\mathbf{K}_0 &= h \\mathbf{F}(x, \\mathbf{y}) \\\\
              \\mathbf{K}_1 &= h \\mathbf{F}\\left(x + \\frac{h}{2},\\; \\mathbf{y} + \\frac{\\mathbf{K}_0}{2}\\right) \\\\
              \\mathbf{K}_2 &= h \\mathbf{F}\\left(x + \\frac{h}{2},\\; \\mathbf{y} + \\frac{\\mathbf{K}_1}{2}\\right) \\\\
              \\mathbf{K}_3 &= h \\mathbf{F}(x + h,\\; \\mathbf{y} + \\mathbf{K}_2) \\\\
              \\mathbf{y}(x+h) &= \\mathbf{y}(x) + \\frac{1}{6}(\\mathbf{K}_0 + 2\\mathbf{K}_1 + 2\\mathbf{K}_2 + \\mathbf{K}_3)
              \\end{aligned}$$
            </div>
          `,
          python: `def rk4_step(F, x, y, h):
    K0 = h * F(x, y)
    K1 = h * F(x + 0.5*h, y + 0.5*K0)
    K2 = h * F(x + 0.5*h, y + 0.5*K1)
    K3 = h * F(x + h, y + K2)
    return y + (K0 + 2*K1 + 2*K2 + K3) / 6.0

# Contoh Slide 16: dy/dx = y - x^2, y(0) = 1, h = 0.1
print("Slide 16 y(0.1) =", round(rk4_step(lambda x, y: y - x**2, 0.0, 1.0, 0.1), 6))`
        },
        {
          title: "Numerical Error & Instability (Studi Kasus Persamaan Pendulum)",
          content: `
            <p>Ada dua isu fundamental dalam integrasi ODE (Slide 18):</p>
            <ol class="step-list">
              <li><strong>Accuracy (Akurasi):</strong> seberapa dekat skema numerik terhadap solusi eksak sebagai fungsi dari step size $h$, dinyatakan dengan $O(h^p)$.</li>
              <li><strong>Stability (Stabilitas):</strong> kemampuan skema menjaga agar error <strong>tidak membesar (meledak)</strong> saat waktu berjalan maju. Skema yang stabil untuk sebagian nilai $h$ namun tidak stabil untuk $h$ lain tetap disebut <em>conditionally stable / unstable</em>.</li>
            </ol>
            <h3 class="sub-heading">Studi Kasus Pendulum (Slide 19)</h3>
            <p>Persamaan pendulum linear dengan $\\omega = \\sqrt{g/l} = 4$, kondisi awal $S_0 = [\\theta(0), \\dot{\\theta}(0)]^T = [1, 0]^T$ pada $t \\in [0, 5]$ dengan $h = 0.1$. Solusi eksaknya adalah <strong>gelombang kosinus murni $\\theta(t) = \\cos(4t)$</strong>. Hasil perbandingan 3 skema:</p>
            <ul class="step-list">
              <li><strong>Explicit Euler:</strong> <strong>tidak stabil!</strong> Amplitudo osilasi terus membesar tak terkendali (meledak).</li>
              <li><strong>Implicit Euler:</strong> stabil tetapi <strong>meluruh secara eksponensial menuju nol</strong> (salah secara fisis karena pendulum tanpa redaman tidak boleh berhenti).</li>
              <li><strong>Trapezoidal Method:</strong> <strong>menangkap gelombang kosinus dengan sangat baik</strong> (amplitudo tetap terjaga!), hanya ada sedikit pergeseran fase (<em>phase shift</em>) seiring bertambahnya waktu.</li>
            </ul>
          `,
          python: `import numpy as np

# Simulasi Pendulum Slide 19: Explicit Euler, Implicit Euler, Trapezoidal
h = 0.1
w = 4.0
t = np.arange(0, 5 + h, h)
I = np.eye(2)
M_exp = np.array([[1, h], [-w**2 * h, 1]])
M_imp = np.linalg.inv(np.array([[1, -h], [w**2 * h, 1]]))
M_trap = np.linalg.inv(I - 0.5*h*np.array([[0, 1], [-w**2, 0]])) @ (I + 0.5*h*np.array([[0, 1], [-w**2, 0]]))

s_exp, s_imp, s_trap = np.array([1.0, 0.0]), np.array([1.0, 0.0]), np.array([1.0, 0.0])
for _ in range(len(t) - 1):
    s_exp = M_exp @ s_exp
    s_imp = M_imp @ s_imp
    s_trap = M_trap @ s_trap

print(f"Pada t=5.0 | Eksak: {np.cos(w*5):.4f} | Explicit: {s_exp[0]:.2f} | Implicit: {s_imp[0]:.4f} | Trap: {s_trap[0]:.4f}")`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "RK4 untuk dy/dx = y - x² (Example 3 Slide 16)",
          scope: ["RK4"],
          skill: "Easy",
          source: "Slide",
          problem: "Diberikan $\\frac{dy}{dx} = y - x^2$ dengan kondisi awal $y(0) = 1$ dan $\\Delta h = 0.1$. Hitung $y(0.1)$ menggunakan metode RK4.",
          solution: `
            <p>Dengan $f(x, y) = y - x^2$, $x = 0$, $y = 1$, $\\Delta h = 0.1$:</p>
            $$\\begin{aligned}
            k_1 &= 0.1 \\, f(0,\\; 1) = 0.1(1 - 0^2) = 0.1 \\\\
            k_2 &= 0.1 \\, f(0.05,\\; 1 + 0.05) = 0.1(1.05 - 0.05^2) = 0.10475 \\\\
            k_3 &= 0.1 \\, f(0.05,\\; 1 + 0.10475/2) = 0.1(1.052375 - 0.0025) = 0.104988 \\\\
            k_4 &= 0.1 \\, f(0.1,\\; 1 + 0.104988) = 0.1(1.104988 - 0.01) = 0.109499
            \\end{aligned}$$
            <p>Substitusi ke rumus akhir RK4:</p>
            $$y(0.1) = 1 + \\frac{1}{6}\\left[0.1 + 2(0.10475) + 2(0.104988) + 0.109499\\right] = \\mathbf{1.104829}$$
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 17 No. 2b) — RK4 untuk y' + 4y = x²",
          skill: "Medium",
          source: "Slide",
          problem: "Selesaikan $y' + 4y = x^2$, $y(0) = 1$ untuk mencari $y(0.1)$ dalam 1 langkah ($h = 0.1$) menggunakan <strong>RK4</strong>, lalu bandingkan dengan solusi eksak $0.670623$.",
          solution: `
            <p>Dengan $F(x, y) = x^2 - 4y$, $x=0$, $y=1$, $h=0.1$:</p>
            $$\\begin{aligned}
            K_0 &= 0.1(0 - 4(1)) = -0.400000 \\\\
            K_1 &= 0.1(0.05^2 - 4(1 - 0.2)) = 0.1(0.0025 - 3.2) = -0.319750 \\\\
            K_2 &= 0.1(0.05^2 - 4(1 - 0.159875)) = 0.1(0.0025 - 3.3605) = -0.335800 \\\\
            K_3 &= 0.1(0.1^2 - 4(1 - 0.335800)) = 0.1(0.01 - 2.6568) = -0.264680
            \\end{aligned}$$
            $$y(0.1) = 1 + \\frac{1}{6}[-0.400000 + 2(-0.319750) + 2(-0.335800) - 0.264680] = 1 - 0.329297 = \\mathbf{0.670703}$$
            <p>Error terhadap solusi eksak $0.670623$ hanya $0.00008$ — seakurat Taylor orde-4 <strong>tanpa perlu mencari turunan $y'', y''', y^{(4)}$ sama sekali</strong>!</p>
          `
        }
      ]
    }
  ]
});
