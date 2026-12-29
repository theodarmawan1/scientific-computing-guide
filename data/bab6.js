window.CHAPTERS.push({
  number: 6,
  title: "Numerical Differentiation",
  summary: "Hampiran turunan numerik dengan Finite Difference (Central, Forward, Backward orde O(h) dan O(h²) beserta seluruh tabel koefisien), Ekstrapolasi Richardson, dan turunan melalui Interpolasi Polinomial — lengkap dengan 3 contoh per subbab.",
  subbabs: [
    {
      id: "6-1",
      code: "6.1",
      title: "Finite Difference Approximations (Orde O(h) & O(h²))",
      conceptMap: [
        "Taylor Maju & Mundur",
        "Central Difference O(h²)",
        "Forward & Backward O(h)",
        "Second Forward & Backward O(h²)"
      ],
      sections: [
        {
          title: "Penurunan dari Deret Taylor & Ringkasan Rumus Utama",
          content: `
            <div class="formula-card">
              $$f(x+h) = f(x) + h f'(x) + \\frac{h^2}{2!}f''(x) + \\frac{h^3}{3!}f'''(x) + \\cdots$$
              $$f(x-h) = f(x) - h f'(x) + \\frac{h^2}{2!}f''(x) - \\frac{h^3}{3!}f'''(x) + \\cdots$$
            </div>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Metode</th><th>Turunan Pertama $f'(x)$</th><th>Turunan Kedua $f''(x)$</th><th>Orde</th></tr></thead>
                <tbody>
                  <tr><td><strong>Central</strong></td><td>$\\dfrac{f(x+h) - f(x-h)}{2h}$</td><td>$\\dfrac{f(x+h) - 2f(x) + f(x-h)}{h^2}$</td><td>$O(h^2)$</td></tr>
                  <tr><td><strong>Forward 1st</strong></td><td>$\\dfrac{f(x+h) - f(x)}{h}$</td><td>$\\dfrac{f(x+2h) - 2f(x+h) + f(x)}{h^2}$</td><td>$O(h)$</td></tr>
                  <tr><td><strong>Backward 1st</strong></td><td>$\\dfrac{f(x) - f(x-h)}{h}$</td><td>$\\dfrac{f(x) - 2f(x-h) + f(x-2h)}{h^2}$</td><td>$O(h)$</td></tr>
                  <tr><td><strong>Forward 2nd</strong></td><td>$\\dfrac{-3f(x) + 4f(x+h) - f(x+2h)}{2h}$</td><td>$\\dfrac{2f(x) - 5f(x+h) + 4f(x+2h) - f(x+3h)}{h^2}$</td><td>$O(h^2)$</td></tr>
                  <tr><td><strong>Backward 2nd</strong></td><td>$\\dfrac{3f(x) - 4f(x-h) + f(x-2h)}{2h}$</td><td>$\\dfrac{2f(x) - 5f(x-h) + 4f(x-2h) - f(x-3h)}{h^2}$</td><td>$O(h^2)$</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: "Tabel Koefisien Lengkap (Central, Forward & Backward O(h) dan O(h²))",
          content: `
            <p><strong>Central Difference $O(h^2)$:</strong></p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Ekspresi</th><th>$f(x-2h)$</th><th>$f(x-h)$</th><th>$f(x)$</th><th>$f(x+h)$</th><th>$f(x+2h)$</th></tr></thead>
                <tbody>
                  <tr><td>$2h f'(x)$</td><td></td><td>$-1$</td><td>$0$</td><td>$1$</td><td></td></tr>
                  <tr><td>$h^2 f''(x)$</td><td></td><td>$1$</td><td>$-2$</td><td>$1$</td><td></td></tr>
                  <tr><td>$2h^3 f'''(x)$</td><td>$-1$</td><td>$2$</td><td>$0$</td><td>$-2$</td><td>$1$</td></tr>
                  <tr><td>$h^4 f^{(4)}(x)$</td><td>$1$</td><td>$-4$</td><td>$6$</td><td>$-4$</td><td>$1$</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Second Forward Difference $O(h^2)$:</strong></p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Ekspresi</th><th>$f(x)$</th><th>$f(x+h)$</th><th>$f(x+2h)$</th><th>$f(x+3h)$</th><th>$f(x+4h)$</th><th>$f(x+5h)$</th></tr></thead>
                <tbody>
                  <tr><td>$2h f'(x)$</td><td>$-3$</td><td>$4$</td><td>$-1$</td><td></td><td></td><td></td></tr>
                  <tr><td>$h^2 f''(x)$</td><td>$2$</td><td>$-5$</td><td>$4$</td><td>$-1$</td><td></td><td></td></tr>
                  <tr><td>$2h^3 f'''(x)$</td><td>$-5$</td><td>$18$</td><td>$-24$</td><td>$14$</td><td>$-3$</td><td></td></tr>
                  <tr><td>$h^4 f^{(4)}(x)$</td><td>$3$</td><td>$-14$</td><td>$26$</td><td>$-24$</td><td>$11$</td><td>$-2$</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Second Backward Difference $O(h^2)$:</strong></p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Ekspresi</th><th>$f(x-5h)$</th><th>$f(x-4h)$</th><th>$f(x-3h)$</th><th>$f(x-2h)$</th><th>$f(x-h)$</th><th>$f(x)$</th></tr></thead>
                <tbody>
                  <tr><td>$2h f'(x)$</td><td></td><td></td><td></td><td>$1$</td><td>$-4$</td><td>$3$</td></tr>
                  <tr><td>$h^2 f''(x)$</td><td></td><td></td><td>$-1$</td><td>$4$</td><td>$-5$</td><td>$2$</td></tr>
                  <tr><td>$2h^3 f'''(x)$</td><td></td><td>$3$</td><td>$-14$</td><td>$24$</td><td>$-18$</td><td>$5$</td></tr>
                  <tr><td>$h^4 f^{(4)}(x)$</td><td>$-2$</td><td>$11$</td><td>$-24$</td><td>$26$</td><td>$-14$</td><td>$3$</td></tr>
                </tbody>
              </table>
            </div>
          `,
          python: `y = [0.0000, 0.0819, 0.1341, 0.1646, 0.1797]
h = 0.1
print("f'(0)   =", (-3*y[0] + 4*y[1] - y[2]) / (2*h))
print("f''(0)  =", (2*y[0] - 5*y[1] + 4*y[2] - y[3]) / h**2)
print("f'(0.2) =", (-y[1] + y[3]) / (2*h))
print("f''(0.2)=", (y[1] - 2*y[2] + y[3]) / h**2)`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Finite Difference O(h²) di x = 0 dan x = 0.2 (Slide 9–10)",
          scope: ["Forward Difference O(h²)", "Central Difference O(h²)"],
          skill: "Easy",
          source: "Slide",
          problem: "Dari data $x = [0, 0.1, 0.2, 0.3, 0.4]$, $f(x) = [0.0000, 0.0819, 0.1341, 0.1646, 0.1797]$, hitung $f'(0), f''(0), f'(0.2), f''(0.2)$ dengan orde $O(h^2)$.",
          solution: `
            <p><strong>Di $x = 0$ (ujung kiri $\\implies$ Forward Difference $O(h^2)$):</strong></p>
            $$f'(0) = \\frac{-3(0) + 4(0.0819) - 0.1341}{2(0.1)} = \\frac{0.3276 - 0.1341}{0.2} = \\mathbf{0.9675}$$
            $$f''(0) = \\frac{2(0) - 5(0.0819) + 4(0.1341) - 0.1646}{(0.1)^2} = \\frac{-0.4095 + 0.5364 - 0.1646}{0.01} = \\mathbf{-3.77}$$
            <p><strong>Di $x = 0.2$ (tengah $\\implies$ Central Difference $O(h^2)$):</strong></p>
            $$f'(0.2) = \\frac{-0.0819 + 0.1646}{0.2} = \\mathbf{0.4135}, \\qquad f''(0.2) = \\frac{0.0819 - 2(0.1341) + 0.1646}{0.01} = \\mathbf{-2.17}$$
          `
        },
        {
          no: "Contoh 2",
          title: "Second Backward Difference O(h²) di Ujung Kanan x = 0.4",
          scope: ["Backward Difference O(h²)"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Menggunakan data yang sama dengan Contoh 1, hitung $f'(0.4)$ dan $f''(0.4)$ dengan orde $O(h^2)$.",
          solution: `
            <p>Karena $x = 0.4$ berada di ujung paling kanan, kita baca tabel <strong>Second Backward Difference $O(h^2)$</strong> (koefisien $f': [1, -4, 3]$, $f'': [-1, 4, -5, 2]$):</p>
            $$f'(0.4) = \\frac{1\\cdot f(0.2) - 4\\cdot f(0.3) + 3\\cdot f(0.4)}{2(0.1)} = \\frac{0.1341 - 0.6584 + 0.5391}{0.2} = \\frac{0.0148}{0.2} = \\mathbf{0.0740}$$
            $$f''(0.4) = \\frac{-f(0.1) + 4f(0.2) - 5f(0.3) + 2f(0.4)}{0.01} = \\frac{-0.0819 + 0.5364 - 0.8230 + 0.3594}{0.01} = \\mathbf{-0.91}$$
          `
        },
        {
          no: "Contoh 3",
          title: "Perbandingan Akurasi Forward O(h), Backward O(h) & Central O(h²) pada eˣ",
          scope: ["Forward Difference O(h)", "Central Difference O(h²)"],
          skill: "Super Easy",
          source: "Tambahan",
          problem: "Hampiri turunan $f(x) = e^x$ di $x = 1$ (eksak $e^1 = 2.718282$) dengan $h = 0.1$ memakai Forward $O(h)$, Backward $O(h)$, dan Central $O(h^2)$.",
          solution: `
            <p>Nilai fungsi: $e^{0.9} = 2.459603$, $e^{1.0} = 2.718282$, $e^{1.1} = 3.004166$.</p>
            <ul class="step-list">
              <li><strong>Forward $O(h)$:</strong> $\\frac{3.004166 - 2.718282}{0.1} = 2.85884$ (error $= 0.1406$)</li>
              <li><strong>Backward $O(h)$:</strong> $\\frac{2.718282 - 2.459603}{0.1} = 2.58679$ (error $= 0.1315$)</li>
              <li><strong>Central $O(h^2)$:</strong> $\\frac{3.004166 - 2.459603}{0.2} = \\mathbf{2.72282}$ (error $= 0.0045$ — <strong>30× lebih akurat!</strong>)</li>
            </ul>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 16) — Finite Difference O(h²) di x = 2.36",
          skill: "Easy",
          source: "Slide",
          problem: "Dari $x = [2.36, 2.37, 2.38, 2.39]$, $f(x) = [0.85866, 0.86289, 0.86710, 0.87129]$, hitung $f'(2.36)$ dan $f''(2.36)$ orde $O(h^2)$.",
          solution: `
            <p><strong>Langkah 1 — Pilih rumus yang tepat:</strong><br/>
            Titik $x = 2.36$ berada di ujung paling kiri dengan $h = 0.01$, sehingga kita gunakan <strong>Second Forward Difference $O(h^2)$</strong>.</p>
            <p><strong>Langkah 2 — Hitung $f'(2.36)$:</strong></p>
            $$\\begin{aligned}
            f'(2.36) &= \\frac{-3f(2.36) + 4f(2.37) - f(2.38)}{2h} \\\\[4pt]
            &= \\frac{-3(0.85866) + 4(0.86289) - 0.86710}{2(0.01)} \\\\[4pt]
            &= \\frac{-2.57598 + 3.45156 - 0.86710}{0.02} = \\frac{0.00848}{0.02} = \\mathbf{0.4240}
            \\end{aligned}$$
            <p><strong>Langkah 3 — Hitung $f''(2.36)$:</strong></p>
            $$\\begin{aligned}
            f''(2.36) &= \\frac{2f(2.36) - 5f(2.37) + 4f(2.38) - f(2.39)}{h^2} \\\\[4pt]
            &= \\frac{2(0.85866) - 5(0.86289) + 4(0.86710) - 0.87129}{(0.01)^2} \\\\[4pt]
            &= \\frac{-0.00002}{0.0001} = \\mathbf{-0.20}
            \\end{aligned}$$
          `
        }
      ]
    },
    {
      id: "6-2",
      code: "6.2",
      title: "Richardson Extrapolation",
      conceptMap: [
        "Dua Hampiran g(h₁) & g(h₂)",
        "Eliminasi Error O(hᵖ)",
        "G = (2ᵖg(h/2) - g(h))/(2ᵖ-1)",
        "Orde Naik O(h²) → O(h⁴)"
      ],
      sections: [
        {
          title: "Rumus Richardson Extrapolation",
          content: `
            <div class="formula-card">
              $$G = \\frac{(h_1/h_2)^p g(h_2) - g(h_1)}{(h_1/h_2)^p - 1} \\xrightarrow{h_2 = h_1/2} G = \\frac{2^p g(h_1/2) - g(h_1)}{2^p - 1}$$
            </div>
            <p>Untuk $p=2$: $G = \\frac{4g(h/2) - g(h)}{3}$ (orde $O(h^4)$); untuk $p=4$: $G = \\frac{16g(h/2) - g(h)}{15}$ (orde $O(h^6)$).</p>
          `
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Richardson Extrapolation pada (e⁻ˣ)'' di x = 1 (Slide 12–13)",
          scope: ["Richardson Extrapolation"],
          skill: "Easy",
          source: "Slide",
          problem: "Dari Tabel 1 (presisi 6-digit), $g(0.64) = 0.380610$ dan $g(0.32) = 0.371035$ (central difference $O(h^2)$). Hitung $G$ orde $O(h^4)$.",
          solution: `
            $$G = \\frac{2^2 g(0.32) - g(0.64)}{2^2 - 1} = \\frac{4(0.371035) - 0.380610}{3} = \\frac{1.103530}{3} = \\mathbf{0.367843}$$
            <p>Mendekati eksak $e^{-1} = 0.367879$ hanya dengan 6-digit dan $h$ besar!</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Meningkatkan Akurasi f'(0) dari Example 1 (Example 2 Slide 14–15)",
          scope: ["Richardson Extrapolation"],
          skill: "Medium",
          source: "Slide",
          problem: "Hitung $f'(0)$ seakurat mungkin dari data Example 1 dengan Richardson Extrapolation ($h_1 = 0.2, h_2 = 0.1$).",
          solution: `
            <p><strong>Langkah 1:</strong> $g(0.2) = \\frac{-3(0)+4(0.1341)-0.1797}{0.4} = 0.8918$, dan $g(0.1) = \\frac{-3(0)+4(0.0819)-0.1341}{0.2} = 0.9675$.</p>
            <p><strong>Langkah 2:</strong> $f'(0) \\approx \\frac{4(0.9675) - 0.8918}{3} = \\mathbf{0.9927}$ (orde $O(h^4)$).</p>
          `
        },
        {
          no: "Contoh 3",
          title: "Richardson 2 Tingkat (O(h²) → O(h⁴) → O(h⁶)) untuk (sin x)' di x = 1",
          scope: ["Richardson Extrapolation"],
          skill: "Medium",
          source: "Tambahan",
          problem: "Central difference $O(h^2)$ untuk $(\\sin x)'$ di $x=1$ memberi $g(0.4) = 0.525996$, $g(0.2) = 0.536704$, $g(0.1) = 0.539402$. Hitung ekstrapolasi hingga orde $O(h^6)$.",
          solution: `
            <p><strong>Tingkat 1 ($p = 2$, orde $O(h^4)$):</strong></p>
            $$G_1(0.2) = \\frac{4(0.536704) - 0.525996}{3} = 0.540273, \\qquad G_1(0.1) = \\frac{4(0.539402) - 0.536704}{3} = 0.540301$$
            <p><strong>Tingkat 2 ($p = 4$, orde $O(h^6)$):</strong></p>
            $$G_2 = \\frac{16(0.540301) - 0.540273}{15} = \\mathbf{0.540303} \\quad (\\text{eksak } \\cos(1) = 0.540302!)$$
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Richardson untuk Central Difference eˣ di x = 0",
          skill: "Easy",
          source: "Tambahan",
          problem: "Central difference $O(h^2)$ untuk $(e^x)'$ di $x=0$ memberi $g(0.2) = 1.006680$ dan $g(0.1) = 1.001668$. Hitung hasil Richardson Extrapolation dan bandingkan dengan eksak $e^0 = 1$.",
          solution: `
            <p><strong>Langkah 1 — Identifikasi parameter:</strong><br/>
            Central difference memiliki orde $p = 2$, dengan $h_1 = 0.2$ dan $h_2 = 0.1 = h_1 / 2$.</p>
            <p><strong>Langkah 2 — Substitusi ke rumus Richardson Extrapolation:</strong></p>
            $$\\begin{aligned}
            G &= \\frac{2^2 g(0.1) - g(0.2)}{2^2 - 1} \\\\[4pt]
            &= \\frac{4(1.001668) - 1.006680}{3} \\\\[4pt]
            &= \\frac{4.006672 - 1.006680}{3} = \\frac{2.999992}{3} = \\mathbf{0.999997}
            \\end{aligned}$$
            <p>Error terhadap nilai eksak $e^0 = 1$ hanya $0.000003$ ($3 \\times 10^{-6}$)!</p>
          `
        }
      ]
    },
    {
      id: "6-3",
      code: "6.3",
      title: "Derivatives by Polynomial Interpolation",
      conceptMap: [
        "Data Jarak Tidak Seragam",
        "Pilih 3 Titik Terdekat",
        "Normal Equations → a₀, a₁, a₂",
        "Evaluasi P₂'(x) & P₂''(x)"
      ],
      sections: [
        {
          title: "Turunan Data Tak Seragam dengan Polinomial Interpolan",
          content: `
            <p>Untuk data dengan jarak $x$ tidak seragam, cocokkan polinomial $P_2(x) = a_0 + a_1 x + a_2 x^2$ pada 3 titik terdekat lalu turunkan secara analitik: $P'_2(x) = a_1 + 2a_2 x$ dan $P''_2(x) = 2a_2$.</p>
          `,
          python: `import numpy as np
a2, a1, a0 = np.polyfit([1.9, 2.1, 2.4], [1.3961, 1.5432, 1.7349], 2)
print(f"f'(2) = {a1 + 2*a2*2:.4f}, f''(2) = {2*a2:.4f}")`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Turunan Data Tidak Seragam di x = 2 (Example 3 Slide 19–20)",
          scope: ["Polynomial Interpolant", "Normal Equations"],
          skill: "Medium",
          source: "Slide",
          problem: "Dari $x = [1.5, 1.9, 2.1, 2.4, 2.6, 3.1]$, $f(x) = [1.0628, 1.3961, 1.5432, 1.7349, 1.8423, 2.0397]$, hitung $f'(2)$ dan $f''(2)$ memakai 3 titik terdekat.",
          solution: `
            <p><strong>Langkah 1 — Pilih 3 titik terdekat ($1.9, 2.1, 2.4$) &amp; hitung komponen Normal Equations:</strong></p>
            $$\\begin{aligned}
            \\sum x &= 6.4, & \\sum x^2 &= 13.78, & \\sum x^3 &= 29.944, & \\sum x^4 &= 65.6578 \\\\
            \\sum y &= 4.6742, & \\sum xy &= 10.0571, & \\sum x^2 y &= 21.8385
            \\end{aligned}$$
            $$\\begin{bmatrix} 3 & 6.4 & 13.78 \\\\ 6.4 & 13.78 & 29.944 \\\\ 13.78 & 29.944 & 65.6578 \\end{bmatrix} \\begin{bmatrix} a_0 \\\\ a_1 \\\\ a_2 \\end{bmatrix} = \\begin{bmatrix} 4.6742 \\\\ 10.0571 \\\\ 21.8385 \\end{bmatrix}$$
            <p><strong>Langkah 2 — Solusi sistem linear:</strong> $[a_0, a_1, a_2]^T = [-0.7714,\\; 1.5075,\\; -0.1930]^T$.</p>
            <p><strong>Langkah 3 — Turunkan &amp; evaluasi di $x = 2$:</strong></p>
            $$\\begin{aligned}
            f'(2) &\\approx 1.5075 + 2(-0.1930)(2) = \\mathbf{0.7355} \\\\
            f''(2) &\\approx 2(-0.1930) = \\mathbf{-0.3860}
            \\end{aligned}$$
          `
        },
        {
          no: "Contoh 2",
          title: "Turunan Langsung 3 Titik Tak Seragam via Sistem 3×3 Sederhana",
          scope: ["Polynomial Interpolant"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Dari titik $(0, 2), (1, 5), (3, 23)$, hitung $f'(2)$ dan $f''(2)$ dengan polinomial kuadratik $P_2(x) = a_0 + a_1 x + a_2 x^2$.",
          solution: `
            <p><strong>Langkah 1 — Substitusi 3 titik:</strong></p>
            $$\\begin{aligned}
            x = 0: &\\quad a_0 = 2 \\\\
            x = 1: &\\quad 2 + a_1 + a_2 = 5 \\implies a_1 + a_2 = 3 \\\\
            x = 3: &\\quad 2 + 3a_1 + 9a_2 = 23 \\implies a_1 + 3a_2 = 7
            \\end{aligned}$$
            <p><strong>Langkah 2 — Eliminasi:</strong></p>
            $$\\begin{aligned}
            (a_1 + 3a_2) - (a_1 + a_2) &= 7 - 3 \\implies 2a_2 = 4 \\implies a_2 = 2 \\\\
            a_1 &= 3 - 2 = 1
            \\end{aligned}$$
            <p><strong>Langkah 3 — Evaluasi turunan:</strong></p>
            $$\\begin{aligned}
            P'_2(x) &= 1 + 4x \\implies f'(2) \\approx \\mathbf{9} \\\\
            P''_2(x) &= \\mathbf{4}
            \\end{aligned}$$
          `
        },
        {
          no: "Contoh 3",
          title: "Bukti Kesamaan Polinomial Interpolan dengan Central Difference (Data Seragam)",
          scope: ["Polynomial Interpolant", "Central Difference"],
          skill: "Medium",
          source: "Tambahan",
          problem: "Diberikan 3 titik berjarak sama $(-1, 1), (0, 0), (1, 1)$ ($h=1$). Bandingkan $f'(0)$ dan $f''(0)$ dari polinomial interpolan vs Central Difference $O(h^2)$.",
          solution: `
            <p><strong>Polinomial interpolan:</strong> jelas melewati $P_2(x) = x^2 \\implies P'_2(0) = \\mathbf{0}$, $P''_2(0) = \\mathbf{2}$.</p>
            <p><strong>Central Difference:</strong> $f'(0) = \\frac{1 - 1}{2(1)} = \\mathbf{0}$, $f''(0) = \\frac{1 - 2(0) + 1}{1^2} = \\mathbf{2}$. Keduanya <strong>identik persis!</strong></p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Turunan 3 Titik Tak Seragam",
          skill: "Easy",
          source: "Tambahan",
          problem: "Dari $(0, 1), (1, 3), (3, 13)$, cari $f'(1.5)$ dan $f''(1.5)$.",
          solution: `
            <p><strong>Langkah 1 — Substitusi ketiga titik ke $P_2(x) = a_0 + a_1 x + a_2 x^2$:</strong></p>
            $$\\begin{aligned}
            x = 0: &\\quad a_0 = 1 \\\\
            x = 1: &\\quad 1 + a_1 + a_2 = 3 \\implies a_1 + a_2 = 2 \\\\
            x = 3: &\\quad 1 + 3a_1 + 9a_2 = 13 \\implies a_1 + 3a_2 = 4
            \\end{aligned}$$
            <p><strong>Langkah 2 — Eliminasi untuk mencari $a_1, a_2$:</strong></p>
            $$\\begin{aligned}
            (a_1 + 3a_2) - (a_1 + a_2) &= 4 - 2 \\implies 2a_2 = 2 \\implies a_2 = 1 \\\\
            a_1 &= 2 - 1 = 1
            \\end{aligned}$$
            <p>Sehingga $P_2(x) = 1 + x + x^2$.</p>
            <p><strong>Langkah 3 — Evaluasi turunan di $x = 1.5$:</strong></p>
            $$\\begin{aligned}
            f'(1.5) &\\approx P'_2(1.5) = 1 + 2(1.5) = \\mathbf{4} \\\\
            f''(1.5) &\\approx P''_2(1.5) = \\mathbf{2}
            \\end{aligned}$$
          `
        }
      ]
    }
  ]
});
