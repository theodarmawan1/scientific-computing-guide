window.CHAPTERS.push({
  number: 5,
  title: "Root of Equations",
  summary: "Pencarian akar f(x) = 0 dengan Metode Bisection (tabel iterasi lengkap & rumus jumlah iterasi), Metode Newton-Raphson (penurunan Taylor, konvergensi kuadratik), dan scipy.optimize.fsolve di Python.",
  subbabs: [
    {
      id: "5-1",
      code: "5.1",
      title: "Konsep Akar Persamaan & Metode Bisection",
      conceptMap: [
        "Akar f(xᵣ) = 0",
        "Syarat Tanda F(a)·F(b) < 0",
        "Titik Tengah m = (a+b)/2",
        "Persempit Interval ½×",
        "Jumlah Iterasi n"
      ],
      sections: [
        {
          title: "Algoritma Metode Bisection & Rumus Jumlah Iterasi",
          content: `
            <p><strong>Akar (root / zero)</strong> dari $f(x)$ adalah nilai $x_r$ sehingga $f(x_r) = 0$. Semua metode pencarian akar bersifat iteratif dan memerlukan titik awal (Incremental Search, <strong>Bisection</strong>, Secant/False Position/Ridder, <strong>Newton-Raphson</strong>).</p>
            <ol class="step-list">
              <li>Pastikan $F(a_1) \\cdot F(b_1) < 0$ (tanda berlawanan di kedua ujung).</li>
              <li>Hitung titik tengah $m = \\frac{a_1 + b_1}{2}$ dan nilai $F(m)$.</li>
              <li>Jika $F(a_1) \\cdot F(m) < 0$, akar di kiri $\\implies b_1 \\leftarrow m$; jika tidak, akar di kanan $\\implies a_1 \\leftarrow m$.</li>
              <li>Ulangi hingga $|b_1 - a_1| \\le \\varepsilon$.</li>
            </ol>
            <div class="formula-card">
              <div class="formula-card-title">Jumlah Iterasi Bisection untuk Toleransi ε</div>
              $$n = \\frac{\\ln(|\\Delta x| / \\varepsilon)}{\\ln 2}, \\qquad \\text{Total evaluasi fungsi} = \\lceil n \\rceil + 2$$
            </div>
          `,
          python: `import math
def bisection(f, a, b, tol=1e-4):
    fa, fb = f(a), f(b)
    n = math.ceil(math.log(abs(b - a) / tol) / math.log(2))
    for _ in range(n):
        m = 0.5 * (a + b)
        if fa * f(m) < 0: b, fb = m, f(m)
        else: a, fa = m, f(m)
    return 0.5 * (a + b), n + 2`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Bisection Method di Kertas: x³ - 10x² + 5 = 0 pada (0.6, 0.8) (Slide 8)",
          scope: ["Bisection Method"],
          skill: "Easy",
          source: "Slide",
          problem: "Carilah akar $f(x) = x^3 - 10x^2 + 5 = 0$ pada $(0.6, 0.8)$ dengan Bisection hingga 4 angka di belakang koma.",
          solution: `
            <p>Cek awal: $f(0.6) = 1.616 > 0$ dan $f(0.8) = -0.888 < 0$ (tanda berlawanan ✓).</p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>$x$</th><th>$F(x)$</th><th>Interval Baru</th></tr></thead>
                <tbody>
                  <tr><td>$0.6$</td><td>$1.616$</td><td>—</td></tr>
                  <tr><td>$0.8$</td><td>$-0.888$</td><td>$(0.6,\\; 0.8)$</td></tr>
                  <tr><td>$(0.6+0.8)/2 = 0.7$</td><td>$0.443$</td><td>$(0.7,\\; 0.8)$</td></tr>
                  <tr><td>$(0.8+0.7)/2 = 0.75$</td><td>$-0.203$</td><td>$(0.7,\\; 0.75)$</td></tr>
                  <tr><td>$(0.7+0.75)/2 = 0.725$</td><td>$0.125$</td><td>$(0.725,\\; 0.75)$</td></tr>
                  <tr><td>$(0.75+0.725)/2 = 0.7375$</td><td>$-0.038$</td><td>$(0.725,\\; 0.7375)$</td></tr>
                  <tr><td>$0.73125$</td><td>$0.044$</td><td>$(0.73125,\\; 0.7375)$</td></tr>
                  <tr><td>$0.73438$</td><td>$0.003$</td><td>$(0.73438,\\; 0.7375)$</td></tr>
                  <tr><td>$0.73594$</td><td>$-0.017$</td><td>$(0.73438,\\; 0.73594)$</td></tr>
                  <tr><td>$0.73516$</td><td>$-0.007$</td><td>$(0.73438,\\; 0.73516)$</td></tr>
                  <tr><td>$0.73477$</td><td>$-0.002$</td><td>$(0.73438,\\; 0.73477)$</td></tr>
                  <tr><td>$0.73458$</td><td>$0.000$</td><td>Selesai</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Hasil akhir:</strong> $x = \\mathbf{0.7346}$ (12 iterasi).</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Menghitung Jumlah Evaluasi Fungsi Bisection pada (0, 1) (Slide 9–10)",
          scope: ["Iteration Count"],
          skill: "Easy",
          source: "Slide",
          problem: "Berapa banyak evaluasi fungsi yang dibutuhkan Bisection untuk $x^3 - 10x^2 + 5 = 0$ pada $(0, 1)$ dengan toleransi $\\varepsilon = 0.0001$?",
          solution: `
            <p><strong>Langkah 1:</strong> $|\\Delta x| = 1.0$, $\\varepsilon = 0.0001$.</p>
            $$n = \\frac{\\ln(1.0 / 0.0001)}{\\ln 2} = \\frac{9.21034}{0.69315} = 13.29$$
            <p><strong>Langkah 2:</strong> Pembulatan ke atas memberi $\\lceil 13.29 \\rceil = 14$ iterasi loop, ditambah 2 evaluasi awal ($f(0), f(1)$) $=$ <strong>16 evaluasi fungsi</strong>.</p>
          `
        },
        {
          no: "Contoh 3",
          title: "Bisection untuk Mencari √3 (f(x) = x² - 3 = 0) pada [1, 2]",
          scope: ["Bisection Method"],
          skill: "Super Easy",
          source: "Tambahan",
          problem: "Lakukan 5 iterasi Bisection untuk menghampiri $\\sqrt{3}$ menggunakan $f(x) = x^2 - 3 = 0$ pada $[1, 2]$.",
          solution: `
            <p>Cek awal: $f(1) = -2 < 0$, $f(2) = 1 > 0$ (tanda berlawanan ✓).</p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Iter</th><th>$a$</th><th>$b$</th><th>$m = (a+b)/2$</th><th>$f(m) = m^2 - 3$</th><th>Keputusan</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td>$1.0000$</td><td>$2.0000$</td><td>$1.5000$</td><td>$-0.7500 < 0$</td><td>$a \\leftarrow 1.5000$</td></tr>
                  <tr><td>2</td><td>$1.5000$</td><td>$2.0000$</td><td>$1.7500$</td><td>$+0.0625 > 0$</td><td>$b \\leftarrow 1.7500$</td></tr>
                  <tr><td>3</td><td>$1.5000$</td><td>$1.7500$</td><td>$1.6250$</td><td>$-0.3594 < 0$</td><td>$a \\leftarrow 1.6250$</td></tr>
                  <tr><td>4</td><td>$1.6250$</td><td>$1.7500$</td><td>$1.6875$</td><td>$-0.1523 < 0$</td><td>$a \\leftarrow 1.6875$</td></tr>
                  <tr><td>5</td><td>$1.6875$</td><td>$1.7500$</td><td>$1.7188$</td><td>$-0.0459 < 0$</td><td>$a \\leftarrow 1.7188$</td></tr>
                </tbody>
              </table>
            </div>
            <p>Setelah 5 iterasi, akar berada di $[1.7188, 1.7500]$ (nilai sejati $\\sqrt{3} = 1.7321$).</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 16 No. 1) — Bisection Akar Positif Terkecil",
          skill: "Medium",
          source: "Slide",
          problem: "Carilah akar real positif terkecil dari $x^3 - 3.23x^2 - 5.54x + 9.84 = 0$ dengan Bisection.",
          solution: `
            <p><strong>Langkah 1 — Cari interval kurung positif terkecil:</strong></p>
            $$\\begin{aligned}
            f(0) &= 9.84 > 0 \\\\
            f(1) &= 1 - 3.23 - 5.54 + 9.84 = +2.07 > 0 \\\\
            f(2) &= 8 - 12.92 - 11.08 + 9.84 = -6.16 < 0
            \\end{aligned}$$
            <p>Karena tanda berubah di antara $1$ dan $2$, akar positif terkecil ada di interval $(1, 2)$.</p>
            <p><strong>Langkah 2 — Tabel iterasi Bisection:</strong></p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Iter</th><th>$a$</th><th>$b$</th><th>$m = (a+b)/2$</th><th>$f(m)$</th><th>Interval Baru</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td>$1.0000$</td><td>$2.0000$</td><td>$1.5000$</td><td>$-2.3625$</td><td>$(1.0000,\\; 1.5000)$</td></tr>
                  <tr><td>2</td><td>$1.0000$</td><td>$1.5000$</td><td>$1.2500$</td><td>$-0.1786$</td><td>$(1.0000,\\; 1.2500)$</td></tr>
                  <tr><td>3</td><td>$1.0000$</td><td>$1.2500$</td><td>$1.1250$</td><td>$+0.9432$</td><td>$(1.1250,\\; 1.2500)$</td></tr>
                  <tr><td>4</td><td>$1.1250$</td><td>$1.2500$</td><td>$1.1875$</td><td>$+0.3812$</td><td>$(1.1875,\\; 1.2500)$</td></tr>
                  <tr><td>5</td><td>$1.1875$</td><td>$1.2500$</td><td>$1.2188$</td><td>$+0.1008$</td><td>$(1.2188,\\; 1.2500)$</td></tr>
                  <tr><td>6</td><td>$1.2188$</td><td>$1.2500$</td><td>$1.2344$</td><td>$-0.0390$</td><td>$(1.2188,\\; 1.2344)$</td></tr>
                </tbody>
              </table>
            </div>
            <p>Dilanjutkan sampai $|b - a| < 10^{-4}$ menghasilkan akar eksak: <strong>$x = 1.2300$</strong>.</p>
          `
        }
      ]
    },
    {
      id: "5-2",
      code: "5.2",
      title: "Metode Newton-Raphson & Root Finding di Python",
      conceptMap: [
        "Deret Taylor Orde 1",
        "xᵢ₊₁ = xᵢ - f(xᵢ)/f'(xᵢ)",
        "Konvergensi Kuadratik Eᵢ₊₁ ∝ Eᵢ²",
        "scipy.optimize.fsolve"
      ],
      sections: [
        {
          title: "Rumus Newton-Raphson, Algoritma & Error Kuadratik",
          content: `
            <div class="formula-card">
              $$x_{i+1} = x_i - \\frac{f(x_i)}{f'(x_i)}, \\qquad \\Delta x = -\\frac{f(x_i)}{f'(x_i)}, \\qquad E_{i+1} = -\\frac{f''(x)}{2f'(x)}E_i^2$$
            </div>
            <p><strong>Perbandingan:</strong> Bisection <em>stabil tetapi lambat</em>; Newton-Raphson <em>konvergen sangat cepat (kuadratik) tetapi bisa tidak stabil</em> bila $f'(x_i) \\approx 0$ atau tebakan awal jauh.</p>
          `,
          python: `from scipy.optimize import fsolve
f = lambda x: x**3 - 100*x**2 - x + 100
print("fsolve roots:", fsolve(f, [2, 80]))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Newton-Raphson pada x³ - 10x² + 5 = 0 (Example 1 Slide 13)",
          scope: ["Newton-Raphson"],
          skill: "Easy",
          source: "Slide",
          problem: "Hitung akar $f(x) = x^3 - 10x^2 + 5 = 0$ dekat $x_0 = 0.7$ dengan Newton-Raphson.",
          solution: `
            <p><strong>Langkah 1:</strong> $f'(x) = 3x^2 - 20x$, rumus disederhanakan: $x_{i+1} = \\frac{2x_i^3 - 10x_i^2 - 5}{x_i(3x_i - 20)}$.</p>
            <p><strong>Iterasi 1 ($x_0 = 0.7$):</strong> $f(0.7) = 0.443$, $f'(0.7) = -12.53 \\implies x_1 = 0.7 - \\frac{0.443}{-12.53} = \\mathbf{0.73536}$.</p>
            <p><strong>Iterasi 2 ($x_1 = 0.73536$):</strong> $f(0.73536) = -0.00991$, $f'(0.73536) = -13.0849 \\implies x_2 = 0.73536 - \\frac{-0.00991}{-13.0849} = \\mathbf{0.73460}$.</p>
            <p>Hanya 2 iterasi untuk 5 angka akurat (bandingkan dengan 12 iterasi Bisection!).</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Hampiran √2 sebagai Rasio Bilangan Bulat (Example 2 Slide 14)",
          scope: ["Newton-Raphson"],
          skill: "Easy",
          source: "Slide",
          problem: "Gunakan Newton-Raphson pada $f(x) = x^2 - 2 = 0$ mulai dari $x_0 = 1$ untuk memperoleh hampiran pecahan $\\sqrt{2}$.",
          solution: `
            <p>Rumus: $x_{i+1} = x_i - \\frac{x_i^2 - 2}{2x_i} = \\frac{x_i^2 + 2}{2x_i}$.</p>
            <ul class="step-list">
              <li>$x_1 = \\frac{1^2 + 2}{2(1)} = \\mathbf{\\frac{3}{2}} = 1.500000$</li>
              <li>$x_2 = \\frac{(3/2)^2 + 2}{2(3/2)} = \\mathbf{\\frac{17}{12}} = 1.416667$</li>
              <li>$x_3 = \\frac{(17/12)^2 + 2}{2(17/12)} = \\mathbf{\\frac{577}{408}} = 1.414216$ (eksak $\\sqrt{2} = 1.414214$)</li>
            </ul>
          `
        },
        {
          no: "Contoh 3",
          title: "Newton-Raphson pada Persamaan Transendental cos(x) - x = 0",
          scope: ["Newton-Raphson"],
          skill: "Medium",
          source: "Tambahan",
          problem: "Tentukan akar $f(x) = \\cos(x) - x = 0$ (dalam radian) mulai dari $x_0 = 0.5$ hingga $|\\Delta x| < 10^{-5}$.",
          solution: `
            <p>Turunan: $f'(x) = -\\sin(x) - 1$. Rumus: $x_{i+1} = x_i - \\frac{\\cos(x_i) - x_i}{-\\sin(x_i) - 1}$.</p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>$i$</th><th>$x_i$</th><th>$f(x_i)$</th><th>$f'(x_i)$</th><th>$\\Delta x$</th><th>$x_{i+1}$</th></tr></thead>
                <tbody>
                  <tr><td>0</td><td>$0.500000$</td><td>$+0.377583$</td><td>$-1.479426$</td><td>$+0.255222$</td><td>$0.755222$</td></tr>
                  <tr><td>1</td><td>$0.755222$</td><td>$-0.027103$</td><td>$-1.685451$</td><td>$-0.016081$</td><td>$0.739142$</td></tr>
                  <tr><td>2</td><td>$0.739142$</td><td>$-0.000095$</td><td>$-1.673654$</td><td>$-0.000057$</td><td>$0.739085$</td></tr>
                  <tr><td>3</td><td>$0.739085$</td><td>$-0.000000$</td><td>$-1.673612$</td><td>$< 10^{-8}$</td><td><strong>$0.739085$</strong></td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          no: "Contoh 4",
          title: "Mencari Banyak Akar Sekaligus dengan scipy.optimize.fsolve (Slide 15)",
          scope: ["Python fsolve"],
          skill: "Super Easy",
          source: "Slide",
          problem: "Gunakan <code>scipy.optimize.fsolve</code> untuk mencari dua akar positif dari $f(x) = x^3 - 100x^2 - x + 100 = 0$ dengan tebakan awal <code>[2, 80]</code>.",
          solution: `
            <p>Dengan mendefinisikan <code>f = lambda x: x**3 - 100*x**2 - x + 100</code> lalu memanggil <code>fsolve(f, [2, 80])</code>, SciPy menjalankan iterasi mulai dari masing-masing tebakan awal dan langsung mengembalikan <code>array([1., 100.])</code> (karena $f(x) = (x-1)(x+1)(x-100)$).</p>
          `,
          python: `from scipy.optimize import fsolve
f = lambda x: x**3 - 100*x**2 - x + 100
print(fsolve(f, [2, 80]))`
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 16 No. 2) — Newton-Raphson Akar Ganda",
          skill: "Medium",
          source: "Slide",
          problem: "Tentukan akar ganda $x^3 - 1.2x^2 - 8.19x + 13.23 = 0$ dekat $x = 2$ hingga 4 desimal.",
          solution: `
            <p><strong>Langkah 1 — Hitung turunan $f'(x)$:</strong></p>
            $$\\begin{aligned}
            f(x) &= x^3 - 1.2x^2 - 8.19x + 13.23 \\\\
            f'(x) &= 3x^2 - 2.4x - 8.19
            \\end{aligned}$$
            <p><strong>Langkah 2 — Iterasi Newton-Raphson mulai dari $x_0 = 2$:</strong></p>
            $$\\begin{aligned}
            x_1 &= 2 - \\frac{f(2)}{f'(2)} = 2 - \\frac{0.05}{-0.99} = 2.0505 \\\\[4pt]
            x_2 &= 2.0505 - \\frac{0.0124}{-0.4979} = 2.0754 \\\\[4pt]
            x_3 &= 2.0877 \\\\
            x_4 &= 2.0939 \\\\
            x_5 &= 2.0969 \\;\\cdots \\to \\mathbf{2.1000}
            \\end{aligned}$$
            <p><em>Catatan:</em> Karena $x = 2.1$ adalah akar ganda ($f(x) = (x-2.1)^2(x+3)$), maka $f'(2.1) = 0$ juga sehingga konvergensi melambat menjadi linear (error berkurang separuh tiap iterasi).</p>
          `
        }
      ]
    }
  ]
});
