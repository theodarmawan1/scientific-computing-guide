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
              <strong>Numerical methods (numerical analysis)</strong> adalah teknik untuk memformulasikan masalah matematika sehingga dapat diselesaikan hanya dengan <strong>operasi aritmetika dasar</strong> ($+, -, \times, \div$).
            </div>
            <p>Mengapa kita perlu metode numerik padahal sudah ada metode analitik (kalkulus/aljabar eksak)? Karena banyak permasalahan dunia nyata yang <strong>tidak dapat diselesaikan secara eksak (<em>intractable</em>)</strong>. Contoh klasiknya adalah integral distribusi normal berikut yang tidak punya antiturunan fungsi elementer:</p>
            <div class="formula-card">
              <div class="formula-card-title">Contoh Masalah Intractable</div>
              $$P(Z \le x) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{x} e^{-\frac{u^2}{2}} \, du$$
            </div>
            <p>Selain itu, struktur teknik kompleks (seperti rangka bangunan/jembatan dengan ratusan batang) menghasilkan sistem persamaan sangat besar yang mustahil dihitung manual dengan cara analitik.</p>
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
              <li><strong>Quantify Errors:</strong> <em>"Approximation without error estimation is useless."</em> Hampiran tanpa tahu seberapa besar kemungkinan error-nya tidak berguna.</li>
              <li><strong>Increase Efficiency:</strong> Solusi yang butuh waktu bertahun-tahun atau memori melebihi kapasitas komputer juga tidak berguna.</li>
            </ol>
            <p><strong>Masalah yang akan diselesaikan secara numerik di mata kuliah ini:</strong> Systems of Linear Equations, Regression &amp; Interpolation, Taylor Series, Root of Equations, Numerical Differentiation, Numerical Integration, dan Ordinary Differential Equations (ODE).</p>
          `
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Mengapa Integral Normal Butuh Metode Numerik",
          scope: ["Numerical vs Analytical"],
          skill: "Super Easy",
          source: "Slide",
          problem: "Hitung peluang $P(0 \\le Z \\le 1) = \\frac{1}{\\sqrt{2\\pi}} \\int_0^1 e^{-u^2/2} \\, du$ dan jelaskan mengapa metode numerik diperlukan.",
          solution: `
            <p><strong>Langkah 1 — Cek secara analitik:</strong><br/>
            Fungsi $f(u) = e^{-u^2/2}$ tidak memiliki antiturunan dalam bentuk fungsi elementer (polinomial, eksponensial, trigonometri, logaritma). Jadi kita tidak bisa langsung memakai Teorema Dasar Kalkulus secara manual.</p>
            <p><strong>Langkah 2 — Pendekatan numerik sederhana:</strong><br/>
            Kita bisa membagi interval $[0, 1]$ menjadi potongan kecil (misalnya dengan metode trapesium atau Simpson yang akan dipelajari di Bab 7) lalu menjumlahkan luasnya dengan operasi aritmetika biasa.</p>
            <p><strong>Hasil numerik:</strong><br/>
            $$\\frac{1}{\\sqrt{2\\pi}} \\int_0^1 e^{-u^2/2} \\, du \\approx 0.341345$$
            Dengan metode numerik, kita mendapatkan hampiran akurat beserta estimasi error-nya dalam hitungan milidetik.</p>
          `,
          python: `import numpy as np
from scipy.integrate import quad

