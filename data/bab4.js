window.CHAPTERS.push({
  number: 4,
  title: "Review on Taylor Series",
  summary: "Ekspansi deret Taylor & Maclaurin, Teorema Taylor, polinomial Taylor baku (sin, cos, exp, binomial), metode substitusi, hampiran komputasional, serta estimasi batas truncation error — lengkap dengan penurunan tiap turunan dan 3 contoh per subbab.",
  subbabs: [
    {
      id: "4-1",
      code: "4.1",
      title: "Deret Taylor, Teorema Taylor & Deret Maclaurin",
      conceptMap: [
        "Sequence & Series",
        "Taylor Series di x = a",
        "Taylor's Theorem + Rₙ",
        "Maclaurin Series (a = 0)"
      ],
      sections: [
        {
          title: "Definisi Deret Taylor, Teorema Taylor & Deret Maclaurin",
          content: `
            <div class="formula-card">
              <div class="formula-card-title">Deret Taylor (pusat a) &amp; Deret Maclaurin (pusat a = 0)</div>
              $$f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)(x - a)^n}{n!} = f(a) + f'(a)(x-a) + \\frac{f''(a)}{2!}(x-a)^2 + \\cdots + \\frac{f^{(n)}(a)}{n!}(x-a)^n + R_n$$
              $$R_n = \\int_{a}^{x} \\frac{(x - t)^n}{n!} f^{(n+1)}(t) \\, dt$$
            </div>
            <p>Jika titik pusat dipilih di $a = 0$, deret ini disebut <strong>Maclaurin Series</strong>: $T_{f,n}(x) = f(0) + \\frac{f'(0)}{1!}x + \\frac{f''(0)}{2!}x^2 + \\cdots + \\frac{f^{(n)}(0)}{n!}x^n$.</p>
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
          problem: "Hitung ekspansi Taylor untuk $f(x) = 5x^2 + 3x + 5$ di sekitar $a = 0$ dan $a = 1$, lalu verifikasi keduanya identik.",
          solution: `
            <p><strong>Langkah 1 — Hitung semua turunan:</strong></p>
            $$\\begin{aligned}
            f(x) &= 5x^2 + 3x + 5 \\\\
            f'(x) &= 10x + 3 \\\\
            f''(x) &= 10 \\\\
            f^{(k)}(x) &= 0 \\quad (\\text{untuk } k \\ge 3)
            \\end{aligned}$$
            <p><strong>Langkah 2 — Di sekitar $a = 0$:</strong></p>
            $$f(0) = 5, \\qquad f'(0) = 3, \\qquad f''(0) = 10$$
            $$f(x) = \\frac{5}{0!} + \\frac{3}{1!}x + \\frac{10}{2!}x^2 = 5 + 3x + 5x^2$$
            <p><strong>Langkah 3 — Di sekitar $a = 1$:</strong></p>
            $$\\begin{aligned}
            f(1) &= 5 + 3 + 5 = 13 \\\\
            f'(1) &= 10 + 3 = 13 \\\\
            f''(1) &= 10
            \\end{aligned}$$
            $$f(x) = 13 + 13(x-1) + \\frac{10}{2}(x-1)^2 = 13 + 13x - 13 + 5(x^2 - 2x + 1) = 5x^2 + 3x + 5 \\quad (\\text{Identik!})$$
          `
        },
        {
          no: "Contoh 2",
          title: "Ekspansi Taylor f(x) = ln(x) di sekitar a = 1 (Orde 4)",
          scope: ["Taylor Expansion"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Tentukan polinomial Taylor orde 4 untuk $f(x) = \\ln(x)$ di sekitar $a = 1$, lalu hampiri $\\ln(1.2)$.",
          solution: `
            <p><strong>Langkah 1 — Turunan demi turunan &amp; evaluasi di $a = 1$:</strong></p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Orde $k$</th><th>$f^{(k)}(x)$</th><th>$f^{(k)}(1)$</th><th>Koefisien $f^{(k)}(1)/k!$</th></tr></thead>
                <tbody>
                  <tr><td>0</td><td>$\\ln(x)$</td><td>$0$</td><td>$0$</td></tr>
                  <tr><td>1</td><td>$x^{-1}$</td><td>$1$</td><td>$1/1 = 1$</td></tr>
                  <tr><td>2</td><td>$-x^{-2}$</td><td>$-1$</td><td>$-1/2$</td></tr>
                  <tr><td>3</td><td>$2x^{-3}$</td><td>$2$</td><td>$2/6 = 1/3$</td></tr>
                  <tr><td>4</td><td>$-6x^{-4}$</td><td>$-6$</td><td>$-6/24 = -1/4$</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Langkah 2 — Susun polinomial &amp; evaluasi di $x = 1.2$ ($x - 1 = 0.2$):</strong></p>
            $$T_4(x) = (x-1) - \\frac{(x-1)^2}{2} + \\frac{(x-1)^3}{3} - \\frac{(x-1)^4}{4}$$
            $$T_4(1.2) = 0.2 - \\frac{0.04}{2} + \\frac{0.008}{3} - \\frac{0.0016}{4} = 0.2 - 0.02 + 0.002667 - 0.0004 = \\mathbf{0.182267}$$
            <p>(Nilai eksak $\\ln(1.2) = 0.182322$, sangat dekat!).</p>
          `
        },
        {
          no: "Contoh 3",
          title: "Ekspansi Taylor f(x) = eˣ di sekitar a = 1",
          scope: ["Taylor Expansion"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Tuliskan 4 suku pertama ekspansi Taylor untuk $f(x) = e^x$ di sekitar $a = 1$.",
          solution: `
            <p>Karena semua turunan $e^x$ tetap $e^x$, maka $f^{(k)}(1) = e^1 = e$ untuk semua $k \\ge 0$:</p>
            $$e^x = e + e(x-1) + \\frac{e}{2!}(x-1)^2 + \\frac{e}{3!}(x-1)^3 + \\cdots = e\\left[1 + (x-1) + \\frac{(x-1)^2}{2} + \\frac{(x-1)^3}{6} + \\cdots\\right]$$
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Ekspansi Taylor Polinomial Kubik di a = 2",
          skill: "Easy",
          source: "Tambahan",
          problem: "Carilah ekspansi Taylor dari $f(x) = x^3 - 2x + 1$ di sekitar $a = 2$.",
          solution: `
            <p><strong>Langkah 1 — Hitung turunan dan evaluasi di $a = 2$:</strong></p>
            $$\\begin{aligned}
            f(x) &= x^3 - 2x + 1 &\\implies f(2) &= 8 - 4 + 1 = 5 \\\\
            f'(x) &= 3x^2 - 2 &\\implies f'(2) &= 12 - 2 = 10 \\\\
            f''(x) &= 6x &\\implies f''(2) &= 12 \\\\
            f'''(x) &= 6 &\\implies f'''(2) &= 6
            \\end{aligned}$$
            <p><strong>Langkah 2 — Susun ekspansi Taylor di sekitar $a = 2$:</strong></p>
            $$\\begin{aligned}
            f(x) &= 5 + 10(x - 2) + \\frac{12}{2!}(x - 2)^2 + \\frac{6}{3!}(x - 2)^3 \\\\
            &= \\mathbf{5 + 10(x - 2) + 6(x - 2)^2 + (x - 2)^3}
            \\end{aligned}$$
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
        "Deret Baku sin, cos, exp, (1+x)ᵖ",
        "Metode Substitusi",
        "Hampiran Komputasional"
      ],
      sections: [
        {
          title: "Ringkasan Deret Maclaurin Baku (Wajib Hafal)",
          content: `
            <div class="formula-card">
              $$\\sin(x) = \\sum_{k=0}^{\\infty} \\frac{(-1)^k}{(2k+1)!}x^{2k+1} = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots$$
              $$\\cos(x) = \\sum_{k=0}^{\\infty} \\frac{(-1)^k}{(2k)!}x^{2k} = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\cdots$$
              $$e^x = \\sum_{k=0}^{\\infty} \\frac{x^k}{k!} = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots$$
              $$(1+x)^p = 1 + px + \\frac{p(p-1)}{2!}x^2 + \\frac{p(p-1)(p-2)}{3!}x^3 + \\cdots \\quad (-1 < x < 1)$$
            </div>
          `,
          python: `import numpy as np, math
def taylor_sin(x, n_terms):
    return sum(((-1)**k / math.factorial(2*k+1)) * x**(2*k+1) for k in range(n_terms))
print("sin(pi/4) eksak:", np.sin(np.pi/4), "| 4 suku:", taylor_sin(np.pi/4, 4))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Metode Substitusi untuk f(x) = e^(-x²) (Slide 10)",
          scope: ["Substitution Method"],
          skill: "Easy",
          source: "Slide",
          problem: "Carilah deret Maclaurin untuk $f(x) = e^{-x^2}$ menggunakan metode substitusi.",
          solution: `
            <p><strong>Langkah 1:</strong> Tulis deret baku $e^z = 1 + z + \\frac{z^2}{2!} + \\frac{z^3}{3!} + \\cdots = \\sum_{n=0}^{\\infty}\\frac{z^n}{n!}$.</p>
            <p><strong>Langkah 2:</strong> Substitusikan $z = -x^2$:</p>
            $$e^{-x^2} = 1 + (-x^2) + \\frac{(-x^2)^2}{2!} + \\frac{(-x^2)^3}{3!} + \\cdots = 1 - x^2 + \\frac{x^4}{2!} - \\frac{x^6}{3!} + \\cdots = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n}}{n!}$$
          `
        },
        {
          no: "Contoh 2",
          title: "Ekspansi Binomial (1 + x)^(-1) untuk 1/(1 + x²)",
          scope: ["Binomial Series", "Substitution Method"],
          skill: "Medium",
          source: "Tambahan",
          problem: "Gunakan deret binomial $(1+u)^p$ ($|u|<1$) untuk mencari 4 suku pertama Maclaurin dari $f(x) = \\frac{1}{1 + x^2}$.",
          solution: `
            <p><strong>Langkah 1:</strong> Tulis $\\frac{1}{1+u} = (1+u)^{-1}$ ($p = -1$):<br/>
            $(1+u)^{-1} = 1 + (-1)u + \\frac{(-1)(-2)}{2!}u^2 + \\frac{(-1)(-2)(-3)}{3!}u^3 + \\cdots = 1 - u + u^2 - u^3 + \\cdots$.</p>
            <p><strong>Langkah 2:</strong> Substitusi $u = x^2$ (berlaku untuk $|x| < 1$):</p>
            $$\\frac{1}{1 + x^2} = 1 - x^2 + x^4 - x^6 + \\cdots$$
          `
        },
        {
          no: "Contoh 3",
          title: "Menghampiri cos(0.3) dengan Orde 2 vs Orde 4",
          scope: ["Maclaurin Series", "Computational Approximation"],
          skill: "Super Easy",
          source: "Tambahan",
          problem: "Hampiri $\\cos(0.3)$ dengan polinomial Maclaurin orde 2 dan orde 4, lalu bandingkan dengan nilai eksak $0.95533649$.",
          solution: `
            <p><strong>Orde 2:</strong> $T_2(0.3) = 1 - \\frac{(0.3)^2}{2!} = 1 - 0.045 = \\mathbf{0.95500000}$ (error $= 3.36 \\times 10^{-4}$).</p>
            <p><strong>Orde 4:</strong> $T_4(0.3) = 0.955 + \\frac{(0.3)^4}{4!} = 0.955 + \\frac{0.0081}{24} = 0.955 + 0.0003375 = \\mathbf{0.95533750}$ (error $= 1.01 \\times 10^{-6}$ — 300× lebih akurat!).</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Metode Substitusi untuk cos(2x)",
          skill: "Easy",
          source: "Tambahan",
          problem: "Tentukan 4 suku pertama tak nol dari deret Maclaurin $f(x) = \\cos(2x)$.",
          solution: `
            <p><strong>Langkah 1 — Mulai dari deret baku $\\cos(z)$:</strong></p>
            $$\\cos(z) = 1 - \\frac{z^2}{2!} + \\frac{z^4}{4!} - \\frac{z^6}{6!} + \\cdots$$
            <p><strong>Langkah 2 — Substitusikan $z = 2x$ dan sederhanakan:</strong></p>
            $$\\begin{aligned}
            \\cos(2x) &= 1 - \\frac{(2x)^2}{2} + \\frac{(2x)^4}{24} - \\frac{(2x)^6}{720} + \\cdots \\\\[4pt]
            &= 1 - \\frac{4x^2}{2} + \\frac{16x^4}{24} - \\frac{64x^6}{720} + \\cdots \\\\[4pt]
            &= \\mathbf{1 - 2x^2 + \\frac{2}{3}x^4 - \\frac{4}{45}x^6 + \\cdots}
            \\end{aligned}$$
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
        "Lagrange Remainder",
        "Batas Atas M = max |f⁽ⁿ⁺¹⁾|",
        "|Eₙ(x)| ≤ M|x-a|ⁿ⁺¹/(n+1)!"
      ],
      sections: [
        {
          title: "Taylor Remainder Estimation Theorem",
          content: `
            <div class="formula-card">
              $$E_n(x) = \\frac{f^{(n+1)}(z)(x-a)^{n+1}}{(n+1)!} \\implies |E_n(x)| \\le \\frac{M |x - a|^{n+1}}{(n+1)!}$$
            </div>
            <p>dengan $M = \\max |f^{(n+1)}(z)|$ pada interval antara $a$ dan $x$.</p>
          `,
          python: `import numpy as np, math
n = 9
approx = sum(2**k / math.factorial(k) for k in range(n+1))
print("Aktual err:", abs(approx - np.exp(2)), "| Bound:", (3**2 * 2**10)/math.factorial(10))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Estimasi Batas Error untuk e² dengan n = 9 (Slide 16)",
          scope: ["Truncation Error", "Remainder Bound"],
          skill: "Medium",
          source: "Slide",
          problem: "Estimasikan batas atas error Taylor untuk $e^2$ dengan $n = 9$ ($a = 0$).",
          solution: `
            <p><strong>Langkah 1:</strong> $f^{(10)}(z) = e^z$ dengan $0 \\le z \\le 2$.<br/>
            <strong>Langkah 2:</strong> Karena $e < 3$, maka $e^z \\le e^2 < 3^2 = 9$ (ambil $M = 9$).<br/>
            <strong>Langkah 3:</strong> Substitusi ke teorema batas sisa:</p>
            $$|E_9(2)| \\le \\frac{3^2 \\cdot 2^{10}}{10!} = \\frac{9 \\times 1024}{3628800} = \\mathbf{0.00254}$$
            <p>Error aktual Python $= 0.0003436 < 0.00254$ ✓.</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Menentukan Orde n Minimum agar Error sin(0.5) < 10⁻⁵",
          scope: ["Remainder Bound"],
          skill: "Medium",
          source: "Tambahan",
          problem: "Berapa derajat polinomial Maclaurin $n$ minimum agar hampiran $\\sin(0.5)$ memiliki error $|E_n(0.5)| < 10^{-5}$?",
          solution: `
            <p>Karena $|f^{(n+1)}(z)|$ selalu $\\le 1$ ($M = 1$), kita cari $n$ terkecil sehingga $\\frac{0.5^{n+1}}{(n+1)!} < 10^{-5}$:</p>
            <ul class="step-list">
              <li>$n = 3$: $\\frac{0.5^4}{4!} = \\frac{0.0625}{24} = 2.60 \\times 10^{-3}$ (belum)</li>
              <li>$n = 4$: $\\frac{0.5^5}{5!} = \\frac{0.03125}{120} = 2.60 \\times 10^{-4}$ (belum)</li>
              <li>$n = 5$: $\\frac{0.5^6}{6!} = \\frac{0.015625}{720} = 2.17 \\times 10^{-5}$ (belum)</li>
              <li>$n = 6$: $\\frac{0.5^7}{7!} = \\frac{0.0078125}{5040} = \\mathbf{1.55 \\times 10^{-6} < 10^{-5}}$ ✓</li>
            </ul>
            <p>Jadi cukup menggunakan sampai suku $x^5$ (karena suku $x^6$ bernilai $0$, polinomial derajat 5 sudah memberi batas $n=6$!).</p>
          `
        },
        {
          no: "Contoh 3",
          title: "Batas Error untuk e^(0.5) dengan 4 Suku Pertama (n = 3)",
          scope: ["Truncation Error", "Remainder Bound"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Hitung hampiran $e^{0.5}$ dengan $n = 3$ dan batas atas error-nya (gunakan $e < 3$).",
          solution: `
            <p><strong>Hampiran:</strong> $f_3(0.5) = 1 + 0.5 + \\frac{0.25}{2} + \\frac{0.125}{6} = 1.645833$.</p>
            <p><strong>Batas error:</strong> pada $0 \\le z \\le 0.5$, $e^z \\le e^{0.5} < \\sqrt{3} < 2$ (ambil $M = 2$):</p>
            $$|E_3(0.5)| \\le \\frac{2 \\cdot (0.5)^4}{4!} = \\frac{0.125}{24} = \\mathbf{0.00521}$$
            <p>(Error aktual $|1.648721 - 1.645833| = 0.002888 < 0.00521$ ✓).</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Batas Error untuk sin(0.5) dengan n = 3",
          skill: "Easy",
          source: "Tambahan",
          problem: "Estimasikan batas atas error jika menghampiri $\\sin(0.5)$ dengan $f_3(x) = x - \\frac{x^3}{3!}$.",
          solution: `
            <p><strong>Langkah 1 — Tentukan $M$:</strong><br/>
            Turunan ke-4 dari $\\sin(x)$ adalah $\\sin(z)$, sehingga $|f^{(4)}(z)| = |\\sin(z)| \\le 1 \\implies M = 1$.</p>
            <p><strong>Langkah 2 — Hitung batas atas error untuk $n = 3$:</strong></p>
            $$|E_3(0.5)| \\le \\frac{1 \\cdot |0.5 - 0|^4}{4!} = \\frac{0.0625}{24} = \\mathbf{0.002604}$$
            <p><em>Catatan:</em> Karena koefisien $x^4$ pada deret sinus bernilai $0$, polinomial ini juga setara dengan $n = 4$, memberi batas lebih ketat:</p>
            $$|E_4(0.5)| \\le \\frac{1 \\cdot (0.5)^5}{5!} = \\frac{0.03125}{120} = \\mathbf{0.0002604}$$
          `
        }
      ]
    }
  ]
});
