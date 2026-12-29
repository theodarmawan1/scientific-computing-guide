window.CHAPTERS.push({
  number: 7,
  title: "Numerical Integration",
  summary: "Integrasi numerik Newton-Cotes (Trapezoidal, Simpson 1/3, Simpson 3/8), Integrasi Romberg (dengan perhitungan eksplisit tiap sel tabel), serta Kuadratur Gauss (Gauss-Legendre + transformasi interval, Chebyshev, Laguerre, Hermite).",
  subbabs: [
    {
      id: "7-1",
      code: "7.1",
      title: "Newton-Cotes Formulas (Trapezoidal, Simpson 1/3 & 3/8)",
      conceptMap: [
        "Newton-Cotes I = Σ Aᵢ f(xᵢ)",
        "Trapezoidal & Composite",
        "Simpson's 1/3 (n genap)",
        "Simpson's 3/8 (n ganjil)"
      ],
      sections: [
        {
          title: "Ringkasan Rumus Newton-Cotes",
          content: `
            <div class="formula-card">
              <div class="formula-card-title">Composite Trapezoidal, Simpson 1/3 &amp; Simpson 3/8</div>
              $$\\text{Trapezoidal: } I = \\left[f(x_0) + 2\\sum_{i=1}^{n-1} f(x_i) + f(x_n)\\right]\\frac{h}{2}, \\qquad E = -\\frac{(b-a)h^2}{12}f''(\\xi)$$
              $$\\text{Simpson 1/3 ($n$ genap): } I = \\left[f(x_0) + 4f(x_1) + 2f(x_2) + \\cdots + 4f(x_{n-1}) + f(x_n)\\right]\\frac{h}{3}$$
              $$\\text{Simpson 3/8 (3 panel): } I = \\left[f(x_0) + 3f(x_1) + 3f(x_2) + f(x_3)\\right]\\frac{3h}{8}$$
            </div>
          `,
          python: `import numpy as np
def comp_trap(f, a, b, n):
    x = np.linspace(a, b, n+1); y = f(x); h = (b-a)/n
    return (y[0] + 2*np.sum(y[1:-1]) + y[-1]) * h / 2
def comp_simp13(f, a, b, n):
    x = np.linspace(a, b, n+1); y = f(x); h = (b-a)/n
    return (y[0] + 4*np.sum(y[1:-1:2]) + 2*np.sum(y[2:-2:2]) + y[-1]) * h / 3`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Composite & Recursive Trapezoidal pada ∫₀^π sin(x) dx (Example 1 Slide 6–7)",
          scope: ["Composite Trapezoidal", "Error Bounds"],
          skill: "Medium",
          source: "Slide",
          problem: "Evaluasi batas $\\int_0^\\pi \\sin(x)\\,dx$ dengan Composite Trapezoidal menggunakan (1) 8 panel dan (2) 16 panel.",
          solution: `
            <p><strong>Bagian (1) — 8 panel ($h = \\pi/8$):</strong><br/>
            $I_8 = \\left[\\sin 0 + 2\\sum_{i=1}^{7}\\sin\\frac{i\\pi}{8} + \\sin\\pi\\right]\\frac{\\pi}{16} = 1.97423$.<br/>
            Error: $E = -\\frac{\\pi(\\pi/8)^2}{12}(-\\sin\\xi) = \\frac{\\pi^3}{768}\\sin\\xi \\implies E_{\\min}=0,\\; E_{\\max} = 0.04037$.<br/>
            Batas: $1.97423 < \\int_0^\\pi \\sin x\\,dx < 2.01460$.</p>
            <p><strong>Bagian (2) — 16 panel secara rekursif ($h = \\pi/16$):</strong><br/>
            $I_{16} = \\frac{1.97423}{2} + \\frac{\\pi}{16}\\sum_{j=0}^{7}\\sin\\frac{(1+2j)\\pi}{16} = 1.99358$.<br/>
            Karena $h$ jadi separuh, $E_{\\max} = 0.04037/4 = 0.01009 \\implies \\mathbf{1.99358 < I < 2.00367}$.</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Penurunan Simpson's 1/3 Rule dari Newton-Cotes (Example 2 Slide 9–10)",
          scope: ["Simpson 1/3", "Derivation"],
          skill: "Medium",
          source: "Slide",
          problem: "Turunkan rumus Simpson's 1/3 rule dari Newton-Cotes dengan $x_0 = a, x_1 = (a+b)/2, x_2 = b$.",
          solution: `
            <p>Substitusi $\\xi = x - x_1$ (batas $[-h, h]$):</p>
            $$A_0 = \\frac{1}{2h^2}\\int_{-h}^{h}(\\xi^2 - h\\xi)\\,d\\xi = \\frac{h}{3}, \\quad A_1 = -\\frac{1}{h^2}\\int_{-h}^{h}(\\xi^2 - h^2)\\,d\\xi = \\frac{4h}{3}, \\quad A_2 = \\frac{1}{2h^2}\\int_{-h}^{h}(\\xi^2 + h\\xi)\\,d\\xi = \\frac{h}{3}$$
            $$I = A_0 f(a) + A_1 f\\left(\\frac{a+b}{2}\\right) + A_2 f(b) = \\left[f(a) + 4f\\left(\\frac{a+b}{2}\\right) + f(b)\\right]\\frac{h}{3}$$
          `
        },
        {
          no: "Contoh 3",
          title: "Gabungan Simpson 3/8 + Simpson 1/3 untuk 5 Panel (Example 3 Slide 13)",
          scope: ["Simpson 3/8", "Simpson 1/3"],
          skill: "Easy",
          source: "Slide",
          problem: "Estimasikan $\\int_0^{2.5} f(x)\\,dx$ dari $x = [0, 0.5, 1.0, 1.5, 2.0, 2.5]$, $f(x) = [1.5000, 2.0000, 2.0000, 1.6364, 1.2500, 0.9565]$.",
          solution: `
            <p><strong>3 panel pertama $[0, 1.5]$ (Simpson 3/8, $h = 0.5$):</strong><br/>
            $I_{3/8} = [1.5 + 3(2.0) + 3(2.0) + 1.6364]\\frac{3(0.5)}{8} = 15.1364 \\times 0.1875 = 2.8381$.</p>
            <p><strong>2 panel terakhir $[1.5, 2.5]$ (Simpson 1/3, $h = 0.5$):</strong><br/>
            $I_{1/3} = [1.6364 + 4(1.25) + 0.9565]\\frac{0.5}{3} = 7.5929 \\times 0.16667 = 1.2655$.</p>
            <p><strong>Total:</strong> $I = 2.8381 + 1.2655 = \\mathbf{4.1036}$.</p>
          `
        },
        {
          no: "Contoh 4",
          title: "Perbandingan Langsung Trapezoidal vs Simpson 1/3 pada ∫₀¹ eˣ dx (4 Panel)",
          scope: ["Composite Trapezoidal", "Simpson 1/3"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Hitung $\\int_0^1 e^x\\,dx$ (eksak $e - 1 = 1.718282$) dengan 4 panel ($h = 0.25$) memakai Composite Trapezoidal dan Composite Simpson 1/3.",
          solution: `
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>$i$</th><th>$x_i$</th><th>$f(x_i) = e^{x_i}$</th><th>Bobot Trap</th><th>Bobot Simp 1/3</th></tr></thead>
                <tbody>
                  <tr><td>0</td><td>$0.00$</td><td>$1.000000$</td><td>$1$</td><td>$1$</td></tr>
                  <tr><td>1</td><td>$0.25$</td><td>$1.284025$</td><td>$2$</td><td>$4$</td></tr>
                  <tr><td>2</td><td>$0.50$</td><td>$1.648721$</td><td>$2$</td><td>$2$</td></tr>
                  <tr><td>3</td><td>$0.75$</td><td>$2.117000$</td><td>$2$</td><td>$4$</td></tr>
                  <tr><td>4</td><td>$1.00$</td><td>$2.718282$</td><td>$1$</td><td>$1$</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Trapezoidal:</strong> $I_{\\text{trap}} = [1 + 2(1.284025 + 1.648721 + 2.117000) + 2.718282] \\frac{0.25}{2} = \\mathbf{1.727222}$ (error $= 0.00894$).</p>
            <p><strong>Simpson 1/3:</strong> $I_{\\text{simp}} = [1 + 4(1.284025 + 2.117000) + 2(1.648721) + 2.718282] \\frac{0.25}{3} = \\mathbf{1.718319}$ (error $= 0.000037$ — <strong>240× lebih akurat!</strong>).</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 18 No. 1) — Recursive Trapezoidal Rule",
          skill: "Medium",
          source: "Slide",
          problem: "Gunakan <em>recursive trapezoidal rule</em> untuk $\\int_0^{\\pi/4} \\ln(1 + \\tan x)\\,dx$ dan jelaskan hasilnya.",
          solution: `
            <p><strong>Langkah 1 — 1 panel ($I_1$, $h = \\pi/4$):</strong></p>
            $$\\begin{aligned}
            f(0) &= \\ln(1 + 0) = 0 \\\\
            f(\\pi/4) &= \\ln(1 + 1) = \\ln 2 = 0.693147 \\\\
            I_1 &= \\frac{\\pi/4}{2}(0 + \\ln 2) = \\frac{\\pi}{8}\\ln 2 = \\mathbf{0.272198}
            \\end{aligned}$$
            <p><strong>Langkah 2 — 2 panel secara rekursif ($I_2$, $h = \\pi/8$):</strong></p>
            $$\\begin{aligned}
            I_2 &= \\frac{I_1}{2} + \\frac{\\pi}{8}\\ln\\left(1 + \\tan\\frac{\\pi}{8}\\right) \\\\
            &= 0.136099 + 0.136099 = \\mathbf{0.272198}
            \\end{aligned}$$
            <p><strong>Penjelasan hasil:</strong> Karena identitas simetri $\\ln(1+\\tan x) + \\ln(1+\\tan(\\frac{\\pi}{4}-x)) = \\ln 2$, kurva simetris terhadap titik tengahnya sehingga bahkan <strong>1 panel saja sudah memberikan nilai eksak</strong> $\\frac{\\pi}{8}\\ln 2$!</p>
          `
        },
        {
          title: "Latihan 2 (Exercise Slide 18 No. 2) — Simpson 1/3 (2, 4, 6 Panel)",
          skill: "Medium",
          source: "Slide",
          problem: "Evaluasi $\\int_{-1}^{1} \\cos(2\\cos^{-1} x)\\,dx$ dengan Simpson 1/3 memakai 2, 4, dan 6 panel.",
          solution: `
            <p><strong>Langkah 1 — Sederhanakan integran dengan identitas trigonometri:</strong><br/>
            Misalkan $\\theta = \\cos^{-1}x$ (sehingga $\\cos\\theta = x$). Ingat $\\cos(2\\theta) = 2\\cos^2\\theta - 1$, maka:</p>
            $$\\cos(2\\cos^{-1}x) = 2x^2 - 1$$
            <p><strong>Langkah 2 — Evaluasi dengan Simpson 1/3 (2, 4, dan 6 panel):</strong><br/>
            Karena $2x^2 - 1$ adalah polinomial berderajat 2, sedangkan Simpson's 1/3 rule <strong>eksak untuk semua polinomial hingga derajat 3</strong>, maka untuk 2 panel, 4 panel, maupun 6 panel semuanya langsung menghasilkan nilai eksak yang sama:</p>
            $$I = \\int_{-1}^{1} (2x^2 - 1)\\,dx = \\left[\\frac{2}{3}x^3 - x\\right]_{-1}^{1} = -\\frac{2}{3} = \\mathbf{-0.666667}$$
          `
        }
      ]
    },
    {
      id: "7-2",
      code: "7.2",
      title: "Romberg Integration",
      conceptMap: [
        "Kolom 1: Rᵢ,₁ (Trapezoidal 2ⁱ⁻¹ panel)",
        "Rumus Rᵢ,ⱼ = (4ʲ⁻¹Rᵢ,ⱼ₋₁ - Rᵢ₋₁,ⱼ₋₁)/(4ʲ⁻¹ - 1)",
        "Tabel Pengali α & β",
        "Konvergensi Diagonal Rₙ,ₙ"
      ],
      sections: [
        {
          title: "Rumus Ekstrapolasi Romberg & Tabel Pengali α, β",
          content: `
            <div class="formula-card">
              $$R_{i,j} = \\frac{4^{j-1} R_{i,j-1} - R_{i-1,j-1}}{4^{j-1} - 1}, \\qquad i > 1,\\; j = 2, 3, \\dots, i$$
            </div>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>$j$</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead>
                <tbody>
                  <tr><td>$\\alpha = -1/(4^{j-1}-1)$</td><td>$-1/3$</td><td>$-1/15$</td><td>$-1/63$</td><td>$-1/255$</td><td>$-1/1023$</td></tr>
                  <tr><td>$\\beta = 4^{j-1}/(4^{j-1}-1)$</td><td>$4/3$</td><td>$16/15$</td><td>$64/63$</td><td>$256/255$</td><td>$1024/1023$</td></tr>
                </tbody>
              </table>
            </div>
          `,
          python: `import numpy as np
def romberg(f, a, b, n=4):
    R = np.zeros((n, n))
    for i in range(n):
        p = 2**i; x = np.linspace(a, b, p+1); y = f(x); h = (b-a)/p
        R[i, 0] = (y[0] + 2*np.sum(y[1:-1]) + y[-1]) * h / 2
        for j in range(1, i+1):
            R[i, j] = (4**j * R[i, j-1] - R[i-1, j-1]) / (4**j - 1)
    return R`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Romberg Integration ∫₀^π sin(x) dx (Example 4 Slide — Lengkap Tiap Sel)",
          scope: ["Romberg Integration"],
          skill: "Medium",
          source: "Slide",
          problem: "Evaluasi $\\int_0^\\pi \\sin(x)\\,dx$ dengan Integrasi Romberg hingga 4 tempat desimal.",
          solution: `
            <p><strong>Langkah 1 — Kolom 1 (Recursive Trapezoidal):</strong></p>
            $$\\begin{aligned}
            R_{1,1} &= 0 \\\\
            R_{2,1} &= 1.5708 \\\\
            R_{3,1} &= 1.8961 \\\\
            R_{4,1} &= 1.9742
            \\end{aligned}$$
            <p><strong>Langkah 2 — Kolom 2 ($\\frac{4R_{i,1} - R_{i-1,1}}{3}$):</strong></p>
            <ul class="step-list">
              <li>$R_{2,2} = \\frac{4(1.5708) - 0}{3} = 2.0944$</li>
              <li>$R_{3,2} = \\frac{4(1.8961) - 1.5708}{3} = 2.0046$</li>
              <li>$R_{4,2} = \\frac{4(1.9742) - 1.8961}{3} = 2.0003$</li>
            </ul>
            <p><strong>Langkah 3 — Kolom 3 ($\\frac{16R_{i,2} - R_{i-1,2}}{15}$):</strong></p>
            <ul class="step-list">
              <li>$R_{3,3} = \\frac{16(2.0046) - 2.0944}{15} = 1.9986$</li>
              <li>$R_{4,3} = \\frac{16(2.0003) - 2.0046}{15} = 2.0000$</li>
            </ul>
            <p><strong>Langkah 4 — Kolom 4 ($\\frac{64R_{4,3} - R_{3,3}}{63}$):</strong><br/>
            $R_{4,4} = \\frac{64(2.0000) - 1.9986}{63} = \\mathbf{2.0000}$ (konvergen!).</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Romberg 3 Baris untuk ∫₀¹ 1/(1+x) dx (= ln 2)",
          scope: ["Romberg Integration"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Hitung $\\int_0^1 \\frac{1}{1+x}\\,dx$ (eksak $\\ln 2 = 0.693147$) dengan Romberg 3 baris ($R_{3,3}$).",
          solution: `
            <p><strong>Kolom 1:</strong><br/>
            $R_{1,1} = \\frac{1}{2}(1 + 0.5) = 0.750000$.<br/>
            $R_{2,1} = \\frac{0.75}{2} + 0.5\\left(\\frac{1}{1.5}\\right) = 0.375 + 0.333333 = 0.708333$.<br/>
            $R_{3,1} = \\frac{0.708333}{2} + 0.25\\left(\\frac{1}{1.25} + \\frac{1}{1.75}\\right) = 0.354167 + 0.342857 = 0.697024$.</p>
            <p><strong>Kolom 2:</strong></p>
            $$\\begin{aligned}
            R_{2,2} &= \\frac{4(0.708333) - 0.75}{3} = 0.694444 \\\\[4pt]
            R_{3,2} &= \\frac{4(0.697024) - 0.708333}{3} = 0.693254
            \\end{aligned}$$
            <p><strong>Kolom 3:</strong><br/>
            $R_{3,3} = \\frac{16(0.693254) - 0.694444}{15} = \\mathbf{0.693175}$ (error hanya $0.000028$!).</p>
          `
        },
        {
          no: "Contoh 3",
          title: "Romberg 3 Baris untuk ∫₀² x⁴ dx (= 6.4)",
          scope: ["Romberg Integration"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Evaluasi $\\int_0^2 x^4\\,dx$ menggunakan Romberg sampai $R_{3,3}$.",
          solution: `
            <p><strong>Kolom 1:</strong></p>
            $$\\begin{aligned}
            R_{1,1} &= \\frac{2}{2}(0 + 16) = 16 \\\\
            R_{2,1} &= 8 + 1(1^4) = 9 \\\\
            R_{3,1} &= 4.5 + 0.5(0.5^4 + 1.5^4) = 4.5 + 2.5625 = 7.0625
            \\end{aligned}$$
            <p><strong>Kolom 2:</strong></p>
            $$\\begin{aligned}
            R_{2,2} &= \\frac{36 - 16}{3} = 6.6667 \\\\
            R_{3,2} &= \\frac{28.25 - 9}{3} = 6.4167
            \\end{aligned}$$
            <p><strong>Kolom 3:</strong> $R_{3,3} = \\frac{16(6.4167) - 6.6667}{15} = \\frac{96}{15} = \\mathbf{6.4000}$ (tepat eksak!).</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 18 No. 3) — Romberg ∫₀² (x⁵ + 3x³ - 2) dx",
          skill: "Medium",
          source: "Slide",
          problem: "Evaluasi $\\int_0^2 (x^5 + 3x^3 - 2)\\,dx$ dengan Integrasi Romberg.",
          solution: `
            <p><strong>Langkah 1 — Kolom 1 (Recursive Trapezoidal):</strong></p>
            $$\\begin{aligned}
            R_{1,1} &= \\frac{2}{2}[f(0) + f(2)] = 1(-2 + 54) = 52 \\\\[4pt]
            R_{2,1} &= \\frac{52}{2} + 1 \\cdot f(1) = 26 + 2 = 28 \\\\[4pt]
            R_{3,1} &= \\frac{28}{2} + 0.5[f(0.5) + f(1.5)] = 14 + 0.5(-1.59375 + 15.71875) = 21.0625
            \\end{aligned}$$
            <p><strong>Langkah 2 — Kolom 2 ($\\frac{4R_{i,1} - R_{i-1,1}}{3}$):</strong></p>
            $$\\begin{aligned}
            R_{2,2} &= \\frac{4(28) - 52}{3} = 20 \\\\[4pt]
            R_{3,2} &= \\frac{4(21.0625) - 28}{3} = 18.75
            \\end{aligned}$$
            <p><strong>Langkah 3 — Kolom 3 ($\\frac{16R_{3,2} - R_{2,2}}{15}$):</strong></p>
            $$R_{3,3} = \\frac{16(18.75) - 20}{15} = \\frac{280}{15} = \\mathbf{18.6667} \\quad \\left(\\frac{56}{3}, \\text{ tepat eksak!}\\right)$$
          `
        }
      ]
    },
    {
      id: "7-3",
      code: "7.3",
      title: "Gaussian Integration & Gauss-Legendre Quadrature",
      conceptMap: [
        "Eksak Hingga Derajat 2n+1",
        "Tabel Gauss-Legendre [-1, 1]",
        "Transformasi [a,b] → [-1,1]",
        "Chebyshev, Laguerre & Hermite"
      ],
      sections: [
        {
          title: "Gauss-Legendre Quadrature, Transformasi Interval & Tabel Absis-Bobot",
          content: `
            <div class="formula-card">
              $$x_i = \\frac{b + a}{2} + \\frac{b - a}{2}\\xi_i, \\qquad \\int_a^b f(x)\\,dx \\approx \\frac{b - a}{2} \\sum_{i=0}^{n} A_i f(x_i)$$
            </div>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Orde / Titik</th><th>$\\pm\\xi_i$</th><th>$A_i$</th><th>Orde / Titik</th><th>$\\pm\\xi_i$</th><th>$A_i$</th></tr></thead>
                <tbody>
                  <tr><td><strong>$n=1$</strong> (2 titik)</td><td>$\\pm 0.577350$</td><td>$1.000000$</td><td><strong>$n=4$</strong> (5 titik)</td><td>$0.000000$</td><td>$0.568889$</td></tr>
                  <tr><td><strong>$n=2$</strong> (3 titik)</td><td>$0.000000$</td><td>$0.888889$</td><td></td><td>$\\pm 0.538469$</td><td>$0.478629$</td></tr>
                  <tr><td></td><td>$\\pm 0.774597$</td><td>$0.555556$</td><td></td><td>$\\pm 0.906180$</td><td>$0.236927$</td></tr>
                  <tr><td><strong>$n=3$</strong> (4 titik)</td><td>$\\pm 0.339981$</td><td>$0.652145$</td><td><strong>$n=5$</strong> (6 titik)</td><td>$\\pm 0.238619$</td><td>$0.467914$</td></tr>
                  <tr><td></td><td>$\\pm 0.861136$</td><td>$0.347855$</td><td></td><td>$\\pm 0.661209$</td><td>$0.360762$</td></tr>
                  <tr><td></td><td></td><td></td><td></td><td>$\\pm 0.932470$</td><td>$0.171324$</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>4 Kuadratur Gauss Lainnya (Slide 23):</strong> Gauss-Chebyshev ($w=(1-x^2)^{-1/2}$), Gauss-Laguerre ($w=e^{-x}$ di $[0,\\infty)$), Gauss-Hermite ($w=e^{-x^2}$ di $(-\\infty,\\infty)$), dan Logarithmic Singularity ($\\ln x$ di $[0,1]$).</p>
          `,
          python: `import numpy as np
def gauss_legendre(f, a, b, num_nodes):
    xi, A = np.polynomial.legendre.leggauss(num_nodes)
    x = 0.5*(b + a) + 0.5*(b - a)*xi
    return 0.5*(b - a) * np.sum(A * f(x))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Gauss-Legendre 4 Titik pada ∫₀.₅¹ cos(πx) ln(x) dx (Example 5 Slide 24)",
          scope: ["Gauss-Legendre", "Interval Transform"],
          skill: "Medium",
          source: "Slide",
          problem: "Evaluasi $\\int_{0.5}^{1} \\cos(\\pi x)\\ln(x)\\,dx$ dengan Gauss-Legendre $n = 3$ (4 titik).",
          solution: `
            <p><strong>Langkah 1 — Transformasi $[0.5, 1]$:</strong> $x_i = 0.75 + 0.25\\xi_i$, pengali $\\frac{b-a}{2} = 0.25$.</p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>$\\xi_i$</th><th>$x_i$</th><th>$f(x_i)$</th><th>$A_i$</th><th>$A_i f(x_i)$</th></tr></thead>
                <tbody>
                  <tr><td>$-0.861136$</td><td>$0.534716$</td><td>$0.068141$</td><td>$0.347855$</td><td>$0.023703$</td></tr>
                  <tr><td>$-0.339981$</td><td>$0.665005$</td><td>$0.202133$</td><td>$0.652145$</td><td>$0.131820$</td></tr>
                  <tr><td>$+0.339981$</td><td>$0.834995$</td><td>$0.156638$</td><td>$0.652145$</td><td>$0.102151$</td></tr>
                  <tr><td>$+0.861136$</td><td>$0.965284$</td><td>$0.035123$</td><td>$0.347855$</td><td>$0.012218$</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Langkah 2:</strong> $\\Sigma = 0.269892 \\implies I \\approx 0.25(0.269892) = \\mathbf{0.067473}$.</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Gauss-Legendre 2 Titik vs 3 Titik pada ∫₀² eˣ dx",
          scope: ["Gauss-Legendre"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Hitung $\\int_0^2 e^x\\,dx$ (eksak $e^2 - 1 = 6.389056$) dengan Gauss-Legendre 2 titik ($n=1$) dan 3 titik ($n=2$).",
          solution: `
            <p>Transformasi $[0, 2]$: $x_i = 1 + 1\\cdot\\xi_i$, pengali $\\frac{2-0}{2} = 1$.</p>
            <p><strong>2 titik ($\\xi = \\pm 0.577350$, $A = 1$):</strong></p>
            $$\\begin{aligned}
            x_0 &= 0.422650 \\implies e^{x_0} = 1.526000 \\\\
            x_1 &= 1.577350 \\implies e^{x_1} = 4.842107 \\\\
            I_2 &= 1(1.526000 + 4.842107) = \\mathbf{6.368107} \\quad (\\text{error } 0.33\\%)
            \\end{aligned}$$
            <p><strong>3 titik ($\\xi = 0, \\pm 0.774597$):</strong><br/>
            $I_3 = 0.555556 e^{0.225403} + 0.888889 e^{1} + 0.555556 e^{1.774597} = 0.69601 + 2.41625 + 3.27664 = \\mathbf{6.38890}$ (error hanya $0.0024\\%$!).</p>
          `
        },
        {
          no: "Contoh 3",
          title: "Gauss-Legendre 2 Titik Eksak untuk Polinomial Derajat 3",
          scope: ["Gauss-Legendre"],
          skill: "Super Easy",
          source: "Tambahan",
          problem: "Buktikan bahwa Gauss-Legendre 2 titik ($n=1$) menghasilkan nilai eksak untuk $\\int_{-1}^{1} (x^3 + 3x^2 + 2)\\,dx$.",
          solution: `
            <p>Eksak: $[\\frac{x^4}{4} + x^3 + 2x]_{-1}^{1} = (0.25+1+2) - (0.25-1-2) = \\mathbf{6}$.</p>
            <p>Gauss-Legendre 2 titik ($\\xi_0 = -1/\\sqrt{3}, \\xi_1 = 1/\\sqrt{3}, A_0=A_1=1$):<br/>
            $f(-1/\\sqrt{3}) = -\\frac{1}{3\\sqrt{3}} + 1 + 2 = 3 - \\frac{1}{3\\sqrt{3}}$; $f(1/\\sqrt{3}) = 3 + \\frac{1}{3\\sqrt{3}}$.<br/>
            $I = 1 \\cdot f(-1/\\sqrt{3}) + 1 \\cdot f(1/\\sqrt{3}) = \\mathbf{6}$ — tepat eksak!</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 25 No. 1) — Gauss-Legendre 2 & 4 Titik",
          skill: "Medium",
          source: "Slide",
          problem: "Evaluasi $\\int_1^\\pi \\frac{\\ln x}{x^2 - 2x + 2}\\,dx$ dengan Gauss-Legendre 2 titik dan 4 titik.",
          solution: `
            <p><strong>Langkah 1 — Transformasi interval $[1, \\pi]$ ke $[-1, 1]$:</strong></p>
            $$\\begin{aligned}
            \\frac{b + a}{2} &= \\frac{\\pi + 1}{2} = 2.070796 \\\\[4pt]
            \\frac{b - a}{2} &= \\frac{\\pi - 1}{2} = 1.070796 \\\\[4pt]
            x_i &= 2.070796 + 1.070796\\,\\xi_i
            \\end{aligned}$$
            <p><strong>Langkah 2 — (a) Dua titik ($n = 1$, $\\xi = \\pm 0.577350$, $A = 1$):</strong></p>
            $$\\begin{aligned}
            x_0 &= 1.45257 \\implies f(x_0) = 0.30985 \\\\
            x_1 &= 2.68902 \\implies f(x_1) = 0.25648 \\\\
            I_2 &= 1.070796(0.30985 + 0.25648) = \\mathbf{0.60643}
            \\end{aligned}$$
            <p><strong>Langkah 3 — (b) Empat titik ($n = 3$, $\\xi = \\pm 0.339981, \\pm 0.861136$):</strong></p>
            $$I_4 = 1.070796 \\sum_{i=0}^{3} A_i f(x_i) = \\mathbf{0.58505} \\quad (\\text{nilai eksak } \\approx 0.58494)$$
          `
        },
        {
          title: "Latihan 2 (Exercise Slide 25 No. 2) — Gauss-Laguerre",
          skill: "Medium",
          source: "Slide",
          problem: "Evaluasi $\\int_0^\\infty (1 - x^2)^3 e^{-x}\\,dx$ dengan Gauss-Laguerre.",
          solution: `
            <p><strong>Langkah 1 — Cek jumlah titik yang dibutuhkan:</strong><br/>
            Fungsi $f(x) = (1 - x^2)^3$ adalah polinomial berderajat $m = 6$. Karena Gauss-Laguerre eksak hingga derajat $2n + 1$, pilih $2n + 1 \\ge 6 \\implies n = 3$ (<strong>4 titik</strong>).</p>
            <p><strong>Langkah 2 — Verifikasi analitik menggunakan sifat $\\int_0^\\infty x^k e^{-x}\\,dx = k!$:</strong></p>
            $$\\begin{aligned}
            (1 - x^2)^3 &= 1 - 3x^2 + 3x^4 - x^6 \\\\
            I &= 0! - 3(2!) + 3(4!) - 6! \\\\
            &= 1 - 6 + 72 - 720 = \\mathbf{-653}
            \\end{aligned}$$
          `
        }
      ]
    }
  ]
});