f = lambda u: (1 / np.sqrt(2 * np.pi)) * np.exp(-u**2 / 2)
hasil, est_error = quad(f, 0, 1)
print(f"Hasil numerik : {hasil:.6f}")
print(f"Estimasi error: {est_error:.2e}")`
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Klasifikasi Metode",
          skill: "Super Easy",
          source: "Tambahan",
          problem: "Berikan masing-masing 1 contoh persamaan yang mudah diselesaikan secara <strong>analitik</strong> dan 1 contoh persamaan yang memerlukan <strong>metode numerik</strong>, lalu jelaskan alasannya.",
          solution: `
            <ul class="step-list">
              <li><strong>Analitik:</strong> $x^2 - 9 = 0$. Mudah difaktorkan menjadi $(x-3)(x+3)=0$, sehingga solusi eksaknya langsung didapat: $x = 3$ dan $x = -3$.</li>
              <li><strong>Numerik:</strong> $\\cos(x) - x = 0$. Tidak ada manipulasi aljabar eksak untuk memisahkan $x$ di satu ruas, sehingga harus dicari secara iteratif dengan metode numerik (misalnya <em>Bisection</em> atau <em>Newton-Raphson</em>), menghasilkan $x \\approx 0.739085$.</li>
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
            <p>Dalam kehidupan sehari-hari kita menggunakan <strong>sistem desimal (Base 10)</strong> dengan 10 digit: $\\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\\}$. Setiap posisi digit mewakili pangkat dari $10$.</p>
            <div class="formula-card">
              <div class="formula-card-title">Ekspansi Desimal</div>
              $$312.45 = 3 \\times 10^2 + 1 \\times 10^1 + 2 \\times 10^0 + 4 \\times 10^{-1} + 5 \\times 10^{-2}$$
            </div>
            <p>Pada <strong>representasi standar</strong> (misalnya $43.678$), bilangan terbagi menjadi 3 bagian:</p>
            <ul class="step-list">
              <li><strong>Whole Part (Integral Part):</strong> angka di sebelah kiri koma desimal ($43$).</li>
              <li><strong>Decimal Point:</strong> tanda titik desimal ($.$).</li>
              <li><strong>Decimal Part (Fractional Part):</strong> angka di sebelah kanan koma desimal ($678$).</li>
            </ul>
          `
        },
        {
          title: "Normalized Floating Point Representation",
          content: `
            <p>Komputer menyimpan bilangan real yang sangat besar maupun sangat kecil dalam bentuk <strong>Normalized Floating Point</strong> (notasi ilmiah):</p>
            <div class="formula-card">
              <div class="formula-card-title">Bentuk Umum Desimal (Base 10)</div>
              $$\\pm \\; \\underbrace{d.f_1 f_2 f_3 f_4}_{\\text{mantissa}} \\times 10^{\\overbrace{\\pm n}^{\\text{signed exponent}}}, \\quad \\text{dengan } d \\neq 0$$
            </div>
            <p><strong>Penjelasan tiap komponen tahap demi tahap:</strong></p>
            <ol class="step-list">
              <li><strong>Sign ($\pm$):</strong> tanda bilangan positif atau negatif.</li>
              <li><strong>Mantissa ($d.f_1 f_2 f_3 f_4$):</strong> angka-angka signifikan. Syarat <em>normalized</em> pada notasi ilmiah desimal adalah <strong>tepat satu digit tak nol ($d \neq 0$)</strong> berada di depan titik desimal.</li>
              <li><strong>Signed Exponent ($\pm n$):</strong> pangkat pengali basis 10 (bisa positif untuk bilangan sangat besar, atau negatif untuk bilangan sangat kecil).</li>
            </ol>
            <p><strong>Keunggulan:</strong> Sangat efisien untuk merepresentasikan bilangan yang sangat kecil (misalnya $1.6 \times 10^{-19}$) maupun sangat besar (misalnya $6.022 \times 10^{23}$) dengan jumlah digit penyimpanan tetap.</p>
          `
        },
        {
          title: "Sistem Biner (Base 2) & Binary Floating Point",
          content: `
            <p>Komputer merepresentasikan bilangan dalam <strong>Base 2 (binary)</strong> karena hanya memiliki 2 digit yaitu <strong>$0$ dan $1$</strong> (disebut <strong>bits</strong>). Operasi aritmetika pada $0$ dan $1$ bisa dihitung super cepat oleh rangkaian logika <code>AND</code>, <code>OR</code>, dan <code>NOT</code>.</p>
            <div class="formula-card">
              <div class="formula-card-title">Normalized Binary Floating Point</div>
              $$\\pm \\; \\underbrace{1.f_1 f_2 f_3 f_4}_{\\text{mantissa}} \\times 2^{\\overbrace{\\pm n}^{\\text{signed exponent}}}$$
            </div>
            <p>Karena satu-satunya digit tak nol pada biner adalah $1$, maka digit di depan koma pada bentuk <em>normalized</em> biner selalu bernilai $1$!</p>
            <p><strong>Cara mengubah pecahan biner ke desimal:</strong><br/>
            Setiap digit setelah titik biner dikalikan dengan $2^{-1}, 2^{-2}, 2^{-3}, \dots$:</p>
            <div class="formula-card">
              $$(1.101)_2 = \\left(1 \\times 2^0 + 1 \\times 2^{-1} + 0 \\times 2^{-2} + 1 \\times 2^{-3}\\right)_{10} = (1 + 0.5 + 0 + 0.125)_{10} = (1.625)_{10}$$
            </div>
          `,
          python: `# Konversi desimal <-> biner di Python
