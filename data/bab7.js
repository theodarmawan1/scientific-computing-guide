window.CHAPTERS.push({
  number: 7,
  title: "Numerical Integration",
  summary: "Integrasi numerik dengan Newton-Cotes (Trapezoidal, Composite & Recursive Trapezoidal, Simpson 1/3, Simpson 3/8), Integrasi Romberg, serta Kuadratur Gauss (Gauss-Legendre + transformasi interval, Chebyshev, Laguerre, Hermite).",
  subbabs: [
    {
      id: "7-1",
      code: "7.1",
      title: "Newton-Cotes Formulas (Trapezoidal, Simpson 1/3 & 3/8)",
      conceptMap: [
        "Newton-Cotes I = Σ Aᵢ f(xᵢ)",
        "Trapezoidal & Composite (n=1)",
        "Simpson's 1/3 Rule (n genap)",
        "Simpson's 3/8 Rule (n ganjil)"
      ],
      sections: [
        {
          title: "Konsep Umum Newton-Cotes Formulas",
          content: `
            <p>Untuk menghampiri integral tentu $\\int_a^b f(x)\\,dx$, metode <strong>Newton-Cotes</strong> mengganti $f(x)$ dengan polinomial interpolasi $P_n(x)$ melalui $(n+1)$ titik berjarak sama $h$:</p>
            <div class="formula-card">
              $$I = \\int_a^b P_n(x)\\,dx = \\sum_{i=0}^{n} \\left[ f(x_i) \\int_a^b \\ell_i(x)\\,dx \\right] = \\sum_{i=0}^{n} A_i f(x_i), \\qquad A_i = \\int_a^b \\ell_i(x)\\,dx$$
            </div>
            <p>di mana $\\ell_i(x)$ adalah fungsi kardinal Lagrange. Tiga kasus klasiknya adalah <strong>Trapezoidal rule ($n=1$)</strong>, <strong>Simpson's 1/3 rule ($n=2$)</strong>, dan <strong>Simpson's 3/8 rule ($n=3$)</strong>.</p>
          `
        },
        {
          title: "Trapezoidal Rule, Composite & Recursive Trapezoidal Rule",
          content: `
            <p><strong>1. Single Trapezoidal Rule ($n = 1$, $h = b - a$):</strong><br/>
            Dengan $\\ell_0(x) = -(x-b)/h$ dan $\\ell_1(x) = (x-a)/h$, integrasinya menghasilkan $A_0 = A_1 = h/2$:</p>
            <div class="formula-card">
              $$I = [f(a) + f(b)] \\frac{h}{2}$$
            </div>
            <p><strong>2. Composite Trapezoidal Rule ($n$ panel selebar $h = (b-a)/n$):</strong><br/>
            Menjumlahkan luas seluruh panel $I_i = [f(x_i) + f(x_{i+1})]\\frac{h}{2}$ (setiap titik dalam dihitung dua kali!):</p>
            <div class="formula-card">
              $$I = \\left[ f(x_0) + 2f(x_1) + 2f(x_2) + \\cdots + 2f(x_{n-1}) + f(x_n) \\right] \\frac{h}{2}$$
              $$\\text{Truncation Error: } E = -\\frac{(b - a) h^2}{12} f''(\\xi), \\qquad a < \\xi < b$$
            </div>
            <p><strong>3. Recursive Trapezoidal Rule:</strong> Jika jumlah panel digandakan (misalnya $8 \\to 16$ panel, sehingga $h$ menjadi separuh), kita tidak perlu menghitung ulang titik-titik lama! Cukup bagi dua hasil lama lalu tambahkan kontribusi titik-titik tengah baru:</p>
            <div class="formula-card">
              $$I_{\\text{baru}} = \\frac{I_{\\text{lama}}}{2} + h_{\\text{baru}} \\sum f(x_{\\text{titik baru}})$$
            </div>
          `
        },
        {
          title: "Simpson's 1/3 Rule & Simpson's 3/8 Rule",
          content: `
            <p><strong>1. Simpson's 1/3 Rule ($n = 2$, kurva parabola melalui 3 titik, $h = (b-a)/2$):</strong></p>
            <div class="formula-card">
              $$I = \\left[ f(a) + 4f\\left(\\frac{a+b}{2}\\right) + f(b) \\right] \\frac{h}{3}$$
            </div>
            <p><strong>2. Composite Simpson's 1/3 Rule (WAJIB jumlah panel $n$ GENAP!):</strong><br/>
            Pola koefisiennya sangat mudah diingat: <strong>$1, 4, 2, 4, 2, \\dots, 4, 1$</strong>:</p>
            <div class="formula-card">
              $$\\int_a^b f(x)\\,dx \\approx \\left[ f(x_0) + 4f(x_1) + 2f(x_2) + 4f(x_3) + \\cdots + 2f(x_{n-2}) + 4f(x_{n-1}) + f(x_n) \\right] \\frac{h}{3}$$
            </div>
            <p><strong>3. Simpson's 3/8 Rule ($n = 3$, untuk 3 panel):</strong><br/>
            Jika jumlah panel $n$ <strong>ganjil</strong>, kita integralkan 3 panel pertama (atau terakhir) menggunakan Simpson's 3/8 rule, lalu sisa panelnya (yang kini genap!) menggunakan Simpson's 1/3 rule:</p>
            <div class="formula-card">
              $$I = \\left[ f(x_0) + 3f(x_1) + 3f(x_2) + f(x_3) \\right] \\frac{3h}{8}$$
            </div>
          `,
          python: `import numpy as np

def composite_trapezoid(f, a, b, n):
    x = np.linspace(a, b, n + 1)
    y = f(x)
    h = (b - a) / n
    return (y[0] + 2*np.sum(y[1:-1]) + y[-1]) * h / 2

def composite_simpson13(f, a, b, n):
    assert n % 2 == 0, "n harus genap!"
    x = np.linspace(a, b, n + 1)
    y = f(x)
    h = (b - a) / n
    return (y[0] + 4*np.sum(y[1:-1:2]) + 2*np.sum(y[2:-2:2]) + y[-1]) * h / 3

print("Trap 8 panel sin(x) [0,pi] :", round(composite_trapezoid(np.sin, 0, np.pi, 8), 5))
print("Trap 16 panel sin(x) [0,pi]:", round(composite_trapezoid(np.sin, 0, np.pi, 16), 5))
print("Simp 8 panel sin(x) [0,pi] :", round(composite_simpson13(np.sin, 0, np.pi, 8), 5))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Composite & Recursive Trapezoidal pada ∫ sin(x) dx (Example 1 Slide 6–7)",
          scope: ["Composite Trapezoidal", "Error Bounds"],
          skill: "Medium",
          source: "Slide",
          problem: "Evaluasi batas integral $\\int_0^\\pi \\sin(x)\\,dx$ dengan <em>composite trapezoidal rule</em> menggunakan (1) 8 panel dan (2) 16 panel.",
          solution: `
            <p><strong>Bagian (1) — 8 panel ($h = \\pi/8$, $x_i = i\\pi/8$):</strong></p>
            $$I = \\left[ \\sin 0 + 2\\sum_{i=1}^{7} \\sin\\frac{i\\pi}{8} + \\sin\\pi \\right] \\frac{\\pi}{16} = 1.97423$$
            <p><strong>Estimasi error</strong> (dengan $f''(x) = -\\sin x$):</p>
            $$E = -\\frac{(\\pi - 0)(\\pi/8)^2}{12}(-\\sin\\xi) = \\frac{\\pi^3}{768}\\sin\\xi, \\qquad 0 < \\xi < \\pi$$
            <p>Batas error: $E_{\\min} = \\frac{\\pi^3}{768}\\sin(0) = 0$ dan $E_{\\max} = \\frac{\\pi^3}{768}\\sin(\\pi/2) = 0.04037$.<br/>
            Jadi $1.97423 < \\int_0^\\pi \\sin x\\,dx < 2.01460$.</p>
            <p><strong>Bagian (2) — 16 panel secara rekursif ($h = \\pi/16$):</strong><br/>
            Titik-titik baru adalah $x_j = (1 + 2j)\\pi/16$ untuk $j = 0, \\dots, 7$:</p>
            $$I = \\frac{1.97423}{2} + \\frac{\\pi}{16}\\sum_{j=0}^{7} \\sin\\frac{(1+2j)\\pi}{16} = 1.99358$$
            <p>Karena $h$ menjadi separuh, $E \\propto h^2$ berkurang menjadi seperempatnya: $E_{\\max} = 0.04037 / 4 = 0.01009$.<br/>
            Sehingga <strong>$1.99358 < \\int_0^\\pi \\sin(x)\\,dx < 2.00367$</strong> (nilai eksak = $2$).</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Penurunan Simpson's 1/3 Rule dari Newton-Cotes (Example 2 Slide 9–10)",
          scope: ["Simpson 1/3", "Derivation"],
          skill: "Medium",
          source: "Slide",
          problem: "Turunkan rumus Simpson's 1/3 rule dari rumus Newton-Cotes dengan 3 titik $x_0=a$, $x_1=(a+b)/2$, $x_2=b$.",
          solution: `
            <p>Dengan jarak $h = (b-a)/2$ dan substitusi koordinat terpusat $\\xi = x - x_1$ (sehingga batas integral $[-h, h]$, $x_0 \\to -h$, $x_1 \\to 0$, $x_2 \\to h$):</p>
            $$A_0 = \\int_{-h}^{h} \\frac{(\\xi - 0)(\\xi - h)}{(-h)(-2h)}\\,d\\xi = \\frac{1}{2h^2}\\int_{-h}^{h}(\\xi^2 - h\\xi)\\,d\\xi = \\frac{h}{3}$$
            $$A_1 = \\int_{-h}^{h} \\frac{(\\xi + h)(\\xi - h)}{(h)(-h)}\\,d\\xi = -\\frac{1}{h^2}\\int_{-h}^{h}(\\xi^2 - h^2)\\,d\\xi = \\frac{4h}{3}$$
            $$A_2 = \\int_{-h}^{h} \\frac{(\\xi + h)(\\xi - 0)}{(2h)(h)}\\,d\\xi = \\frac{1}{2h^2}\\int_{-h}^{h}(\\xi^2 + h\\xi)\\,d\\xi = \\frac{h}{3}$$
            <p>Maka $I = \\sum_{i=0}^{2} A_i f(x_i) = \\left[f(a) + 4f\\left(\\frac{a+b}{2}\\right) + f(b)\\right]\\frac{h}{3}$. Terbukti!</p>
          `
        },
        {
          no: "Contoh 3",
          title: "Gabungan Simpson 3/8 + Simpson 1/3 untuk Panel Ganjil (Example 3 Slide 13)",
          scope: ["Simpson 3/8", "Simpson 1/3"],
          skill: "Easy",
          source: "Slide",
          problem: "Estimasikan $\\int_0^{2.5} f(x)\\,dx$ dari data:<br/>$x = [0,\\; 0.5,\\; 1.0,\\; 1.5,\\; 2.0,\\; 2.5]$, $f(x) = [1.5000,\\; 2.0000,\\; 2.0000,\\; 1.6364,\\; 1.2500,\\; 0.9565]$.",
          solution: `
            <p>Terdapat 6 titik $\\implies$ <strong>5 panel (ganjil!)</strong> dengan $h = 0.5$. Kita bagi menjadi <strong>3 panel pertama (Simpson 3/8)</strong> pada $[0, 1.5]$ + <strong>2 panel terakhir (Simpson 1/3)</strong> pada $[1.5, 2.5]$:</p>
            $$\\begin{aligned}
            I &= [f(0) + 3f(0.5) + 3f(1.0) + f(1.5)] \\frac{3(0.5)}{8} + [f(1.5) + 4f(2.0) + f(2.5)] \\frac{0.5}{3} \\\\[6pt]
            &= [1.5 + 3(2.0) + 3(2.0) + 1.6364](0.1875) + [1.6364 + 4(1.25) + 0.9565](0.16667) \\\\[4pt]
            &= 2.8381 + 1.2655 = 4.1036
            \\end{aligned}$$
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 18 No. 1) — Recursive Trapezoidal Rule",
          skill: "Medium",
          source: "Slide",
          problem: "Gunakan <em>recursive trapezoidal rule</em> untuk mengevaluasi $\\int_0^{\\pi/4} \\ln(1 + \\tan x)\\,dx$ dan jelaskan hasilnya!",
          solution: `
            <p>Mulai dengan 1 panel ($I_1$): $f(0) = \\ln(1) = 0$ dan $f(\\pi/4) = \\ln(2) = 0.693147$.<br/>
            $I_1 = \\frac{\\pi/4}{2}(0 + \\ln 2) = \\frac{\\pi}{8}\\ln 2 \\approx 0.272198$.</p>
            <p>Dengan 2 panel ($I_2$): $I_2 = \\frac{I_1}{2} + \\frac{\\pi}{8} \\ln(1 + \\tan(\\pi/8)) = 0.136099 + 0.136099 = 0.272198$!</p>
            <p><strong>Penjelasan menarik:</strong> Karena identitas simetri $\\ln(1+\\tan x) + \\ln(1+\\tan(\\frac{\\pi}{4}-x)) = \\ln 2$, kurva ini simetris terhadap titik tengahnya sehingga bahkan <strong>1 panel saja sudah menghasilkan nilai eksak $\\frac{\\pi}{8}\\ln 2 \\approx 0.272198$</strong>!</p>
          `
        },
        {
          title: "Latihan 2 (Exercise Slide 18 No. 2) — Simpson 1/3 dengan 2, 4, 6 Panel",
          skill: "Medium",
          source: "Slide",
          problem: "Evaluasi $\\int_{-1}^{1} \\cos(2\\cos^{-1} x)\\,dx$ dengan Simpson's 1/3 rule menggunakan 2, 4, dan 6 panel. Jelaskan hasilnya!",
          solution: `
            <p>Ingat identitas trigonometri: $\\cos(2\\theta) = 2\\cos^2\\theta - 1$. Dengan $\\theta = \\cos^{-1}x$, maka $\\cos(2\\cos^{-1}x) = 2x^2 - 1$ (sebuah polinomial kuadratik!).<br/>
            Karena Simpson's 1/3 rule <strong>eksak untuk polinomial hingga derajat 3</strong>, maka untuk 2 panel, 4 panel, maupun 6 panel semuanya langsung menghasilkan <strong>nilai eksak yang sama persis</strong>:</p>
            $$\\int_{-1}^{1} (2x^2 - 1)\\,dx = \\left[\\frac{2}{3}x^3 - x\\right]_{-1}^{1} = -\\frac{2}{3} \\approx -0.666667$$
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
        "Ekstrapolasi Richardson Rᵢ,ⱼ",
        "Pengali α dan β",
        "Konvergensi Diagonal Rₙ,ₙ"
      ],
      sections: [
        {
          title: "Algoritma & Rumus Ekstrapolasi Romberg Integration",
          content: `
            <p><strong>Romberg Integration</strong> menggabungkan <em>Recursive Trapezoidal Rule</em> dengan <em>Richardson Extrapolation</em> untuk mencapai akurasi sangat tinggi dengan sedikit evaluasi fungsi.</p>
            <ol class="step-list">
              <li><strong>Kolom pertama ($j = 1$):</strong> Hitung $R_{i,1} = I_i$ menggunakan aturan trapesium rekursif dengan $2^{i-1}$ panel ($R_{1,1}$: 1 panel, $R_{2,1}$: 2 panel, $R_{3,1}$: 4 panel, $R_{4,1}$: 8 panel, dst.).</li>
              <li><strong>Kolom-kolom ekstrapolasi ($j = 2, 3, \\dots, i$):</strong>
              <div class="formula-card">
                <div class="formula-card-title">Rumus Umum Romberg Integration</div>
                $$R_{i,j} = \\frac{4^{j-1} R_{i,j-1} - R_{i-1,j-1}}{4^{j-1} - 1} = \\beta R_{i,j-1} + \\alpha R_{i-1,j-1}, \\qquad i > 1,\\; j = 2, \\dots, i$$
              </div></li>
            </ol>
            <p><strong>Tabel Pengali $\\alpha = -\\frac{1}{4^{j-1}-1}$ dan $\\beta = \\frac{4^{j-1}}{4^{j-1}-1}$ (Slide 15):</strong></p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>$j$</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead>
                <tbody>
                  <tr><td>$\\alpha$</td><td>$-1/3$</td><td>$-1/15$</td><td>$-1/63$</td><td>$-1/255$</td><td>$-1/1023$</td></tr>
                  <tr><td>$\\beta$</td><td>$4/3$</td><td>$16/15$</td><td>$64/63$</td><td>$256/255$</td><td>$1024/1023$</td></tr>
                </tbody>
              </table>
            </div>
          `,
          python: `import numpy as np

def romberg(f, a, b, n_rows=4):
    R = np.zeros((n_rows, n_rows))
    for i in range(n_rows):
        panels = 2**i
        x = np.linspace(a, b, panels + 1)
        y = f(x)
        h = (b - a) / panels
        R[i, 0] = (y[0] + 2*np.sum(y[1:-1]) + y[-1]) * h / 2
        for j in range(1, i + 1):
            R[i, j] = (4**j * R[i, j-1] - R[i-1, j-1]) / (4**j - 1)
    return R

R = romberg(np.sin, 0, np.pi, 4)
print("Tabel Romberg untuk sin(x) [0, pi]:\n", np.round(R, 4))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Romberg Integration untuk ∫₀^π sin(x) dx (Example 4 Slide 16–17)",
          scope: ["Romberg Integration"],
          skill: "Medium",
          source: "Slide",
          problem: "Gunakan Integrasi Romberg untuk mengevaluasi $\\int_0^\\pi \\sin(x)\\,dx$ dengan ketelitian 4 angka di belakang koma.",
          solution: `
            <p><strong>Langkah 1 — Hitung kolom 1 (Trapezoidal Rekursif):</strong></p>
            $$\\begin{aligned}
            R_{1,1} &= \\frac{\\pi}{2}[\\sin 0 + \\sin\\pi] = 0 \\\\
            R_{2,1} &= \\frac{1}{2}(0) + \\frac{\\pi}{2}\\sin(\\pi/2) = 1.5708 \\\\
            R_{3,1} &= \\frac{1}{2}(1.5708) + \\frac{\\pi}{4}[\\sin(\\pi/4) + \\sin(3\\pi/4)] = 1.8961 \\\\
            R_{4,1} &= \\frac{1}{2}(1.8961) + \\frac{\\pi}{8}[\\sin(\\pi/8)+\\sin(3\\pi/8)+\\sin(5\\pi/8)+\\sin(7\\pi/8)] = 1.9742
            \\end{aligned}$$
            <p><strong>Langkah 2 — Ekstrapolasi kolom 2 ($\\frac{4R_{i,1}-R_{i-1,1}}{3}$), kolom 3 ($\\frac{16R_{i,2}-R_{i-1,2}}{15}$), kolom 4 ($\\frac{64R_{i,3}-R_{i-1,3}}{63}$):</strong></p>
            $$\\begin{bmatrix}
            0 & & & \\\\
            1.5708 & 2.0944 & & \\\\
            1.8961 & 2.0046 & 1.9986 & \\\\
            1.9742 & 2.0003 & 2.0000 & \\mathbf{2.0000}
            \\end{bmatrix}$$
            <p>Karena $R_{4,3} = R_{4,4} = 2.0000$, prosedur telah konvergen ke nilai eksak <strong>$2.0000$</strong>!</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 18 No. 3) — Romberg Integration Polinomial Derajat 5",
          skill: "Medium",
          source: "Slide",
          problem: "Evaluasi $\\int_0^2 (x^5 + 3x^3 - 2)\\,dx$ menggunakan Integrasi Romberg.",
          solution: `
            <p><strong>1. Kolom 1:</strong> $f(0)=-2$, $f(2)=32+24-2=54$.<br/>
            $R_{1,1} = \\frac{2}{2}(-2 + 54) = 52$.<br/>
            $R_{2,1} = \\frac{52}{2} + 1 \\cdot f(1) = 26 + 2 = 28$.<br/>
            $R_{3,1} = \\frac{28}{2} + 0.5[f(0.5) + f(1.5)] = 14 + 0.5[-1.59375 + 15.71875] = 21.0625$.</p>
            <p><strong>2. Kolom 2:</strong> $R_{2,2} = \\frac{4(28)-52}{3} = 20$, $R_{3,2} = \\frac{4(21.0625)-28}{3} = 18.75$.</p>
            <p><strong>3. Kolom 3:</strong> $R_{3,3} = \\frac{16(18.75) - 20}{15} = \\frac{280}{15} = \\mathbf{18.6667}$ ($56/3$).</p>
            <p>Nilai eksaknya adalah $[\\frac{x^6}{6} + \\frac{3x^4}{4} - 2x]_0^2 = \\frac{64}{6} + 12 - 4 = 18.6667$ — sudah tepat di baris ke-3!</p>
          `
        }
      ]
    },
    {
      id: "7-3",
      code: "7.3",
      title: "Gaussian Integration & Gauss-Legendre Quadrature",
      conceptMap: [
        "Bobot Aᵢ & Titik Optimal xᵢ",
        "Gauss-Legendre pada [-1, 1]",
        "Transformasi [a,b] → [-1,1]",
        "Chebyshev, Laguerre & Hermite"
      ],
      sections: [
        {
          title: "Konsep Gaussian Quadrature & Tabel Gauss-Legendre",
          content: `
            <p>Pada Newton-Cotes, letak titik $x_i$ sudah dikunci berjarak sama. Pada <strong>Gaussian Quadrature</strong>, baik <strong>bobot $A_i$ maupun posisi titik $x_i$</strong> dipilih secara optimal sehingga integral $\\int_a^b w(x) P_m(x)\\,dx = \\sum_{i=0}^n A_i P_m(x_i)$ menjadi <strong>eksak untuk semua polinomial hingga derajat $m \\le 2n + 1$</strong>!</p>
            <p><em>Ilustrasi Slide 20:</em> Untuk $w(x) = e^{-x}$ pada $(0, \\infty)$ dan $n=1$ (2 titik), kita mensyaratkan eksak untuk $1, x, x^2, x^3$, menghasilkan 4 persamaan: $A_0+A_1=1$, $A_0x_0+A_1x_1=1$, $A_0x_0^2+A_1x_1^2=2$, $A_0x_0^3+A_1x_1^3=6$.</p>
            <h3 class="sub-heading">Gauss-Legendre Quadrature (Paling Sering Digunakan)</h3>
            <div class="formula-card">
              $$\\int_{-1}^{1} f(\\xi)\\,d\\xi \\approx \\sum_{i=0}^{n} A_i f(\\xi_i)$$
            </div>
            <p><strong>Tabel Absis $\\pm\\xi_i$ dan Bobot $A_i$ Gauss-Legendre ($n = 1..5$, jumlah titik = $n+1$, Slide 21):</strong></p>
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
          `
        },
        {
          title: "Transformasi Interval [a, b] → [-1, 1] & Kuadratur Gauss Lainnya",
          content: `
            <p>Untuk menerapkan Gauss-Legendre pada interval sembarang $[a, b]$, lakukan substitusi pemetaan linear:</p>
            <div class="formula-card">
              <div class="formula-card-title">Transformasi Interval &amp; Rumus Gauss-Legendre Umum</div>
              $$x = \\frac{b + a}{2} + \\frac{b - a}{2}\\xi, \\qquad dx = \\frac{b - a}{2}\\,d\\xi$$
              $$\\int_a^b f(x)\\,dx \\approx \\frac{b - a}{2} \\sum_{i=0}^{n} A_i f(x_i)$$
              $$\\text{Truncation Error: } E = \\frac{(b-a)^{2n+3} [(n+1)!]^4}{(2n+3)[(2n+2)!]^3} f^{(2n+2)}(c), \\quad a < c < b$$
            </div>
            <h3 class="sub-heading">4 Jenis Kuadratur Gauss Lainnya (Slide 23)</h3>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Nama Kuadratur</th><th>Bentuk Integral &amp; Hampiran</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. Gauss-Chebyshev</strong></td><td>$\\int_{-1}^{1} (1 - x^2)^{-1/2} f(x)\\,dx \\approx \\frac{\\pi}{n+1} \\sum_{i=0}^{n} f(x_i)$</td></tr>
                  <tr><td><strong>2. Gauss-Laguerre</strong></td><td>$\\int_{0}^{\\infty} e^{-x} f(x)\\,dx \\approx \\sum_{i=0}^{n} A_i f(x_i)$</td></tr>
                  <tr><td><strong>3. Gauss-Hermite</strong></td><td>$\\int_{-\\infty}^{\\infty} e^{-x^2} f(x)\\,dx \\approx \\sum_{i=0}^{n} A_i f(x_i)$</td></tr>
                  <tr><td><strong>4. Logarithmic Singularity</strong></td><td>$\\int_{0}^{1} f(x)\\ln(x)\\,dx \\approx -\\sum_{i=0}^{n} A_i f(x_i)$</td></tr>
                </tbody>
              </table>
            </div>
          `,
          python: `import numpy as np

def gauss_legendre(f, a, b, num_nodes):
    xi, A = np.polynomial.legendre.leggauss(num_nodes)
    x = 0.5*(b + a) + 0.5*(b - a)*xi
    return 0.5*(b - a) * np.sum(A * f(x))

# Contoh Slide 24: n=3 berarti 4 titik (num_nodes=4)
f = lambda x: np.cos(np.pi * x) * np.log(x)
print("Slide 24 (4 titik):", round(gauss_legendre(f, 0.5, 1.0, 4), 6))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Gauss-Legendre pada ∫₀.₅¹ cos(πx) ln(x) dx (Example 5 Slide 24)",
          scope: ["Gauss-Legendre", "Interval Transform"],
          skill: "Medium",
          source: "Slide",
          problem: "Gunakan integrasi Gauss-Legendre dengan $n = 3$ (4 titik) untuk mengevaluasi $\\int_{0.5}^{1} \\cos(\\pi x)\\ln(x)\\,dx$.",
          solution: `
            <p><strong>Langkah 1 — Transformasi interval $[0.5, 1]$ ke $[-1, 1]$:</strong><br/>
            $\\frac{b+a}{2} = \\frac{1+0.5}{2} = 0.75$ dan $\\frac{b-a}{2} = \\frac{1-0.5}{2} = 0.25$.<br/>
            Jadi $x_i = 0.75 + 0.25\\xi_i$, dan integralnya $\\approx 0.25 \\sum_{i=0}^{3} A_i \\cos(\\pi x_i)\\ln(x_i)$.</p>
            <p><strong>Langkah 2 — Ambil $\\xi_i$ dan $A_i$ untuk $n=3$ dari tabel lalu hitung:</strong></p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>$\\xi_i$</th><th>$x_i = 0.75 + 0.25\\xi_i$</th><th>$\\cos(\\pi x_i)\\ln(x_i)$</th><th>$A_i$</th><th>$A_i f(x_i)$</th></tr></thead>
                <tbody>
                  <tr><td>$-0.861136$</td><td>$0.534716$</td><td>$0.068141$</td><td>$0.347855$</td><td>$0.023703$</td></tr>
                  <tr><td>$-0.339981$</td><td>$0.665005$</td><td>$0.202133$</td><td>$0.652145$</td><td>$0.131820$</td></tr>
                  <tr><td>$0.339981$</td><td>$0.834995$</td><td>$0.156638$</td><td>$0.652145$</td><td>$0.102151$</td></tr>
                  <tr><td>$0.861136$</td><td>$0.965284$</td><td>$0.035123$</td><td>$0.347855$</td><td>$0.012218$</td></tr>
                </tbody>
              </table>
            </div>
            <p>Jumlah kolom terakhir $\\Sigma = 0.269892$. Maka:</p>
            $$\\int_{0.5}^{1} \\cos(\\pi x)\\ln(x)\\,dx \\approx 0.25(0.269892) = \\mathbf{0.067473}$$
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 25 No. 1) — Gauss-Legendre 2 & 4 Titik",
          skill: "Medium",
          source: "Slide",
          problem: "Evaluasi $\\int_1^\\pi \\frac{\\ln(x)}{x^2 - 2x + 2}\\,dx$ dengan Gauss-Legendre menggunakan (a) 2 titik ($n=1$) dan (b) 4 titik ($n=3$).",
          solution: `
            <p>Transformasi: $x_i = \\frac{\\pi + 1}{2} + \\frac{\\pi - 1}{2}\\xi_i = 2.070796 + 1.070796\\xi_i$, pengali $\\frac{b-a}{2} = 1.070796$.</p>
            <ul class="step-list">
              <li><strong>(a) 2 titik ($\\xi = \\pm 0.577350$, $A = 1$):</strong> $x_0 = 1.45257, x_1 = 2.68902 \\implies I \\approx 1.070796(0.30985 + 0.25648) = \\mathbf{0.60643}$.</li>
              <li><strong>(b) 4 titik ($n=3$):</strong> $I \\approx \\mathbf{0.58505}$ (nilai eksak $\\approx 0.58494$).</li>
            </ul>
          `,
          python: `import numpy as np
f = lambda x: np.log(x) / (x**2 - 2*x + 2)
for m in [2, 4]:
    xi, A = np.polynomial.legendre.leggauss(m)
    x = 0.5*(np.pi + 1) + 0.5*(np.pi - 1)*xi
    print(f"{m} titik -> {0.5*(np.pi-1)*np.sum(A*f(x)):.5f}")`
        },
        {
          title: "Latihan 2 (Exercise Slide 25 No. 2) — Gauss-Laguerre",
          skill: "Medium",
          source: "Slide",
          problem: "Gunakan Gauss-Laguerre quadrature untuk mengevaluasi $\\int_0^\\infty (1 - x^2)^3 e^{-x}\\,dx$.",
          solution: `
            <p>Di sini $f(x) = (1 - x^2)^3$ berderajat 6. Karena Gauss-Laguerre eksak untuk polinomial derajat $m \\le 2n+1$, maka dengan $2n+1 \\ge 6 \\implies n = 3$ (<strong>4 titik</strong>) hasilnya sudah <strong>eksak sempurna</strong>!</p>
            <p>Verifikasi analitik: $(1-x^2)^3 = 1 - 3x^2 + 3x^4 - x^6$, dan ingat $\\int_0^\\infty x^k e^{-x}\\,dx = k!$:</p>
            $$I = 0! - 3(2!) + 3(4!) - 6! = 1 - 6 + 72 - 720 = \\mathbf{-653}$$
          `,
          python: `import numpy as np
x, w = np.polynomial.laguerre.laggauss(4)
print("Gauss-Laguerre (4 titik):", np.sum(w * (1 - x**2)**3))`
        }
      ]
    }
  ]
});
