window.CHAPTERS.push({
  number: 3,
  title: "Interpolation & Curve Fitting",
  summary: "Perbedaan interpolasi vs curve fitting, interpolasi linear, polinomial Newton & divided differences, cubic spline (berjarak sama & tidak sama), serta least-squares fit (regresi linear & eksponensial) — lengkap dengan tabel perhitungan bertahap dan 3–4 contoh per subbab.",
  subbabs: [
    {
      id: "3-1",
      code: "3.1",
      title: "Interpolation vs Curve Fitting & Linear Interpolation",
      conceptMap: [
        "Data Eksak vs Data Ber-noise",
        "Interpolation vs Curve Fitting",
        "Linear Interpolation",
        "Estimasi & Analisis Error"
      ],
      sections: [
        {
          title: "Perbedaan Interpolation vs Curve Fitting",
          content: `
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Aspek</th><th>Interpolation</th><th>Curve Fitting (Regresi)</th></tr></thead>
                <tbody>
                  <tr><td>Asumsi data</td><td>Titik data dianggap <strong>akurat / eksak</strong> (tanpa noise)</td><td>Titik data mengandung <strong>scatter / noise</strong> (galat ukur)</td></tr>
                  <tr><td>Sifat kurva</td><td>Kurva <strong>wajib melewati tepat</strong> di setiap titik data</td><td>Kurva halus mendekati tren; <strong>tidak harus melewati</strong> titik data</td></tr>
                  <tr><td>Contoh metode</td><td>Linear, Polynomial (Newton), Cubic Spline</td><td>Least-Squares Fit (Linear Regression, Exponential Fit)</td></tr>
                </tbody>
              </table>
            </div>
            <p>Tiga pendekatan utama interpolasi: <strong>(a) Linear Interpolation</strong>, <strong>(b) Polynomial Interpolation</strong>, dan <strong>(c) Curvilinear / Spline Interpolation</strong>.</p>
          `
        },
        {
          title: "Rumus Linear Interpolation (Step-by-Step)",
          content: `
            <p>Untuk $x_i < x < x_{i+1}$, titik $(x, \\hat{y}(x))$ dianggap terletak pada garis lurus yang menghubungkan $(x_i, y_i)$ dan $(x_{i+1}, y_{i+1})$:</p>
            <div class="formula-card">
              <div class="formula-card-title">Rumus Linear Interpolation</div>
              $$\\frac{\\hat{y}(x) - y_i}{x - x_i} = \\frac{y_{i+1} - y_i}{x_{i+1} - x_i} \\implies \\hat{y}(x) = y_i + \\frac{(y_{i+1} - y_i)(x - x_i)}{x_{i+1} - x_i}$$
            </div>
          `,
          python: `from scipy.interpolate import interp1d
f_lin = interp1d([0, 1, 2], [1, 3, 2], kind='linear')
print("y(1.5) =", f_lin(1.5))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Linear Interpolation pada x = 1.5 (Slide 4)",
          scope: ["Linear Interpolation"],
          skill: "Super Easy",
          source: "Slide",
          problem: "Carilah hasil <em>linear interpolation</em> pada $x = 1.5$ berdasarkan data $x = [0, 1, 2]$ dan $y = [1, 3, 2]$.",
          solution: `
            <p><strong>Langkah 1 — Identifikasi interval kurung:</strong><br/>
            Karena $1 < 1.5 < 2$, kita ambil pasangan titik $(x_1, y_1) = (1, 3)$ dan $(x_2, y_2) = (2, 2)$.</p>
            <p><strong>Langkah 2 — Hitung gradien segmen:</strong><br/>
            $m = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{2 - 3}{2 - 1} = -1$.</p>
            <p><strong>Langkah 3 — Substitusi ke rumus Linear Interpolation:</strong></p>
            $$\\hat{y}(1.5) = 3 + (-1)(1.5 - 1) = 3 - 0.5 = \\mathbf{2.5}$$
          `
        },
        {
          no: "Contoh 2",
          title: "Estimasi ln(2) dengan Linear Interpolation & Efek Lebar Interval",
          scope: ["Linear Interpolation", "Error Analysis"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Estimasikan $\\ln(2)$ (nilai eksak $0.693147$) menggunakan linear interpolation antara: (a) $x = 1$ ($\\ln 1 = 0$) dan $x = 6$ ($\\ln 6 = 1.791759$); (b) $x = 1$ dan $x = 4$ ($\\ln 4 = 1.386294$). Bandingkan persentase error-nya.",
          solution: `
            <p><strong>Bagian (a) — Interval $[1, 6]$:</strong></p>
            $$\\hat{y}(2) = 0 + \\frac{1.791759 - 0}{6 - 1}(2 - 1) = \\frac{1.791759}{5} = 0.358352$$
            $$|\\varepsilon_t| = \\left|\\frac{0.693147 - 0.358352}{0.693147}\\right| \\times 100\\% = \\mathbf{48.3\\%}$$
            <p><strong>Bagian (b) — Interval lebih sempit $[1, 4]$:</strong></p>
            $$\\hat{y}(2) = 0 + \\frac{1.386294 - 0}{4 - 1}(2 - 1) = \\frac{1.386294}{3} = 0.462098$$
            $$|\\varepsilon_t| = \\left|\\frac{0.693147 - 0.462098}{0.693147}\\right| \\times 100\\% = \\mathbf{33.3\\%}$$
            <p><strong>Kesimpulan:</strong> Semakin kecil jarak antar titik data, semakin akurat <em>linear interpolation</em>.</p>
          `
        },
        {
          no: "Contoh 3",
          title: "Interpolasi Linear pada Tabel Data Eksperimen (Multi-Segmen)",
          scope: ["Linear Interpolation"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Data kecepatan roket $v(t)$: $(0, 0)$, $(10, 227.04)$, $(15, 362.78)$, $(20, 517.35)$. Estimasi kecepatan pada $t = 16\\text{ s}$.",
          solution: `
            <p><strong>Langkah 1 — Pilih segmen yang mengurung $t = 16$:</strong><br/>
            $15 < 16 < 20 \\implies$ pakai $(15, 362.78)$ dan $(20, 517.35)$.</p>
            <p><strong>Langkah 2 — Hitung gradien &amp; nilai hampiran:</strong></p>
            $$v(16) = 362.78 + \\frac{517.35 - 362.78}{20 - 15}(16 - 15) = 362.78 + \\frac{154.57}{5}(1) = 362.78 + 30.914 = \\mathbf{393.694\\text{ m/s}}$$
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Estimasi Suhu dengan Linear Interpolation",
          skill: "Super Easy",
          source: "Tambahan",
          problem: "Diketahui data $(t=2, T=24^\\circ\\text{C})$, $(t=5, T=30^\\circ\\text{C})$, $(t=9, T=26^\\circ\\text{C})$. Estimasi $T(6.5)$.",
          solution: `
            <p><strong>Langkah 1 — Tentukan interval kurung:</strong><br/>
            Karena $t = 6.5$ berada di antara $t_1 = 5$ ($T_1 = 30$) dan $t_2 = 9$ ($T_2 = 26$), gunakan pasangan $(5, 30)$ dan $(9, 26)$.</p>
            <p><strong>Langkah 2 — Substitusi ke rumus Linear Interpolation:</strong></p>
            $$\\begin{aligned}
            \\hat{T}(6.5) &= T_1 + \\frac{(T_2 - T_1)(6.5 - t_1)}{t_2 - t_1} \\\\[4pt]
            &= 30 + \\frac{(26 - 30)(6.5 - 5)}{9 - 5} \\\\[4pt]
            &= 30 + \\frac{(-4)(1.5)}{4} \\\\[4pt]
            &= 30 - 1.5 = \\mathbf{28.5^\\circ\\text{C}}
            \\end{aligned}$$
          `
        }
      ]
    },
    {
      id: "3-2",
      code: "3.2",
      title: "Newton's Polynomial Interpolation & Divided Differences",
      conceptMap: [
        "Polinomial Newton Orde (n-1)",
        "Koefisien a₀, a₁, a₂, ...",
        "Tabel Divided Differences",
        "Menambah Titik Tanpa Hitung Ulang"
      ],
      sections: [
        {
          title: "Bentuk Umum Polinomial Newton & Divided Differences",
          content: `
            <div class="formula-card">
              <div class="formula-card-title">Polinomial Newton Orde (n - 1)</div>
              $$f(x) = a_0 + a_1(x - x_0) + a_2(x - x_0)(x - x_1) + \\cdots + a_{n-1}(x - x_0)\\cdots(x - x_{n-2})$$
            </div>
            <p>Koefisien-koefisiennya adalah <strong>Divided Differences</strong>:</p>
            $$a_0 = y_0, \\qquad a_1 = f[x_1, x_0] = \\frac{y_1 - y_0}{x_1 - x_0}, \\qquad a_2 = f[x_2, x_1, x_0] = \\frac{f[x_2, x_1] - f[x_1, x_0]}{x_2 - x_0}$$
            <p><strong>Keunggulan utama:</strong> menambah titik data baru $(x_n, y_n)$ <strong>tidak mengubah koefisien lama</strong> ($a_0, a_1, \\dots$); kita hanya menambah satu suku baru!</p>
          `,
          python: `import numpy as np
def newton_divided_diff(x, y):
    n = len(x)
    c = np.array(y, dtype=float)
    for j in range(1, n):
        c[j:n] = (c[j:n] - c[j-1:n-1]) / (x[j:n] - x[0:n-j])
    return c`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Menentukan Derajat Polinomial dengan Tabel Divided Difference (Example 1 Slide)",
          scope: ["Divided Differences"],
          skill: "Medium",
          source: "Slide",
          problem: "Tentukan derajat polinomial yang melewati $x = [-2, 1, 4, -1, 3, -4]$, $y = [-1, 2, 59, 4, 24, -53]$ dengan tabel divided difference (metode berjangkar Kiusalaas sesuai slide).",
          solution: `
            <p><strong>Langkah 1 — Hitung kolom $\\nabla y_i = \\frac{y_i - y_0}{x_i - x_0}$ ($x_0 = -2, y_0 = -1$):</strong></p>
            <ul class="step-list">
              <li>$\\nabla y_1 = \\frac{2 - (-1)}{1 - (-2)} = \\frac{3}{3} = 1$</li>
              <li>$\\nabla y_2 = \\frac{59 - (-1)}{4 - (-2)} = \\frac{60}{6} = 10$</li>
              <li>$\\nabla y_3 = \\frac{4 - (-1)}{-1 - (-2)} = \\frac{5}{1} = 5$</li>
              <li>$\\nabla y_4 = \\frac{24 - (-1)}{3 - (-2)} = \\frac{25}{5} = 5$</li>
              <li>$\\nabla y_5 = \\frac{-53 - (-1)}{-4 - (-2)} = \\frac{-52}{-2} = 26$</li>
            </ul>
            <p><strong>Langkah 2 — Hitung kolom $\\nabla^2 y_i = \\frac{\\nabla y_i - \\nabla y_1}{x_i - x_1}$ ($x_1 = 1, \\nabla y_1 = 1$):</strong></p>
            <ul class="step-list">
              <li>$\\nabla^2 y_2 = \\frac{10 - 1}{4 - 1} = 3$</li>
              <li>$\\nabla^2 y_3 = \\frac{5 - 1}{-1 - 1} = -2$</li>
              <li>$\\nabla^2 y_4 = \\frac{5 - 1}{3 - 1} = 2$</li>
              <li>$\\nabla^2 y_5 = \\frac{26 - 1}{-4 - 1} = -5$</li>
            </ul>
            <p><strong>Langkah 3 — Hitung kolom $\\nabla^3 y_i = \\frac{\\nabla^2 y_i - \\nabla^2 y_2}{x_i - x_2}$ ($x_2 = 4, \\nabla^2 y_2 = 3$):</strong></p>
            <ul class="step-list">
              <li>$\\nabla^3 y_3 = \\frac{-2 - 3}{-1 - 4} = 1$</li>
              <li>$\\nabla^3 y_4 = \\frac{2 - 3}{3 - 4} = 1$</li>
              <li>$\\nabla^3 y_5 = \\frac{-5 - 3}{-4 - 4} = 1$</li>
            </ul>
            <p><strong>Langkah 4 — Kolom $\\nabla^4 y_i$ dan $\\nabla^5 y_i$:</strong> semua selisih $1 - 1 = 0$!</p>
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
            <p><strong>Kesimpulan:</strong> Koefisien diagonal tak nol terakhir adalah $\\nabla^3 y_3 = 1$, sehingga polinomialnya <strong>berderajat 3 (kubik)</strong>.</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Menyusun Polinomial Newton 4 Titik & Evaluasi di x = 2.5",
          scope: ["Newton Polynomial", "Divided Differences"],
          skill: "Medium",
          source: "Tambahan",
          problem: "Susun polinomial interpolasi Newton derajat 3 untuk titik $(1, 0)$, $(2, 0.6931)$, $(3, 1.0986)$, dan $(4, 1.3863)$ (nilai $\\ln x$), lalu estimasi $\\ln(2.5)$.",
          solution: `
            <p><strong>Langkah 1 — Hitung Divided Differences orde 1:</strong></p>
            <ul class="step-list">
              <li>$f[x_1, x_0] = \\frac{0.6931 - 0}{2 - 1} = 0.6931$</li>
              <li>$f[x_2, x_1] = \\frac{1.0986 - 0.6931}{3 - 2} = 0.4055$</li>
              <li>$f[x_3, x_2] = \\frac{1.3863 - 1.0986}{4 - 3} = 0.2877$</li>
            </ul>
            <p><strong>Langkah 2 — Hitung Divided Differences orde 2:</strong></p>
            <ul class="step-list">
              <li>$f[x_2, x_1, x_0] = \\frac{0.4055 - 0.6931}{3 - 1} = -0.1438$</li>
              <li>$f[x_3, x_2, x_1] = \\frac{0.2877 - 0.4055}{4 - 2} = -0.0589$</li>
            </ul>
            <p><strong>Langkah 3 — Hitung Divided Difference orde 3:</strong></p>
            $$f[x_3, x_2, x_1, x_0] = \\frac{-0.0589 - (-0.1438)}{4 - 1} = \\frac{0.0849}{3} = 0.0283$$
            <p><strong>Langkah 4 — Susun polinomial Newton &amp; evaluasi di $x = 2.5$:</strong></p>
            $$P_3(x) = 0 + 0.6931(x-1) - 0.1438(x-1)(x-2) + 0.0283(x-1)(x-2)(x-3)$$
            $$\\begin{aligned}
            P_3(2.5) &= 0.6931(1.5) - 0.1438(1.5)(0.5) + 0.0283(1.5)(0.5)(-0.5) \\\\
            &= 1.03965 - 0.10785 - 0.01061 = \\mathbf{0.9212} \\quad (\\text{eksak } \\ln(2.5) = 0.9163)
            \\end{aligned}$$
          `
        },
        {
          no: "Contoh 3",
          title: "Estimasi Fungsi Derajat 6 di x = 2.5 (Example 2 Slide)",
          scope: ["Polynomial Interpolation"],
          skill: "Easy",
          source: "Slide",
          problem: "Dari 7 titik $(0,0), (1,0.8415), (2,0.9093), (3,0.1411), (4,-0.7568), (5,-0.9589), (6,-0.2794)$ diperoleh $f(x) = -0.001521x^6 - 0.003130x^5 + 0.07321x^4 - 0.3577x^3 + 0.2255x^2 + 0.9038x$. Hitung $f(2.5)$.",
          solution: `
            <p>Substitusi $x = 2.5$ suku demi suku:</p>
            <ul class="step-list">
              <li>$-0.001521(2.5)^6 = -0.001521(244.1406) = -0.3713$</li>
              <li>$-0.003130(2.5)^5 = -0.003130(97.6563) = -0.3057$</li>
              <li>$+0.07321(2.5)^4 = +0.07321(39.0625) = +2.8598$</li>
              <li>$-0.3577(2.5)^3 = -0.3577(15.625) = -5.5891$</li>
              <li>$+0.2255(2.5)^2 = +0.2255(6.25) = +1.4094$</li>
              <li>$+0.9038(2.5) = +2.2595$</li>
            </ul>
            <p>Jumlahkan: $f(2.5) \\approx \\mathbf{0.5965}$ (menggunakan koefisien penuh tidak terbulatkan; eksak $\\sin(2.5) = 0.5985$).</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Menyusun Polinomial Newton 3 Titik",
          skill: "Easy",
          source: "Tambahan",
          problem: "Susun polinomial Newton yang melewati $(0, 1)$, $(1, 3)$, dan $(3, 13)$, lalu hitung $f(2)$.",
          solution: `
            <p><strong>Langkah 1 — Hitung koefisien Divided Differences:</strong></p>
            $$\\begin{aligned}
            a_0 &= y_0 = 1 \\\\[4pt]
            f[x_1, x_0] &= \\frac{3 - 1}{1 - 0} = 2 \\implies a_1 = 2 \\\\[4pt]
            f[x_2, x_1] &= \\frac{13 - 3}{3 - 1} = 5 \\\\[4pt]
            a_2 = f[x_2, x_1, x_0] &= \\frac{5 - 2}{3 - 0} = 1
            \\end{aligned}$$
            <p><strong>Langkah 2 — Susun polinomial Newton:</strong></p>
            $$\\begin{aligned}
            f(x) &= 1 + 2(x - 0) + 1(x - 0)(x - 1) \\\\
            &= 1 + 2x + x^2 - x = x^2 + x + 1
            \\end{aligned}$$
            <p><strong>Langkah 3 — Evaluasi di $x = 2$:</strong></p>
            $$f(2) = 2^2 + 2 + 1 = \\mathbf{7}$$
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
        "4(n-1) Koefisien",
        "Evenly Spaced → Sistem Tridiagonal kᵢ",
        "Non-Evenly Spaced → Matriks 4(n-1)"
      ],
      sections: [
        {
          title: "Natural Cubic Spline: Evenly Spaced vs Non-Evenly Spaced",
          content: `
            <p>Untuk $n$ <em>knots</em>, terdapat $(n-1)$ kurva kubik $S_i(x) = a_ix^3 + b_ix^2 + c_ix + d_i$ ($4(n-1)$ koefisien).</p>
            <div class="formula-card">
              <div class="formula-card-title">Kasus 1: Data Berjarak Sama h (Turunan Kedua kᵢ)</div>
              $$k_{i-1} + 4k_i + k_{i+1} = \\frac{6}{h^2}(y_{i-1} - 2y_i + y_{i+1}), \\quad i = 1, \\dots, n-2, \\qquad k_0 = k_{n-1} = 0$$
            </div>
            <p><strong>Kasus 2: Data Umum ($4(n-1)$ persamaan):</strong><br/>
            1) $S_i(x_i)=y_i$ dan $S_i(x_{i+1})=y_{i+1}$ [$2(n-1)$ pers.];<br/>
            2) $S'_i(x_{i+1})=S'_{i+1}(x_{i+1})$ [$n-2$ pers.];<br/>
            3) $S''_i(x_{i+1})=S''_{i+1}(x_{i+1})$ [$n-2$ pers.];<br/>
            4) Natural endpoints: $S''_1(x_1)=0$ dan $S''_{n-1}(x_n)=0$ [$2$ pers.].</p>
          `,
          python: `from scipy.interpolate import CubicSpline
cs = CubicSpline([1,2,3,4,5], [0,1,0,1,0], bc_type='natural')
print("y(1.5) =", round(float(cs(1.5)), 4))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Natural Cubic Spline Evenly Spaced 5 Titik (Slide 11 — Lengkap Step-by-Step)",
          scope: ["Cubic Spline", "Evenly Spaced"],
          skill: "Medium",
          source: "Slide",
          problem: "Gunakan <em>natural cubic spline</em> untuk menentukan $y(1.5)$ dari $x = [1, 2, 3, 4, 5]$, $y = [0, 1, 0, 1, 0]$.",
          solution: `
            <p><strong>Langkah 1 — Parameter &amp; syarat natural:</strong><br/>
            $h = 1$, $k_0 = 0$, $k_4 = 0$. Variabel yang dicari: $k_1, k_2, k_3$.</p>
            <p><strong>Langkah 2 — Susun sistem 3 persamaan ($i = 1, 2, 3$):</strong></p>
            $$\\begin{aligned}
            4k_1 + k_2 &= 6[0 - 2(1) + 0] = -12 \\\\
            k_1 + 4k_2 + k_3 &= 6[1 - 2(0) + 1] = 12 \\\\
            k_2 + 4k_3 &= 6[0 - 2(1) + 0] = -12
            \\end{aligned}$$
            <p><strong>Langkah 3 — Selesaikan matriks tridiagonal tahap demi tahap:</strong></p>
            $$\\left[\\begin{array}{ccc|c} 4 & 1 & 0 & -12 \\\\ 1 & 4 & 1 & 12 \\\\ 0 & 1 & 4 & -12 \\end{array}\\right] \\xrightarrow{R_2 \\leftarrow R_2 - \\frac{1}{4}R_1} \\left[\\begin{array}{ccc|c} 4 & 1 & 0 & -12 \\\\ 0 & 15/4 & 1 & 15 \\\\ 0 & 1 & 4 & -12 \\end{array}\\right] \\xrightarrow{R_3 \\leftarrow R_3 - \\frac{4}{15}R_2} \\left[\\begin{array}{ccc|c} 4 & 1 & 0 & -12 \\\\ 0 & 15/4 & 1 & 15 \\\\ 0 & 0 & 56/15 & -16 \\end{array}\\right]$$
            <p><strong>Back substitution:</strong></p>
            $$\\begin{aligned}
            k_3 &= \\frac{-16}{56/15} = -\\frac{30}{7} \\\\[4pt]
            k_2 &= \\frac{15 - (-30/7)}{15/4} = \\frac{36}{7} \\\\[4pt]
            k_1 &= \\frac{-12 - 36/7}{4} = -\\frac{30}{7}
            \\end{aligned}$$
            <p><strong>Langkah 4 — Evaluasi pada $x = 1.5$ (segmen $[x_0, x_1] = [1, 2]$):</strong></p>
            $$y(1.5) = 0 + \\frac{1}{6}\\left(-\\frac{30}{7}\\right)[(1.5-1)^3 - (1.5-1)] - [0 - 1(1.5-1)] = -\\frac{5}{7}(-0.375) + 0.5 = \\mathbf{0.7679}$$
          `
        },
        {
          no: "Contoh 2",
          title: "Cubic Spline Bentuk Matriks 8×8 (Slide 15)",
          scope: ["Cubic Spline", "Matrix Form"],
          skill: "Medium",
          source: "Slide",
          problem: "Tentukan <em>natural cubic spline</em> pada $x = 1.5$ untuk data $x = [0, 1, 2]$, $y = [1, 3, 2]$ dalam bentuk matriks $8 \\times 8$.",
          solution: `
            <p><strong>Langkah 1 — Susun 8 persamaan untuk $[a_1, b_1, c_1, d_1, a_2, b_2, c_2, d_2]^T$:</strong></p>
            $$\\begin{bmatrix}
            0 & 0 & 0 & 1 & 0 & 0 & 0 & 0 \\\\
            0 & 0 & 0 & 0 & 1 & 1 & 1 & 1 \\\\
            1 & 1 & 1 & 1 & 0 & 0 & 0 & 0 \\\\
            0 & 0 & 0 & 0 & 8 & 4 & 2 & 1 \\\\
            3 & 2 & 1 & 0 & -3 & -2 & -1 & 0 \\\\
            6 & 2 & 0 & 0 & -6 & -2 & 0 & 0 \\\\
            0 & 2 & 0 & 0 & 0 & 0 & 0 & 0 \\\\
            0 & 0 & 0 & 0 & 12 & 2 & 0 & 0
            \\end{bmatrix} \\begin{bmatrix} a_1 \\\\ b_1 \\\\ c_1 \\\\ d_1 \\\\ a_2 \\\\ b_2 \\\\ c_2 \\\\ d_2 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 3 \\\\ 3 \\\\ 2 \\\\ 0 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}$$
            <p><strong>Langkah 2 — Solusi koefisien:</strong><br/>
            Dari baris 1 &amp; 7 langsung dapat $d_1 = 1$ dan $b_1 = 0$. Menyelesaikan sisanya menghasilkan:<br/>
            $S_1(x) = -0.75x^3 + 2.75x + 1$ ($0 \\le x \\le 1$) dan $S_2(x) = 0.75x^3 - 4.5x^2 + 7.25x - 0.5$ ($1 \\le x \\le 2$).</p>
            <p><strong>Langkah 3 — Evaluasi di $x = 1.5$:</strong></p>
            $$S_2(1.5) = 0.75(3.375) - 4.5(2.25) + 7.25(1.5) - 0.5 = 2.53125 - 10.125 + 10.875 - 0.5 = \\mathbf{2.7813}$$
          `
        },
        {
          no: "Contoh 3",
          title: "Natural Cubic Spline 3 Titik Berjarak Sama (Cepat & Jelas)",
          scope: ["Cubic Spline", "Evenly Spaced"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Diberikan $x = [0, 2, 4]$ ($h = 2$) dan $y = [1, 5, 1]$. Cari $k_1$ dan nilai $y(1)$.",
          solution: `
            <p><strong>Langkah 1 — Cari $k_1$ ($k_0 = k_2 = 0$, $h = 2$):</strong></p>
            $$0 + 4k_1 + 0 = \\frac{6}{2^2}(1 - 2(5) + 1) = \\frac{6}{4}(-8) = -12 \\implies k_1 = \\mathbf{-3}$$
            <p><strong>Langkah 2 — Evaluasi di $x = 1$ (segmen $[0, 2]$):</strong></p>
            $$y(1) = \\frac{k_1}{6}\\left[\\frac{(1-0)^3}{2} - 2(1-0)\\right] + \\frac{y_0(1-2) - y_1(1-0)}{-2} = -0.5(-1.5) + \\frac{-1 - 5}{-2} = 0.75 + 3 = \\mathbf{3.75}$$
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Natural Cubic Spline 3 Titik (h = 1)",
          skill: "Easy",
          source: "Tambahan",
          problem: "Untuk $x = [0, 1, 2]$, $y = [0, 2, 0]$, tentukan $k_1$ dan $y(0.5)$.",
          solution: `
            <p><strong>Langkah 1 — Syarat natural spline &amp; cari $k_1$ ($h = 1$):</strong></p>
            $$\\begin{aligned}
            k_0 &= 0, \\quad k_2 = 0 \\\\
            k_0 + 4k_1 + k_2 &= \\frac{6}{1^2}(y_0 - 2y_1 + y_2) \\\\
            4k_1 &= 6[0 - 2(2) + 0] = -24 \\implies k_1 = \\mathbf{-6}
            \\end{aligned}$$
            <p><strong>Langkah 2 — Evaluasi $y(0.5)$ pada segmen $[x_0, x_1] = [0, 1]$:</strong></p>
            $$\\begin{aligned}
            y(0.5) &= 0 + \\frac{-6}{6}\\left[(0.5 - 0)^3 - (0.5 - 0)\\right] - \\left[0 - 2(0.5 - 0)\\right] \\\\
            &= -1(0.125 - 0.5) + 1 \\\\
            &= 0.375 + 1 = \\mathbf{1.375}
            \\end{aligned}$$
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
        "Linear Regression (a, b)",
        "Standar Deviasi σ",
        "Exponential Fit z = ln y"
      ],
      sections: [
        {
          title: "Rumus Least-Squares, Linear Regression & Exponential Fit",
          content: `
            <div class="formula-card">
              <div class="formula-card-title">Linear Regression f(x) = a + bx (Tahan Round-Off Error)</div>
              $$\\bar{x} = \\frac{1}{N}\\sum x_i, \\quad \\bar{y} = \\frac{1}{N}\\sum y_i, \\qquad b = \\frac{\\sum y_i(x_i - \\bar{x})}{\\sum x_i(x_i - \\bar{x})}, \\qquad a = \\bar{y} - \\bar{x}b$$
              $$S = \\sum_{i=1}^{N} [y_i - f(x_i)]^2, \\qquad \\sigma = \\sqrt{\\frac{S}{N - M}} \\quad (M = 2 \\text{ untuk garis lurus})$$
            </div>
            <p>Untuk <strong>Exponential Fit</strong> $f(x) = a e^{bx}$, linearisasi dengan $z = \\ln y = \\ln a + bx = A + bx$, lakukan regresi linear pada $(x, z)$ untuk mendapat $b$ dan $A$, lalu kembalikan $a = e^A$.</p>
          `,
          python: `import numpy as np
def linreg(x, y):
    x, y = np.array(x, float), np.array(y, float)
    xb, yb = x.mean(), y.mean()
    b = np.sum(y*(x-xb)) / np.sum(x*(x-xb))
    a = yb - xb*b
    S = np.sum((y - (a + b*x))**2)
    return a, b, S, np.sqrt(S/(len(x)-2))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Regresi Linear & Standar Deviasi (Example 3 Slide — Lengkap Tabel Perhitungan)",
          scope: ["Linear Regression", "Standard Deviation"],
          skill: "Easy",
          source: "Slide",
          problem: "Cocokkan $f(x) = a + bx$ ke data $x = [0.0, 1.0, 2.0, 2.5, 3.0]$, $y = [2.9, 3.7, 4.1, 4.4, 5.0]$ dan hitung standar deviasinya.",
          solution: `
            <p><strong>Langkah 1 — Hitung $\\bar{x}$ dan $\\bar{y}$ ($N = 5$):</strong><br/>
            $\\bar{x} = 8.5 / 5 = 1.7$, $\\bar{y} = 20.1 / 5 = 4.02$.</p>
            <p><strong>Langkah 2 — Susun tabel perhitungan komponen $b$:</strong></p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>$x_i$</th><th>$y_i$</th><th>$x_i - \\bar{x}$</th><th>$y_i(x_i - \\bar{x})$</th><th>$x_i(x_i - \\bar{x})$</th></tr></thead>
                <tbody>
                  <tr><td>$0.0$</td><td>$2.9$</td><td>$-1.7$</td><td>$-4.93$</td><td>$0.00$</td></tr>
                  <tr><td>$1.0$</td><td>$3.7$</td><td>$-0.7$</td><td>$-2.59$</td><td>$-0.70$</td></tr>
                  <tr><td>$2.0$</td><td>$4.1$</td><td>$0.3$</td><td>$1.23$</td><td>$0.60$</td></tr>
                  <tr><td>$2.5$</td><td>$4.4$</td><td>$0.8$</td><td>$3.52$</td><td>$2.00$</td></tr>
                  <tr><td>$3.0$</td><td>$5.0$</td><td>$1.3$</td><td>$6.50$</td><td>$3.90$</td></tr>
                  <tr><td><strong>Total</strong></td><td></td><td>$0.0$</td><td><strong>$3.73$</strong></td><td><strong>$5.80$</strong></td></tr>
                </tbody>
              </table>
            </div>
            $$b = \\frac{3.73}{5.80} = \\mathbf{0.6431}, \\qquad a = 4.02 - 1.7(0.6431) = \\mathbf{2.927} \\implies f(x) = 2.927 + 0.6431x$$
            <p><strong>Langkah 3 — Tabel residual &amp; standar deviasi:</strong></p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>$x$</th><th>$0.0$</th><th>$1.0$</th><th>$2.0$</th><th>$2.5$</th><th>$3.0$</th></tr></thead>
                <tbody>
                  <tr><td>$y$</td><td>$2.900$</td><td>$3.700$</td><td>$4.100$</td><td>$4.400$</td><td>$5.000$</td></tr>
                  <tr><td>$f(x)$</td><td>$2.927$</td><td>$3.570$</td><td>$4.213$</td><td>$4.535$</td><td>$4.856$</td></tr>
                  <tr><td>$r_i = y - f(x)$</td><td>$-0.027$</td><td>$0.130$</td><td>$-0.113$</td><td>$-0.135$</td><td>$0.144$</td></tr>
                </tbody>
              </table>
            </div>
            $$S = \\sum r_i^2 = 0.06936, \\qquad \\sigma = \\sqrt{\\frac{0.06936}{5 - 2}} = \\mathbf{0.1520}$$
          `
        },
        {
          no: "Contoh 2",
          title: "Exponential Fit f(x) = a e^(bx) (Example 4 Slide — Lengkap Tabel)",
          scope: ["Exponential Fit", "Linearization"],
          skill: "Medium",
          source: "Slide",
          problem: "Cocokkan $f(x) = a e^{bx}$ ke $x = [1.2, 2.8, 4.3, 5.4, 6.8, 7.9]$, $y = [7.5, 16.1, 38.9, 67.0, 146.6, 266.2]$ melalui $z = \\ln y$, dan hitung $\\sigma$.",
          solution: `
            <p><strong>Langkah 1 — Hitung $z_i = \\ln y_i$ dan rata-rata ($N = 6$):</strong><br/>
            $\\bar{x} = 28.4 / 6 = 4.733$, $\\bar{z} = 23.232 / 6 = 3.872$.</p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>$x_i$</th><th>$y_i$</th><th>$z_i = \\ln y_i$</th><th>$x_i - \\bar{x}$</th><th>$z_i(x_i-\\bar{x})$</th><th>$x_i(x_i-\\bar{x})$</th></tr></thead>
                <tbody>
                  <tr><td>$1.2$</td><td>$7.5$</td><td>$2.015$</td><td>$-3.533$</td><td>$-7.119$</td><td>$-4.240$</td></tr>
                  <tr><td>$2.8$</td><td>$16.1$</td><td>$2.779$</td><td>$-1.933$</td><td>$-5.372$</td><td>$-5.413$</td></tr>
                  <tr><td>$4.3$</td><td>$38.9$</td><td>$3.661$</td><td>$-0.433$</td><td>$-1.585$</td><td>$-1.863$</td></tr>
                  <tr><td>$5.4$</td><td>$67.0$</td><td>$4.205$</td><td>$0.667$</td><td>$2.805$</td><td>$3.600$</td></tr>
                  <tr><td>$6.8$</td><td>$146.6$</td><td>$4.988$</td><td>$2.067$</td><td>$10.310$</td><td>$14.053$</td></tr>
                  <tr><td>$7.9$</td><td>$266.2$</td><td>$5.584$</td><td>$3.167$</td><td>$17.685$</td><td>$25.016$</td></tr>
                  <tr><td><strong>Total</strong></td><td></td><td>$23.232$</td><td>$0$</td><td><strong>$16.716$</strong></td><td><strong>$31.153$</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Langkah 2 — Parameter $b, A, a$:</strong></p>
            $$\\begin{aligned}
            b &= \\frac{16.716}{31.153} = \\mathbf{0.5366} \\\\[4pt]
            A &= 3.872 - 4.733(0.5366) = 1.3323 \\\\[4pt]
            a &= e^{1.3323} = \\mathbf{3.790}
            \\end{aligned}$$
            <p>Model akhir: <strong>$f(x) = 3.790 e^{0.5366x}$</strong>.</p>
            <p><strong>Langkah 3 — Standar deviasi pada data asli:</strong><br/>
            $S = \\sum[y_i - f(x_i)]^2 = 0.29^2 + (-0.92)^2 + 0.83^2 + (-1.69)^2 + 1.00^2 + 3.48^2 = 17.59$.<br/>
            $\\sigma = \\sqrt{\\frac{17.59}{6 - 2}} = \\mathbf{2.10}$.</p>
          `
        },
        {
          no: "Contoh 3",
          title: "Regresi Linear Data Sederhana 4 Titik",
          scope: ["Linear Regression"],
          skill: "Super Easy",
          source: "Tambahan",
          problem: "Carilah garis regresi $f(x) = a + bx$ untuk titik $(1, 2), (2, 3), (3, 5), (4, 6)$.",
          solution: `
            <p><strong>1.</strong> $\\bar{x} = 2.5$, $\\bar{y} = 4.0$.<br/>
            <strong>2.</strong> $x_i - \\bar{x} = [-1.5, -0.5, 0.5, 1.5]$.<br/>
            $\\sum y_i(x_i - \\bar{x}) = 2(-1.5) + 3(-0.5) + 5(0.5) + 6(1.5) = -3 - 1.5 + 2.5 + 9 = 7.0$.<br/>
            $\\sum x_i(x_i - \\bar{x}) = 1(-1.5) + 2(-0.5) + 3(0.5) + 4(1.5) = -1.5 - 1 + 1.5 + 6 = 5.0$.<br/>
            <strong>3.</strong> $b = 7.0 / 5.0 = \\mathbf{1.4}$, $a = 4.0 - 2.5(1.4) = \\mathbf{0.5} \\implies f(x) = 0.5 + 1.4x$.</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Slide 22) — Linear Regression & Standar Deviasi",
          skill: "Easy",
          source: "Slide",
          problem: "Gunakan regresi linear untuk data $x = [-1.0, -0.5, 0, 0.5, 1.0]$, $y = [-1.00, -0.55, 0.00, 0.45, 1.00]$ dan tentukan $\\sigma$.",
          solution: `
            <p><strong>Langkah 1 — Hitung rata-rata ($N = 5$):</strong></p>
            $$\\begin{aligned}
            \\bar{x} &= \\frac{-1.0 - 0.5 + 0 + 0.5 + 1.0}{5} = 0 \\\\[4pt]
            \\bar{y} &= \\frac{-1.00 - 0.55 + 0 + 0.45 + 1.00}{5} = -0.02
            \\end{aligned}$$
            <p><strong>Langkah 2 — Hitung slope $b$ dan intercept $a$:</strong></p>
            $$\\begin{aligned}
            b &= \\frac{(-1)(-1) + (-0.55)(-0.5) + 0 + (0.45)(0.5) + (1)(1)}{(-1)^2 + (-0.5)^2 + 0 + (0.5)^2 + 1^2} = \\frac{2.50}{2.50} = \\mathbf{1.00} \\\\[4pt]
            a &= \\bar{y} - \\bar{x}b = -0.02 - 0 = \\mathbf{-0.02}
            \\end{aligned}$$
            <p>Garis regresi: <strong>$f(x) = -0.02 + x$</strong>.</p>
            <p><strong>Langkah 3 — Hitung residual &amp; standar deviasi:</strong></p>
            <ul class="step-list">
              <li>Residual $y_i - f(x_i)$: $[0.02,\\; -0.03,\\; 0.02,\\; -0.03,\\; 0.02]$</li>
              <li>$S = 0.02^2 + (-0.03)^2 + 0.02^2 + (-0.03)^2 + 0.02^2 = 0.0030$</li>
              <li>$\\sigma = \\sqrt{\\frac{0.0030}{5 - 2}} = \\sqrt{0.0010} = \\mathbf{0.03162}$</li>
            </ul>
          `
        }
      ]
    }
  ]
});