print("37 dalam biner :", bin(37))   # 0b100101
print("17 dalam biner :", bin(17))   # 0b10001
print("37 + 17 =", 37 + 17, "-> biner:", bin(37 + 17))
print("37 * 17 =", 37 * 17, "-> biner:", bin(37 * 17))

# Konversi pecahan biner (1.101)_2 ke desimal
val = 1*(2**0) + 1*(2**-1) + 0*(2**-2) + 1*(2**-3)
print("(1.101)_2 =", val)`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Ekspansi Desimal untuk 147.3",
          scope: ["Decimal Expansion"],
          skill: "Super Easy",
          source: "Slide",
          problem: "Tunjukkan ekspansi desimal (Base 10) untuk bilangan $147.3$.",
          solution: `
            <p>Identifikasi nilai tempat setiap digit dari kiri ke kanan:</p>
            <ul class="step-list">
              <li>Digit $1$ berada di ratusan ($10^2$)</li>
              <li>Digit $4$ berada di puluhan ($10^1$)</li>
              <li>Digit $7$ berada di satuan ($10^0$)</li>
              <li>Digit $3$ berada di persepuluhan ($10^{-1}$)</li>
            </ul>
            <p>Sehingga ekspansi desimalnya adalah:</p>
            $$147.3 = 1 \\cdot 10^2 + 4 \\cdot 10^1 + 7 \\cdot 10^0 + 3 \\cdot 10^{-1}$$
          `
        },
        {
          no: "Contoh 2",
          title: "Konversi 37 dan 17 ke Biner + Penjumlahan & Perkalian",
          scope: ["Binary Conversion", "Binary Arithmetic"],
          skill: "Easy",
          source: "Slide",
          problem: "Konversikan $37_{10}$ dan $17_{10}$ ke dalam bentuk biner (Base 2). Jumlahkan dan kalikan kedua bilangan biner tersebut, lalu verifikasi hasilnya dalam basis 10.",
          solution: `
            <p><strong>Langkah 1 — Konversi ke Biner (uraikan menjadi penjumlahan pangkat 2):</strong></p>
            <p>Untuk $37_{10}$: pangkat 2 terbesar $\\le 37$ adalah $32 = 2^5$. Sisanya $37 - 32 = 5 = 4 + 1 = 2^2 + 2^0$.</p>
            $$37_{10} = 32 + 4 + 1 = 1\\cdot 2^5 + 0\\cdot 2^4 + 0\\cdot 2^3 + 1\\cdot 2^2 + 0\\cdot 2^1 + 1\\cdot 2^0 = (100101)_2$$
            <p>Untuk $17_{10}$: pangkat 2 terbesar $\\le 17$ adalah $16 = 2^4$. Sisanya $17 - 16 = 1 = 2^0$.</p>
            $$17_{10} = 16 + 1 = 1\\cdot 2^4 + 0\\cdot 2^3 + 0\\cdot 2^2 + 0\\cdot 2^1 + 1\\cdot 2^0 = (10001)_2$$
            <p><strong>Langkah 2 — Penjumlahan Biner:</strong><br/>
            Ingat aturan biner: $1 + 1 = 10_2$ (tulis $0$, simpan <em>carry</em> $1$).</p>
            $$\\begin{aligned} &\\phantom{+} 100101_2 \\\\ + &\\phantom{+} 010001_2 \\\\ \\hline &\\phantom{+} 110110_2 \\end{aligned}$$
            <p>Verifikasi ke desimal: $1\\cdot 2^5 + 1\\cdot 2^4 + 0\\cdot 2^3 + 1\\cdot 2^2 + 1\\cdot 2^1 + 0\\cdot 2^0 = 32 + 16 + 4 + 2 = 54$. Cocok dengan $37 + 17 = 54$!</p>
            <p><strong>Langkah 3 — Perkalian Biner:</strong><br/>
            Karena $10001_2 = 2^4 + 2^0$, maka $100101_2 \\times 10001_2 = (100101_2 \\text{ geser kiri 4 bit}) + 100101_2$:</p>
            $$1001010000_2 + 100101_2 = 1001110101_2$$
            <p>Verifikasi ke desimal: $2^9 + 2^6 + 2^5 + 2^4 + 2^2 + 2^0 = 512 + 64 + 32 + 16 + 4 + 1 = 629$. Cocok dengan $37 \\times 17 = 629$!</p>
          `,
          python: `a, b = 37, 17
