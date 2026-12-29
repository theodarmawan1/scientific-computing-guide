window.CHAPTERS.push({
  number: 6,
  title: "Numerical Differentiation",
  summary: "Hampiran turunan numerik dengan Finite Difference (Central, Forward, Backward orde O(h) dan O(h²) beserta seluruh tabel koefisien), Ekstrapolasi Richardson untuk meningkatkan akurasi, serta turunan melalui Interpolasi Polinomial untuk data tak seragam.",
  subbabs: [
    {
      id: "6-1",
      code: "6.1",
      title: "Finite Difference Approximations (Orde O(h) & O(h²))",
      conceptMap: [
        "Taylor Maju & Mundur",
        "Central Difference O(h²)",
        "Forward & Backward O(h)",
        "Second Forward & Backward O(h²)",
        "Membaca Tabel Koefisien"
      ],
      sections: [
        {
          title: "Penurunan dari Deret Taylor Maju & Mundur",
          content: `
            <p>Semua rumus <strong>Finite Difference</strong> diturunkan dari ekspansi Deret Taylor maju $f(x+h)$ dan mundur $f(x-h)$ di sekitar $x$:</p>
            <div class="formula-card">
              $$f(x+h) = f(x) + h f'(x) + \\frac{h^2}{2!} f''(x) + \\frac{h^3}{3!} f'''(x) + \\frac{h^4}{4!} f^{(4)}(x) + \\cdots$$
              $$f(x-h) = f(x) - h f'(x) + \\frac{h^2}{2!} f''(x) - \\frac{h^3}{3!} f'''(x) + \\frac{h^4}{4!} f^{(4)}(x) - \\cdots$$
            </div>
            <p>Jika kedua persamaan kita <strong>jumlahkan</strong> dan <strong>kurangkan</strong>, suku ganjil/genap saling menghilangkan dengan sangat rapi:</p>
            <div class="formula-card">
              $$f(x+h) + f(x-h) = 2f(x) + h^2 f''(x) + \\frac{h^4}{12} f^{(4)}(x) + \\cdots$$
              $$f(x+h) - f(x-h) = 2h f'(x) + \\frac{h^3}{3} f'''(x) + \\cdots$$
            </div>
          `
        },
        {
          title: "1. First Central Difference Approximations — Orde O(h²)",
          content: `
            <p>Dari hasil pengurangan dan penjumlahan di atas, langsung kita dapatkan rumus <strong>Central Difference</strong> berakurasi tinggi $O(h^2)$:</p>
            <div class="formula-card">
              $$f'(x) = \\frac{f(x+h) - f(x-h)}{2h} + O(h^2)$$
              $$f''(x) = \\frac{f(x+h) - 2f(x) + f(x-h)}{h^2} + O(h^2)$$
            </div>
            <p><strong>Tabel Koefisien Lengkap Central Difference $O(h^2)$ (Slide 4):</strong></p>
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
          `
        },
        {
          title: "2. First Forward & Backward Difference — Orde O(h)",
          content: `
            <p>Saat titik $x$ berada di ujung kiri data, kita tidak punya $f(x-h)$ sehingga memakai <strong>Forward Difference</strong>. Sebaliknya di ujung kanan data kita memakai <strong>Backward Difference</strong>.</p>
            <div class="formula-card">
              <div class="formula-card-title">First Forward Difference O(h)</div>
              $$f'(x) = \\frac{f(x+h) - f(x)}{h} + O(h), \\qquad f''(x) = \\frac{f(x+2h) - 2f(x+h) + f(x)}{h^2} + O(h)$$
            </div>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Forward $O(h)$</th><th>$f(x)$</th><th>$f(x+h)$</th><th>$f(x+2h)$</th><th>$f(x+3h)$</th><th>$f(x+4h)$</th></tr></thead>
                <tbody>
                  <tr><td>$h f'(x)$</td><td>$-1$</td><td>$1$</td><td></td><td></td><td></td></tr>
                  <tr><td>$h^2 f''(x)$</td><td>$1$</td><td>$-2$</td><td>$1$</td><td></td><td></td></tr>
                  <tr><td>$h^3 f'''(x)$</td><td>$-1$</td><td>$3$</td><td>$-3$</td><td>$1$</td><td></td></tr>
                  <tr><td>$h^4 f^{(4)}(x)$</td><td>$1$</td><td>$-4$</td><td>$6$</td><td>$-4$</td><td>$1$</td></tr>
                </tbody>
              </table>
            </div>
            <div class="formula-card">
              <div class="formula-card-title">First Backward Difference O(h)</div>
              $$f'(x) = \\frac{f(x) - f(x-h)}{h} + O(h)$$
            </div>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Backward $O(h)$</th><th>$f(x-4h)$</th><th>$f(x-3h)$</th><th>$f(x-2h)$</th><th>$f(x-h)$</th><th>$f(x)$</th></tr></thead>
                <tbody>
                  <tr><td>$h f'(x)$</td><td></td><td></td><td></td><td>$-1$</td><td>$1$</td></tr>
                  <tr><td>$h^2 f''(x)$</td><td></td><td></td><td>$1$</td><td>$-2$</td><td>$1$</td></tr>
                  <tr><td>$h^3 f'''(x)$</td><td></td><td>$-1$</td><td>$3$</td><td>$-3$</td><td>$1$</td></tr>
                  <tr><td>$h^4 f^{(4)}(x)$</td><td>$1$</td><td>$-4$</td><td>$6$</td><td>$-4$</td><td>$1$</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: "3. Second Forward & Backward Difference — Orde O(h²)",
          content: `
            <p>Untuk tetap mendapat akurasi tinggi $O(h^2)$ di titik ujung kiri/kanan, kita menambahkan satu titik tambahan:</p>
            <div class="formula-card">
              <div class="formula-card-title">Second Forward Difference O(h²)</div>
              $$f'(x) = \\frac{-f(x+2h) + 4f(x+h) - 3f(x)}{2h} + O(h^2)$$
            </div>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Forward $O(h^2)$</th><th>$f(x)$</th><th>$f(x+h)$</th><th>$f(x+2h)$</th><th>$f(x+3h)$</th><th>$f(x+4h)$</th><th>$f(x+5h)$</th></tr></thead>
                <tbody>
                  <tr><td>$2h f'(x)$</td><td>$-3$</td><td>$4$</td><td>$-1$</td><td></td><td></td><td></td></tr>
                  <tr><td>$h^2 f''(x)$</td><td>$2$</td><td>$-5$</td><td>$4$</td><td>$-1$</td><td></td><td></td></tr>
                  <tr><td>$2h^3 f'''(x)$</td><td>$-5$</td><td>$18$</td><td>$-24$</td><td>$14$</td><td>$-3$</td><td></td></tr>
                  <tr><td>$h^4 f^{(4)}(x)$</td><td>$3$</td><td>$-14$</td><td>$26$</td><td>$-24$</td><td>$11$</td><td>$-2$</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Tabel Koefisien Second Backward Difference $O(h^2)$ (Slide 8):</strong></p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Backward $O(h^2)$</th><th>$f(x-5h)$</th><th>$f(x-4h)$</th><th>$f(x-3h)$</th><th>$f(x-2h)$</th><th>$f(x-h)$</th><th>$f(x)$</th></tr></thead>
                <tbody>
                  <tr><td>$2h f'(x)$</td><td></td><td></td><td></td><td>$1$</td><td>$-4$</td><td>$3$</td></tr>
                  <tr><td>$h^2 f''(x)$</td><td></td><td></td><td>$-1$</td><td>$4$</td><td>$-5$</td><td>$2$</td></tr>
                  <tr><td>$2h^3 f'''(x)$</td><td></td><td>$3$</td><td>$-14$</td><td>$24$</td><td>$-18$</td><td>$5$</td></tr>
                  <tr><td>$h^4 f^{(4)}(x)$</td><td>$-2$</td><td>$11$</td><td>$-24$</td><td>$26$</td><td>$-14$</td><td>$3$</td></tr>
                </tbody>
              </table>
            </div>
          `,
          python: `# Contoh Slide 9-10: Finite difference O(h^2)
y = [0.0000, 0.0819, 0.1341, 0.1646, 0.1797]
h = 0.1

df0  = (-3*y[0] + 4*y[1] - y[2]) / (2*h)
d2f0 = (2*y[0] - 5*y[1] + 4*y[2] - y[3]) / (h**2)
df02  = (-y[1] + y[3]) / (2*h)
d2f02 = (y[1] - 2*y[2] + y[3]) / (h**2)

print(f"f'(0)={df0:.4f}, f''(0)={d2f0:.2f}, f'(0.2)={df02:.4f}, f''(0.2)={d2f02:.2f}")`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Menghitung f'(x) & f''(x) Orde O(h²) di x=0 dan x=0.2 (Slide 9–10)",
          scope: ["Forward Difference O(h²)", "Central Difference O(h²)"],
          skill: "Easy",
          source: "Slide",
          problem: "Diberikan data berjarak sama ($h = 0.1$):<br/>$x = [0,\\; 0.1,\\; 0.2,\\; 0.3,\\; 0.4]$, $f(x) = [0.0000,\\; 0.0819,\\; 0.1341,\\; 0.1646,\\; 0.1797]$.<br/>Hitung $f'(x)$ dan $f''(x)$ di $x = 0$ dan $x = 0.2$ menggunakan <em>finite difference</em> orde $O(h^2)$.",
          solution: `
            <p><strong>Di $x = 0$ (titik paling kiri → gunakan Tabel Forward Difference $O(h^2)$):</strong></p>
            $$f'(0) = \\frac{-3f(0) + 4f(0.1) - f(0.2)}{2(0.1)} = \\frac{-3(0) + 4(0.0819) - 0.1341}{0.2} = 0.9675 \\approx 0.967$$
            $$f''(0) = \\frac{2f(0) - 5f(0.1) + 4f(0.2) - f(0.3)}{(0.1)^2} = \\frac{2(0) - 5(0.0819) + 4(0.1341) - 0.1646}{0.01} = -3.77$$
            <p><strong>Di $x = 0.2$ (titik tengah → gunakan Tabel Central Difference $O(h^2)$):</strong></p>
            $$f'(0.2) = \\frac{-f(0.1) + f(0.3)}{2(0.1)} = \\frac{-0.0819 + 0.1646}{0.2} = 0.4135$$
            $$f''(0.2) = \\frac{f(0.1) - 2f(0.2) + f(0.3)}{(0.1)^2} = \\frac{0.0819 - 2(0.1341) + 0.1646}{0.01} = -2.17$$
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 16) — Finite Difference O(h²) di x = 2.36",
          skill: "Easy",
          source: "Slide",
          problem: "Gunakan <em>finite difference approximations</em> orde $O(h^2)$ untuk menghitung $f'(2.36)$ dan $f''(2.36)$ dari data:<br/>$x = [2.36,\\; 2.37,\\; 2.38,\\; 2.39]$, $f(x) = [0.85866,\\; 0.86289,\\; 0.86710,\\; 0.87129]$.",
          solution: `
            <p>Karena $x = 2.36$ adalah ujung kiri dan $h = 0.01$, kita pakai <strong>Forward Difference $O(h^2)$</strong>:</p>
            $$f'(2.36) = \\frac{-3(0.85866) + 4(0.86289) - 0.86710}{2(0.01)} = \\frac{-2.57598 + 3.45156 - 0.86710}{0.02} = \\frac{0.00848}{0.02} = 0.4240$$
            $$f''(2.36) = \\frac{2(0.85866) - 5(0.86289) + 4(0.86710) - 0.87129}{(0.01)^2} = \\frac{-0.00002}{0.0001} = -0.20$$
          `,
          python: `y = [0.85866, 0.86289, 0.86710, 0.87129]
h = 0.01
print("f'(2.36)  =", (-3*y[0] + 4*y[1] - y[2]) / (2*h))
print("f''(2.36) =", (2*y[0] - 5*y[1] + 4*y[2] - y[3]) / (h**2))`
        }
      ]
    },
    {
      id: "6-2",
      code: "6.2",
      title: "Richardson Extrapolation",
      conceptMap: [
        "Dua Hampiran g(h₁) & g(h₂)",
        "Eliminasi Error Dominan O(hᵖ)",
        "Rumus G = (2ᵖg(h/2) - g(h))/(2ᵖ-1)",
        "Akurasi Naik Jadi O(h⁴)"
      ],
      sections: [
        {
          title: "Rumus & Prinsip Kerja Richardson Extrapolation",
          content: `
            <p>Memperkecil $h$ terus-menerus pada <em>finite difference</em> justru membuat <strong>round-off error meledak</strong> (lihat Tabel 1 Slide 12: saat $h = 0.00125$, presisi 6-digit meleset parah jadi $1.28$ padahal eksaknya $0.36788$!). <strong>Richardson Extrapolation</strong> memecahkan masalah ini dengan menggabungkan dua hampiran $g(h_1)$ dan $g(h_2)$ pada ukuran $h$ yang masih aman dari round-off, untuk <strong>menghilangkan suku truncation error dominan $O(h^p)$</strong>:</p>
            <div class="formula-card">
              <div class="formula-card-title">Rumus Umum Richardson Extrapolation</div>
              $$G = \\frac{(h_1 / h_2)^p \\, g(h_2) - g(h_1)}{(h_1 / h_2)^p - 1}$$
            </div>
            <p>Dalam praktik, paling sering dipilih <strong>$h_2 = h_1 / 2$</strong> (setengahnya), sehingga $h_1 / h_2 = 2$ dan rumusnya menjadi sangat sederhana:</p>
            <div class="formula-card">
              <div class="formula-card-title">Rumus Richardson untuk h₂ = h₁ / 2</div>
              $$G = \\frac{2^p \\, g(h_1/2) - g(h_1)}{2^p - 1}$$
            </div>
            <p>Khusus untuk rumus orde $O(h^2)$ ($p = 2$), kita peroleh $G = \\frac{4 g(h/2) - g(h)}{3}$ yang meningkatkan akurasi dari $O(h^2)$ menjadi <strong>$O(h^4)$</strong>!</p>
          `,
          python: `def richardson(g_h1, g_h2, p=2):
    # Untuk h2 = h1 / 2
    return (2**p * g_h2 - g_h1) / (2**p - 1)

print("Slide 13 (e^-x)'' at x=1:", round(richardson(0.380610, 0.371035, p=2), 6))
print("Slide 15 f'(0)          :", round(richardson(0.8918, 0.9675, p=2), 4))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Richardson Extrapolation pada (e⁻ˣ)'' di x = 1 (Slide 12–13)",
          scope: ["Richardson Extrapolation"],
          skill: "Easy",
          source: "Slide",
          problem: "Dari Tabel 1 (perhitungan presisi 6-digit dengan central difference $O(h^2)$ untuk $(e^{-x})''$ di $x=1$), diketahui $g(0.64) = 0.380610$ dan $g(0.32) = 0.371035$. Terapkan Richardson Extrapolation untuk mendapatkan hampiran orde $O(h^4)$.",
          solution: `
            <p>Karena menggunakan <em>central difference</em> $O(h^2)$, error dominannya berorde $p = 2$ ($E(h) = c_1 h^2 + c_2 h^4 + \\dots$). Dengan $h_1 = 0.64$ dan $h_2 = 0.32 = h_1/2$:</p>
            $$G = \\frac{2^2 g(0.32) - g(0.64)}{2^2 - 1} = \\frac{4(0.371035) - 0.380610}{3} = \\frac{1.484140 - 0.380610}{3} = 0.367843$$
            <p>Nilai eksaknya adalah $e^{-1} = 0.367879$. Dengan hanya presisi 6-digit dan $h$ besar, Richardson memberi hasil seakurat perhitungan 8-digit terbaik di tabel!</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Meningkatkan Akurasi f'(0) dari Data Example 1 (Example 2 Slide 14–15)",
          scope: ["Richardson Extrapolation", "Forward Difference"],
          skill: "Medium",
          source: "Slide",
          problem: "Gunakan data pada Example 1 ($x = [0, 0.1, 0.2, 0.3, 0.4]$, $f(x) = [0, 0.0819, 0.1341, 0.1646, 0.1797]$) untuk menghitung $f'(0)$ seakurat mungkin menggunakan Richardson Extrapolation.",
          solution: `
            <p><strong>Langkah 1 — Hitung dua hampiran Forward Difference $O(h^2)$ dengan $h_1 = 0.2$ dan $h_2 = 0.1$:</strong></p>
            $$g(0.2) = \\frac{-3f(0) + 4f(0.2) - f(0.4)}{2(0.2)} = \\frac{0 + 4(0.1341) - 0.1797}{0.4} = 0.8918$$
            $$g(0.1) = \\frac{-3f(0) + 4f(0.1) - f(0.2)}{2(0.1)} = \\frac{0 + 4(0.0819) - 0.1341}{0.2} = 0.9675$$
            <p><strong>Langkah 2 — Terapkan Richardson Extrapolation ($p = 2$):</strong></p>
            $$f'(0) \\approx G = \\frac{2^2 g(0.1) - g(0.2)}{2^2 - 1} = \\frac{4(0.9675) - 0.8918}{3} = 0.9927$$
            <p>Hasil $0.9927$ kini memiliki ketelitian $O(h^4)$.</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Richardson Extrapolation untuk f'(1) dari cos(x)",
          skill: "Easy",
          source: "Tambahan",
          problem: "Diketahui central difference $O(h^2)$ untuk turunan $\\sin(x)$ di $x = 1$ menghasilkan $g(0.2) = 0.536704$ dan $g(0.1) = 0.539402$. Hitung hasil Richardson Extrapolation dan bandingkan dengan nilai eksak $\\cos(1) = 0.540302$.",
          solution: `
            $$G = \\frac{4(0.539402) - 0.536704}{3} = \\frac{2.157608 - 0.536704}{3} = 0.540301$$
            <p>Hanya meleset $0.000001$ dari nilai eksak $\\cos(1) = 0.540302$!</p>
          `
        }
      ]
    },
    {
      id: "6-3",
      code: "6.3",
      title: "Derivatives by Polynomial Interpolation (Data Tidak Seragam)",
      conceptMap: [
        "Data Jarak Tidak Seragam",
        "Pilih n+1 Titik Terdekat",
        "Cocokkan Polinomial Pₙ(x)",
        "Turunkan Pₙ'(x) & Pₙ''(x)"
      ],
      sections: [
        {
          title: "Konsep Turunan lewat Polinomial Interpolan",
          content: `
            <p>Rumus <em>finite difference</em> mensyaratkan jarak antar titik $x$ seragam ($h$ tetap). Jika data berada pada <strong>interval $x$ yang tidak seragam (uneven intervals)</strong>, kita menggunakan <strong>Polynomial Interpolant</strong>:</p>
            <ol class="step-list">
              <li>Pilih $n+1$ titik data terdekat di sekitar titik $x$ yang ditanyakan.</li>
              <li>Cocokkan polinomial derajat $n$: $P_n(x) = a_0 + a_1 x + a_2 x^2 + \\cdots + a_n x^n$ (bisa diselesaikan lewat sistem persamaan linear atau <em>normal equations</em>).</li>
              <li>Turunkan polinomial tersebut secara analitik ($P'_n(x), P''_n(x)$) lalu substitusikan nilai $x$.</li>
            </ol>
            <p><em>Catatan:</em> Untuk data yang berjarak seragam, metode interpolasi polinomial menghasilkan nilai yang <strong>identik</strong> dengan rumus finite difference.</p>
          `,
          python: `import numpy as np

# Contoh Slide 19-20: 3 titik terdekat dari x = 2
x = np.array([1.9, 2.1, 2.4])
y = np.array([1.3961, 1.5432, 1.7349])

# Polinomial kuadratik P2(x) = a2*x^2 + a1*x + a0
a2, a1, a0 = np.polyfit(x, y, 2)
print(f"a0={a0:.4f}, a1={a1:.4f}, a2={a2:.4f}")
print(f"f'(2)  ≈ {a1 + 2*a2*2:.4f}")
print(f"f''(2) ≈ {2*a2:.4f}")`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Turunan Data Tidak Seragam di x = 2 (Example 3 Slide 19–20)",
          scope: ["Polynomial Interpolant", "Normal Equations"],
          skill: "Medium",
          source: "Slide",
          problem: "Diberikan data tak seragam:<br/>$x = [1.5,\\; 1.9,\\; 2.1,\\; 2.4,\\; 2.6,\\; 3.1]$, $f(x) = [1.0628,\\; 1.3961,\\; 1.5432,\\; 1.7349,\\; 1.8423,\\; 2.0397]$.<br/>Hitung $f'(2)$ dan $f''(2)$ menggunakan interpolasi polinomial pada <strong>3 titik tetangga terdekat</strong>.",
          solution: `
            <p><strong>Langkah 1 — Pilih 3 titik terdekat dari $x = 2$:</strong><br/>
            Yaitu $(1.9, 1.3961)$, $(2.1, 1.5432)$, dan $(2.4, 1.7349)$. Polinomial kuadratiknya adalah $P_2(x) = a_0 + a_1 x + a_2 x^2$.</p>
            <p><strong>Langkah 2 — Susun Normal Equations (matriks $3 \\times 3$):</strong></p>
            $$\\begin{bmatrix} n & \\sum x_i & \\sum x_i^2 \\\\ \\sum x_i & \\sum x_i^2 & \\sum x_i^3 \\\\ \\sum x_i^2 & \\sum x_i^3 & \\sum x_i^4 \\end{bmatrix} \\begin{bmatrix} a_0 \\\\ a_1 \\\\ a_2 \\end{bmatrix} = \\begin{bmatrix} \\sum y_i \\\\ \\sum y_i x_i \\\\ \\sum y_i x_i^2 \\end{bmatrix}$$
            <p>Substitusi data 3 titik tersebut:</p>
            $$\\begin{bmatrix} 3 & 6.4 & 13.78 \\\\ 6.4 & 13.78 & 29.944 \\\\ 13.78 & 29.944 & 65.6578 \\end{bmatrix} \\begin{bmatrix} a_0 \\\\ a_1 \\\\ a_2 \\end{bmatrix} = \\begin{bmatrix} 4.6742 \\\\ 10.0571 \\\\ 21.8385 \\end{bmatrix}$$
            <p><strong>Langkah 3 — Selesaikan sistem linear:</strong><br/>
            Diperoleh $[a_0,\\; a_1,\\; a_2]^T = [-0.7714,\\; 1.5075,\\; -0.1930]^T$.</p>
            <p><strong>Langkah 4 — Turunkan $P_2(x)$ dan evaluasi di $x = 2$:</strong></p>
            $$f'(2) \\approx P'_2(2) = a_1 + 2a_2(2) = 1.5075 + 2(-0.1930)(2) = 0.7355$$
            $$f''(2) \\approx P''_2(2) = 2a_2 = 2(-0.1930) = -0.3860$$
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 — Turunan Data Tidak Seragam 3 Titik",
          skill: "Easy",
          source: "Tambahan",
          problem: "Diketahui tiga titik tak seragam: $(0, 1)$, $(1, 3)$, dan $(3, 13)$. Cari $f'(1.5)$ dan $f''(1.5)$ dengan mencocokkan polinomial kuadratik $P_2(x) = a_0 + a_1 x + a_2 x^2$.",
          solution: `
            <p>Substitusi ketiga titik: $a_0 = 1$, $a_0 + a_1 + a_2 = 3 \\implies a_1 + a_2 = 2$, dan $1 + 3a_1 + 9a_2 = 13 \\implies a_1 + 3a_2 = 4$.<br/>
            Didapat $a_2 = 1$ dan $a_1 = 1$, sehingga $P_2(x) = 1 + x + x^2$.<br/>
            Maka $f'(1.5) \\approx 1 + 2(1.5) = 4$ dan $f''(1.5) \\approx 2(1) = 2$.</p>
          `
        }
      ]
    }
  ]
});
