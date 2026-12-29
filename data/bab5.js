window.CHAPTERS.push({
  number: 5,
  title: "Root of Equations",
  summary: "Pencarian akar persamaan f(x) = 0 secara iteratif menggunakan Metode Bisection (beserta estimasi jumlah iterasi), Metode Newton-Raphson (penurunan Taylor, algoritma, error kuadratik), dan fungsi fsolve di Python.",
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
        "Hitung Jumlah Iterasi n"
      ],
      sections: [
        {
          title: "Pengenalan Root of Equations, Tolerance & Konvergensi",
          content: `
            <div class="quote-block">
              <strong>Akar (root / zero)</strong> dari fungsi $f(x)$ adalah nilai $x_r$ yang memenuhi $f(x_r) = 0$.
            </div>
            <p>Untuk fungsi sederhana seperti $f(x) = x^2 - 9$, akarnya mudah ditemukan secara analitik ($3$ dan $-3$). Namun untuk fungsi transendental seperti $f(x) = \\cos(x) - x$, akar eksaknya sulit/tidak bisa ditemukan secara aljabar. Akar bisa berupa bilangan real atau kompleks (akar kompleks kadang bermakna fisik pada polinomial $a_0 + a_1 x + \\dots + a_n x^n = 0$, misalnya pada analisis getaran teredam), namun fokus kita di sini adalah <strong>akar real</strong>.</p>
            <p>Semua metode numerik pencarian akar adalah <strong>prosedur iteratif yang membutuhkan titik awal (starting point)</strong>. Pilihan titik awal sangat krusial karena tebakan yang buruk dapat gagal konvergen atau konvergen ke akar yang salah. Metode yang umum dipakai:</p>
            <ol class="step-list">
              <li>Incremental Search Method</li>
              <li><strong>Bisection Method</strong></li>
              <li>Linear Interpolation Based: Secant, False Position, Ridder's Method</li>
              <li><strong>Newton-Raphson Method</strong></li>
            </ol>
            <p><strong>Error &amp; Tolerance:</strong> <em>Tolerance</em> ($\\varepsilon$) adalah batas error yang masih dapat diterima. Program dikatakan <strong>converged</strong> bila menemukan solusi dengan error lebih kecil dari toleransi. <em>(Catatan TRY IT! Slide 5: hati-hati bila hanya memakai $|f(x)| < \\text{tol}$, karena $f(x) = x^2 + \\text{tol}/2$ sebenarnya tidak punya akar real tetapi $|f(0)| = \\text{tol}/2 < \\text{tol}$!)</em></p>
          `
        },
        {
          title: "Algoritma Metode Bisection & Rumus Jumlah Iterasi",
          content: `
            <p><strong>Metode Bisection</strong> memanfaatkan <em>Intermediate Value Theorem</em>: jika $F(x)$ kontinu pada $[a_1, b_1]$ dan tanda di kedua ujung berlawanan ($F(a_1)\\cdot F(b_1) < 0$), maka <strong>pasti ada minimal satu akar</strong> di dalam interval tersebut.</p>
            <p><strong>Algoritma 5 Langkah Metode Bisection:</strong></p>
            <ol class="step-list">
              <li>Pastikan akar berada di interval $(a_1, b_1)$ dengan mengecek $F(a_1) \\cdot F(b_1) < 0$.</li>
              <li>Hitung titik tengah (<em>midpoint</em>) $b_2 = \\dfrac{a_1 + b_1}{2}$ lalu hitung $F(b_2)$.</li>
              <li>Jika $F(b_1) \\cdot F(b_2) < 0$, maka akar berada di $(b_2, b_1)$ — ganti batas kiri $a_1 \\leftarrow b_2$.</li>
              <li>Sebaliknya, akar berada di $(a_1, b_2)$ — ganti batas kanan $b_1 \\leftarrow b_2$. Dalam kedua kasus, lebar interval berkurang tepat <strong>setengahnya</strong>.</li>
              <li>Ulangi langkah 2–4 sampai lebar interval lebih kecil atau sama dengan toleransi $\\varepsilon$: $|b_1 - a_1| \\le \\varepsilon$.</li>
            </ol>
            <h3 class="sub-heading">Menghitung Jumlah Iterasi yang Dibutuhkan ($n$)</h3>
            <p>Jika lebar interval awal adalah $\\Delta x = |b_1 - a_1|$, setelah 1 iterasi lebarnya menjadi $\\Delta x / 2$, setelah 2 iterasi menjadi $\\Delta x / 2^2$, dan setelah $n$ iterasi menjadi $\\Delta x / 2^n$. Dengan menyamakan $\\frac{\\Delta x}{2^n} = \\varepsilon$ lalu mengambil $\\ln$ kedua ruas:</p>
            <div class="formula-card">
              <div class="formula-card-title">Rumus Jumlah Iterasi Bisection</div>
              $$n = \\frac{\\ln(|\\Delta x| / \\varepsilon)}{\\ln 2}$$
            </div>
            <p><em>(Bulatkan ke atas $\\lceil n \\rceil$ untuk mendapat jumlah iterasi loop bulat. Total evaluasi fungsi adalah $\\lceil n \\rceil + 2$ karena ada 2 evaluasi awal di ujung interval).</em></p>
          `,
          python: `import math

def bisection(f, a, b, tol=1e-4):
    fa, fb = f(a), f(b)
    if fa * fb > 0:
        raise ValueError("Tanda f(a) dan f(b) harus berlawanan!")
    n = math.ceil(math.log(abs(b - a) / tol) / math.log(2))
    for _ in range(n):
        m = 0.5 * (a + b)
        fm = f(m)
        if fa * fm < 0:
            b, fb = m, fm
        else:
            a, fa = m, fm
    return 0.5 * (a + b), n + 2

f = lambda x: x**3 - 10*x**2 + 5
root, evals = bisection(f, 0.0, 1.0, tol=1e-4)
print(f"Akar x = {root:.4f}, total evaluasi fungsi = {evals}")`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Bisection Method di Kertas: x³ - 10x² + 5 = 0 pada (0.6, 0.8) (Slide 8)",
          scope: ["Bisection Method"],
          skill: "Easy",
          source: "Slide",
          problem: "Gunakan metode Bisection untuk mencari akar dari $f(x) = x^3 - 10x^2 + 5 = 0$ yang terletak pada interval $(0.6, 0.8)$ hingga akurat 4 angka di belakang koma.",
          solution: `
            <p>Cek ujung awal: $f(0.6) = 1.616 > 0$ dan $f(0.8) = -0.888 < 0$ (tanda berlawanan ✓). Berikut tabel lengkap 12 langkah iterasi:</p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Iterasi / Titik $x$</th><th>$F(x)$</th><th>Interval Baru</th></tr></thead>
                <tbody>
                  <tr><td>$0.6$</td><td>$1.616$</td><td>—</td></tr>
                  <tr><td>$0.8$</td><td>$-0.888$</td><td>$(0.6,\\; 0.8)$</td></tr>
                  <tr><td>$(0.6 + 0.8)/2 = 0.7$</td><td>$0.443$</td><td>$(0.7,\\; 0.8)$</td></tr>
                  <tr><td>$(0.8 + 0.7)/2 = 0.75$</td><td>$-0.203$</td><td>$(0.7,\\; 0.75)$</td></tr>
                  <tr><td>$(0.7 + 0.75)/2 = 0.725$</td><td>$0.125$</td><td>$(0.725,\\; 0.75)$</td></tr>
                  <tr><td>$(0.75 + 0.725)/2 = 0.7375$</td><td>$-0.038$</td><td>$(0.725,\\; 0.7375)$</td></tr>
                  <tr><td>$(0.725 + 0.7375)/2 = 0.73125$</td><td>$0.044$</td><td>$(0.73125,\\; 0.7375)$</td></tr>
                  <tr><td>$(0.7375 + 0.73125)/2 = 0.73438$</td><td>$0.003$</td><td>$(0.73438,\\; 0.7375)$</td></tr>
                  <tr><td>$(0.7375 + 0.73438)/2 = 0.73594$</td><td>$-0.017$</td><td>$(0.73438,\\; 0.73594)$</td></tr>
                  <tr><td>$(0.73438 + 0.73594)/2 = 0.73516$</td><td>$-0.007$</td><td>$(0.73438,\\; 0.73516)$</td></tr>
                  <tr><td>$(0.73438 + 0.73516)/2 = 0.73477$</td><td>$-0.002$</td><td>$(0.73438,\\; 0.73477)$</td></tr>
                  <tr><td>$(0.73438 + 0.73477)/2 = 0.73458$</td><td>$0.000$</td><td>Selesai</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Hasil akhir:</strong> $x = 0.7346$ (akurat sampai 4 tempat desimal dalam 12 iterasi).</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Jumlah Evaluasi Fungsi Bisection pada (0, 1) (Slide 9–10)",
          scope: ["Iteration Count", "Bisection Method"],
          skill: "Easy",
          source: "Slide",
          problem: "Gunakan metode Bisection untuk mencari akar $x^3 - 10x^2 + 5 = 0$ pada interval $(0, 1)$ dengan akurasi 4 digit ($\\varepsilon = 0.0001$). Berapa total evaluasi fungsi yang terlibat?",
          solution: `
            <p><strong>Langkah 1 — Hitung jumlah bisection $n$:</strong><br/>
            Lebar interval awal $|\\Delta x| = |1.0 - 0.0| = 1.0$, toleransi $\\varepsilon = 0.0001$.</p>
            $$n = \\frac{\\ln(|\\Delta x| / \\varepsilon)}{\\ln 2} = \\frac{\\ln(1.0 / 0.0001)}{\\ln 2} = \\frac{\\ln(10000)}{\\ln 2} = 13.29$$
            <p><strong>Langkah 2 — Bulatkan ke atas &amp; tambahkan 2 evaluasi awal:</strong><br/>
            Jumlah iterasi dalam <code>for</code> loop adalah $\\lceil 13.29 \\rceil = 14$. Ditambah 2 evaluasi fungsi di awal ($f(0)$ dan $f(1)$), maka total ada <strong>$14 + 2 = 16$ evaluasi fungsi</strong> untuk menghasilkan $x = 0.7346$.</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 16 No. 1) — Bisection Akar Positif Terkecil",
          skill: "Medium",
          source: "Slide",
          problem: "Carilah akar real positif terkecil dari $f(x) = x^3 - 3.23x^2 - 5.54x + 9.84 = 0$ menggunakan metode Bisection (hingga 4 desimal).",
          solution: `
            <p><strong>Langkah 1 — Cari interval kurung (bracket) positif pertama:</strong><br/>
            $f(0) = 9.84 > 0$, $f(1) = 1 - 3.23 - 5.54 + 9.84 = 2.07 > 0$, $f(2) = 8 - 12.92 - 11.08 + 9.84 = -6.16 < 0$.<br/>
            Karena $f(1) > 0$ dan $f(2) < 0$, akar positif terkecil ada di interval $(1, 2)$!</p>
            <p><strong>Langkah 2 — Beberapa iterasi Bisection awal:</strong></p>
            <ul class="step-list">
              <li>$m_1 = 1.5 \\implies f(1.5) = -2.3625 < 0 \\implies$ interval $(1, 1.5)$</li>
              <li>$m_2 = 1.25 \\implies f(1.25) = -0.1786 < 0 \\implies$ interval $(1, 1.25)$</li>
              <li>$m_3 = 1.125 \\implies f(1.125) = 0.9432 > 0 \\implies$ interval $(1.125, 1.25)$</li>
              <li>$m_4 = 1.1875 \\implies f(1.1875) = 0.3812 > 0 \\implies$ interval $(1.1875, 1.25)$</li>
              <li>$m_5 = 1.21875 \\implies f(1.21875) = 0.1008 > 0 \\implies$ interval $(1.21875, 1.25)$</li>
              <li>$m_6 = 1.234375 \\implies f(1.234375) = -0.0390 < 0 \\implies$ interval $(1.21875, 1.234375)$</li>
            </ul>
            <p>Dilanjutkan sampai $|b-a| < 10^{-4}$ menghasilkan akar eksak: <strong>$x = 1.2300$</strong> (cek: $1.23^3 - 3.23(1.23)^2 - 5.54(1.23) + 9.84 = 0$ tepat!).</p>
          `,
          python: `f = lambda x: x**3 - 3.23*x**2 - 5.54*x + 9.84
a, b = 1.0, 2.0
for _ in range(20):
    m = 0.5*(a+b)
    if f(a)*f(m) < 0: b = m
    else: a = m
print(f"Akar positif terkecil = {0.5*(a+b):.6f}")`
        }
      ]
    },
    {
      id: "5-2",
      code: "5.2",
      title: "Metode Newton-Raphson & Root Finding di Python",
      conceptMap: [
        "Deret Taylor Orde 1",
        "Rumus xᵢ₊₁ = xᵢ - f(xᵢ)/f'(xᵢ)",
        "Error Kuadratik Eᵢ₊₁ ∝ Eᵢ²",
        "scipy.optimize.fsolve"
      ],
      sections: [
        {
          title: "Penurunan Rumus Newton-Raphson dari Deret Taylor",
          content: `
            <p><strong>Penurunan tahap demi tahap:</strong></p>
            <ol class="step-list">
              <li>Ekspansi Deret Taylor $f(x_{i+1})$ di sekitar titik tebakan saat ini $x_i$:
              $$f(x_{i+1}) = f(x_i) + f'(x_i)(x_{i+1} - x_i) + O(x_{i+1} - x_i)^2$$</li>
              <li>Karena kita mencari akar $x_{i+1}$ di mana $f(x_{i+1}) = 0$, maka:
              $$0 = f(x_i) + f'(x_i)(x_{i+1} - x_i) + O(x_{i+1} - x_i)^2$$</li>
              <li>Dengan asumsi $x_i$ cukup dekat dengan akar $x_{i+1}$, buang suku orde tinggi $O(\\cdot)^2$ lalu selesaikan untuk $x_{i+1}$:
              <div class="formula-card">
                <div class="formula-card-title">Rumus Newton-Raphson</div>
                $$x_{i+1} = x_i - \\frac{f(x_i)}{f'(x_i)}$$
              </div></li>
            </ol>
            <p><strong>Makna Geometris:</strong> Pada setiap iterasi, kita menarik <strong>garis singgung (tangent line)</strong> pada kurva di $(x_i, f(x_i))$. Titik potong garis singgung itu dengan sumbu-$x$ menjadi tebakan baru $x_{i+1}$!</p>
            <div class="diagram-box">
              <svg viewBox="0 0 360 150" width="340" xmlns="http://www.w3.org/2000/svg">
                <line x1="25" y1="120" x2="340" y2="120" stroke="currentColor" stroke-width="1.2"/>
                <line x1="40" y1="15" x2="40" y2="138" stroke="currentColor" stroke-width="1.2"/>
                <path d="M 90 138 Q 170 40 315 28" fill="none" stroke="currentColor" stroke-width="2"/>
                <line x1="255" y1="42" x2="90" y2="120" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5,3"/>
                <line x1="255" y1="42" x2="255" y2="120" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3" opacity="0.6"/>
                <circle cx="255" cy="42" r="3.5" fill="currentColor"/>
                <circle cx="90" cy="120" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
                <text x="255" y="135" text-anchor="middle" font-size="11" fill="currentColor">xᵢ</text>
                <text x="90" y="135" text-anchor="middle" font-size="11" fill="currentColor">xᵢ₊₁</text>
                <text x="262" y="85" font-size="11" fill="currentColor">f(xᵢ)</text>
                <text x="155" y="65" font-size="11" fill="currentColor">Tangent line</text>
              </svg>
              <div class="diagram-caption">Interpretasi geometris Newton-Raphson: xᵢ₊₁ adalah perpotongan garis singgung di xᵢ dengan sumbu-x.</div>
            </div>
            <h3 class="sub-heading">Algoritma &amp; Truncation Error Newton-Raphson</h3>
            <ol class="step-list">
              <li>Pilih tebakan awal $x = x_0$.</li>
              <li>Hitung $\\Delta x = -\\dfrac{f(x)}{f'(x)}$.</li>
              <li>Perbarui $x \\leftarrow x + \\Delta x$ dan ulangi langkah 2–3 sampai $|\\Delta x| < \\varepsilon$.</li>
            </ol>
            <div class="formula-card">
              <div class="formula-card-title">Truncation Error (Konvergensi Kuadratik!)</div>
              $$E_{i+1} = -\\frac{f''(x)}{2 f'(x)} E_i^2$$
            </div>
            <p>Karena error dikuadratkan tiap iterasi ($E_i^2$), jumlah digit akurat menjadi <strong>dua kali lipat setiap langkah</strong>! Namun, kelemahannya: <strong>bisa tidak stabil (divergen)</strong> jika $f'(x_i) \\approx 0$ atau tebakan awal terlalu jauh. Bandingkan dengan Bisection yang <em>selalu stabil</em> namun <em>konvergen lebih lambat</em>.</p>
          `
        },
        {
          title: "Root Finding di Python (scipy.optimize.fsolve)",
          content: `
            <p>Di Python, kita bisa langsung memakai fungsi <code>fsolve</code> dari modul <code>scipy.optimize</code>. Dua argumen terpentingnya adalah: <strong>(1) fungsi $f(x)$</strong> dan <strong>(2) tebakan awal (initial guess)</strong>.</p>
            <p><em>Contoh TRY IT! Slide 15:</em> Cari akar dari $f(x) = x^3 - 100x^2 - x + 100$ dengan tebakan awal <code>[2, 80]</code> — Python langsung mengembalikan dua akar sekaligus: <code>array([1., 100.])</code>!</p>
          `,
          python: `from scipy.optimize import fsolve

# Contoh TRY IT! Slide 15
f = lambda x: x**3 - 100*x**2 - x + 100
roots = fsolve(f, [2, 80])
print("Akar-akar ditemukan:", roots)

# Implementasi manual Newton-Raphson
def newton_raphson(f, df, x0, tol=1e-6, max_iter=50):
    x = float(x0)
    for it in range(1, max_iter + 1):
        dx = -f(x) / df(x)
        x += dx
        if abs(dx) < tol:
            return x, it
    return x, max_iter`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Newton-Raphson pada x³ - 10x² + 5 = 0 (Example 1 Slide 13)",
          scope: ["Newton-Raphson"],
          skill: "Easy",
          source: "Slide",
          problem: "Sebuah akar dari $f(x) = x^3 - 10x^2 + 5 = 0$ terletak dekat $x = 0.7$ <em>(catatan: pada teks soal slide tertulis typo x=7, namun perhitungannya menggunakan x=0.7)</em>. Hitung akar ini dengan metode Newton-Raphson.",
          solution: `
            <p><strong>Langkah 1 — Hitung turunan pertama $f'(x)$:</strong><br/>
            $f'(x) = 3x^2 - 20x$.</p>
            <p><strong>Langkah 2 — Susun rumus Newton-Raphson yang disederhanakan:</strong></p>
            $$x \\leftarrow x - \\frac{x^3 - 10x^2 + 5}{3x^2 - 20x} = \\frac{3x^3 - 20x^2 - (x^3 - 10x^2 + 5)}{x(3x - 20)} = \\frac{2x^3 - 10x^2 - 5}{x(3x - 20)}$$
            <p><strong>Langkah 3 — Iterasi mulai dari $x_0 = 0.7$:</strong></p>
            $$\\text{Iterasi 1: } x_1 = \\frac{2(0.7)^3 - 10(0.7)^2 - 5}{0.7[3(0.7) - 20]} = \\frac{0.686 - 4.9 - 5}{0.7(-17.9)} = 0.73536$$
            $$\\text{Iterasi 2: } x_2 = \\frac{2(0.73536)^3 - 10(0.73536)^2 - 5}{0.73536[3(0.73536) - 20]} = 0.73460$$
            <p><strong>Bandingkan!</strong> Jika Bisection butuh <strong>12 iterasi</strong> untuk mencapai $0.7346$, Newton-Raphson hanya butuh <strong>2 iterasi</strong> untuk mencapai akurasi 5 tempat desimal!</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Menghampiri √2 sebagai Rasio Bilangan Bulat (Example 2 Slide 14)",
          scope: ["Newton-Raphson"],
          skill: "Easy",
          source: "Slide",
          problem: "Gunakan metode Newton-Raphson untuk memperoleh hampiran berturut-turut dari $\\sqrt{2}$ sebagai rasio dua bilangan bulat, mulai dari $x_0 = 1$.",
          solution: `
            <p><strong>Langkah 1 — Ubah menjadi masalah pencarian akar:</strong><br/>
            Mencari $x = \\sqrt{2}$ ekuivalen dengan mencari akar dari $f(x) = x^2 - 2 = 0$, dengan $f'(x) = 2x$.</p>
            <p><strong>Langkah 2 — Rumus iterasi Newton-Raphson:</strong></p>
            $$x \\leftarrow x - \\frac{x^2 - 2}{2x} = \\frac{2x^2 - (x^2 - 2)}{2x} = \\frac{x^2 + 2}{2x}$$
            <p><strong>Langkah 3 — Iterasi berturut-turut dari $x_0 = 1$:</strong></p>
            $$\\begin{aligned}
            x_1 &= \\frac{1^2 + 2}{2(1)} = \\frac{3}{2} = 1.5 \\\\[6pt]
            x_2 &= \\frac{(3/2)^2 + 2}{2(3/2)} = \\frac{17/4}{3} = \\frac{17}{12} \\approx 1.416667 \\\\[6pt]
            x_3 &= \\frac{(17/12)^2 + 2}{2(17/12)} = \\frac{577/144}{34/12} = \\frac{577}{408} \\approx 1.4142157
            \\end{aligned}$$
            <p>Hanya dalam 3 langkah, $\\frac{577}{408} = 1.4142157$ sudah sangat dekat dengan nilai sejati $\\sqrt{2} = 1.4142136$!</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 16 No. 2) — Newton-Raphson untuk Akar Ganda",
          skill: "Medium",
          source: "Slide",
          problem: "Persamaan $f(x) = x^3 - 1.2x^2 - 8.19x + 13.23 = 0$ memiliki <em>double root</em> (akar ganda) di dekat $x = 2$. Tentukan akar ini dengan metode Newton-Raphson hingga akurat 4 angka di belakang koma.",
          solution: `
            <p><strong>1. Turunan:</strong> $f'(x) = 3x^2 - 2.4x - 8.19$.</p>
            <p><strong>2. Iterasi dari $x_0 = 2$:</strong></p>
            <ul class="step-list">
              <li>$x_0 = 2.0000$: $f(2) = 0.05$, $f'(2) = -0.99 \\implies x_1 = 2 - \\frac{0.05}{-0.99} = 2.0505$</li>
              <li>$x_1 = 2.0505$: $f(x_1) = 0.0124$, $f'(x_1) = -0.4979 \\implies x_2 = 2.0754$</li>
              <li>$x_2 = 2.0754 \\implies x_3 = 2.0877 \\implies x_4 = 2.0939 \\implies x_5 = 2.0969 \\implies \\dots \\to \\mathbf{2.1000}$</li>
            </ul>
            <p><strong>Catatan menarik:</strong> Karena $x = 2.1$ adalah <em>double root</em> ($f(x) = (x - 2.1)^2(x + 3)$), maka $f'(2.1) = 0$ juga! Akibatnya konvergensi Newton-Raphson melambat dari kuadratik menjadi linear (error berkurang separuh tiap iterasi). Hasil akarnya: <strong>$x = 2.1000$</strong>.</p>
          `,
          python: `f = lambda x: x**3 - 1.2*x**2 - 8.19*x + 13.23
df = lambda x: 3*x**2 - 2.4*x - 8.19
x = 2.0
for i in range(1, 16):
    x = x - f(x)/df(x)
    print(f"Iter {i:2d}: x = {x:.6f}")`
        }
      ]
    }
  ]
});