print("a binary:", format(a, 'b'))
print("b binary:", format(b, 'b'))
print("a + b   :", format(a + b, 'b'), "==", a + b)
print("a * b   :", format(a * b, 'b'), "==", a * b)`
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Konversi Pecahan Biner & Floating Point",
          skill: "Easy",
          source: "Tambahan",
          problem: "1. Ubah bilangan biner $(101.011)_2$ ke bentuk desimal (Base 10).<br/>2. Tuliskan $0.004582$ dalam bentuk <em>Normalized Floating Point</em> desimal.",
          solution: `
            <p><strong>1. Konversi $(101.011)_2$ ke desimal:</strong></p>
            $$\\begin{aligned}
            (101.011)_2 &= 1\\cdot 2^2 + 0\\cdot 2^1 + 1\\cdot 2^0 + 0\\cdot 2^{-1} + 1\\cdot 2^{-2} + 1\\cdot 2^{-3} \\\\
            &= 4 + 0 + 1 + 0 + 0.25 + 0.125 = 5.375_{10}
            \\end{aligned}$$
            <p><strong>2. Normalized Floating Point dari $0.004582$:</strong><br/>
            Geser titik desimal ke kanan sebanyak 3 langkah agar tepat 1 digit tak nol berada di depan koma:</p>
            $$0.004582 = +4.582 \\times 10^{-3}$$
            <p>(Sign = $+$, Mantissa = $4.582$, Signed exponent = $-3$).</p>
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
            <p>Komputer hanya memiliki jumlah bit terbatas, sehingga tidak semua bilangan real bisa disimpan secara persis. Ketika suatu bilangan jatuh di antara dua bilangan mesin (<em>machine numbers</em>) yang berjarak $\\Delta x$, komputer melakukan salah satu dari dua cara berikut:</p>
            <ul class="step-list">
              <li><strong>Rounding (Pembulatan):</strong> mengganti bilangan dengan bilangan mesin terdekat. Batas tengahnya berada pada $\\Delta x / 2$, sehingga error maksimumnya adalah $\\frac{\\Delta x}{2}$.</li>
              <li><strong>Chopping (Pemotongan):</strong> membuang seluruh digit tambahan di belakang batas presisi mesin. Error maksimumnya bisa mencapai $\\Delta x$ (dua kali lebih besar dibanding <em>rounding</em>).</li>
            </ul>
            <p>Selain itu, ada dua batas ekstrem representasi mesin:</p>
            <ul class="step-list">
              <li><strong>Underflow ("hole" at zero):</strong> bilangan tak nol yang terlalu kecil hingga lebih kecil dari bilangan positif terkecil yang bisa direpresentasikan komputer, sehingga dianggap $0$.</li>
              <li><strong>Overflow:</strong> bilangan yang terlalu besar melebihi batas maksimum komputer (biasanya menghasilkan <code>inf</code>).</li>
            </ul>
          `
        },
        {
          title: "Accuracy vs Precision",
          content: `
            <p>Dua istilah ini sering tertukar, padahal maknanya sangat berbeda dalam komputasi numerik:</p>
            <div class="quote-block">
              <strong>Accuracy (Akurasi):</strong> seberapa dekat nilai hasil komputasi terhadap <strong>nilai sejati (<em>true value</em>)</strong>.<br/>
              <strong>Precision (Presisi):</strong> seberapa dekat (konsisten/mengelompok) nilai-nilai estimasi satu sama lain.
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
              <div class="diagram-caption">Ilustrasi 4 kondisi Accuracy &amp; Precision: target ideal adalah (d) akurat sekaligus presisi.</div>
            </div>
          `
        },
        {
          title: "Tiga Sumber Utama Error (Truncation, Round-off, Modeling)",
          content: `
            <ol class="step-list">
              <li><strong>Truncation Error (Galat Pemotongan):</strong> muncul ketika prosedur matematika eksak (yang tak hingga) diganti dengan hampiran/diskretisasi berhingga. Contoh: memotong Deret Taylor yang tak hingga hanya sampai beberapa suku pertama.</li>
              <li><strong>Round-off Error (Galat Pembulatan):</strong> muncul karena komputer hanya menyimpan jumlah <strong>angka signifikan (<em>significant figures</em>)</strong> terbatas untuk merepresentasikan bilangan eksak (misalnya $\\pi$, $e$, atau $\\sqrt{2}$).<br/>
              <em>Contoh dari slide:</em> Kita tahu $(\\sqrt{2})^2 - 2 = 0$. Jika kita menghampiri $\\sqrt{2} = 1.414213562373\\dots$ hanya dengan 5 angka di belakang koma menjadi $1.41421$, maka:
              $$(1.41421)^2 - 2 = 1.9999899241 - 2 \\approx -0.00001$$
              Selisih $-0.00001$ inilah <strong>round-off error</strong>.</li>
              <li><strong>Modeling Error (Galat Pemodelan):</strong> kesalahan dalam menurunkan persamaan matematika atau memilih model/algoritma yang tidak cukup baik menggambarkan sistem fisik yang diteliti.</li>
            </ol>
          `
        },
        {
          title: "Rumus True Error, Absolute Error & Relative Error",
          content: `
            <p>Untuk mengukur kualitas suatu hampiran secara kuantitatif, kita menggunakan empat rumus utama berikut:</p>
            <div class="formula-card">
              <div class="formula-card-title">1. True Error ($E_t$)</div>
              $$E_t = \\text{true value} - \\text{approximation}$$
            </div>
            <p>Tanda positif/negatif pada $E_t$ menunjukkan apakah hampiran kita terlalu kecil (<em>underestimate</em>) atau terlalu besar (<em>overestimate</em>).</p>
            <div class="formula-card">
              <div class="formula-card-title">2. Absolute Error ($|E_t|$)</div>
              $$|E_t| = |\\text{true value} - \\text{approximation}|$$
            </div>
            <p>Mengukur besarnya penyimpangan tanpa memedulikan arah (selalu $\\ge 0$). Namun, <em>absolute error</em> saja belum cukup: salah $1\\text{ cm}$ saat mengukur panjang jembatan $100\\text{ m}$ itu sangat akurat, tetapi salah $1\\text{ cm}$ saat mengukur paku $2\\text{ cm}$ itu sangat buruk! Oleh karena itu kita pakai <strong>Relative Error</strong>:</p>
            <div class="formula-card">
              <div class="formula-card-title">3. True Fractional Relative Error</div>
              $$\\text{Relative Error} = \\frac{\\text{true error}}{\\text{true value}} = \\frac{E_t}{\\text{true value}}$$
            </div>
            <div class="formula-card">
              <div class="formula-card-title">4. True Percent Relative Error ($\\varepsilon_t$)</div>
              $$\\varepsilon_t = \\frac{\\text{true error}}{\\text{true value}} \\times 100\\%$$
            </div>
          `,
          python: `import math

