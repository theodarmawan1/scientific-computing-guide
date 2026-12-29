window.CHAPTERS.push({
  number: 1,
  title: "Introduction to Scientific Computing",
  summary: "Dasar komputasi ilmiah, perbandingan metode numerik vs analitik, representasi bilangan (desimal, floating point, biner), rounding & chopping, akurasi vs presisi, serta analisis error absolut dan relatif.",
  subbabs: [
    {
      id: "1-1",
      code: "1.1",
      title: "Pengenalan Scientific Computing & Numerical Methods",
      conceptMap: [
        "Masalah Sains & Teknik",
        "Model Matematika",
        "Analytical vs Numerical",
        "Algoritma & Python",
        "Quantify Error & Efficiency"
      ],
      sections: [
        {
          title: "Apa itu Scientific Computing & Filosofi Mata Kuliah?",
          content: `
            <p>Menurut <strong>Golub dan Ortega (1992)</strong>:</p>
            <div class="quote-block">
              <strong>Scientific Computing</strong> adalah kumpulan alat (<em>tools</em>), teknik, dan teori yang diperlukan untuk menyelesaikan model matematika dari permasalahan di bidang Sains dan Teknik (<em>Science and Engineering</em>) menggunakan komputer.
            </div>
            <p>Sebagian besar alat, teknik, dan teori tersebut awalnya dikembangkan di bidang <strong>Matematika</strong>—bahkan jauh sebelum komputer elektronik ditemukan. Kumpulan metode matematika ini disebut <strong>Numerical Analysis</strong> (atau <strong>Numerical Methods</strong>) dan merupakan bagian inti dari Scientific Computing.</p>
            <p>Filosofi mata kuliah ini adalah titik temu dari <strong>tiga pilar utama</strong>:</p>
            <ul class="step-list">
              <li><strong>Mathematics:</strong> pembuktian (<em>proofs</em>), konvergensi (<em>convergence</em>), dan analisis galat (<em>error analysis</em>) yang menghasilkan <em>Algorithms</em>.</li>
              <li><strong>Programming:</strong> performa (<em>performance</em>), enkapsulasi (<em>encapsulation</em>), dan penggunaan ulang kode (<em>reuse</em>) yang menghasilkan <em>Software Programs</em>.</li>
              <li><strong>Applications:</strong> pemodelan (<em>modeling</em>), simulasi (<em>simulation</em>), dan kendali (<em>control</em>) yang memunculkan <em>Problems</em> dan <em>Challenges</em> nyata.</li>
            </ul>
            <p><strong>Bahasa Pemrograman yang umum digunakan:</strong> Fortran, MATLAB, Scilab, GNU-Octave, Mathematica, dan <strong>Python</strong>.</p>
            <h3 class="sub-heading">Mengapa Python & Google Colab?</h3>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Mengapa Python?</th><th>Mengapa Google Colab (vs Jupyter biasa)?</th></tr></thead>
                <tbody>
                  <tr><td>1. Gratis &amp; <em>Open source</em> (sains harus bisa diakses semua orang)</td><td>1. Diakses lewat browser &amp; tersimpan otomatis di Cloud</td></tr>
                  <tr><td>2. Bisa untuk komputasi ilmiah maupun pemrograman umum</td><td>2. Library sudah terpasang (<em>Pre-installed</em>: Pandas, NumPy, Matplotlib)</td></tr>
                  <tr><td>3. Sintaks sangat mudah dibaca &amp; dirawat (<em>maintainable</em>)</td><td>3. Mudah untuk kolaborasi (<em>Collaboration</em>)</td></tr>
                  <tr><td>4. Ekosistem library lengkap: <code>numpy</code>, <code>scipy</code>, <code>scikit-learn</code>, <code>matplotlib</code></td><td>4. Akses gratis GPU dan TPU</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: "Numerical Methods vs Analytical Methods",
          content: `
            <div class="quote-block">
              <strong>Numerical methods (numerical analysis)</strong> adalah teknik untuk memformulasikan masalah matematika sehingga dapat diselesaikan hanya dengan <strong>operasi aritmetika dasar</strong> ($+, -, \\times, \\div$).
            </div>
            <p>Mengapa kita perlu metode numerik padahal sudah ada metode analitik? Karena banyak permasalahan dunia nyata yang <strong>tidak dapat diselesaikan secara eksak (<em>intractable</em>)</strong>, contohnya integral distribusi normal:</p>
            <div class="formula-card">
              <div class="formula-card-title">Contoh Masalah Intractable</div>
              $$P(Z \\le x) = \\frac{1}{\\sqrt{2\\pi}} \\int_{-\\infty}^{x} e^{-\\frac{u^2}{2}} \\, du$$
            </div>
            <h3 class="sub-heading">Perbandingan Lengkap Numerical vs Analytical</h3>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Aspek</th><th>Numerical Method</th><th>Analytical Method</th></tr></thead>
                <tbody>
                  <tr><td>Sifat hasil</td><td><em>Approximate</em> (hampiran / pendekatan)</td><td><em>Exact</em> (eksak / tepat)</td></tr>
                  <tr><td>Intuisi</td><td><em>More intuitive</em> (lebih intuitif)</td><td><em>Less intuitive</em></td></tr>
                  <tr><td>Implementasi kode</td><td><em>Easily coded</em> (mudah diprogram)</td><td><em>Not so easy</em></td></tr>
                  <tr><td>Kemudahan memperoleh hasil</td><td><em>Easy to get</em></td><td><em>Not so easy</em></td></tr>
                  <tr><td>Jenis solusi</td><td><em>Finds a solution</em> (menemukan suatu solusi)</td><td><em>Finds the solution</em> (solusi umum/tepat)</td></tr>
                  <tr><td>Risiko kegagalan</td><td><em>May diverge</em> (bisa divergen / tidak konvergen)</td><td><em>Always finds the solution</em> (jika analitik ada)</td></tr>
                  <tr><td>Fokus mata kuliah</td><td><strong>This course!!</strong></td><td>Not in this course!!</td></tr>
                </tbody>
              </table>
            </div>
            <h3 class="sub-heading">Dua Tujuan Utama Metode Numerik</h3>
            <ol class="step-list">
              <li><strong>Quantify Errors:</strong> <em>"Approximation without error estimation is useless."</em></li>
              <li><strong>Increase Efficiency:</strong> Solusi yang butuh waktu bertahun-tahun atau sumber daya melebihi kapasitas komputer tidak berguna.</li>
            </ol>
            <p><strong>Topik yang diselesaikan secara numerik di MATH6183:</strong> Systems of Linear Equations, Regression &amp; Interpolation, Taylor Series, Root of Equations, Numerical Differentiation, Numerical Integration, dan Ordinary Differential Equations (ODE).</p>
          `
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Mengapa Integral Distribusi Normal Butuh Metode Numerik",
          scope: ["Numerical vs Analytical"],
          skill: "Super Easy",
          source: "Slide",
          problem: "Hitung peluang $P(0 \\le Z \\le 1) = \\frac{1}{\\sqrt{2\\pi}} \\int_0^1 e^{-u^2/2} \\, du$ dan jelaskan mengapa metode numerik diperlukan.",
          solution: `
            <p><strong>Langkah 1 — Cek apakah solusi analitik ada:</strong><br/>
            Fungsi $f(u) = e^{-u^2/2}$ tidak memiliki antiturunan dalam bentuk fungsi elementer. Jadi Teorema Dasar Kalkulus tidak bisa langsung dipakai secara manual.</p>
            <p><strong>Langkah 2 — Formulasi dengan aritmetika dasar (contoh 2 trapesium pada $[0, 1]$, $h = 0.5$):</strong></p>
            <ul class="step-list">
              <li>$f(0) = \\frac{1}{\\sqrt{2\\pi}} e^{0} = 0.398942$</li>
              <li>$f(0.5) = \\frac{1}{\\sqrt{2\\pi}} e^{-0.125} = 0.352065$</li>
              <li>$f(1) = \\frac{1}{\\sqrt{2\\pi}} e^{-0.5} = 0.241971$</li>
            </ul>
            $$I \\approx \\frac{0.5}{2}[f(0) + 2f(0.5) + f(1)] = 0.25[0.398942 + 0.704130 + 0.241971] = 0.336261$$
            <p><strong>Langkah 3 — Tingkatkan ketelitian dengan komputer (<code>scipy.integrate.quad</code>):</strong><br/>
            Dengan membagi lebih halus / kuadratur adaptif, diperoleh hasil akurat $0.341345$ dengan estimasi error $\\approx 3.79 \\times 10^{-15}$.</p>
          `,
          python: `import numpy as np
from scipy.integrate import quad

f = lambda u: (1 / np.sqrt(2 * np.pi)) * np.exp(-u**2 / 2)
hasil, est_error = quad(f, 0, 1)
print(f"Hasil numerik : {hasil:.6f}")
print(f"Estimasi error: {est_error:.2e}")`
        },
        {
          no: "Contoh 2",
          title: "Solusi Analitik vs Numerik pada Persamaan Kuadrat & Transendental",
          scope: ["Numerical vs Analytical"],
          skill: "Super Easy",
          source: "Tambahan",
          problem: "Bandingkan penyelesaian (a) $x^2 - 5x + 6 = 0$ dan (b) $e^{-x} - x = 0$. Mana yang cocok diselesaikan secara analitik dan mana yang harus secara numerik?",
          solution: `
            <p><strong>Bagian (a) — $x^2 - 5x + 6 = 0$:</strong><br/>
            Dapat diselesaikan <strong>secara analitik</strong> dengan pemfaktoran atau rumus ABC:</p>
            $$(x - 2)(x - 3) = 0 \\implies x_1 = 2, \\quad x_2 = 3 \\quad (\\text{eksak, error } = 0)$$
            <p><strong>Bagian (b) — $e^{-x} - x = 0$:</strong><br/>
            Tidak bisa dipisahkan menjadi $x = \\dots$ dengan aljabar biasa. Harus diselesaikan <strong>secara numerik</strong> (misalnya iterasi $x_{k+1} = e^{-x_k}$ mulai dari $x_0 = 0.5$):</p>
            <ul class="step-list">
              <li>$x_1 = e^{-0.5} = 0.60653$</li>
              <li>$x_2 = e^{-0.60653} = 0.54524$</li>
              <li>$x_3 = e^{-0.54524} = 0.57970 \\;\\cdots \\to \\mathbf{0.567143}$</li>
            </ul>
          `,
          python: `from scipy.optimize import fsolve
import numpy as np
print("Akar e^(-x) - x = 0 adalah:", fsolve(lambda x: np.exp(-x) - x, 0.5)[0])`
        },
        {
          no: "Contoh 3",
          title: "Trade-off Akurasi vs Efisiensi Komputasi",
          scope: ["Quantify Errors", "Efficiency"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Dua algoritma menghampiri $\\pi$: Algoritma A butuh $10{,}000$ iterasi dengan error $10^{-4}$; Algoritma B butuh $15$ iterasi dengan error $10^{-10}$. Evaluasi keduanya berdasarkan dua tujuan utama metode numerik.",
          solution: `
            <p><strong>Langkah 1 — Evaluasi Tujuan 1 (Quantify Errors):</strong><br/>
            Error Algoritma B ($10^{-10}$) jauh lebih kecil — 1 juta kali lebih akurat dibanding Algoritma A ($10^{-4}$).</p>
            <p><strong>Langkah 2 — Evaluasi Tujuan 2 (Increase Efficiency):</strong><br/>
            Algoritma B hanya membutuhkan $15$ iterasi, jauh lebih cepat daripada $10{,}000$ iterasi pada Algoritma A.</p>
            <p><strong>Kesimpulan:</strong> Algoritma B unggul mutlak di kedua tujuan utama metode numerik (lebih akurat sekaligus lebih efisien).</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Klasifikasi Masalah Analitik vs Numerik",
          skill: "Super Easy",
          source: "Tambahan",
          problem: "Tentukan apakah persamaan berikut lebih tepat diselesaikan secara analitik atau numerik, lalu jelaskan alasannya:<br/>(a) $3x + 7 = 19$<br/>(b) $\\cos(x) - x = 0$<br/>(c) Sistem $500$ persamaan linear dengan $500$ variabel untuk simulasi jembatan.",
          solution: `
            <ul class="step-list">
              <li><strong>(a) Analitik:</strong> Langsung didapat $x = (19-7)/3 = 4$ secara eksak.</li>
              <li><strong>(b) Numerik:</strong> Persamaan transendental tidak punya solusi aljabar tertutup; hasil numerik $x \\approx 0.739085$.</li>
              <li><strong>(c) Numerik:</strong> Walaupun secara teori bisa diselesaikan analitik (aturan Cramer), untuk $500\\times 500$ butuh $500!$ operasi yang mustahil secara komputasi; metode numerik (LU/Gauss-Seidel) menyelesaikannya dalam milidetik.</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "1-2",
      code: "1.2",
      title: "Representation of Numbers (Base-N, Floating Point & Binary)",
      conceptMap: [
        "Sistem Desimal (Base 10)",
        "Normalized Floating Point",
        "Sistem Biner (Base 2)",
        "Konversi & Aritmetika Biner"
      ],
      sections: [
        {
          title: "Sistem Desimal (Base 10) & Representasi Standar",
          content: `
            <p>Dalam kehidupan sehari-hari kita menggunakan <strong>sistem desimal (Base 10)</strong> dengan 10 digit: $\\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\\}$. Setiap posisi digit mewakili pangkat dari $10$:</p>
            <div class="formula-card">
              <div class="formula-card-title">Ekspansi Desimal</div>
              $$312.45 = 3 \\times 10^2 + 1 \\times 10^1 + 2 \\times 10^0 + 4 \\times 10^{-1} + 5 \\times 10^{-2}$$
            </div>
            <p>Pada <strong>representasi standar</strong> (misalnya $43.678$), bilangan terbagi menjadi 3 bagian: <strong>Whole/Integral Part</strong> ($43$), <strong>Decimal Point</strong> ($.$), dan <strong>Decimal Part</strong> ($678$).</p>
          `
        },
        {
          title: "Normalized Floating Point Representation",
          content: `
            <p>Komputer menyimpan bilangan real yang sangat besar maupun sangat kecil dalam bentuk <strong>Normalized Floating Point</strong>:</p>
            <div class="formula-card">
              <div class="formula-card-title">Bentuk Umum Desimal (Base 10)</div>
              $$\\pm \\; \\underbrace{d.f_1 f_2 f_3 f_4}_{\\text{mantissa}} \\times 10^{\\overbrace{\\pm n}^{\\text{signed exponent}}}, \\quad \\text{dengan } d \\neq 0$$
            </div>
            <ol class="step-list">
              <li><strong>Sign ($\\pm$):</strong> tanda bilangan positif/negatif.</li>
              <li><strong>Mantissa ($d.f_1 f_2 f_3 f_4$):</strong> angka signifikan dengan syarat <em>normalized</em>: <strong>tepat satu digit tak nol ($d \\neq 0$)</strong> sebelum koma.</li>
              <li><strong>Signed Exponent ($\\pm n$):</strong> pangkat pengali basis 10.</li>
            </ol>
          `
        },
        {
          title: "Sistem Biner (Base 2) & Binary Floating Point",
          content: `
            <p>Komputer memakai <strong>Base 2 (binary)</strong> dengan digit $\\{0, 1\\}$ (<em>bits</em>) karena operasi aritmetika biner dapat dijalankan langsung oleh gerbang logika <code>AND</code>, <code>OR</code>, dan <code>NOT</code>.</p>
            <div class="formula-card">
              <div class="formula-card-title">Normalized Binary Floating Point</div>
              $$\\pm \\; \\underbrace{1.f_1 f_2 f_3 f_4}_{\\text{mantissa}} \\times 2^{\\overbrace{\\pm n}^{\\text{signed exponent}}}$$
            </div>
            <p>Karena satu-satunya digit tak nol biner adalah $1$, digit depan koma pada bentuk <em>normalized</em> biner selalu $1$.</p>
            <div class="formula-card">
              $$(1.101)_2 = (1 \\times 2^0 + 1 \\times 2^{-1} + 0 \\times 2^{-2} + 1 \\times 2^{-3})_{10} = (1 + 0.5 + 0 + 0.125)_{10} = (1.625)_{10}$$
            </div>
          `,
          python: `print("37 dalam biner :", bin(37))
print("17 dalam biner :", bin(17))
print("37 + 17 =", 37 + 17, "-> biner:", bin(37 + 17))
print("37 * 17 =", 37 * 17, "-> biner:", bin(37 * 17))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Ekspansi Desimal untuk 147.3 (Slide)",
          scope: ["Decimal Expansion"],
          skill: "Super Easy",
          source: "Slide",
          problem: "Tunjukkan ekspansi desimal (Base 10) untuk bilangan $147.3$.",
          solution: `
            <p><strong>Langkah 1 — Pisahkan setiap digit dan pangkat 10-nya:</strong></p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Digit</th><th>$1$</th><th>$4$</th><th>$7$</th><th>$3$</th></tr></thead>
                <tbody>
                  <tr><td>Posisi Pangkat</td><td>$10^2 = 100$</td><td>$10^1 = 10$</td><td>$10^0 = 1$</td><td>$10^{-1} = 0.1$</td></tr>
                  <tr><td>Nilai Suku</td><td>$100$</td><td>$40$</td><td>$7$</td><td>$0.3$</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Langkah 2 — Jumlahkan seluruh suku:</strong></p>
            $$147.3 = 1 \\cdot 10^2 + 4 \\cdot 10^1 + 7 \\cdot 10^0 + 3 \\cdot 10^{-1}$$
          `
        },
        {
          no: "Contoh 2",
          title: "Konversi 37 dan 17 ke Biner + Penjumlahan & Perkalian (Slide)",
          scope: ["Binary Conversion", "Binary Arithmetic"],
          skill: "Easy",
          source: "Slide",
          problem: "Konversikan $37_{10}$ dan $17_{10}$ ke biner. Jumlahkan dan kalikan kedua bilangan biner tersebut, lalu verifikasi hasilnya di basis 10.",
          solution: `
            <p><strong>Langkah 1 — Konversi $37_{10}$ ke biner dengan pembagian berulang oleh 2:</strong></p>
            <ul class="step-list">
              <li>$37 \\div 2 = 18$ sisa <strong>$1$</strong> (LSB)</li>
              <li>$18 \\div 2 = 9$ sisa <strong>$0$</strong></li>
              <li>$9 \\div 2 = 4$ sisa <strong>$1$</strong></li>
              <li>$4 \\div 2 = 2$ sisa <strong>$0$</strong></li>
              <li>$2 \\div 2 = 1$ sisa <strong>$0$</strong></li>
              <li>$1 \\div 2 = 0$ sisa <strong>$1$</strong> (MSB)</li>
            </ul>
            <p>Baca sisa dari bawah ke atas: $37_{10} = 1\\cdot 2^5 + 1\\cdot 2^2 + 1\\cdot 2^0 = \\mathbf{(100101)_2}$.</p>
            <p><strong>Langkah 2 — Konversi $17_{10}$ ke biner:</strong><br/>
            $17 = 16 + 1 = 1\\cdot 2^4 + 0\\cdot 2^3 + 0\\cdot 2^2 + 0\\cdot 2^1 + 1\\cdot 2^0 = \\mathbf{(10001)_2}$.</p>
            <p><strong>Langkah 3 — Penjumlahan Biner ($100101_2 + 010001_2$):</strong></p>
            <ul class="step-list">
              <li>Bit 0 (kanan): $1 + 1 = 0$ (carry $1$)</li>
              <li>Bit 1: $0 + 0 + \\text{carry } 1 = 1$</li>
              <li>Bit 2: $1 + 0 = 1$</li>
              <li>Bit 3: $0 + 0 = 0$</li>
              <li>Bit 4: $0 + 1 = 1$</li>
              <li>Bit 5: $1 + 0 = 1$</li>
            </ul>
            $$100101_2 + 010001_2 = \\mathbf{110110_2} = 32 + 16 + 4 + 2 = 54_{10} \\quad (\\text{cocok dengan } 37+17=54\\text{!})$$
            <p><strong>Langkah 4 — Perkalian Biner ($100101_2 \\times 10001_2$):</strong><br/>
            Karena $10001_2 = 2^4 + 2^0$, kita cukup menjumlahkan $100101_2$ (geser 4 bit ke kiri) dengan $100101_2$:</p>
            $$1001010000_2 + 100101_2 = \\mathbf{1001110101_2} = 512 + 64 + 32 + 16 + 4 + 1 = 629_{10} \\quad (\\text{cocok dengan } 37\\times 17=629\\text{!})$$
          `,
          python: `a, b = 37, 17
print("37 ->", format(a, 'b'), "| 17 ->", format(b, 'b'))
print("Sum :", format(a+b, 'b'), "=", a+b)
print("Prod:", format(a*b, 'b'), "=", a*b)`
        },
        {
          no: "Contoh 3",
          title: "Konversi Pecahan Desimal 6.625 ke Normalized Binary Floating Point",
          scope: ["Binary Floating Point"],
          skill: "Medium",
          source: "Tambahan",
          problem: "Ubahlah bilangan desimal $6.625_{10}$ ke bentuk biner lalu tuliskan dalam <em>Normalized Binary Floating Point</em>.",
          solution: `
            <p><strong>Langkah 1 — Konversi bagian bulat ($6_{10}$):</strong><br/>
            $6 = 4 + 2 = 1\\cdot 2^2 + 1\\cdot 2^1 + 0\\cdot 2^0 = (110)_2$.</p>
            <p><strong>Langkah 2 — Konversi bagian pecahan ($0.625_{10}$) dengan perkalian berulang oleh 2:</strong></p>
            <ul class="step-list">
              <li>$0.625 \\times 2 = \\mathbf{1}.25 \\implies$ ambil bit <strong>$1$</strong>, sisa $0.25$</li>
              <li>$0.25 \\times 2 = \\mathbf{0}.50 \\implies$ ambil bit <strong>$0$</strong>, sisa $0.50$</li>
              <li>$0.50 \\times 2 = \\mathbf{1}.00 \\implies$ ambil bit <strong>$1$</strong>, sisa $0$ (selesai!)</li>
            </ul>
            <p>Jadi $0.625_{10} = (0.101)_2$, dan gabungannya adalah $6.625_{10} = (110.101)_2$.</p>
            <p><strong>Langkah 3 — Normalisasi (geser titik biner 2 langkah ke kiri):</strong></p>
            $$(110.101)_2 = \\mathbf{+1.10101 \\times 2^{+2}}$$
            <p>(Sign $= +$, Mantissa $= 1.10101$, Signed Exponent $= +2$).</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Konversi Pecahan Biner & Floating Point",
          skill: "Easy",
          source: "Tambahan",
          problem: "1. Ubah $(101.011)_2$ ke desimal.<br/>2. Ubah $0.004582$ ke <em>Normalized Floating Point</em> desimal.<br/>3. Ubah $13.75_{10}$ ke <em>Normalized Binary Floating Point</em>.",
          solution: `
            <p><strong>1. Konversi $(101.011)_2$ ke desimal:</strong></p>
            $$\\begin{aligned}
            (101.011)_2 &= 1\\cdot 2^2 + 0\\cdot 2^1 + 1\\cdot 2^0 + 0\\cdot 2^{-1} + 1\\cdot 2^{-2} + 1\\cdot 2^{-3} \\\\
            &= 4 + 0 + 1 + 0 + 0.25 + 0.125 \\\\
            &= \\mathbf{5.375_{10}}
            \\end{aligned}$$
            <p><strong>2. Normalized Floating Point desimal dari $0.004582$:</strong><br/>
            Geser koma ke kanan sebanyak 3 langkah agar tepat 1 digit tak nol di depan koma:</p>
            $$0.004582 = \\mathbf{+4.582 \\times 10^{-3}}$$
            <p><strong>3. Konversi $13.75_{10}$ ke Normalized Binary Floating Point:</strong></p>
            <ul class="step-list">
              <li>Bagian bulat: $13 = 8 + 4 + 1 = (1101)_2$</li>
              <li>Bagian pecahan: $0.75 = 0.5 + 0.25 = (0.11)_2$</li>
              <li>Gabungan: $(1101.11)_2$</li>
              <li>Normalisasi (geser titik biner 3 langkah ke kiri): $\\mathbf{+1.10111 \\times 2^{+3}}$</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "1-3",
      code: "1.3",
      title: "Rounding, Chopping, Accuracy, Precision & Analisis Error",
      conceptMap: [
        "Rounding vs Chopping",
        "Accuracy vs Precision",
        "Truncation, Round-off & Modeling Error",
        "True, Absolute & Relative Error"
      ],
      sections: [
        {
          title: "Rounding, Chopping, Underflow & Overflow",
          content: `
            <ul class="step-list">
              <li><strong>Rounding (Pembulatan):</strong> mengganti bilangan dengan bilangan mesin terdekat. Error maksimumnya $\\frac{\\Delta x}{2}$.</li>
              <li><strong>Chopping (Pemotongan):</strong> membuang semua digit setelah batas presisi mesin. Error maksimumnya $\\Delta x$ (2× lebih besar dari rounding).</li>
              <li><strong>Underflow ("hole" at zero):</strong> bilangan tak nol yang terlalu kecil hingga dibulatkan menjadi $0$.</li>
              <li><strong>Overflow:</strong> bilangan melampaui kapasitas maksimum komputer (<code>inf</code>).</li>
            </ul>
          `
        },
        {
          title: "Accuracy vs Precision & Tiga Sumber Error",
          content: `
            <div class="quote-block">
              <strong>Accuracy:</strong> kedekatan terhadap nilai sejati (<em>true value</em>).<br/>
              <strong>Precision:</strong> kedekatan (konsistensi) antar nilai estimasi satu sama lain.
            </div>
            <div class="diagram-box">
              <svg viewBox="0 0 560 150" width="520" xmlns="http://www.w3.org/2000/svg">
                <g transform="translate(70,70)" stroke="currentColor" fill="none">
                  <circle r="48" opacity="0.3"/><circle r="32" opacity="0.45"/><circle r="16" opacity="0.7"/>
                  <circle cx="-22" cy="-18" r="3" fill="currentColor"/><circle cx="-10" cy="-28" r="3" fill="currentColor"/>
                  <circle cx="-28" cy="5" r="3" fill="currentColor"/><circle cx="12" cy="-12" r="3" fill="currentColor"/>
                  <circle cx="-5" cy="22" r="3" fill="currentColor"/>
                  <text x="0" y="68" text-anchor="middle" font-size="11" fill="currentColor" stroke="none">(a) Low Acc, Low Prec</text>
                </g>
                <g transform="translate(210,70)" stroke="currentColor" fill="none">
                  <circle r="48" opacity="0.3"/><circle r="32" opacity="0.45"/><circle r="16" opacity="0.7"/>
                  <circle cx="-14" cy="-12" r="3" fill="currentColor"/><circle cx="15" cy="-10" r="3" fill="currentColor"/>
                  <circle cx="-12" cy="14" r="3" fill="currentColor"/><circle cx="13" cy="13" r="3" fill="currentColor"/>
                  <circle cx="0" cy="-18" r="3" fill="currentColor"/>
                  <text x="0" y="68" text-anchor="middle" font-size="11" fill="currentColor" stroke="none">(b) High Acc, Low Prec</text>
                </g>
                <g transform="translate(350,70)" stroke="currentColor" fill="none">
                  <circle r="48" opacity="0.3"/><circle r="32" opacity="0.45"/><circle r="16" opacity="0.7"/>
                  <circle cx="-20" cy="-20" r="3" fill="currentColor"/><circle cx="-16" cy="-24" r="3" fill="currentColor"/>
                  <circle cx="-24" cy="-17" r="3" fill="currentColor"/><circle cx="-18" cy="-15" r="3" fill="currentColor"/>
                  <circle cx="-22" cy="-22" r="3" fill="currentColor"/>
                  <text x="0" y="68" text-anchor="middle" font-size="11" fill="currentColor" stroke="none">(c) Low Acc, High Prec</text>
                </g>
                <g transform="translate(490,70)" stroke="currentColor" fill="none">
                  <circle r="48" opacity="0.3"/><circle r="32" opacity="0.45"/><circle r="16" opacity="0.7"/>
                  <circle cx="0" cy="0" r="3" fill="currentColor"/><circle cx="4" cy="-3" r="3" fill="currentColor"/>
                  <circle cx="-4" cy="3" r="3" fill="currentColor"/><circle cx="3" cy="4" r="3" fill="currentColor"/>
                  <circle cx="-3" cy="-4" r="3" fill="currentColor"/>
                  <text x="0" y="68" text-anchor="middle" font-size="11" fill="currentColor" stroke="none">(d) High Acc, High Prec</text>
                </g>
              </svg>
              <div class="diagram-caption">4 kondisi Accuracy &amp; Precision: kondisi ideal adalah (d) akurat sekaligus presisi.</div>
            </div>
            <ol class="step-list">
              <li><strong>Truncation Error:</strong> muncul saat prosedur eksak tak hingga diganti hampiran berhingga (mis. memotong Deret Taylor).</li>
              <li><strong>Round-off Error:</strong> muncul karena jumlah angka signifikan komputer terbatas (contoh slide: $(1.41421)^2 - 2 = -0.00001$ padahal $(\\sqrt{2})^2 - 2 = 0$).</li>
              <li><strong>Modeling Error:</strong> kesalahan menyusun model matematika atau memilih algoritma yang tidak sesuai sistem fisik.</li>
            </ol>
          `
        },
        {
          title: "Rumus True, Absolute & Relative Error",
          content: `
            <div class="formula-card">
              <div class="formula-card-title">Empat Rumus Utama Error</div>
              $$\\begin{aligned}
              \\text{True Error } (E_t) &= \\text{true value} - \\text{approximation} \\\\[4pt]
              \\text{Absolute Error } (|E_t|) &= |\\text{true value} - \\text{approximation}| \\\\[4pt]
              \\text{True Fractional Relative Error} &= \\frac{E_t}{\\text{true value}} \\\\[4pt]
              \\text{True Percent Relative Error } (\\varepsilon_t) &= \\frac{E_t}{\\text{true value}} \\times 100\\%
              \\end{aligned}$$
            </div>
          `,
          python: `import math
true_val, approx = math.sqrt(2), 1.41421
et = true_val - approx
print(f"E_t = {et:.10f} | |E_t| = {abs(et):.10f} | eps_t = {(et/true_val)*100:.8f}%")`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Round-off Error pada (√2)² - 2 (Slide 13)",
          scope: ["Round-off Error"],
          skill: "Super Easy",
          source: "Slide",
          problem: "Diketahui $(\\sqrt{2})^2 - 2 = 0$. Jika $\\sqrt{2} = 1.414213562373\\dots$ dihampiri dengan 5 tempat desimal ($1.41421$), hitung <em>round-off error</em> yang terjadi pada $(\\sqrt{2})^2 - 2$.",
          solution: `
            <p><strong>Langkah 1 — Kuadratkan nilai hampiran:</strong></p>
            $$(1.41421)^2 = 1.9999899241$$
            <p><strong>Langkah 2 — Kurangkan dengan 2:</strong></p>
            $$(1.41421)^2 - 2 = 1.9999899241 - 2 = -0.0000100759 \\approx \\mathbf{-0.00001}$$
            <p><strong>Langkah 3 — Analisis:</strong> Meskipun nilai sejatinya $0$, pemotongan digit pada $\\sqrt{2}$ memunculkan <em>round-off error</em> sebesar $-0.00001$.</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Mengapa Relative Error Lebih Informatif (Jembatan vs Paku)",
          scope: ["True Error", "Relative Error"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Panjang sejati jembatan $= 9999\\text{ cm}$ (terukur $10000\\text{ cm}$); panjang sejati paku $= 9\\text{ cm}$ (terukur $10\\text{ cm}$). Hitung $E_t$, $|E_t|$, dan $\\varepsilon_t$ keduanya.",
          solution: `
            <p><strong>Kasus A — Jembatan:</strong></p>
            <ol class="step-list">
              <li>$E_t = 9999 - 10000 = -1\\text{ cm}$</li>
              <li>$|E_t| = 1\\text{ cm}$</li>
              <li>$\\varepsilon_t = \\frac{-1}{9999} \\times 100\\% = \\mathbf{-0.0100\\%}$</li>
            </ol>
            <p><strong>Kasus B — Paku:</strong></p>
            <ol class="step-list">
              <li>$E_t = 9 - 10 = -1\\text{ cm}$</li>
              <li>$|E_t| = 1\\text{ cm}$</li>
              <li>$\\varepsilon_t = \\frac{-1}{9} \\times 100\\% = \\mathbf{-11.1111\\%}$</li>
            </ol>
            <p><strong>Kesimpulan:</strong> Absolute error keduanya sama ($1\\text{ cm}$), tetapi secara relatif pengukuran jembatan ($0.01\\%$) jauh lebih akurat dibanding paku ($11.11\\%$).</p>
          `
        },
        {
          no: "Contoh 3",
          title: "Perbandingan Rounding vs Chopping pada π (4 Desimal)",
          scope: ["Rounding & Chopping", "Relative Error"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Diketahui $\\pi = 3.14159265\\dots$. Bandingkan $|E_t|$ dan $|\\varepsilon_t|$ saat membatasi $\\pi$ ke 4 tempat desimal dengan (a) Chopping dan (b) Rounding.",
          solution: `
            <p><strong>(a) Chopping:</strong> buang semua digit setelah desimal ke-4 $\\implies \\pi_{\\text{chop}} = 3.1415$.</p>
            $$|E_t| = |3.14159265 - 3.1415| = 0.00009265$$
            $$|\\varepsilon_t| = \\frac{0.00009265}{3.14159265} \\times 100\\% = \\mathbf{0.002949\\%}$$
            <p><strong>(b) Rounding:</strong> digit ke-5 adalah $9 \\ge 5$ $\\implies$ bulatkan ke atas: $\\pi_{\\text{round}} = 3.1416$.</p>
            $$|E_t| = |3.14159265 - 3.1416| = 0.00000735$$
            $$|\\varepsilon_t| = \\frac{0.00000735}{3.14159265} \\times 100\\% = \\mathbf{0.000234\\%}$$
            <p><em>Rounding</em> memberikan galat lebih dari 12× lebih kecil!</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Menghitung Semua Metrik Error pada e",
          skill: "Easy",
          source: "Tambahan",
          problem: "Nilai eksak $e = 2.718281828\\dots$. Jika dihampiri $e \\approx 2.718$, hitung $E_t$, $|E_t|$, fractional relative error, dan $\\varepsilon_t$.",
          solution: `
            <ul class="step-list">
              <li>$E_t = 2.718281828 - 2.718 = 0.000281828$</li>
              <li>$|E_t| = 0.000281828$</li>
              <li>$\\text{Fractional relative error} = \\frac{0.000281828}{2.718281828} = 0.00010368$</li>
              <li>$\\varepsilon_t = 0.00010368 \\times 100\\% = \\mathbf{0.01037\\%}$</li>
            </ul>
          `
        }
      ]
    }
  ]
});
