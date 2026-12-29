window.CHAPTERS.push({
  number: 3,
  title: "Interpolation & Curve Fitting",
  summary: "Perbedaan interpolasi vs curve fitting, interpolasi linear, interpolasi polinomial Newton & divided differences, cubic spline (berjarak sama & tidak sama), serta least-squares fit (regresi linear & eksponensial).",
  subbabs: [
    {
      id: "3-1",
      code: "3.1",
      title: "Interpolation vs Curve Fitting & Linear Interpolation",
      conceptMap: [
        "Data Eksak vs Data Ber-noise",
        "Interpolation vs Curve Fitting",
        "Linear Interpolation",
        "Estimasi Titik Tengah"
      ],
      sections: [
        {
          title: "Perbedaan Interpolation vs Curve Fitting",
          content: `
            <p>Ketika kita memiliki sekumpulan titik data $(x_0, y_0), (x_1, y_1), \\dots, (x_n, y_n)$ dan ingin memperkirakan nilai di antara titik-titik tersebut, ada dua pendekatan berbeda tergantung <strong>kualitas data</strong>:</p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Aspek</th><th>Interpolation</th><th>Curve Fitting (Regresi)</th></tr></thead>
                <tbody>
                  <tr><td>Asumsi data</td><td>Titik data dianggap <strong>akurat / eksak</strong> (tanpa noise)</td><td>Titik data mengandung <strong>scatter / noise</strong> (galat pengukuran)</td></tr>
                  <tr><td>Sifat kurva</td><td>Kurva <strong>wajib melewati tepat</strong> di setiap titik data</td><td>Kurva halus yang mendekati tren data; <strong>tidak harus melewati</strong> titik data</td></tr>
                  <tr><td>Contoh metode</td><td>Linear, Polynomial (Newton/Lagrange), Cubic Spline</td><td>Least-Squares Fit (Linear Regression, Exponential Fit, dll.)</td></tr>
                </tbody>
              </table>
            </div>
            <p>Tiga pendekatan utama dalam interpolasi melalui titik data: <strong>(a) Linear Interpolation</strong>, <strong>(b) Polynomial Interpolation</strong>, dan <strong>(c) Curvilinear / Spline Interpolation</strong>.</p>
          `
        },
        {
          title: "Rumus Linear Interpolation (Step-by-Step)",
          content: `
            <p>Pada <strong>Linear Interpolation</strong>, titik yang diestimasi dianggap terletak pada <strong>garis lurus</strong> yang menghubungkan dua titik terdekat di sebelah kiri $(x_i, y_i)$ dan sebelah kanan $(x_{i+1}, y_{i+1})$, dengan syarat data terurut menaik $x_i < x < x_{i+1}$.</p>
            <p><strong>Penurunan rumus dari gradien garis lurus:</strong></p>
            <ol class="step-list">
              <li>Gradien dari $(x_i, y_i)$ ke $(x, \\hat{y}(x))$ harus sama dengan gradien dari $(x_i, y_i)$ ke $(x_{i+1}, y_{i+1})$:
              $$\\frac{\\hat{y}(x) - y_i}{x - x_i} = \\frac{y_{i+1} - y_i}{x_{i+1} - x_i}$$</li>
              <li>Kalikan kedua ruas dengan $(x - x_i)$ lalu pindahkan $y_i$ ke kanan:
              <div class="formula-card">
                <div class="formula-card-title">Rumus Linear Interpolation</div>
                $$\\hat{y}(x) = y_i + \\frac{(y_{i+1} - y_i)(x - x_i)}{x_{i+1} - x_i}$$
              </div></li>
            </ol>
          `,
          python: `import numpy as np
from scipy.interpolate import interp1d

x = [0, 1, 2]
y = [1, 3, 2]
f_lin = interp1d(x, y, kind='linear')
print("Linear interpolation di x=1.5:", f_lin(1.5))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Linear Interpolation pada x = 1.5 (Slide)",
          scope: ["Linear Interpolation"],
          skill: "Super Easy",
          source: "Slide",
          problem: "Carilah hasil <em>linear interpolation</em> pada $x = 1.5$ berdasarkan data $x = [0, 1, 2]$ dan $y = [1, 3, 2]$.",
          solution: `
            <p><strong>Langkah 1 — Tentukan interval tempat $x = 1.5$ berada:</strong><br/>
            Nilai $x = 1.5$ berada di antara $x_1 = 1$ dan $x_2 = 2$. Jadi kita pakai pasangan titik $(1, 3)$ dan $(2, 2)$.</p>
            <p><strong>Langkah 2 — Substitusi ke rumus Linear Interpolation:</strong></p>
            $$\\hat{y}(1.5) = y_1 + \\frac{(y_2 - y_1)(1.5 - x_1)}{x_2 - x_1} = 3 + \\frac{(2 - 3)(1.5 - 1)}{2 - 1} = 3 + \\frac{(-1)(0.5)}{1} = 2.5$$
            <p><strong>Hasil:</strong> $\\hat{y}(1.5) = 2.5$.</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Estimasi Suhu dengan Linear Interpolation",
          skill: "Super Easy",
          source: "Tambahan",
          problem: "Diketahui data suhu $T$ pada waktu $t$: $(t=2, T=24^\\circ\\text{C})$, $(t=5, T=30^\\circ\\text{C})$, $(t=9, T=26^\\circ\\text{C})$. Estimasi suhu pada $t = 6.5$ dengan interpolasi linear.",
          solution: `
            <p>Titik $t = 6.5$ berada di antara $t_1 = 5$ ($T_1 = 30$) dan $t_2 = 9$ ($T_2 = 26$):</p>
            $$\\hat{T}(6.5) = 30 + \\frac{(26 - 30)(6.5 - 5)}{9 - 5} = 30 + \\frac{(-4)(1.5)}{4} = 30 - 1.5 = 28.5^\\circ\\text{C}$$
          `
        }
      ]
    },
    {
      id: "3-2",
      code: "3.2",
      title: "Newton's Polynomial Interpolation & Divided Differences",
      conceptMap: [
        "Bentuk Polinomial Newton",
        "Koefisien a₀, a₁, a₂, ...",
        "Divided Differences",
        "Tabel Divided Differences"
      ],
      sections: [
        {
          title: "Bentuk Umum Polinomial Newton & Penurunan Koefisien",
          content: `
            <p><strong>Newton's Polynomial Interpolation</strong> menyusun satu polinomial berderajat $(n-1)$ yang melewati tepat $n$ titik data:</p>
            <div class="formula-card">
              <div class="formula-card-title">Bentuk Umum Polinomial Newton</div>
              $$f(x) = a_0 + a_1(x - x_0) + a_2(x - x_0)(x - x_1) + \\cdots + a_{n-1}(x - x_0)(x - x_1)\\cdots(x - x_{n-2})$$
            </div>
            <p><strong>Cara mendapatkan koefisien $a_i$ tahap demi tahap</strong> (karena kurva melewati setiap titik, maka $f(x_i) = y_i$):</p>
            <ol class="step-list">
              <li>Substitusi $x = x_0$: semua suku setelah $a_0$ menjadi nol $\\implies \\mathbf{a_0 = y_0}$.</li>
              <li>Substitusi $x = x_1$: $y_1 = a_0 + a_1(x_1 - x_0) \\implies \\mathbf{a_1 = \\dfrac{y_1 - y_0}{x_1 - x_0}}$.</li>
              <li>Substitusi $x = x_2$: $y_2 = y_0 + a_1(x_2 - x_0) + a_2(x_2 - x_0)(x_2 - x_1)$. Setelah disederhanakan:
              $$a_2 = \\frac{\\dfrac{y_2 - y_1}{x_2 - x_1} - \\dfrac{y_1 - y_0}{x_1 - x_0}}{x_2 - x_0}$$</li>
            </ol>
          `
        },
        {
          title: "Divided Differences & Keunggulan Metode Newton",
          content: `
            <p>Pola koefisien di atas disebut <strong>Divided Differences</strong>:</p>
            <div class="formula-card">
              $$f[x_1, x_0] = \\frac{y_1 - y_0}{x_1 - x_0}, \\qquad f[x_2, x_1, x_0] = \\frac{f[x_2, x_1] - f[x_1, x_0]}{x_2 - x_0}$$
            </div>
            <p>Secara umum, divided difference orde ke-$k$ adalah:</p>
            $$f[x_k, x_{k-1}, \\dots, x_0] = \\frac{f[x_k, \\dots, x_1] - f[x_{k-1}, \\dots, x_0]}{x_k - x_0}$$
            <p><strong>Keunggulan utama metode Newton:</strong> jika kita menambah titik data baru $(x_n, y_n)$, <strong>koefisien-koefisien lama ($a_0, a_1, \\dots$) TIDAK berubah!</strong> Kita cukup menghitung satu kolom selisih terbagi baru saja.</p>
            <div class="callout callout-gray">
              <div class="callout-icon">📌</div>
              <div class="callout-body">
                <strong>Catatan Notasi pada Slide (Buku Kiusalaas):</strong> Pada Example 1 di slide, tabel menggunakan notasi berjangkar (<em>anchored divided differences</em>) $\\nabla^k y_i$ di mana $\\nabla y_i = \\frac{y_i - y_0}{x_i - x_0}$, $\\nabla^2 y_i = \\frac{\\nabla y_i - \\nabla y_1}{x_i - x_1}$, dan seterusnya. Nilai diagonal utamanya ($y_0, \\nabla y_1, \\nabla^2 y_2, \\nabla^3 y_3, \\dots$) tetap merupakan koefisien $a_0, a_1, a_2, a_3, \\dots$ yang sama persis!
              </div>
            </div>
          `,
          python: `import numpy as np

def newton_divided_diff(x, y):
    n = len(x)
    coef = np.array(y, dtype=float)
    for j in range(1, n):
        coef[j:n] = (coef[j:n] - coef[j-1:n-1]) / (x[j:n] - x[0:n-j])
    return coef

def eval_newton(coef, x_data, x_val):
    n = len(coef) - 1
    p = coef[n]
    for k in range(1, n + 1):
        p = coef[n - k] + (x_val - x_data[n - k]) * p
    return p

x = np.array([-2, 1, 4, -1, 3, -4], dtype=float)
y = np.array([-1, 2, 59, 4, 24, -53], dtype=float)
c = newton_divided_diff(x, y)
print("Koefisien Newton:", np.round(c, 4))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Menentukan Derajat Polinomial dengan Tabel Divided Difference (Example 1 Slide)",
          scope: ["Divided Differences", "Newton Polynomial"],
          skill: "Medium",
          source: "Slide",
          problem: "Titik-titik data berikut terletak pada suatu polinomial. Tentukan derajat polinomial tersebut dengan menyusun tabel <em>divided difference</em>:<br/>$x = [-2,\\; 1,\\; 4,\\; -1,\\; 3,\\; -4]$, $y = [-1,\\; 2,\\; 59,\\; 4,\\; 24,\\; -53]$.",
          solution: `
            <p><strong>Langkah 1 — Contoh perhitungan menggunakan rumus tabel Kiusalaas (sesuai slide):</strong></p>
            $$\\nabla y_2 = \\frac{y_2 - y_0}{x_2 - x_0} = \\frac{59 - (-1)}{4 - (-2)} = \\frac{60}{6} = 10$$
            $$\\nabla^2 y_2 = \\frac{\\nabla y_2 - \\nabla y_1}{x_2 - x_1} = \\frac{10 - 1}{4 - 1} = \\frac{9}{3} = 3$$
            $$\\nabla^3 y_5 = \\frac{\\nabla^2 y_5 - \\nabla^2 y_2}{x_5 - x_2} = \\frac{-5 - 3}{-4 - 4} = \\frac{-8}{-8} = 1$$
            <p><strong>Langkah 2 — Tabel lengkap Divided Differences:</strong></p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>$i$</th><th>$x_i$</th><th>$y_i$</th><th>$\\nabla y_i$</th><th>$\\nabla^2 y_i$</th><th>$\\nabla^3 y_i$</th><th>$\\nabla^4 y_i$</th><th>$\\nabla^5 y_i$</th></tr></thead>
                <tbody>
                  <tr><td>0</td><td>$-2$</td><td><strong>$-1$</strong></td><td></td><td></td><td></td><td></td><td></td></tr>
                  <tr><td>1</td><td>$1$</td><td>$2$</td><td><strong>$1$</strong></td><td></td><td></td><td></td><td></td></tr>
                  <tr><td>2</td><td>$4$</td><td>$59$</td><td>$10$</td><td><strong>$3$</strong></td><td></td><td></td><td></td></tr>
                  <tr><td>3</td><td>$-1$</td><td>$4$</td><td>$5$</td><td>$-2$</td><td><strong>$1$</strong></td><td></td><td></td></tr>
                  <tr><td>4</td><td>$3$</td><td>$24$</td><td>$5$</td><td>$2$</td><td>$1$</td><td><strong>$0$</strong></td><td></td></tr>
                  <tr><td>5</td><td>$-4$</td><td>$-53$</td><td>$26$</td><td>$-5$</td><td>$1$</td><td>$0$</td><td><strong>$0$</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Kesimpulan:</strong> Elemen diagonal tak nol terakhir adalah $\\nabla^3 y_3 = 1$ (sedangkan $\\nabla^4 y_4 = 0$ dan $\\nabla^5 y_5 = 0$). Oleh karena itu, polinomial tersebut adalah <strong>polinomial kubik (berderajat 3)</strong>!</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Estimasi Fungsi pada x = 2.5 (Example 2 Slide)",
          scope: ["Polynomial Interpolation"],
          skill: "Easy",
          source: "Slide",
          problem: "Diberikan 7 titik data $(x, F(x))$: $(0, 0), (1, 0.8415), (2, 0.9093), (3, 0.1411), (4, -0.7568), (5, -0.9589), (6, -0.2794)$. Tentukan nilai hampiran pada $x = 2.5$.",
          solution: `
            <p>Karena ada 7 titik data ($n=7$), polinomial interpolasi uniknya berderajat $n - 1 = 6$:</p>
            $$f(x) = -0.001521x^6 - 0.003130x^5 + 0.07321x^4 - 0.3577x^3 + 0.2255x^2 + 0.9038x$$
            <p>Substitusikan $x = 2.5$ ke polinomial tersebut:</p>
            $$f(2.5) = -0.001521(2.5)^6 - 0.003130(2.5)^5 + 0.07321(2.5)^4 - 0.3577(2.5)^3 + 0.2255(2.5)^2 + 0.9038(2.5) \\approx 0.5965$$
            <p>(Sebagai perbandingan, nilai sejati $\\sin(2.5) \\approx 0.5985$, sangat dekat!).</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Menyusun Polinomial Newton 3 Titik",
          skill: "Easy",
          source: "Tambahan",
          problem: "Susun polinomial interpolasi Newton yang melewati titik $(0, 1)$, $(1, 3)$, dan $(3, 13)$, lalu hitung $f(2)$.",
          solution: `
            <p><strong>1.</strong> $a_0 = y_0 = 1$.</p>
            <p><strong>2.</strong> $f[x_1, x_0] = \\frac{3 - 1}{1 - 0} = 2 \\implies a_1 = 2$. Juga $f[x_2, x_1] = \\frac{13 - 3}{3 - 1} = 5$.</p>
            <p><strong>3.</strong> $a_2 = f[x_2, x_1, x_0] = \\frac{5 - 2}{3 - 0} = 1$.</p>
            <p><strong>4. Polinomial Newton:</strong> $f(x) = 1 + 2(x - 0) + 1(x - 0)(x - 1) = x^2 + x + 1$.</p>
            <p><strong>5. Evaluasi di $x=2$:</strong> $f(2) = 1 + 2(2) + 1(2)(1) = 7$.</p>
          `
        }
      ]
    },
    {
      id: "3-3",
      code: "3.3",
      title: "Cubic Spline Interpolation",
      conceptMap: [
        "Piecewise Cubic Sᵢ(x)",
        "4(n-1) Persamaan",
        "Evenly Spaced (Rumus kᵢ)",
        "Non-Evenly Spaced (Matriks 4(n-1))"
      ],
      sections: [
        {
          title: "Konsep Natural Cubic Spline",
          content: `
            <p>Menggunakan satu polinomial berderajat sangat tinggi sering berosilasi liar (<em>Runge's phenomenon</em>). Solusinya adalah <strong>Cubic Spline Interpolation</strong>: kita menghubungkan setiap pasangan titik bersebelahan $(x_i, y_i)$ dan $(x_{i+1}, y_{i+1})$ dengan polinomial kubik lokal masing-masing:</p>
            <div class="formula-card">
              $$S_i(x) = a_i x^3 + b_i x^2 + c_i x + d_i, \\qquad x_i \\le x \\le x_{i+1}, \\quad i = 1, \\dots, n-1$$
            </div>
            <p>Titik-titik data tersebut disebut <strong>knots</strong>. Untuk $n$ titik, terdapat $(n-1)$ segmen kubik, masing-masing punya 4 koefisien ($a_i, b_i, c_i, d_i$), sehingga total ada <strong>$4(n-1)$ variabel tak diketahui</strong>.</p>
            <p>Jika kita menetapkan turunan kedua di kedua ujung sama dengan nol ($S''_1(x_1) = 0$ dan $S''_{n-1}(x_n) = 0$, artinya kurva menjadi garis lurus di ujung), kurva ini disebut <strong>Natural Cubic Spline</strong>.</p>
          `
        },
        {
          title: "Kasus 1: Data Berjarak Sama (Evenly Spaced, Interval h)",
          content: `
            <p>Jika jarak antar titik seragam $x_{i+1} - x_i = h$, kita cukup mencari nilai turunan kedua $k_i = f''(x_i)$ di setiap <em>knot</em> menggunakan sistem tridiagonal ringkas:</p>
            <div class="formula-card">
              <div class="formula-card-title">Sistem Persamaan Turunan Kedua kᵢ (Evenly Spaced)</div>
              $$k_{i-1} + 4k_i + k_{i+1} = \\frac{6}{h^2}(y_{i-1} - 2y_i + y_{i+1}), \\qquad i = 1, 2, \\dots, n-2$$
              $$\\text{Syarat Natural Spline: } k_0 = 0 \\text{ dan } k_{n-1} = 0$$
            </div>
            <p>Setelah semua $k_i$ ditemukan, rumus polinomial kubik pada segmen antara $x_i$ dan $x_{i+1}$ (untuk $h = 1$ sesuai slide, atau umum dibagi $h$) adalah:</p>
            <div class="formula-card">
              $$f_{i,i+1}(x) = \\frac{k_i}{6}\\left[\\frac{(x - x_{i+1})^3}{-h} + h(x - x_{i+1})\\right] + \\frac{k_{i+1}}{6}\\left[\\frac{(x - x_i)^3}{h} - h(x - x_i)\\right] + \\frac{y_i(x - x_{i+1}) - y_{i+1}(x - x_i)}{-h}$$
            </div>
          `
        },
        {
          title: "Kasus 2: Data Umum / Tidak Berjarak Sama — 4(n-1) Persamaan",
          content: `
            <p>Untuk data dengan jarak sembarang, kita langsung menyusun <strong>$4(n-1)$ persamaan linear</strong> untuk mencari seluruh koefisien $a_i, b_i, c_i, d_i$:</p>
            <ol class="step-list">
              <li><strong>Melewati titik kiri &amp; kanan tiap segmen — $2(n-1)$ persamaan:</strong>
              $$S_i(x_i) = y_i \\quad \\text{dan} \\quad S_i(x_{i+1}) = y_{i+1}, \\qquad i = 1, \\dots, n-1$$
              (Bentuk eksplisit: $a_i x_i^3 + b_i x_i^2 + c_i x_i + d_i = y_i$ dan $a_i x_{i+1}^3 + b_i x_{i+1}^2 + c_i x_{i+1} + d_i = y_{i+1}$).</li>
              <li><strong>Kontinuitas turunan pertama di titik dalam — $(n-2)$ persamaan:</strong>
              $$S'_i(x_{i+1}) = S'_{i+1}(x_{i+1}) \\implies 3a_i x_{i+1}^2 + 2b_i x_{i+1} + c_i - 3a_{i+1} x_{i+1}^2 - 2b_{i+1} x_{i+1} - c_{i+1} = 0$$</li>
              <li><strong>Kontinuitas turunan kedua di titik dalam — $(n-2)$ persamaan:</strong>
              $$S''_i(x_{i+1}) = S''_{i+1}(x_{i+1}) \\implies 6a_i x_{i+1} + 2b_i - 6a_{i+1} x_{i+1} - 2b_{i+1} = 0$$</li>
              <li><strong>Syarat ujung Natural Spline — $2$ persamaan:</strong>
              $$S''_1(x_1) = 0 \\implies 6a_1 x_1 + 2b_1 = 0, \\qquad S''_{n-1}(x_n) = 0 \\implies 6a_{n-1} x_n + 2b_{n-1} = 0$$</li>
            </ol>
            <p>Total: $2(n-1) + (n-2) + (n-2) + 2 = 4(n-1)$ persamaan linear yang dapat langsung diselesaikan dengan matriks $\\mathbf{Ax} = \\mathbf{b}$!</p>
          `,
          python: `from scipy.interpolate import CubicSpline

# Contoh Slide 11 (Natural Cubic Spline, 5 titik)
x1 = [1, 2, 3, 4, 5]
y1 = [0, 1, 0, 1, 0]
cs1 = CubicSpline(x1, y1, bc_type='natural')
print("Slide 11 -> y(1.5) =", round(float(cs1(1.5)), 4))

# Contoh Slide 15 (3 titik)
x2 = [0, 1, 2]
y2 = [1, 3, 2]
cs2 = CubicSpline(x2, y2, bc_type='natural')
print("Slide 15 -> S2(1.5) =", round(float(cs2(1.5)), 4))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Natural Cubic Spline Evenly Spaced (Slide 11)",
          scope: ["Cubic Spline", "Evenly Spaced"],
          skill: "Medium",
          source: "Slide",
          problem: "Gunakan <em>natural cubic spline</em> untuk menentukan $y$ pada $x = 1.5$ dari data:<br/>$x = [1, 2, 3, 4, 5]$, $y = [0, 1, 0, 1, 0]$.",
          solution: `
            <p><strong>Langkah 1 — Identifikasi parameter:</strong><br/>
            Terdapat 5 <em>knots</em> (indeks $0..4$) dengan jarak sama $h = 1$. Karena <em>natural spline</em>, maka $k_0 = 0$ dan $k_4 = 0$.</p>
            <p><strong>Langkah 2 — Susun persamaan $k_{i-1} + 4k_i + k_{i+1} = \\frac{6}{1^2}(y_{i-1} - 2y_i + y_{i+1})$ untuk $i = 1, 2, 3$:</strong></p>
            $$\\begin{aligned}
            i=1: &\\quad 0 + 4k_1 + k_2 = 6[0 - 2(1) + 0] = -12 \\\\
            i=2: &\\quad k_1 + 4k_2 + k_3 = 6[1 - 2(0) + 1] = 12 \\\\
            i=3: &\\quad k_2 + 4k_3 + 0 = 6[0 - 2(1) + 0] = -12
            \\end{aligned}$$
            <p><strong>Langkah 3 — Selesaikan sistem linear:</strong><br/>
            Dari simetri ($k_1 = k_3$), diperoleh $k_2 = -12 - 4k_1$. Substitusi ke persamaan ke-2: $2k_1 + 4(-12 - 4k_1) = 12 \\implies -14k_1 = 60 \\implies k_1 = k_3 = -\\frac{30}{7}$, dan $k_2 = \\frac{36}{7}$.</p>
            <p><strong>Langkah 4 — Evaluasi pada $x = 1.5$ (berada di segmen antara $x_0=1$ dan $x_1=2$):</strong></p>
            $$f_{0,1}(x) = -\\frac{k_0}{6}[(x-x_1)^3 - (x-x_1)] + \\frac{k_1}{6}[(x-x_0)^3 - (x-x_0)] - [y_0(x-x_1) - y_1(x-x_0)]$$
            $$y(1.5) = 0 + \\frac{1}{6}\\left(-\\frac{30}{7}\\right)\\left[(0.5)^3 - 0.5\\right] - [0 - 1(0.5)] = -\\frac{5}{7}(-0.375) + 0.5 = 0.2679 + 0.5 = 0.7679$$
          `
        },
        {
          no: "Contoh 2",
          title: "Cubic Spline Metode Matriks 8×8 (Slide 15)",
          scope: ["Cubic Spline", "Matrix Form"],
          skill: "Medium",
          source: "Slide",
          problem: "Tentukan <em>natural cubic spline</em> pada $x = 1.5$ berdasarkan data $x = [0, 1, 2]$, $y = [1, 3, 2]$ menggunakan sistem persamaan matriks.",
          solution: `
            <p>Karena ada $n = 3$ titik, ada 2 polinomial kubik ($S_1$ di $[0,1]$ dan $S_2$ di $[1,2]$) dengan $4(3-1) = 8$ koefisien $[a_1, b_1, c_1, d_1, a_2, b_2, c_2, d_2]^T$.</p>
            <p><strong>8 persamaan yang disusun:</strong></p>
            <ul class="step-list">
              <li>$S_1(0) = 1 \\implies d_1 = 1$</li>
              <li>$S_2(1) = 3 \\implies a_2 + b_2 + c_2 + d_2 = 3$</li>
              <li>$S_1(1) = 3 \\implies a_1 + b_1 + c_1 + d_1 = 3$</li>
              <li>$S_2(2) = 2 \\implies 8a_2 + 4b_2 + 2c_2 + d_2 = 2$</li>
              <li>$S'_1(1) = S'_2(1) \\implies 3a_1 + 2b_1 + c_1 - 3a_2 - 2b_2 - c_2 = 0$</li>
              <li>$S''_1(1) = S''_2(1) \\implies 6a_1 + 2b_1 - 6a_2 - 2b_2 = 0$</li>
              <li>$S''_1(0) = 0 \\implies 2b_1 = 0$</li>
              <li>$S''_2(2) = 0 \\implies 12a_2 + 2b_2 = 0$</li>
            </ul>
            <p>Menyelesaikan sistem matriks $8 \\times 8$ tersebut menghasilkan:</p>
            $$S_1(x) = -0.75x^3 + 2.75x + 1 \\quad (0 \\le x \\le 1)$$
            $$S_2(x) = 0.75x^3 - 4.5x^2 + 7.25x - 0.5 \\quad (1 \\le x \\le 2)$$
            <p>Karena $x = 1.5$ berada di $[1, 2]$, evaluasi $S_2(1.5)$:</p>
            $$S_2(1.5) = 0.75(1.5)^3 - 4.5(1.5)^2 + 7.25(1.5) - 0.5 = 2.53125 - 10.125 + 10.875 - 0.5 = 2.78125 \\approx 2.7813$$
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Natural Cubic Spline 3 Titik",
          skill: "Medium",
          source: "Tambahan",
          problem: "Diberikan data $x = [0, 1, 2]$ dan $y = [0, 2, 0]$. Dengan rumus <em>evenly spaced</em> ($h=1$), tentukan $k_1$ dan nilai $y(0.5)$.",
          solution: `
            <p><strong>1.</strong> $k_0 = k_2 = 0$. Untuk $i=1$: $0 + 4k_1 + 0 = \\frac{6}{1^2}(0 - 2(2) + 0) = -24 \\implies k_1 = -6$.</p>
            <p><strong>2.</strong> Untuk $x = 0.5$ di segmen $[0, 1]$:</p>
            $$y(0.5) = 0 + \\frac{-6}{6}[(0.5)^3 - 0.5] - [0 - 2(0.5)] = -1(-0.375) + 1 = 1.375$$
          `
        }
      ]
    },
    {
      id: "3-4",
      code: "3.4",
      title: "Least-Squares Fit, Linear Regression & Exponential Fit",
      conceptMap: [
        "Residual rᵢ = yᵢ - f(xᵢ)",
        "Minimumkan S = Σ rᵢ²",
        "Linear Regression f(x) = a + bx",
        "Standar Deviasi σ",
        "Linearisasi f(x) = aeᵇˣ"
      ],
      sections: [
        {
          title: "Konsep Umum Least-Squares Fit & Standar Deviasi",
          content: `
            <p>Misalkan kita ingin mencocokkan fungsi $f(x; a_0, a_1, \\dots, a_m)$ (dengan $m+1$ parameter) ke $n+1$ titik data $(x_i, y_i)$, $i = 0, 1, \\dots, n$ (syarat $m < n$). Selisih antara data asli dan kurva disebut <strong>residual</strong>: $r_i = y_i - f(x_i)$.</p>
            <p>Prinsip <strong>Least-Squares Fit</strong> adalah mencari parameter $a_0, \\dots, a_m$ yang <strong>meminimumkan jumlah kuadrat residual</strong>:</p>
            <div class="formula-card">
              $$S(a_0, a_1, \\dots, a_m) = \\sum_{i=0}^{n} [y_i - f(x_i)]^2$$
            </div>
            <p>Syarat minimum (dari kalkulus multivariabel) adalah seluruh turunan parsialnya sama dengan nol:</p>
            <div class="formula-card">
              $$\\frac{\\partial S}{\\partial a_k} = 0, \\qquad k = 0, 1, \\dots, m$$
            </div>
            <p>Untuk mengukur seberapa menyebar data terhadap kurva hasil fitting, kita hitung <strong>Standar Deviasi ($\\sigma$)</strong>:</p>
            <div class="formula-card">
              <div class="formula-card-title">Standar Deviasi Fitting</div>
              $$\\sigma = \\sqrt{\\frac{S}{n - m}} = \\sqrt{\\frac{S}{N - M}}$$
            </div>
            <p>dengan $N = n+1$ adalah banyaknya titik data dan $M = m+1$ adalah banyaknya parameter model (untuk garis lurus $a + bx$, $M = 2$, sehingga penyebutnya $N - 2$).</p>
          `
        },
        {
          title: "Fitting a Straight Line (Linear Regression) — Penurunan Rumus",
          content: `
            <p>Untuk garis lurus $f(x) = a + bx$, fungsi yang diminimumkan adalah $S(a, b) = \\sum_{i=0}^{n} (y_i - a - b x_i)^2$.</p>
            <ol class="step-list">
              <li>Turunkan terhadap $a$ dan $b$ lalu samakan dengan 0:
              $$\\frac{\\partial S}{\\partial a} = 2\\left[a(n+1) + b\\sum x_i - \\sum y_i\\right] = 0$$
              $$\\frac{\\partial S}{\\partial b} = 2\\left[a\\sum x_i + b\\sum x_i^2 - \\sum x_i y_i\\right] = 0$$</li>
              <li>Bagi kedua persamaan dengan $2(n+1)$ dan gunakan rata-rata $\\bar{x} = \\frac{1}{n+1}\\sum x_i$, $\\bar{y} = \\frac{1}{n+1}\\sum y_i$:
              $$a + \\bar{x}b = \\bar{y}, \\qquad \\bar{x}a + \\left(\\frac{1}{n+1}\\sum x_i^2\\right)b = \\frac{1}{n+1}\\sum x_i y_i$$</li>
              <li>Bentuk rumus yang <strong>lebih stabil terhadap round-off error</strong> (direkomendasikan di slide!):
              <div class="formula-card">
                <div class="formula-card-title">Rumus Linear Regression (Tahan Round-Off Error)</div>
                $$b = \\frac{\\sum y_i (x_i - \\bar{x})}{\\sum x_i (x_i - \\bar{x})}, \\qquad a = \\bar{y} - \\bar{x}b$$
              </div></li>
            </ol>
          `,
          python: `import numpy as np

def linear_regression(x, y):
    x, y = np.array(x, float), np.array(y, float)
    x_bar, y_bar = np.mean(x), np.mean(y)
    b = np.sum(y * (x - x_bar)) / np.sum(x * (x - x_bar))
    a = y_bar - x_bar * b
    S = np.sum((y - (a + b * x))**2)
    sigma = np.sqrt(S / (len(x) - 2))
    return a, b, S, sigma

x = [0.0, 1.0, 2.0, 2.5, 3.0]
y = [2.9, 3.7, 4.1, 4.4, 5.0]
a, b, S, sigma = linear_regression(x, y)
print(f"f(x) = {a:.3f} + {b:.4f}x | S = {S:.5f} | sigma = {sigma:.4f}")`
        },
        {
          title: "Fitting Fungsi Eksponensial f(x) = a e^(bx) dengan Linearisasi",
          content: `
            <p>Bagaimana jika data berbentuk eksponensial $f(x) = a e^{bx}$? Kita ubah dulu menjadi bentuk linear dengan mengambil logaritma natural ($\\ln$) pada kedua ruas:</p>
            <div class="formula-card">
              $$z = \\ln y = \\ln(a e^{bx}) = \\underbrace{\\ln a}_{A} + b x \\implies z = A + b x$$
            </div>
            <p>Langkah pengerjaannya:</p>
            <ol class="step-list">
              <li>Hitung $z_i = \\ln(y_i)$ untuk semua data.</li>
              <li>Terapkan rumus regresi linear biasa pada pasangan $(x_i, z_i)$ untuk memperoleh $b$ dan $A$.</li>
              <li>Kembalikan parameter asli: $a = e^A$, sehingga modelnya adalah $f(x) = a e^{bx}$.</li>
              <li>Hitung standar deviasi $\\sigma$ menggunakan residual asli $y_i - f(x_i)$.</li>
            </ol>
          `
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Regresi Linear & Standar Deviasi (Example 3 & Exercise 3 Slide)",
          scope: ["Linear Regression", "Standard Deviation"],
          skill: "Easy",
          source: "Slide",
          problem: "Cocokkan garis lurus $f(x) = a + bx$ ke data berikut dan hitung standar deviasinya:<br/>$x = [0.0,\\; 1.0,\\; 2.0,\\; 2.5,\\; 3.0]$, $y = [2.9,\\; 3.7,\\; 4.1,\\; 4.4,\\; 5.0]$.",
          solution: `
            <p><strong>Langkah 1 — Hitung rata-rata $\\bar{x}$ dan $\\bar{y}$ ($N = 5$ data):</strong></p>
            $$\\bar{x} = \\frac{0+1+2+2.5+3}{5} = 1.7, \\qquad \\bar{y} = \\frac{2.9+3.7+4.1+4.4+5.0}{5} = 4.02$$
            <p><strong>Langkah 2 — Hitung slope $b$ dan intercept $a$:</strong><br/>
            Nilai $x_i - \\bar{x}$ berturut-turut: $-1.7,\\; -0.7,\\; 0.3,\\; 0.8,\\; 1.3$.</p>
            $$b = \\frac{2.9(-1.7) + 3.7(-0.7) + 4.1(0.3) + 4.4(0.8) + 5.0(1.3)}{0.0(-1.7) + 1.0(-0.7) + 2.0(0.3) + 2.5(0.8) + 3.0(1.3)} = \\frac{3.73}{5.80} = 0.6431$$
            $$a = \\bar{y} - \\bar{x}b = 4.02 - 1.7(0.6431) = 2.927$$
            <p>Jadi garis regresinya adalah <strong>$f(x) = 2.927 + 0.6431x$</strong>.</p>
            <p><strong>Langkah 3 — Hitung residual &amp; standar deviasi:</strong></p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>$x$</th><th>$0.0$</th><th>$1.0$</th><th>$2.0$</th><th>$2.5$</th><th>$3.0$</th></tr></thead>
                <tbody>
                  <tr><td>$y$</td><td>$2.900$</td><td>$3.700$</td><td>$4.100$</td><td>$4.400$</td><td>$5.000$</td></tr>
                  <tr><td>$f(x)$</td><td>$2.927$</td><td>$3.570$</td><td>$4.213$</td><td>$4.535$</td><td>$4.856$</td></tr>
                  <tr><td>$y - f(x)$</td><td>$-0.027$</td><td>$0.130$</td><td>$-0.113$</td><td>$-0.135$</td><td>$0.144$</td></tr>
                </tbody>
              </table>
            </div>
            $$S = \\sum [y_i - f(x_i)]^2 = (-0.027)^2 + (0.130)^2 + (-0.113)^2 + (-0.135)^2 + (0.144)^2 = 0.06936$$
            $$\\sigma = \\sqrt{\\frac{S}{5 - 2}} = \\sqrt{\\frac{0.06936}{3}} = 0.1520$$
          `
        },
        {
          no: "Contoh 2",
          title: "Exponential Fit f(x) = a e^(bx) (Example 4 Slide)",
          scope: ["Exponential Fit", "Linearization"],
          skill: "Medium",
          source: "Slide",
          problem: "Tentukan parameter $a$ dan $b$ agar $f(x) = a e^{bx}$ cocok dengan data berikut dalam arti <em>least-squares</em> pada $\\ln y_i$, lalu hitung standar deviasinya:<br/>$x = [1.2,\\; 2.8,\\; 4.3,\\; 5.4,\\; 6.8,\\; 7.9]$, $y = [7.5,\\; 16.1,\\; 38.9,\\; 67.0,\\; 146.6,\\; 266.2]$.",
          solution: `
            <p><strong>Langkah 1 — Transformasi $z = \\ln y$:</strong><br/>
            $z = [2.015,\\; 2.779,\\; 3.661,\\; 4.205,\\; 4.988,\\; 5.584]$.</p>
            <p><strong>Langkah 2 — Regresi linear pada $(x, z)$ ($N = 6$):</strong></p>
            $$\\bar{x} = \\frac{1}{6}\\sum x_i = 4.733, \\qquad \\bar{z} = \\frac{1}{6}\\sum z_i = 3.872$$
            $$b = \\frac{\\sum z_i(x_i - \\bar{x})}{\\sum x_i(x_i - \\bar{x})} = \\frac{16.716}{31.153} = 0.5366$$
            $$A = \\bar{z} - \\bar{x}b = 3.872 - 4.733(0.5366) = 1.3323$$
            <p><strong>Langkah 3 — Kembalikan ke $a = e^A$:</strong><br/>
            $a = e^{1.3323} = 3.790$, sehingga <strong>$f(x) = 3.790 e^{0.5366x}$</strong>.</p>
            <p><strong>Langkah 4 — Hitung standar deviasi terhadap $y_i$ asli:</strong><br/>
            Nilai $f(x_i) = [7.21,\\; 17.02,\\; 38.07,\\; 68.69,\\; 145.60,\\; 262.72]$.<br/>
            Residual $y_i - f(x_i) = [0.29,\\; -0.92,\\; 0.83,\\; -1.69,\\; 1.00,\\; 3.48]$.</p>
            $$S = \\sum [y_i - f(x_i)]^2 = 17.59, \\qquad \\sigma = \\sqrt{\\frac{17.59}{6 - 2}} = 2.10$$
          `,
          python: `import numpy as np
x = np.array([1.2, 2.8, 4.3, 5.4, 6.8, 7.9])
y = np.array([7.5, 16.1, 38.9, 67.0, 146.6, 266.2])
z = np.log(y)
xb, zb = np.mean(x), np.mean(z)
b = np.sum(z*(x - xb)) / np.sum(x*(x - xb))
A = zb - xb*b
a = np.exp(A)
fx = a * np.exp(b * x)
S = np.sum((y - fx)**2)
sigma = np.sqrt(S / (len(x) - 2))
print(f"a={a:.3f}, b={b:.4f}, S={S:.2f}, sigma={sigma:.2f}")`
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Slide 22) — Linear Regression & Standar Deviasi",
          skill: "Easy",
          source: "Slide",
          problem: "Gunakan regresi linear untuk mencari garis yang cocok dengan data berikut dan tentukan standar deviasinya:<br/>$x = [-1.0,\\; -0.5,\\; 0,\\; 0.5,\\; 1.0]$, $y = [-1.00,\\; -0.55,\\; 0.00,\\; 0.45,\\; 1.00]$.",
          solution: `
            <p><strong>1. Rata-rata:</strong> $\\bar{x} = 0$, $\\bar{y} = \\frac{-1 - 0.55 + 0 + 0.45 + 1}{5} = -0.02$.</p>
            <p><strong>2. Slope $b$ dan intercept $a$:</strong></p>
            $$b = \\frac{(-1)(-1) + (-0.55)(-0.5) + 0 + (0.45)(0.5) + (1)(1)}{(-1)^2 + (-0.5)^2 + 0 + (0.5)^2 + 1^2} = \\frac{2.50}{2.50} = 1.00$$
            $$a = \\bar{y} - \\bar{x}b = -0.02 - 0 = -0.02$$
            <p>Jadi garis regresinya: <strong>$f(x) = -0.02 + 1.00x$</strong>.</p>
            <p><strong>3. Residual &amp; Standar Deviasi:</strong><br/>
            $f(x) = [-1.02, -0.52, -0.02, 0.48, 0.98]$, residual $y - f(x) = [0.02, -0.03, 0.02, -0.03, 0.02]$.<br/>
            $S = 0.02^2 + (-0.03)^2 + 0.02^2 + (-0.03)^2 + 0.02^2 = 0.0030$.<br/>
            $\\sigma = \\sqrt{\\frac{0.0030}{5 - 2}} = \\sqrt{0.0010} \\approx 0.03162$.</p>
          `
        }
      ]
    }
  ]
});
