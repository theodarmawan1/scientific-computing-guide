window.CHAPTERS.push({
  number: 4,
  title: "Review on Taylor Series",
  summary: "Ekspansi deret Taylor & Maclaurin, Teorema Taylor, polinomial Taylor untuk sin(x), cos(x), eˣ, (1+x)ᵖ, metode substitusi, hampiran komputasional, serta estimasi batas truncation error.",
  subbabs: [
    {
      id: "4-1",
      code: "4.1",
      title: "Deret Taylor, Teorema Taylor & Deret Maclaurin",
      conceptMap: [
        "Sequence & Series",
        "Taylor Series di x = a",
        "Taylor's Theorem + Remainder Rₙ",
        "Maclaurin Series (a = 0)"
      ],
      sections: [
        {
          title: "Definisi Sequence, Series & Ekspansi Deret Taylor",
          content: `
            <ul class="step-list">
              <li><strong>Sequence (Barisan):</strong> kumpulan bilangan terurut, contohnya $s = (s_1, s_2, s_3, \\dots)$.</li>
              <li><strong>Series (Deret):</strong> penjumlahan suku-suku dari suatu barisan hingga elemen tertentu. <em>Infinite series</em> adalah penjumlahan dari barisan tak hingga.</li>
              <li><strong>Taylor Series Expansion:</strong> representasi suatu fungsi $f(x)$ sebagai <strong>deret tak hingga polinomial</strong> di sekitar satu titik pusat $x = a$:</li>
            </ul>
            <div class="formula-card">
              <div class="formula-card-title">Definisi Deret Taylor di sekitar x = a</div>
              $$f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)(x - a)^n}{n!} = f(a) + f'(a)(x-a) + \\frac{f''(a)}{2!}(x-a)^2 + \\frac{f'''(a)}{3!}(x-a)^3 + \\cdots$$
            </div>
            <p>di mana $f^{(n)}(a)$ adalah turunan ke-$n$ dari $f$ yang dievaluasi di $x=a$, dengan konvensi $f^{(0)}(a) = f(a)$ dan $0! = 1$.</p>
          `
        },
        {
          title: "Teorema Taylor (Taylor's Theorem) & Deret Maclaurin",
          content: `
            <p><strong>Taylor's Theorem:</strong> Jika fungsi $f$ dan $(n+1)$ turunan pertamanya kontinu pada interval yang memuat $a$ dan $x$, maka nilai $f(x)$ dapat ditulis persis sebagai polinomial derajat $n$ ditambah suku sisa (<em>remainder</em>) $R_n$:</p>
            <div class="formula-card">
              $$f(x) = f(a) + f'(a)(x-a) + \\frac{f''(a)}{2!}(x-a)^2 + \\cdots + \\frac{f^{(n)}(a)}{n!}(x-a)^n + R_n$$
              $$\\text{dengan } R_n = \\int_{a}^{x} \\frac{(x - t)^n}{n!} f^{(n+1)}(t) \\, dt$$
            </div>
            <p><strong>Deret Maclaurin (Maclaurin Series):</strong> adalah kasus khusus dari Deret Taylor ketika titik pusatnya dipilih di <strong>$a = 0$</strong>:</p>
            <div class="formula-card">
              <div class="formula-card-title">Polinomial / Deret Maclaurin (a = 0)</div>
              $$T_{f,n}(x) = f(0) + \\frac{f'(0)}{1!}x + \\frac{f''(0)}{2!}x^2 + \\frac{f'''(0)}{3!}x^3 + \\cdots + \\frac{f^{(n)}(0)}{n!}x^n$$
            </div>
          `
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Ekspansi Taylor f(x) = 5x² + 3x + 5 di a = 0 dan a = 1 (Slide 6)",
          scope: ["Taylor Expansion"],
          skill: "Super Easy",
          source: "Slide",
          problem: "Hitung ekspansi Deret Taylor untuk $f(x) = 5x^2 + 3x + 5$ di sekitar $a = 0$ dan $a = 1$, lalu verifikasi bahwa keduanya identik dengan $f(x)$.",
          solution: `
            <p><strong>Langkah 1 — Hitung turunan-turunannya:</strong></p>
            $$f(x) = 5x^2 + 3x + 5, \\qquad f'(x) = 10x + 3, \\qquad f''(x) = 10, \\qquad f^{(k)}(x) = 0 \\; (k \\ge 3)$$
            <p><strong>Langkah 2 — Di sekitar $a = 0$:</strong><br/>
            $f(0) = 5$, $f'(0) = 3$, $f''(0) = 10$.</p>
            $$f(x) = \\frac{5 x^0}{0!} + \\frac{3 x^1}{1!} + \\frac{10 x^2}{2!} + 0 + \\cdots = 5 + 3x + 5x^2$$
            <p><strong>Langkah 3 — Di sekitar $a = 1$:</strong><br/>
            $f(1) = 5(1)+3(1)+5 = 13$, $f'(1) = 10(1)+3 = 13$, $f''(1) = 10$.</p>
            $$\\begin{aligned}
            f(x) &= \\frac{13(x-1)^0}{0!} + \\frac{13(x-1)^1}{1!} + \\frac{10(x-1)^2}{2!} + 0 \\\\
            &= 13 + 13x - 13 + 5(x^2 - 2x + 1) = 5x^2 + 3x + 5
            \\end{aligned}$$
            <p>Terbukti identik!</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Ekspansi Taylor Polinomial Kubik di a = 2",
          skill: "Easy",
          source: "Tambahan",
          problem: "Carilah ekspansi Deret Taylor dari $f(x) = x^3 - 2x + 1$ di sekitar $a = 2$.",
          solution: `
            <p>$f(2)=5$, $f'(x)=3x^2-2 \\implies f'(2)=10$, $f''(x)=6x \\implies f''(2)=12$, $f'''(x)=6$.</p>
            $$f(x) = 5 + 10(x-2) + \\frac{12}{2!}(x-2)^2 + \\frac{6}{3!}(x-2)^3 = 5 + 10(x-2) + 6(x-2)^2 + (x-2)^3$$
          `
        }
      ]
    },
    {
      id: "4-2",
      code: "4.2",
      title: "Polinomial Taylor Fungsi Dasar & Metode Substitusi",
      conceptMap: [
        "Taylor Polynomial P⁽ᵏ⁾(a)=f⁽ᵏ⁾(a)",
        "Deret Baku: sin(x), cos(x), eˣ, (1+x)ᵖ",
        "Metode Substitusi",
        "Akurasi Dekat Pusat & Orde Tinggi"
      ],
      sections: [
        {
          title: "Definisi Polinomial Taylor & Penurunan untuk sin(x)",
          content: `
            <div class="quote-block">
              <strong>Taylor Polynomial of degree $n$</strong> untuk fungsi $f$ di titik $a$ adalah polinomial $P$ berderajat $n$ sehingga nilai dan seluruh turunannya hingga orde $n$ sama persis dengan $f$ di titik $x = a$:
              $$P^{(k)}(a) = f^{(k)}(a), \\qquad k = 0, 1, \\dots, n$$
            </div>
            <p><strong>Penurunan untuk $f(x) = \\sin(x)$ di $x = 0$:</strong></p>
            <ul class="step-list">
              <li>$f^{(0)}(x) = \\sin(x) \\implies f(0) = 0$</li>
              <li>$f^{(1)}(x) = \\cos(x) \\implies f'(0) = 1$</li>
              <li>$f^{(2)}(x) = -\\sin(x) \\implies f''(0) = 0$</li>
              <li>$f^{(3)}(x) = -\\cos(x) \\implies f'''(0) = -1$</li>
              <li>$f^{(4)}(x) = \\sin(x) \\implies f^{(4)}(0) = 0$ (pola berulang setiap 4 turunan!)</li>
            </ul>
            <p>Semua turunan orde genap bernilai $0$, sedangkan turunan orde ganjil bergantian $+1$ dan $-1$.</p>
          `
        },
        {
          title: "Ringkasan Deret Maclaurin Baku (Wajib Hafal)",
          content: `
            <div class="formula-card">
              <div class="formula-card-title">1. Fungsi Sinus</div>
              $$T_{\\sin, 2n+1}(x) = x - \\frac{1}{3!}x^3 + \\frac{1}{5!}x^5 - \\cdots + \\frac{(-1)^n}{(2n+1)!}x^{2n+1} = \\sum_{k=0}^{n} \\frac{(-1)^k}{(2k+1)!} x^{2k+1}$$
            </div>
            <div class="formula-card">
              <div class="formula-card-title">2. Fungsi Kosinus</div>
              $$T_{\\cos, 2n}(x) = 1 - \\frac{1}{2!}x^2 + \\frac{1}{4!}x^4 - \\cdots + \\frac{(-1)^n}{(2n)!}x^{2n} = \\sum_{k=0}^{n} \\frac{(-1)^k}{(2k)!} x^{2k}$$
            </div>
            <div class="formula-card">
              <div class="formula-card-title">3. Fungsi Eksponensial</div>
              $$T_{\\exp, n}(x) = 1 + x + \\frac{1}{2!}x^2 + \\frac{1}{3!}x^3 + \\cdots + \\frac{1}{n!}x^n = \\sum_{k=0}^{n} \\frac{1}{k!} x^k$$
            </div>
            <div class="formula-card">
              <div class="formula-card-title">4. Deret Binomial f(x) = (1 + x)ᵖ (Hanya berlaku untuk -1 < x < 1)</div>
              $$T_{f, n}(x) = 1 + px + \\frac{p(p-1)}{2!}x^2 + \\frac{p(p-1)(p-2)}{3!}x^3 + \\cdots + \\frac{p(p-1)\\cdots(p-(n-1))}{n!}x^n$$
            </div>
            <div class="callout callout-gray">
              <div class="callout-icon">📈</div>
              <div class="callout-body">
                <strong>Sifat Penting Hampiran Polinomial Taylor (Slide 11–13):</strong><br/>
                1. Semua polinomial Taylor menghampiri fungsi asli dengan <strong>sangat akurat di dekat titik pusat $x = a$</strong>.<br/>
                2. Semakin tinggi derajat polinomial (misalnya derajat 5 → 9 → 15), semakin jauh jangkauan akurasinya dari pusat.<br/>
                3. Secara komputasional, kita tidak mungkin menjumlahkan tak hingga suku; biasanya orde ke-7 sudah sangat dekat dengan kurva analitik pada rentang kecil!
              </div>
            </div>
          `,
          python: `import numpy as np, math

# Hampiran sin(x) dengan Taylor orde 2n+1
def taylor_sin(x, n_terms):
    return sum(((-1)**k / math.factorial(2*k + 1)) * x**(2*k + 1) for k in range(n_terms))

x = np.pi / 4
print("Eksak sin(pi/4):", np.sin(x))
for n in [1, 2, 3, 4]:
    print(f"n={n} suku -> {taylor_sin(x, n):.8f}")`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Menemukan Deret Taylor dengan Metode Substitusi: f(x) = e^(-x²) (Slide 10)",
          scope: ["Substitution Method", "Maclaurin Series"],
          skill: "Easy",
          source: "Slide",
          problem: "Carilah ekspansi Deret Taylor (di sekitar $x=0$) untuk $f(x) = e^{-x^2}$ menggunakan metode substitusi.",
          solution: `
            <p><strong>Langkah 1 — Mulai dari deret baku $e^z$:</strong></p>
            $$e^z = 1 + z + \\frac{1}{2!}z^2 + \\frac{1}{3!}z^3 + \\cdots = \\sum_{n=0}^{\\infty} \\frac{z^n}{n!}$$
            <p><strong>Langkah 2 — Substitusikan $z = -x^2$:</strong></p>
            $$\\begin{aligned}
            e^{-x^2} &= 1 + (-x^2) + \\frac{1}{2!}(-x^2)^2 + \\frac{1}{3!}(-x^2)^3 + \\cdots \\\\
            &= 1 - x^2 + \\frac{1}{2!}x^4 - \\frac{1}{3!}x^6 + \\cdots = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n}}{n!}
            \\end{aligned}$$
            <p>Jauh lebih cepat daripada menurunkan $e^{-x^2}$ berulang kali!</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Metode Substitusi untuk cos(2x)",
          skill: "Easy",
          source: "Tambahan",
          problem: "Gunakan deret baku $\\cos(z)$ untuk mendapatkan 4 suku pertama tak nol dari ekspansi Maclaurin $f(x) = \\cos(2x)$.",
          solution: `
            <p>Mulai dari $\\cos(z) = 1 - \\frac{z^2}{2!} + \\frac{z^4}{4!} - \\frac{z^6}{6!} + \\cdots$, lalu substitusikan $z = 2x$:</p>
            $$\\cos(2x) = 1 - \\frac{(2x)^2}{2} + \\frac{(2x)^4}{24} - \\frac{(2x)^6}{720} + \\cdots = 1 - 2x^2 + \\frac{2}{3}x^4 - \\frac{4}{45}x^6 + \\cdots$$
          `
        }
      ]
    },
    {
      id: "4-3",
      code: "4.3",
      title: "Truncation Error & Taylor Remainder Estimation Theorem",
      conceptMap: [
        "f(x) = fₙ(x) + Eₙ(x)",
        "Lagrange Remainder Eₙ(x)",
        "Cari Batas Atas M = max |f⁽ⁿ⁺¹⁾|",
        "Hitung |Eₙ(x)| ≤ M|x-a|ⁿ⁺¹/(n+1)!"
      ],
      sections: [
        {
          title: "Truncation Error & Taylor Remainder Estimation Theorem",
          content: `
            <p>Ketika kita memotong deret Taylor tak hingga hanya sampai suku ke-$n$, muncul <strong>Truncation Error</strong> $E_n(x)$ sehingga:</p>
            <div class="formula-card">
              $$f(x) = f_n(x) + E_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)(x-a)^k}{k!} + E_n(x)$$
            </div>
            <p><em>Contoh dari slide:</em> $e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots$. Jika kita hampiri $e^2$ hanya dengan 4 suku pertama: $e^2 \\approx 1 + 2 + \\frac{2^2}{2!} + \\frac{2^3}{3!} = 6.3333$ (padahal nilai eksak $e^2 \\approx 7.3891$).</p>
            <h3 class="sub-heading">Taylor Remainder Estimation Theorem</h3>
            <p>Jika $f(x)$ memiliki $n+1$ turunan pada interval $I$ yang memuat $a$, maka untuk setiap $x \\in I$ terdapat suatu titik $z$ di antara $x$ dan $a$ sehingga:</p>
            <div class="formula-card">
              <div class="formula-card-title">Bentuk Lagrange &amp; Batas Atas Error</div>
              $$E_n(x) = \\frac{f^{(n+1)}(z)(x-a)^{n+1}}{(n+1)!}$$
              $$\\text{Jika } |f^{(n+1)}(z)| \\le M \\text{ pada interval tersebut, maka: } \\quad |E_n(x)| \\le \\frac{M |x - a|^{n+1}}{(n+1)!}$$
            </div>
          `,
          python: `import numpy as np, math

# Verifikasi Contoh Slide 16: e^2 dengan n = 9
n = 9
approx_e2 = sum(2**k / math.factorial(k) for k in range(n + 1))
exact_e2 = np.exp(2)
actual_err = abs(approx_e2 - exact_e2)
bound_err = (3**2 * 2**10) / math.factorial(10)

print(f"Hampiran (n=9) : {approx_e2:.12f}")
print(f"Eksak exp(2)   : {exact_e2:.12f}")
print(f"Error aktual   : {actual_err:.12f}")
print(f"Batas atas err : {bound_err:.5f}")`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Estimasi Batas Error untuk e² dengan n = 9 (Slide 16)",
          scope: ["Truncation Error", "Remainder Bound"],
          skill: "Medium",
          source: "Slide",
          problem: "Estimasikan batas atas galat sisa (<em>remainder bound</em>) untuk hampiran Deret Taylor dari $e^2$ menggunakan $n = 9$ (pusat $a = 0$), lalu bandingkan dengan error aktualnya.",
          solution: `
            <p><strong>Langkah 1 — Identifikasi turunan ke-$(n+1)$:</strong><br/>
            Karena $f(x) = e^x$, maka $f^{(10)}(x) = e^x$. Pusat $a = 0$ dan titik evaluasi $x = 2$, sehingga $0 \\le z \\le 2$.</p>
            <p><strong>Langkah 2 — Tulis rumus $E_9(2)$:</strong></p>
            $$E_9(2) = \\frac{f^{(9+1)}(z) (2 - 0)^{9+1}}{(9+1)!} = \\frac{e^z \\cdot 2^{10}}{10!}$$
            <p><strong>Langkah 3 — Tentukan batas atas $M$ untuk $e^z$ pada $0 \\le z \\le 2$:</strong><br/>
            Karena $e^z$ fungsi naik dan $e < 3$, maka pada $0 \\le z \\le 2$ berlaku $e^z \\le e^2 < 3^2 = 9$. Jadi kita ambil $M = 3^2 = 9$:</p>
            $$|E_9(2)| \\le \\frac{3^2 \\cdot 2^{10}}{10!} = \\frac{9 \\times 1024}{3628800} = 0.00254$$
            <p><strong>Langkah 4 — Verifikasi dengan nilai aktual:</strong><br/>
            Hampiran Taylor $n=9$ memberi $7.3887125220$, sedangkan $e^2 = 7.3890560989$.<br/>
            Error aktual $= |7.3887125220 - 7.3890560989| = 0.00034358$, yang memang <strong>lebih kecil dari batas atas $0.00254$</strong> ✓.</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Batas Error untuk sin(0.5) dengan n = 3",
          skill: "Easy",
          source: "Tambahan",
          problem: "Estimasikan batas atas <em>truncation error</em> jika kita menghampiri $\\sin(0.5)$ menggunakan polinomial Maclaurin derajat $n = 3$: $f_3(x) = x - \\frac{x^3}{3!}$.",
          solution: `
            <p>Untuk $f(x) = \\sin(x)$, turunan ke-4 adalah $f^{(4)}(z) = \\sin(z)$, yang selalu memenuhi $|\\sin(z)| \\le 1$ (jadi $M = 1$).</p>
            $$|E_3(0.5)| \\le \\frac{1 \\cdot |0.5 - 0|^{4}}{4!} = \\frac{0.0625}{24} \\approx 0.002604$$
            <p>(Catatan: karena suku ke-4 pada deret sinus juga nol, batas yang lebih ketat lagi adalah pakai $n=4$: $\\frac{0.5^5}{5!} \\approx 0.0002604$).</p>
          `
        }
      ]
    }
  ]
});