true_val = math.sqrt(2)
approx = 1.41421

true_error = true_val - approx
abs_error = abs(true_error)
rel_error = true_error / true_val
pct_rel_error = rel_error * 100

print(f"True value           : {true_val:.12f}")
print(f"True error (E_t)     : {true_error:.10f}")
print(f"Absolute error |E_t| : {abs_error:.10f}")
print(f"Fractional rel error : {rel_error:.10e}")
print(f"Percent rel error    : {pct_rel_error:.8f}%")`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Menghitung True, Absolute & Percent Relative Error",
          scope: ["True Error", "Relative Error"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Misalkan panjang sejati sebuah jembatan adalah $9999\\text{ cm}$ dan hasil pengukuran adalah $10000\\text{ cm}$. Sementara itu, panjang sejati sebuah paku adalah $9\\text{ cm}$ dan hasil pengukurannya adalah $10\\text{ cm}$. Hitung <em>true error</em>, <em>absolute error</em>, dan <em>true percent relative error</em> untuk kedua kasus.",
          solution: `
            <p><strong>Kasus A — Jembatan ($\\text{true} = 9999$, $\\text{approx} = 10000$):</strong></p>
            <ol class="step-list">
              <li><strong>True error:</strong> $E_t = 9999 - 10000 = -1\\text{ cm}$</li>
              <li><strong>Absolute error:</strong> $|E_t| = |-1| = 1\\text{ cm}$</li>
              <li><strong>True percent relative error:</strong>
              $$\\varepsilon_t = \\frac{-1}{9999} \\times 100\\% \\approx -0.01\\%$$</li>
            </ol>
            <p><strong>Kasus B — Paku ($\\text{true} = 9$, $\\text{approx} = 10$):</strong></p>
            <ol class="step-list">
              <li><strong>True error:</strong> $E_t = 9 - 10 = -1\\text{ cm}$</li>
              <li><strong>Absolute error:</strong> $|E_t| = |-1| = 1\\text{ cm}$</li>
              <li><strong>True percent relative error:</strong>
              $$\\varepsilon_t = \\frac{-1}{9} \\times 100\\% \\approx -11.11\\%$$</li>
            </ol>
            <p><strong>Kesimpulan:</strong> Meskipun kedua pengukuran memiliki <em>absolute error</em> sama persis ($1\\text{ cm}$), pengukuran jembatan jauh lebih akurat ($0.01\\%$) dibanding pengukuran paku ($11.11\\%$).</p>
          `,
          python: `for nama, tv, ap in [("Jembatan", 9999, 10000), ("Paku", 9, 10)]:
    et = tv - ap
    eps = (et / tv) * 100
    print(f"{nama:8s} | E_t = {et:+.1f} | |E_t| = {abs(et):.1f} | eps_t = {eps:+.4f}%")`
        },
        {
          no: "Contoh 2",
          title: "Perbandingan Rounding vs Chopping pada π",
          scope: ["Rounding & Chopping", "Round-off Error"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Diketahui $\\pi = 3.14159265\\dots$. Bandingkan <em>absolute error</em> dan <em>percent relative error</em> jika kita membatasi $\\pi$ menjadi 4 angka di belakang koma menggunakan (a) <em>Chopping</em> dan (b) <em>Rounding</em>.",
          solution: `
            <p><strong>(a) Chopping (4 desimal):</strong> buang semua digit setelah digit ke-4 $\\implies \\pi_{\\text{chop}} = 3.1415$.</p>
            $$|E_t| = |3.14159265 - 3.1415| = 0.00009265$$
            $$|\\varepsilon_t| = \\frac{0.00009265}{3.14159265} \\times 100\\% \\approx 0.002949\\%$$
            <p><strong>(b) Rounding (4 desimal):</strong> karena digit ke-5 adalah $9 \\ge 5$, bulatkan ke atas $\\implies \\pi_{\\text{round}} = 3.1416$.</p>
            $$|E_t| = |3.14159265 - 3.1416| = 0.00000735$$
            $$|\\varepsilon_t| = \\frac{0.00000735}{3.14159265} \\times 100\\% \\approx 0.000234\\%$$
            <p>Terlihat bahwa <em>rounding</em> menghasilkan galat lebih dari 12 kali lebih kecil dibanding <em>chopping</em>!</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Analisis Round-off Error",
          skill: "Easy",
          source: "Tambahan",
          problem: "Nilai eksak $e = 2.718281828\\dots$. Jika seorang mahasiswa menghampiri $e \\approx 2.718$, hitung:<br/>(a) True error $E_t$<br/>(b) Absolute error $|E_t|$<br/>(c) True fractional relative error<br/>(d) True percent relative error $\\varepsilon_t$",
          solution: `
            <ul class="step-list">
              <li>(a) $E_t = 2.718281828 - 2.718 = 0.000281828$</li>
              <li>(b) $|E_t| = 0.000281828$</li>
              <li>(c) $\\text{Fractional relative error} = \\frac{0.000281828}{2.718281828} \\approx 0.00010368$</li>
              <li>(d) $\\varepsilon_t = 0.00010368 \\times 100\\% \\approx 0.01037\\%$</li>
            </ul>
          `,
          python: `import math
tv, ap = math.e, 2.718
et = tv - ap
print(f"E_t = {et:.9f}, rel = {et/tv:.8f}, pct = {et/tv*100:.5f}%")`
        }
      ]
    }
  ]
});
