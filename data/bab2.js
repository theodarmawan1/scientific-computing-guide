window.CHAPTERS.push({
  number: 2,
  title: "System of Linear Equations",
  summary: "Penyelesaian sistem persamaan linear Ax = b dengan metode langsung (Eliminasi Gauss, Dekomposisi LU / Doolittle, Gauss-Jordan), teknik Pivoting (Diagonal Dominance & Scaled Row Pivoting), serta metode iteratif Gauss-Seidel — lengkap dengan perubahan matriks di tiap langkah.",
  subbabs: [
    {
      id: "2-1",
      code: "2.1",
      title: "Notasi Persamaan Linear & Eliminasi Gauss",
      conceptMap: [
        "Sistem Ax = b",
        "Augmented Matrix [A|b]",
        "Forward Elimination (Tiap Baris)",
        "Matriks Segitiga Atas U",
        "Back Substitution → x"
      ],
      sections: [
        {
          title: "Notasi Sistem Persamaan Linear & Ringkasan Metode Langsung",
          content: `
            <p>Sekumpulan $n$ persamaan linear dengan $n$ variabel $x_1, x_2, \\dots, x_n$ dapat ditulis dalam bentuk matriks $\\mathbf{Ax} = \\mathbf{b}$:</p>
            <div class="formula-card">
              $$\\begin{bmatrix} a_{11} & a_{12} & \\cdots & a_{1n} \\\\ a_{21} & a_{22} & \\cdots & a_{2n} \\\\ \\vdots & & \\ddots & \\vdots \\\\ a_{n1} & a_{n2} & \\cdots & a_{nn} \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\\\ \\vdots \\\\ x_n \\end{bmatrix} = \\begin{bmatrix} b_1 \\\\ b_2 \\\\ \\vdots \\\\ b_n \\end{bmatrix}$$
            </div>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Metode</th><th>Bentuk Awal</th><th>Bentuk Akhir</th><th>Keterangan</th></tr></thead>
                <tbody>
                  <tr><td><strong>Gauss Elimination</strong></td><td>$\\mathbf{Ax} = \\mathbf{b}$</td><td>$\\mathbf{Ux} = \\mathbf{c}$</td><td>$\\mathbf{U}$ = matriks segitiga atas</td></tr>
                  <tr><td><strong>LU Decomposition</strong></td><td>$\\mathbf{Ax} = \\mathbf{b}$</td><td>$\\mathbf{LUx} = \\mathbf{b}$</td><td>$\\mathbf{L}$ = segitiga bawah, $\\mathbf{U}$ = segitiga atas</td></tr>
                  <tr><td><strong>Gauss-Jordan Elimination</strong></td><td>$\\mathbf{Ax} = \\mathbf{b}$</td><td>$\\mathbf{Ix} = \\mathbf{c}$</td><td>$\\mathbf{I}$ = matriks identitas (solusi langsung terbaca)</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: "Dua Fase Eliminasi Gauss (Step-by-Step)",
          content: `
            <p><strong>Fase 1 — Forward Elimination:</strong> mengubah $[\\mathbf{A}|\\mathbf{b}]$ menjadi matriks segitiga atas $[\\mathbf{U}|\\mathbf{c}]$ kolom demi kolom dari kiri ke kanan:</p>
            <ol class="step-list">
              <li>Pilih baris pivot $k$ (elemen diagonal $a_{kk}$).</li>
              <li>Untuk setiap baris $i > k$ di bawahnya, hitung <em>row multiplier</em> $l_{ik} = \\dfrac{a_{ik}}{a_{kk}}$.</li>
              <li>Perbarui baris $i$: $R_i \\leftarrow R_i - l_{ik} \\cdot R_k$. Ini menjamin elemen kolom ke-$k$ pada baris $i$ menjadi tepat $0$.</li>
            </ol>
            <p><strong>Fase 2 — Back Substitution:</strong> hitung variabel dari baris paling bawah ($x_n$) naik ke baris paling atas ($x_1$):</p>
            <div class="formula-card">
              $$x_3 = \\frac{b''_3}{a''_{33}}, \\qquad x_2 = \\frac{b'_2 - a'_{23}x_3}{a'_{22}}, \\qquad x_1 = \\frac{b_1 - a_{12}x_2 - a_{13}x_3}{a_{11}}$$
            </div>
          `,
          python: `import numpy as np

def gauss_elimination(A, b):
    A, b = A.astype(float).copy(), b.astype(float).copy()
    n = len(b)
    for k in range(n - 1):
        for i in range(k + 1, n):
            lam = A[i, k] / A[k, k]
            A[i, k:] -= lam * A[k, k:]
            b[i] -= lam * b[k]
    x = np.zeros(n)
    for k in range(n - 1, -1, -1):
        x[k] = (b[k] - np.dot(A[k, k+1:], x[k+1:])) / A[k, k]
    return x`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Eliminasi Gauss Sistem 3×3 (Example 1 Slide — Lengkap Tiap Matriks)",
          scope: ["Gauss Elimination", "Back Substitution"],
          skill: "Easy",
          source: "Slide",
          problem: "Selesaikan sistem persamaan linear berikut menggunakan Eliminasi Gauss:<br/>$$\\begin{aligned} x + y + z &= 4 \\\\ x - y - z &= -2 \\\\ 2x + 8y + z &= 19 \\end{aligned}$$",
          solution: `
            <p><strong>Langkah 1 — Susun Augmented Matrix awal $[\\mathbf{A}|\\mathbf{b}]$:</strong></p>
            $$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 4 \\\\ 1 & -1 & -1 & -2 \\\\ 2 & 8 & 1 & 19 \\end{array}\\right]$$
            <p><strong>Langkah 2 — Eliminasi Kolom 1, Baris 2 (nolkan $a_{21} = 1$ dengan pivot $a_{11} = 1$):</strong><br/>
            Hitung pengali: $l_{21} = \\frac{a_{21}}{a_{11}} = \\frac{1}{1} = 1$.<br/>
            Operasi $R_2 \\leftarrow R_2 - 1 \\cdot R_1$ per elemen:<br/>
            $[1 - 1(1),\\; -1 - 1(1),\\; -1 - 1(1) \\mid -2 - 1(4)] = [0,\\; -2,\\; -2 \\mid -6]$.<br/>
            Matriks berubah menjadi:</p>
            $$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 4 \\\\ 0 & -2 & -2 & -6 \\\\ 2 & 8 & 1 & 19 \\end{array}\\right]$$
            <p><strong>Langkah 3 — Eliminasi Kolom 1, Baris 3 (nolkan $a_{31} = 2$ dengan pivot $a_{11} = 1$):</strong><br/>
            Hitung pengali: $l_{31} = \\frac{a_{31}}{a_{11}} = \\frac{2}{1} = 2$.<br/>
            Operasi $R_3 \\leftarrow R_3 - 2 \\cdot R_1$ per elemen:<br/>
            $[2 - 2(1),\\; 8 - 2(1),\\; 1 - 2(1) \\mid 19 - 2(4)] = [0,\\; 6,\\; -1 \\mid 11]$.<br/>
            Matriks berubah menjadi:</p>
            $$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 4 \\\\ 0 & -2 & -2 & -6 \\\\ 0 & 6 & -1 & 11 \\end{array}\\right]$$
            <p><strong>Langkah 4 — Eliminasi Kolom 2, Baris 3 (nolkan $a'_{32} = 6$ dengan pivot $a'_{22} = -2$):</strong><br/>
            Hitung pengali: $l_{32} = \\frac{a'_{32}}{a'_{22}} = \\frac{6}{-2} = -3$.<br/>
            Operasi $R_3 \\leftarrow R_3 - (-3) \\cdot R_2 = R_3 + 3 \\cdot R_2$ per elemen:<br/>
            $[0 + 3(0),\\; 6 + 3(-2),\\; -1 + 3(-2) \\mid 11 + 3(-6)] = [0,\\; 0,\\; -7 \\mid -7]$.<br/>
            Matriks segitiga atas akhir $[\\mathbf{U}|\\mathbf{c}]$ dan catatan pengali $\\mathbf{L}$:</p>
            $$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 4 \\\\ 0 & -2 & -2 & -6 \\\\ 0 & 0 & -7 & -7 \\end{array}\\right], \\qquad \\mathbf{L} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 0 \\\\ 2 & -3 & 1 \\end{bmatrix}$$
            <p><strong>Langkah 5 — Back Substitution (dari baris 3 ke baris 1):</strong></p>
            $$\\begin{aligned}
            \\text{Baris 3: } -7z &= -7 \\implies z = \\frac{-7}{-7} = \\mathbf{1} \\\\[4pt]
            \\text{Baris 2: } -2y - 2(1) &= -6 \\implies -2y = -4 \\implies y = \\frac{-4}{-2} = \\mathbf{2} \\\\[4pt]
            \\text{Baris 1: } x + 2 + 1 &= 4 \\implies x = 4 - 3 = \\mathbf{1}
            \\end{aligned}$$
            <p><strong>Solusi akhir:</strong> $x = 1,\\; y = 2,\\; z = 1$.</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Eliminasi Gauss Sistem 3×3 dengan Pecahan",
          scope: ["Gauss Elimination"],
          skill: "Easy",
          source: "Tambahan",
          problem: "Selesaikan sistem berikut dengan Eliminasi Gauss:<br/>$$\\begin{aligned} 2x_1 + x_2 - x_3 &= 8 \\\\ -3x_1 - x_2 + 2x_3 &= -11 \\\\ -2x_1 + x_2 + 2x_3 &= -3 \\end{aligned}$$",
          solution: `
            <p><strong>Augmented Matrix awal:</strong></p>
            $$\\left[\\begin{array}{ccc|c} 2 & 1 & -1 & 8 \\\\ -3 & -1 & 2 & -11 \\\\ -2 & 1 & 2 & -3 \\end{array}\\right]$$
            <p><strong>Langkah 1 — Nolkan $a_{21} = -3$ ($l_{21} = -3/2 = -1.5$):</strong><br/>
            $R_2 \\leftarrow R_2 - (-1.5)R_1 = R_2 + 1.5 R_1 = [0,\\; 0.5,\\; 0.5 \\mid 1]$:</p>
            $$\\left[\\begin{array}{ccc|c} 2 & 1 & -1 & 8 \\\\ 0 & 0.5 & 0.5 & 1 \\\\ -2 & 1 & 2 & -3 \\end{array}\\right]$$
            <p><strong>Langkah 2 — Nolkan $a_{31} = -2$ ($l_{31} = -2/2 = -1$):</strong><br/>
            $R_3 \\leftarrow R_3 - (-1)R_1 = R_3 + R_1 = [0,\\; 2,\\; 1 \\mid 5]$:</p>
            $$\\left[\\begin{array}{ccc|c} 2 & 1 & -1 & 8 \\\\ 0 & 0.5 & 0.5 & 1 \\\\ 0 & 2 & 1 & 5 \\end{array}\\right]$$
            <p><strong>Langkah 3 — Nolkan $a'_{32} = 2$ dengan pivot $a'_{22} = 0.5$ ($l_{32} = 2 / 0.5 = 4$):</strong><br/>
            $R_3 \\leftarrow R_3 - 4 R_2 = [0,\\; 2 - 4(0.5),\\; 1 - 4(0.5) \\mid 5 - 4(1)] = [0,\\; 0,\\; -1 \\mid 1]$:</p>
            $$\\left[\\begin{array}{ccc|c} 2 & 1 & -1 & 8 \\\\ 0 & 0.5 & 0.5 & 1 \\\\ 0 & 0 & -1 & 1 \\end{array}\\right]$$
            <p><strong>Langkah 4 — Back Substitution:</strong></p>
            $$\\begin{aligned}
            -x_3 = 1 &\\implies x_3 = \\mathbf{-1} \\\\
            0.5x_2 + 0.5(-1) = 1 &\\implies 0.5x_2 = 1.5 \\implies x_2 = \\mathbf{3} \\\\
            2x_1 + 3 - (-1) = 8 &\\implies 2x_1 = 4 \\implies x_1 = \\mathbf{2}
            \\end{aligned}$$
          `,
          python: `import numpy as np
A = np.array([[2,1,-1],[-3,-1,2],[-2,1,2]], float)
b = np.array([8,-11,-3], float)
print("Solusi:", np.linalg.solve(A, b))`
        },
        {
          no: "Contoh 3",
          title: "Eliminasi Gauss dengan Pertukaran Baris (Pivot Awal Nol)",
          scope: ["Gauss Elimination", "Row Swap"],
          skill: "Medium",
          source: "Tambahan",
          problem: "Selesaikan:<br/>$$\\begin{aligned} 0x_1 + 2x_2 + x_3 &= 4 \\\\ x_1 + x_2 + 2x_3 &= 6 \\\\ 2x_1 + x_2 + x_3 &= 7 \\end{aligned}$$",
          solution: `
            <p><strong>Augmented Matrix awal:</strong></p>
            $$\\left[\\begin{array}{ccc|c} 0 & 2 & 1 & 4 \\\\ 1 & 1 & 2 & 6 \\\\ 2 & 1 & 1 & 7 \\end{array}\\right]$$
            <p><strong>Langkah 1 — Karena $a_{11} = 0$, tukar Baris 1 dan Baris 2 ($R_1 \\leftrightarrow R_2$):</strong></p>
            $$\\left[\\begin{array}{ccc|c} 1 & 1 & 2 & 6 \\\\ 0 & 2 & 1 & 4 \\\\ 2 & 1 & 1 & 7 \\end{array}\\right]$$
            <p><strong>Langkah 2 — Nolkan $a_{31} = 2$ ($l_{31} = 2/1 = 2$, $R_3 \\leftarrow R_3 - 2R_1$):</strong><br/>
            $R_3 = [2-2,\\; 1-2,\\; 1-4 \\mid 7-12] = [0,\\; -1,\\; -3 \\mid -5]$:</p>
            $$\\left[\\begin{array}{ccc|c} 1 & 1 & 2 & 6 \\\\ 0 & 2 & 1 & 4 \\\\ 0 & -1 & -3 & -5 \\end{array}\\right]$$
            <p><strong>Langkah 3 — Nolkan $a'_{32} = -1$ ($l_{32} = -1/2 = -0.5$, $R_3 \\leftarrow R_3 + 0.5 R_2$):</strong><br/>
            $R_3 = [0,\\; -1+1,\\; -3+0.5 \\mid -5+2] = [0,\\; 0,\\; -2.5 \\mid -3]$:</p>
            $$\\left[\\begin{array}{ccc|c} 1 & 1 & 2 & 6 \\\\ 0 & 2 & 1 & 4 \\\\ 0 & 0 & -2.5 & -3 \\end{array}\\right]$$
            <p><strong>Langkah 4 — Back Substitution:</strong></p>
            $$\\begin{aligned}
            x_3 &= \\frac{-3}{-2.5} = \\mathbf{1.2} \\\\
            x_2 &= \\frac{4 - 1.2}{2} = \\mathbf{1.4} \\\\
            x_1 &= 6 - 1.4 - 2(1.2) = \\mathbf{2.2}
            \\end{aligned}$$
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 22 No. 1) — Eliminasi Gauss 5×5",
          skill: "Medium",
          source: "Slide",
          problem: "Gunakan Eliminasi Gauss untuk menyelesaikan $\\mathbf{Ax} = \\mathbf{b}$ dengan:<br/>$$\\mathbf{A} = \\begin{bmatrix} 0 & 0 & 2 & 1 & 2 \\\\ 0 & 1 & 0 & 2 & -1 \\\\ 1 & 2 & 0 & -2 & 0 \\\\ 0 & 0 & 0 & -1 & 1 \\\\ 0 & 1 & -1 & 1 & -1 \\end{bmatrix}, \\qquad \\mathbf{b} = \\begin{bmatrix} 1 \\\\ 1 \\\\ -4 \\\\ -2 \\\\ -1 \\end{bmatrix}$$",
          solution: `
            <p><strong>Langkah 1 — Tukar urutan baris ($R_3, R_2, R_1, R_5, R_4$) agar tidak ada pivot nol:</strong></p>
            $$\\left[\\begin{array}{ccccc|c} 1 & 2 & 0 & -2 & 0 & -4 \\\\ 0 & 1 & 0 & 2 & -1 & 1 \\\\ 0 & 0 & 2 & 1 & 2 & 1 \\\\ 0 & 1 & -1 & 1 & -1 & -1 \\\\ 0 & 0 & 0 & -1 & 1 & -2 \\end{array}\\right]$$
            <p><strong>Langkah 2 — $R_4 \\leftarrow R_4 - R_2$:</strong></p>
            $$\\left[\\begin{array}{ccccc|c} 1 & 2 & 0 & -2 & 0 & -4 \\\\ 0 & 1 & 0 & 2 & -1 & 1 \\\\ 0 & 0 & 2 & 1 & 2 & 1 \\\\ 0 & 0 & -1 & -1 & 0 & -2 \\\\ 0 & 0 & 0 & -1 & 1 & -2 \\end{array}\\right]$$
            <p><strong>Langkah 3 — $R_4 \\leftarrow R_4 + 0.5 R_3$:</strong></p>
            $$\\left[\\begin{array}{ccccc|c} 1 & 2 & 0 & -2 & 0 & -4 \\\\ 0 & 1 & 0 & 2 & -1 & 1 \\\\ 0 & 0 & 2 & 1 & 2 & 1 \\\\ 0 & 0 & 0 & -0.5 & 1 & -1.5 \\\\ 0 & 0 & 0 & -1 & 1 & -2 \\end{array}\\right]$$
            <p><strong>Langkah 4 — $R_5 \\leftarrow R_5 - 2 R_4$:</strong></p>
            $$\\left[\\begin{array}{ccccc|c} 1 & 2 & 0 & -2 & 0 & -4 \\\\ 0 & 1 & 0 & 2 & -1 & 1 \\\\ 0 & 0 & 2 & 1 & 2 & 1 \\\\ 0 & 0 & 0 & -0.5 & 1 & -1.5 \\\\ 0 & 0 & 0 & 0 & -1 & 1 \\end{array}\\right]$$
            <p><strong>Langkah 5 — Back Substitution:</strong></p>
            $$\\begin{aligned}
            x_5 &= -1 \\\\
            x_4 &= 1 \\\\
            x_3 &= 1 \\\\
            x_2 &= -2 \\\\
            x_1 &= 2
            \\end{aligned}$$
            <p>Jadi $\\mathbf{x} = [2, -2, 1, 1, -1]^T$.</p>
          `
        }
      ]
    },
    {
      id: "2-2",
      code: "2.2",
      title: "Dekomposisi LU (Doolittle) & Eliminasi Gauss-Jordan",
      conceptMap: [
        "Faktorisasi A = LU",
        "Doolittle (Lᵢᵢ=1), Crout, Choleski",
        "Eliminasi Bertahap → L & U",
        "Forward Sub Ly = b",
        "Back Sub Ux = y & Gauss-Jordan"
      ],
      sections: [
        {
          title: "Konsep LU Decomposition, Doolittle & Tiga Varian Utama",
          content: `
            <p>Setiap matriks persegi $\\mathbf{A}$ (tanpa pivoting) dapat difaktorkan menjadi $\\mathbf{A} = \\mathbf{LU}$. Tiga syarat umum agar faktorisasi menjadi unik:</p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Nama Dekomposisi</th><th>Constraint (Syarat)</th></tr></thead>
                <tbody>
                  <tr><td><strong>Doolittle's decomposition</strong></td><td>$L_{ii} = 1, \\quad i = 1, 2, \\dots, n$</td></tr>
                  <tr><td><strong>Crout's decomposition</strong></td><td>$U_{ii} = 1, \\quad i = 1, 2, \\dots, n$</td></tr>
                  <tr><td><strong>Choleski's decomposition</strong></td><td>$\\mathbf{L} = \\mathbf{U}^T$</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Alur 3 Tahap:</strong> (1) Dekomposisi $\\mathbf{A} = \\mathbf{LU}$ dengan Eliminasi Gauss (pengali eliminasi langsung disimpan ke $\\mathbf{L}$, hasil segitiga atas menjadi $\\mathbf{U}$); (2) <strong>Forward Substitution</strong> $\\mathbf{Ly} = \\mathbf{b}$ memakai $y_1 = b_1$, $y_k = b_k - \\sum_{j=1}^{k-1} L_{kj} y_j$; (3) <strong>Back Substitution</strong> $\\mathbf{Ux} = \\mathbf{y}$.</p>
          `
        },
        {
          title: "Eliminasi Gauss-Jordan",
          content: `
            <p>Pada <strong>Gauss-Jordan</strong>, kita menormalkan setiap pivot menjadi $1$ dan mengenolkan elemen <strong>baik di bawah maupun di atas pivot</strong> hingga menjadi $[\\mathbf{I} \\mid \\mathbf{c}]$, sehingga $\\mathbf{x} = \\mathbf{c}$ langsung terbaca tanpa <em>back substitution</em>.</p>
          `,
          python: `import numpy as np
def doolittle_lu(A):
    n = A.shape[0]
    L, U = np.eye(n), A.astype(float).copy()
    for k in range(n - 1):
        for i in range(k + 1, n):
            L[i, k] = U[i, k] / U[k, k]
            U[i, k:] -= L[i, k] * U[k, k:]
    return L, U`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Doolittle's Decomposition 3×3 (Example 2 Slide — Lengkap Tiap Perubahan Matriks)",
          scope: ["LU Decomposition", "Doolittle"],
          skill: "Medium",
          source: "Slide",
          problem: "Gunakan metode Dekomposisi Doolittle untuk menyelesaikan $\\mathbf{Ax} = \\mathbf{b}$ dengan:<br/>$$\\mathbf{A} = \\begin{bmatrix} 1 & 4 & 1 \\\\ 1 & 6 & -1 \\\\ 2 & -1 & 2 \\end{bmatrix}, \\qquad \\mathbf{b} = \\begin{bmatrix} 7 \\\\ 13 \\\\ 5 \\end{bmatrix}$$",
          solution: `
            <p><strong>Kondisi Awal:</strong> Kita siapkan $\\mathbf{L} = \\mathbf{I}$ dan $\\mathbf{U} = \\mathbf{A}$:</p>
            $$\\mathbf{L} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}, \\qquad \\mathbf{U} = \\begin{bmatrix} 1 & 4 & 1 \\\\ 1 & 6 & -1 \\\\ 2 & -1 & 2 \\end{bmatrix}$$
            <p><strong>Langkah 1a — Pass 1, Eliminasi $A_{21} = 1$ (pivot $A_{11} = 1$):</strong><br/>
            Hitung pengali: $L_{21} = \\frac{1}{1} = 1$.<br/>
            Operasi $R_2 \\leftarrow R_2 - 1 \\cdot R_1$:<br/>
            $[1 - 1(1),\\; 6 - 1(4),\\; -1 - 1(1)] = [0,\\; 2,\\; -2]$.<br/>
            Bentuk matriks $\\mathbf{L}$ dan $\\mathbf{U}$ setelah eliminasi $A_{21}$:</p>
            $$\\mathbf{L} = \\begin{bmatrix} 1 & 0 & 0 \\\\ \\mathbf{1} & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}, \\qquad \\mathbf{U} = \\begin{bmatrix} 1 & 4 & 1 \\\\ \\mathbf{0} & \\mathbf{2} & \\mathbf{-2} \\\\ 2 & -1 & 2 \\end{bmatrix}$$
            <p><strong>Langkah 1b — Pass 1, Eliminasi $A_{31} = 2$ (pivot $A_{11} = 1$):</strong><br/>
            Hitung pengali: $L_{31} = \\frac{2}{1} = 2$.<br/>
            Operasi $R_3 \\leftarrow R_3 - 2 \\cdot R_1$:<br/>
            $[2 - 2(1),\\; -1 - 2(4),\\; 2 - 2(1)] = [0,\\; -9,\\; 0]$.<br/>
            Bentuk matriks $\\mathbf{L}$, $\\mathbf{U}$, serta bentuk gabungan $[\\mathbf{L}\\backslash\\mathbf{U}]$ setelah Pass 1:</p>
            $$\\mathbf{L} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 0 \\\\ \\mathbf{2} & 0 & 1 \\end{bmatrix}, \\qquad \\mathbf{U} = \\begin{bmatrix} 1 & 4 & 1 \\\\ 0 & 2 & -2 \\\\ \\mathbf{0} & \\mathbf{-9} & \\mathbf{0} \\end{bmatrix}, \\qquad \\mathbf{A}' = \\begin{bmatrix} 1 & 4 & 1 \\\\ 1 & 2 & -2 \\\\ 2 & -9 & 0 \\end{bmatrix}$$
            <p><strong>Langkah 2 — Pass 2, Eliminasi $A'_{32} = -9$ (pivot $A'_{22} = 2$):</strong><br/>
            Hitung pengali: $L_{32} = \\frac{-9}{2} = -4.5$.<br/>
            Operasi $R_3 \\leftarrow R_3 - (-4.5) \\cdot R_2 = R_3 + 4.5 \\cdot R_2$:<br/>
            $[0 + 4.5(0),\\; -9 + 4.5(2),\\; 0 + 4.5(-2)] = [0,\\; 0,\\; -9]$.<br/>
            Hasil dekomposisi lengkap $\\mathbf{L}$ dan $\\mathbf{U}$ (serta $[\\mathbf{L}\\backslash\\mathbf{U}]$):</p>
            $$\\mathbf{L} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 0 \\\\ 2 & \\mathbf{-4.5} & 1 \\end{bmatrix}, \\qquad \\mathbf{U} = \\begin{bmatrix} 1 & 4 & 1 \\\\ 0 & 2 & -2 \\\\ 0 & \\mathbf{0} & \\mathbf{-9} \\end{bmatrix}$$
            <p><strong>Langkah 3 — Forward Substitution ($\\mathbf{Ly} = \\mathbf{b}$):</strong></p>
            $$[\\mathbf{L}|\\mathbf{b}] = \\left[\\begin{array}{ccc|c} 1 & 0 & 0 & 7 \\\\ 1 & 1 & 0 & 13 \\\\ 2 & -4.5 & 1 & 5 \\end{array}\\right]$$
            $$\\begin{aligned}
            y_1 &= 7 \\\\
            1(7) + y_2 = 13 &\\implies y_2 = 13 - 7 = \\mathbf{6} \\\\
            2(7) - 4.5(6) + y_3 = 5 &\\implies y_3 = 5 - 14 + 27 = \\mathbf{18}
            \\end{aligned}$$
            <p><strong>Langkah 4 — Back Substitution ($\\mathbf{Ux} = \\mathbf{y}$):</strong></p>
            $$[\\mathbf{U}|\\mathbf{y}] = \\left[\\begin{array}{ccc|c} 1 & 4 & 1 & 7 \\\\ 0 & 2 & -2 & 6 \\\\ 0 & 0 & -9 & 18 \\end{array}\\right]$$
            $$\\begin{aligned}
            -9x_3 = 18 &\\implies x_3 = \\frac{18}{-9} = \\mathbf{-2} \\\\
            2x_2 - 2(-2) = 6 &\\implies 2x_2 = 2 \\implies x_2 = \\mathbf{1} \\\\
            x_1 + 4(1) + 1(-2) = 7 &\\implies x_1 = 7 - 4 + 2 = \\mathbf{5}
            \\end{aligned}$$
            <p><strong>Solusi akhir:</strong> $x_1 = 5,\\; x_2 = 1,\\; x_3 = -2$.</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Eliminasi Gauss-Jordan 2×2 (Example 3 Slide)",
          scope: ["Gauss-Jordan"],
          skill: "Super Easy",
          source: "Slide",
          problem: "Selesaikan $2x_1 + 3x_2 = 7$ dan $4x_1 + 5x_2 = 13$ dengan metode Gauss-Jordan.",
          solution: `
            <p><strong>Matriks awal:</strong> $\\left[\\begin{array}{cc|c} 2 & 3 & 7 \\\\ 4 & 5 & 13 \\end{array}\\right]$</p>
            <p><strong>Langkah a ($R_1 \\leftarrow \\frac{1}{2} R_1$):</strong> $\\left[\\begin{array}{cc|c} 1 & 3/2 & 7/2 \\\\ 4 & 5 & 13 \\end{array}\\right]$</p>
            <p><strong>Langkah b ($R_2 \\leftarrow R_2 - 4 R_1$):</strong> $[4-4,\\; 5-6 \\mid 13-14] = [0,\\; -1 \\mid -1]$ $\\implies \\left[\\begin{array}{cc|c} 1 & 3/2 & 7/2 \\\\ 0 & -1 & -1 \\end{array}\\right]$</p>
            <p><strong>Langkah c ($R_2 \\leftarrow -R_2$):</strong> $\\left[\\begin{array}{cc|c} 1 & 3/2 & 7/2 \\\\ 0 & 1 & 1 \\end{array}\\right]$</p>
            <p><strong>Langkah d ($R_1 \\leftarrow R_1 - \\frac{3}{2} R_2$):</strong> $[1-0,\\; \\frac{3}{2}-\\frac{3}{2} \\mid \\frac{7}{2}-\\frac{3}{2}] = [1,\\; 0 \\mid 2]$ $\\implies \\left[\\begin{array}{cc|c} 1 & 0 & 2 \\\\ 0 & 1 & 1 \\end{array}\\right]$</p>
            <p><strong>Solusi langsung terbaca:</strong> $x_1 = 2,\\; x_2 = 1$.</p>
          `
        },
        {
          no: "Contoh 3",
          title: "Dekomposisi Doolittle untuk Matriks 3×3 dengan Dua Vektor b Berbeda",
          scope: ["LU Decomposition", "Doolittle"],
          skill: "Medium",
          source: "Tambahan",
          problem: "Dekomposisikan $\\mathbf{A} = \\begin{bmatrix} 2 & 1 & 1 \\\\ 4 & -6 & 0 \\\\ -2 & 7 & 2 \\end{bmatrix}$ dengan Doolittle, lalu selesaikan $\\mathbf{Ax} = [5, -2, 9]^T$.",
          solution: `
            <p><strong>Langkah 1a — Eliminasi $A_{21}=4$ ($L_{21}=4/2=2$, $R_2 \\leftarrow R_2 - 2R_1$):</strong><br/>
            $R_2 = [4-4,\\; -6-2,\\; 0-2] = [0,\\; -8,\\; -2]$:</p>
            $$\\mathbf{L} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 2 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}, \\qquad \\mathbf{U} = \\begin{bmatrix} 2 & 1 & 1 \\\\ 0 & -8 & -2 \\\\ -2 & 7 & 2 \\end{bmatrix}$$
            <p><strong>Langkah 1b — Eliminasi $A_{31}=-2$ ($L_{31}=-2/2=-1$, $R_3 \\leftarrow R_3 + R_1$):</strong><br/>
            $R_3 = [-2+2,\\; 7+1,\\; 2+1] = [0,\\; 8,\\; 3]$:</p>
            $$\\mathbf{L} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 2 & 1 & 0 \\\\ -1 & 0 & 1 \\end{bmatrix}, \\qquad \\mathbf{U} = \\begin{bmatrix} 2 & 1 & 1 \\\\ 0 & -8 & -2 \\\\ 0 & 8 & 3 \\end{bmatrix}$$
            <p><strong>Langkah 2 — Eliminasi $A'_{32}=8$ ($L_{32}=8/(-8)=-1$, $R_3 \\leftarrow R_3 + R_2$):</strong><br/>
            $R_3 = [0,\\; 8-8,\\; 3-2] = [0,\\; 0,\\; 1]$:</p>
            $$\\mathbf{L} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 2 & 1 & 0 \\\\ -1 & -1 & 1 \\end{bmatrix}, \\qquad \\mathbf{U} = \\begin{bmatrix} 2 & 1 & 1 \\\\ 0 & -8 & -2 \\\\ 0 & 0 & 1 \\end{bmatrix}$$
            <p><strong>Langkah 3 — Forward Substitution ($\\mathbf{Ly} = [5, -2, 9]^T$):</strong></p>
            $$\\begin{aligned}
            y_1 &= 5 \\\\
            y_2 &= -2 - 2(5) = -12 \\\\
            y_3 &= 9 - (-1)(5) - (-1)(-12) = 9 + 5 - 12 = 2
            \\end{aligned}$$
            <p><strong>Langkah 4 — Back Substitution ($\\mathbf{Ux} = [5, -12, 2]^T$):</strong></p>
            $$\\begin{aligned}
            x_3 &= 2 \\\\
            -8x_2 - 2(2) = -12 &\\implies x_2 = 1 \\\\
            2x_1 + 1 + 2 = 5 &\\implies x_1 = 1
            \\end{aligned}$$
            <p><strong>Solusi:</strong> $\\mathbf{x} = [1,\\; 1,\\; 2]^T$.</p>
          `
        },
        {
          no: "Contoh 4",
          title: "Eliminasi Gauss-Jordan 3×3 Langkah demi Langkah",
          scope: ["Gauss-Jordan"],
          skill: "Medium",
          source: "Tambahan",
          problem: "Selesaikan $\\begin{bmatrix} 1 & 1 & 1 \\\\ 2 & 3 & 1 \\\\ 1 & -1 & 2 \\end{bmatrix} \\mathbf{x} = \\begin{bmatrix} 6 \\\\ 11 \\\\ 5 \\end{bmatrix}$ dengan Gauss-Jordan.",
          solution: `
            <p><strong>Awal:</strong> $\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 2 & 3 & 1 & 11 \\\\ 1 & -1 & 2 & 5 \\end{array}\\right]$</p>
            <p><strong>Kolom 1 ($R_2 \\leftarrow R_2 - 2R_1$ dan $R_3 \\leftarrow R_3 - R_1$):</strong></p>
            $$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & 1 & -1 & -1 \\\\ 0 & -2 & 1 & -1 \\end{array}\\right]$$
            <p><strong>Kolom 2 — nolkan ATAS &amp; BAWAH pivot $1$ ($R_1 \\leftarrow R_1 - R_2$, $R_3 \\leftarrow R_3 + 2R_2$):</strong></p>
            $$\\left[\\begin{array}{ccc|c} 1 & 0 & 2 & 7 \\\\ 0 & 1 & -1 & -1 \\\\ 0 & 0 & -1 & -3 \\end{array}\\right]$$
            <p><strong>Kolom 3 — normalkan $R_3 \\leftarrow -R_3$, lalu nolkan atasnya ($R_1 \\leftarrow R_1 - 2R_3$, $R_2 \\leftarrow R_2 + R_3$):</strong></p>
            $$\\left[\\begin{array}{ccc|c} 1 & 0 & 2 & 7 \\\\ 0 & 1 & -1 & -1 \\\\ 0 & 0 & 1 & 3 \\end{array}\\right] \\longrightarrow \\left[\\begin{array}{ccc|c} 1 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 2 \\\\ 0 & 0 & 1 & 3 \\end{array}\\right]$$
            <p><strong>Solusi langsung terbaca:</strong> $x_1 = 1,\\; x_2 = 2,\\; x_3 = 3$.</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 22 No. 2) — Gauss-Jordan 3×3",
          skill: "Medium",
          source: "Slide",
          problem: "Gunakan Eliminasi Gauss-Jordan untuk menyelesaikan $\\mathbf{Ax} = \\mathbf{b}$:<br/>$$\\mathbf{A} = \\begin{bmatrix} 2 & -3 & -1 \\\\ 3 & 2 & -5 \\\\ 2 & 4 & -1 \\end{bmatrix}, \\qquad \\mathbf{b} = \\begin{bmatrix} 3 \\\\ -9 \\\\ -5 \\end{bmatrix}$$",
          solution: `
            <p><strong>Langkah 1 — Normalkan Baris 1 ($R_1 \\leftarrow \\frac{1}{2}R_1$):</strong></p>
            $$\\left[\\begin{array}{ccc|c} 1 & -3/2 & -1/2 & 3/2 \\\\ 3 & 2 & -5 & -9 \\\\ 2 & 4 & -1 & -5 \\end{array}\\right]$$
            <p><strong>Langkah 2 — Nolkan kolom 1 di bawah pivot ($R_2 \\leftarrow R_2 - 3R_1$ dan $R_3 \\leftarrow R_3 - 2R_1$):</strong></p>
            $$\\left[\\begin{array}{ccc|c} 1 & -3/2 & -1/2 & 3/2 \\\\ 0 & 13/2 & -7/2 & -27/2 \\\\ 0 & 7 & 0 & -8 \\end{array}\\right]$$
            <p><strong>Langkah 3 — Normalkan Baris 2 ($R_2 \\leftarrow \\frac{2}{13}R_2$):</strong></p>
            $$\\left[\\begin{array}{ccc|c} 1 & -3/2 & -1/2 & 3/2 \\\\ 0 & 1 & -7/13 & -27/13 \\\\ 0 & 7 & 0 & -8 \\end{array}\\right]$$
            <p><strong>Langkah 4 — Nolkan kolom 2 di atas &amp; bawah pivot ($R_1 \\leftarrow R_1 + \\frac{3}{2}R_2$ dan $R_3 \\leftarrow R_3 - 7R_2$):</strong></p>
            $$\\left[\\begin{array}{ccc|c} 1 & 0 & -17/13 & -21/13 \\\\ 0 & 1 & -7/13 & -27/13 \\\\ 0 & 0 & 49/13 & 85/13 \\end{array}\\right]$$
            <p><strong>Langkah 5 — Normalkan Baris 3 ($R_3 \\leftarrow \\frac{13}{49}R_3$) lalu nolkan kolom 3 ke atas:</strong></p>
            $$\\left[\\begin{array}{ccc|c} 1 & 0 & 0 & 32/49 \\\\ 0 & 1 & 0 & -8/7 \\\\ 0 & 0 & 1 & 85/49 \\end{array}\\right]$$
            <p><strong>Solusi langsung terbaca:</strong></p>
            $$\\begin{aligned}
            x_1 &= \\frac{32}{49} \\approx 0.6531 \\\\[4pt]
            x_2 &= -\\frac{8}{7} \\approx -1.1429 \\\\[4pt]
            x_3 &= \\frac{85}{49} \\approx 1.7347
            \\end{aligned}$$
          `
        },
        {
          title: "Latihan 2 (Exercise Slide 22 No. 3) — Dekomposisi Doolittle",
          skill: "Easy",
          source: "Slide",
          problem: "Carilah $\\mathbf{L}$ dan $\\mathbf{U}$ menggunakan Dekomposisi Doolittle untuk $\\mathbf{A} = \\begin{bmatrix} 4 & -1 & 0 \\\\ -1 & 4 & -1 \\\\ 0 & -1 & 4 \\end{bmatrix}$.",
          solution: `
            <p><strong>Pass 1:</strong> $L_{21} = -1/4$, $L_{31} = 0$. $R_2 \\leftarrow R_2 + \\frac{1}{4}R_1 = [0,\\; 15/4,\\; -1]$:</p>
            $$\\mathbf{U}^{(1)} = \\begin{bmatrix} 4 & -1 & 0 \\\\ 0 & 15/4 & -1 \\\\ 0 & -1 & 4 \\end{bmatrix}$$
            <p><strong>Pass 2:</strong> $L_{32} = \\frac{-1}{15/4} = -\\frac{4}{15}$. $R_3 \\leftarrow R_3 + \\frac{4}{15}R_2 = [0,\\; 0,\\; 4 - \\frac{4}{15}] = [0,\\; 0,\\; \\frac{56}{15}]$:</p>
            $$\\mathbf{L} = \\begin{bmatrix} 1 & 0 & 0 \\\\ -1/4 & 1 & 0 \\\\ 0 & -4/15 & 1 \\end{bmatrix}, \\qquad \\mathbf{U} = \\begin{bmatrix} 4 & -1 & 0 \\\\ 0 & 15/4 & -1 \\\\ 0 & 0 & 56/15 \\end{bmatrix}$$
          `
        }
      ]
    },
    {
      id: "2-3",
      code: "2.3",
      title: "Pivoting, Diagonal Dominance & Scaled Row Pivoting",
      conceptMap: [
        "Bahaya Pivot Sangat Kecil (ε)",
        "Diagonal Dominance",
        "Scale Factor sᵢ",
        "Relative Size rᵢⱼ = |Aᵢⱼ|/sᵢ",
        "Tukar Baris + Eliminasi"
      ],
      sections: [
        {
          title: "Mengapa Row Pivoting Dibutuhkan? (Ilustrasi Pivot ε)",
          content: `
            <p>Jika elemen pivot $\\varepsilon$ sangat kecil dibanding elemen lain, misalnya pada $[\\mathbf{A}|\\mathbf{b}] = \\left[\\begin{array}{ccc|c} \\varepsilon & -1 & 1 & 0 \\\\ -1 & 2 & -1 & 0 \\\\ 2 & -1 & 0 & 1 \\end{array}\\right]$, maka setelah Pass 1 muncul $2 - 1/\\varepsilon \\approx -1/\\varepsilon$ dan $-1 + 2/\\varepsilon \\approx 2/\\varepsilon$ akibat pembulatan komputer — menghasilkan dua persamaan kontradiktif ($-x_2+x_3=0$ dan $2x_2-2x_3=\\varepsilon$) sehingga solusi hancur total. <strong>Row pivoting</strong> mencegah ini.</p>
          `
        },
        {
          title: "Diagonal Dominance & Algoritma Scaled Row Pivoting",
          content: `
            <div class="formula-card">
              <div class="formula-card-title">Syarat Diagonal Dominance</div>
              $$|A_{ii}| > \\sum_{\\substack{j=1 \\\\ j \\neq i}}^{n} |A_{ij}|, \\qquad i = 1, 2, \\dots, n$$
            </div>
            <p><strong>Langkah Scaled Row Pivoting:</strong></p>
            <ol class="step-list">
              <li>Hitung <em>scale factor</em> tiap baris: $s_i = \\max_j |A_{ij}|$.</li>
              <li>Pada langkah eliminasi kolom $k$, hitung ukuran relatif $r_{jk} = \\dfrac{|A_{jk}|}{s_j}$ untuk semua baris $j \\ge k$.</li>
              <li>Pilih baris $p$ dengan $r_{pk}$ terbesar, lalu <strong>tukar baris $k$ dan $p$</strong> pada $[\\mathbf{A}|\\mathbf{b}]$ sekaligus pada vektor $\\mathbf{s}$.</li>
              <li>Lakukan eliminasi Gauss biasa untuk kolom $k$, lalu lanjut ke kolom $k+1$.</li>
            </ol>
          `,
          python: `import numpy as np
def gauss_scaled_pivoting(A, b):
    A, b = A.astype(float).copy(), b.astype(float).copy()
    n = len(b)
    s = np.max(np.abs(A), axis=1)
    for k in range(n - 1):
        p = k + np.argmax(np.abs(A[k:, k]) / s[k:])
        if p != k:
            A[[k, p]], b[[k, p]], s[[k, p]] = A[[p, k]], b[[p, k]], s[[p, k]]
        for i in range(k + 1, n):
            lam = A[i, k] / A[k, k]
            A[i, k:] -= lam * A[k, k:]
            b[i] -= lam * b[k]
    x = np.zeros(n)
    for k in range(n - 1, -1, -1):
        x[k] = (b[k] - np.dot(A[k, k+1:], x[k+1:])) / A[k, k]
    return x`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Scaled Row Pivoting 3×3 (Example 3 Slide — Lengkap Tiap Langkah Matriks)",
          scope: ["Scaled Row Pivoting"],
          skill: "Medium",
          source: "Slide",
          problem: "Selesaikan $\\mathbf{Ax} = \\mathbf{b}$ menggunakan Eliminasi Gauss dengan <em>Scaled Row Pivoting</em>:<br/>$$\\mathbf{A} = \\begin{bmatrix} 2 & -2 & 6 \\\\ -2 & 4 & 3 \\\\ -1 & 8 & 4 \\end{bmatrix}, \\qquad \\mathbf{b} = \\begin{bmatrix} 16 \\\\ 0 \\\\ -1 \\end{bmatrix}$$",
          solution: `
            <p><strong>Langkah 1 — Hitung scale factor $\\mathbf{s}$:</strong></p>
            $$\\begin{aligned}
            s_1 &= \\max(2, 2, 6) = 6 \\\\
            s_2 &= \\max(2, 4, 3) = 4 \\\\
            s_3 &= \\max(1, 8, 4) = 8
            \\end{aligned}$$
            <p><strong>Langkah 2 — Cek rasio kolom 1:</strong></p>
            $$\\begin{aligned}
            r_{11} &= 2/6 = 1/3 \\\\
            r_{21} &= 2/4 = \\mathbf{1/2} \\quad (\\text{terbesar!}) \\\\
            r_{31} &= 1/8
            \\end{aligned}$$
            <p><strong>Tukar $R_1 \\leftrightarrow R_2$</strong> (termasuk $s_1 \\leftrightarrow s_2$):</p>
            $$\\left[\\begin{array}{ccc|c} -2 & 4 & 3 & 0 \\\\ 2 & -2 & 6 & 16 \\\\ -1 & 8 & 4 & -1 \\end{array}\\right], \\qquad \\mathbf{s} = \\begin{bmatrix} 4 \\\\ 6 \\\\ 8 \\end{bmatrix}$$
            <p><strong>Langkah 3a — Eliminasi $A_{21} = 2$ ($l_{21} = 2/(-2) = -1$, $R_2 \\leftarrow R_2 + R_1$):</strong><br/>
            $R_2 = [2-2,\\; -2+4,\\; 6+3 \\mid 16+0] = [0,\\; 2,\\; 9 \\mid 16]$:</p>
            $$\\left[\\begin{array}{ccc|c} -2 & 4 & 3 & 0 \\\\ 0 & 2 & 9 & 16 \\\\ -1 & 8 & 4 & -1 \\end{array}\\right]$$
            <p><strong>Langkah 3b — Eliminasi $A_{31} = -1$ ($l_{31} = (-1)/(-2) = 0.5$, $R_3 \\leftarrow R_3 - 0.5 R_1$):</strong><br/>
            $R_3 = [-1+1,\\; 8-2,\\; 4-1.5 \\mid -1-0] = [0,\\; 6,\\; 5/2 \\mid -1]$:</p>
            $$\\left[\\begin{array}{ccc|c} -2 & 4 & 3 & 0 \\\\ 0 & 2 & 9 & 16 \\\\ 0 & 6 & 5/2 & -1 \\end{array}\\right], \\qquad \\mathbf{s} = \\begin{bmatrix} 4 \\\\ 6 \\\\ 8 \\end{bmatrix}$$
            <p><strong>Langkah 4 — Cek rasio kolom 2 (hanya baris 2 &amp; 3):</strong></p>
            $$\\begin{aligned}
            r_{22} &= |2|/6 = 1/3 \\\\
            r_{32} &= |6|/8 = \\mathbf{3/4} \\quad (\\text{terbesar!})
            \\end{aligned}$$
            <p><strong>Tukar $R_2 \\leftrightarrow R_3$</strong> (dan $s_2 \\leftrightarrow s_3$):</p>
            $$\\left[\\begin{array}{ccc|c} -2 & 4 & 3 & 0 \\\\ 0 & 6 & 5/2 & -1 \\\\ 0 & 2 & 9 & 16 \\end{array}\\right], \\qquad \\mathbf{s} = \\begin{bmatrix} 4 \\\\ 8 \\\\ 6 \\end{bmatrix}$$
            <p><strong>Langkah 5 — Eliminasi $A'_{32} = 2$ ($l_{32} = 2/6 = 1/3$, $R_3 \\leftarrow R_3 - \\frac{1}{3} R_2$):</strong><br/>
            $R_3 = [0,\\; 2-2,\\; 9 - \\frac{5}{6} \\mid 16 - (-\\frac{1}{3})] = [0,\\; 0,\\; \\frac{49}{6} \\mid \\frac{49}{3}]$:</p>
            $$\\left[\\begin{array}{ccc|c} -2 & 4 & 3 & 0 \\\\ 0 & 6 & 5/2 & -1 \\\\ 0 & 0 & 49/6 & 49/3 \\end{array}\\right]$$
            <p><strong>Langkah 6 — Back Substitution:</strong></p>
            $$\\begin{aligned}
            x_3 &= \\frac{49/3}{49/6} = \\mathbf{2} \\\\[4pt]
            x_2 &= \\frac{-1 - (5/2)(2)}{6} = \\frac{-6}{6} = \\mathbf{-1} \\\\[4pt]
            x_1 &= \\frac{0 - 4(-1) - 3(2)}{-2} = \\mathbf{1}
            \\end{aligned}$$
            <p><strong>Solusi:</strong> $\\mathbf{x}^T = [1,\\; -1,\\; 2]$.</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Menguji & Menyusun Ulang Matriks Menjadi Diagonally Dominant (Slide 25)",
          scope: ["Diagonal Dominance"],
          skill: "Super Easy",
          source: "Slide",
          problem: "Periksa apakah $\\mathbf{A} = \\begin{bmatrix} -2 & 4 & -1 \\\\ 1 & -1 & 3 \\\\ 4 & -2 & 1 \\end{bmatrix}$ <em>diagonally dominant</em>. Jika tidak, susun ulang barisnya agar menjadi <em>diagonally dominant</em>.",
          solution: `
            <p><strong>Cek matriks awal:</strong></p>
            <ul class="step-list">
              <li>Baris 1: $|-2| = 2 < |4|+|-1| = 5$ (Gagal)</li>
              <li>Baris 2: $|-1| = 1 < |1|+|3| = 4$ (Gagal)</li>
              <li>Baris 3: $|1| = 1 < |4|+|-2| = 6$ (Gagal)</li>
            </ul>
            <p><strong>Susun ulang:</strong> pindahkan elemen terbesar tiap baris ke diagonal utama ($R_3 \\to 1$, $R_1 \\to 2$, $R_2 \\to 3$):</p>
            $$\\mathbf{A}_{\\text{baru}} = \\begin{bmatrix} 4 & -2 & 1 \\\\ -2 & 4 & -1 \\\\ 1 & -1 & 3 \\end{bmatrix}$$
            <p><strong>Cek ulang:</strong> Baris 1: $|4|>3$ ✓; Baris 2: $|4|>3$ ✓; Baris 3: $|3|>2$ ✓. Kini <strong>diagonally dominant</strong>!</p>
          `
        },
        {
          no: "Contoh 3",
          title: "Mengapa Scaled Row Pivoting Lebih Baik daripada Partial Pivoting Biasa",
          scope: ["Scaled Row Pivoting"],
          skill: "Medium",
          source: "Tambahan",
          problem: "Diberikan $\\left[\\begin{array}{cc|c} 2 & 100000 & 100000 \\\\ 1 & 1 & 2 \\end{array}\\right]$. Bandingkan pilihan pivot kolom 1 antara Partial Pivoting biasa vs Scaled Row Pivoting.",
          solution: `
            <p><strong>Partial Pivoting biasa:</strong> hanya melihat $|A_{11}|=2 > |A_{21}|=1$, jadi memilih baris 1 — padahal angka $2$ sangat kecil dibanding $100000$ di baris yang sama!</p>
            <p><strong>Scaled Row Pivoting:</strong><br/>
            $s_1 = \\max(2, 100000) = 100000$, $s_2 = \\max(1, 1) = 1$.<br/>
            $r_{11} = 2 / 100000 = 0.00002$, sedangkan $r_{21} = 1 / 1 = \\mathbf{1.0}$.<br/>
            Scaled Row Pivoting menukar baris 1 dan 2 sehingga terhindar dari <em>round-off error</em> parah!</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 35 No. 2) — Scaled Row Pivoting 4×4",
          skill: "Medium",
          source: "Slide",
          problem: "Selesaikan dengan Eliminasi Gauss + Scaled Row Pivoting:<br/>$$\\begin{bmatrix} 2 & -1 & 0 & 0 \\\\ 0 & 0 & -1 & 1 \\\\ 0 & -1 & 2 & -1 \\\\ -1 & 2 & -1 & 0 \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\\\ x_4 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}$$",
          solution: `
            <p><strong>Langkah 1 — Hitung scale factor awal $\\mathbf{s}$:</strong></p>
            $$\\begin{aligned}
            s_1 &= \\max(|2|, |-1|, 0, 0) = 2 \\\\
            s_2 &= \\max(0, 0, |-1|, |1|) = 1 \\\\
            s_3 &= \\max(0, |-1|, |2|, |-1|) = 2 \\\\
            s_4 &= \\max(|-1|, |2|, |-1|, 0) = 2
            \\end{aligned}$$
            <p><strong>Langkah 2 — Kolom 1 (cek rasio pivot &amp; eliminasi):</strong></p>
            $$\\begin{aligned}
            r_{11} &= |2|/2 = \\mathbf{1.0} \\quad (\\text{terbesar!}) \\\\
            r_{21} &= 0, \\quad r_{31} = 0 \\\\
            r_{41} &= |-1|/2 = 0.5
            \\end{aligned}$$
            <p>Baris 1 tetap pivot. Eliminasi $A_{41} = -1$ ($l_{41} = -1/2 = -0.5$, $R_4 \\leftarrow R_4 + 0.5 R_1$):<br/>
            $R_4 = [-1+1,\\; 2-0.5,\\; -1+0,\\; 0+0 \\mid 0+0.5] = [0,\\; 1.5,\\; -1,\\; 0 \\mid 0.5]$:</p>
            $$\\left[\\begin{array}{cccc|c} 2 & -1 & 0 & 0 & 1 \\\\ 0 & 0 & -1 & 1 & 0 \\\\ 0 & -1 & 2 & -1 & 0 \\\\ 0 & 1.5 & -1 & 0 & 0.5 \\end{array}\\right], \\qquad \\mathbf{s} = \\begin{bmatrix} 2 \\\\ 1 \\\\ 2 \\\\ 2 \\end{bmatrix}$$
            <p><strong>Langkah 3 — Kolom 2 (cek rasio baris 2–4, tukar baris &amp; eliminasi):</strong></p>
            $$\\begin{aligned}
            r_{22} &= 0/1 = 0 \\\\
            r_{32} &= |-1|/2 = 0.50 \\\\
            r_{42} &= |1.5|/2 = \\mathbf{0.75} \\quad (\\text{terbesar!})
            \\end{aligned}$$
            <p><strong>Tukar $R_2 \\leftrightarrow R_4$</strong> (dan $s_2 \\leftrightarrow s_4$):</p>
            $$\\left[\\begin{array}{cccc|c} 2 & -1 & 0 & 0 & 1 \\\\ 0 & 1.5 & -1 & 0 & 0.5 \\\\ 0 & -1 & 2 & -1 & 0 \\\\ 0 & 0 & -1 & 1 & 0 \\end{array}\\right], \\qquad \\mathbf{s} = \\begin{bmatrix} 2 \\\\ 2 \\\\ 2 \\\\ 1 \\end{bmatrix}$$
            <p>Eliminasi $A'_{32} = -1$ ($l_{32} = -1/1.5 = -\\frac{2}{3}$, $R_3 \\leftarrow R_3 + \\frac{2}{3}R_2$):<br/>
            $R_3 = [0,\\; 0,\\; 2 - \\frac{2}{3},\\; -1 \\mid \\frac{1}{3}] = [0,\\; 0,\\; \\frac{4}{3},\\; -1 \\mid \\frac{1}{3}]$:</p>
            $$\\left[\\begin{array}{cccc|c} 2 & -1 & 0 & 0 & 1 \\\\ 0 & 1.5 & -1 & 0 & 0.5 \\\\ 0 & 0 & 4/3 & -1 & 1/3 \\\\ 0 & 0 & -1 & 1 & 0 \\end{array}\\right]$$
            <p><strong>Langkah 4 — Kolom 3 (cek rasio baris 3–4, tukar baris &amp; eliminasi):</strong></p>
            $$\\begin{aligned}
            r_{33} &= (4/3)/2 = 2/3 \\approx 0.667 \\\\
            r_{43} &= |-1|/1 = \\mathbf{1.000} \\quad (\\text{terbesar!})
            \\end{aligned}$$
            <p><strong>Tukar $R_3 \\leftrightarrow R_4$</strong> (dan $s_3 \\leftrightarrow s_4$), lalu eliminasi $A''_{43} = \\frac{4}{3}$ ($R_4 \\leftarrow R_4 + \\frac{4}{3}R_3$):</p>
            $$\\left[\\begin{array}{cccc|c} 2 & -1 & 0 & 0 & 1 \\\\ 0 & 1.5 & -1 & 0 & 0.5 \\\\ 0 & 0 & -1 & 1 & 0 \\\\ 0 & 0 & 0 & 1/3 & 1/3 \\end{array}\\right]$$
            <p><strong>Langkah 5 — Back Substitution (dari bawah ke atas):</strong></p>
            $$\\begin{aligned}
            \\frac{1}{3} x_4 = \\frac{1}{3} &\\implies x_4 = \\mathbf{1} \\\\[4pt]
            -x_3 + 1 = 0 &\\implies x_3 = \\mathbf{1} \\\\[4pt]
            1.5 x_2 - 1 = 0.5 &\\implies 1.5 x_2 = 1.5 \\implies x_2 = \\mathbf{1} \\\\[4pt]
            2 x_1 - 1 = 1 &\\implies 2 x_1 = 2 \\implies x_1 = \\mathbf{1}
            \\end{aligned}$$
          `
        }
      ]
    },
    {
      id: "2-4",
      code: "2.4",
      title: "Metode Iteratif Gauss-Seidel",
      conceptMap: [
        "Cek Diagonal Dominance",
        "Rumus xᵢ = (bᵢ - Σ Aᵢⱼxⱼ)/Aᵢᵢ",
        "Update Nilai x Terbaru Langsung",
        "Cek Konvergensi |εₐ,ᵢ| < εₛ"
      ],
      sections: [
        {
          title: "Penurunan Rumus & Kriteria Konvergensi Gauss-Seidel",
          content: `
            <p>Dari bentuk skalar $\\sum_{j=1}^n A_{ij} x_j = b_i$, kita keluarkan suku diagonal $A_{ii}x_i$ lalu selesaikan untuk $x_i$:</p>
            <div class="formula-card">
              <div class="formula-card-title">Rumus Iterasi &amp; Kriteria Berhenti Gauss-Seidel</div>
              $$x_i = \\frac{1}{A_{ii}} \\left( b_i - \\sum_{\\substack{j=1 \\\\ j \\neq i}}^{n} A_{ij} x_j \\right), \\qquad |\\varepsilon_{a,i}| = \\left| \\frac{x_i^{(j)} - x_i^{(j-1)}}{x_i^{(j)}} \\right| \\times 100\\% < \\varepsilon_s$$
            </div>
            <p><strong>Aturan Emas:</strong> (1) Susun baris agar <strong>diagonally dominant</strong> sebelum mulai; (2) Begitu $x_1$ baru diperoleh, <strong>langsung masukkan ke rumus $x_2$</strong> pada iterasi yang sama!</p>
          `,
          python: `import numpy as np
def gauss_seidel(A, b, tol=1e-5, max_iter=100):
    n = len(b)
    x = np.zeros(n)
    for it in range(1, max_iter + 1):
        x_old = x.copy()
        for i in range(n):
            s = sum(A[i, j] * x[j] for j in range(n) if j != i)
            x[i] = (b[i] - s) / A[i, i]
        err = np.max(np.abs((x - x_old) / np.where(x != 0, x, 1.0))) * 100
        if err < tol:
            return x, it
    return x, max_iter`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Iterasi Gauss-Seidel 3×3 (Example 4 Slide — Lengkap + Tabel Error)",
          scope: ["Gauss-Seidel", "Convergence Check"],
          skill: "Easy",
          source: "Slide",
          problem: "Selesaikan dengan metode Gauss-Seidel mulai dari $x_1 = x_2 = x_3 = 0$:<br/>$$\\begin{bmatrix} 4 & -1 & 1 \\\\ -1 & 4 & -2 \\\\ 1 & -2 & 4 \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{bmatrix} = \\begin{bmatrix} 12 \\\\ -1 \\\\ 5 \\end{bmatrix}$$",
          solution: `
            <p><strong>Langkah 1 — Susun rumus iterasi (sudah diagonally dominant):</strong></p>
            $$\\begin{aligned}
            x_1 &= \\frac{1}{4}(12 + x_2 - x_3) \\\\[4pt]
            x_2 &= \\frac{1}{4}(-1 + x_1 + 2x_3) \\\\[4pt]
            x_3 &= \\frac{1}{4}(5 - x_1 + 2x_2)
            \\end{aligned}$$
            <p><strong>Iterasi 1:</strong></p>
            $$\\begin{aligned}
            x_1 &= \\frac{1}{4}(12 + 0 - 0) = 3.0000 \\\\
            x_2 &= \\frac{1}{4}(-1 + 3 + 2(0)) = 0.5000 \\\\
            x_3 &= \\frac{1}{4}(5 - 3 + 2(0.5)) = 0.7500
            \\end{aligned}$$
            <p><strong>Iterasi 2:</strong></p>
            $$\\begin{aligned}
            x_1 &= \\frac{1}{4}(12 + 0.5 - 0.75) = 2.9375 \\\\
            x_2 &= \\frac{1}{4}(-1 + 2.9375 + 2(0.75)) = 0.85938 \\\\
            x_3 &= \\frac{1}{4}(5 - 2.9375 + 2(0.85938)) = 0.94531
            \\end{aligned}$$
            <p><strong>Iterasi 3:</strong></p>
            $$\\begin{aligned}
            x_1 &= 2.97852 \\\\
            x_2 &= 0.96729 \\\\
            x_3 &= 0.98902
            \\end{aligned}$$
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Iter</th><th>$x_1$</th><th>$x_2$</th><th>$x_3$</th><th>$\\max|\\varepsilon_{a,i}|$</th></tr></thead>
                <tbody>
                  <tr><td>0</td><td>$0$</td><td>$0$</td><td>$0$</td><td>—</td></tr>
                  <tr><td>1</td><td>$3.00000$</td><td>$0.50000$</td><td>$0.75000$</td><td>$100\\%$</td></tr>
                  <tr><td>2</td><td>$2.93750$</td><td>$0.85938$</td><td>$0.94531$</td><td>$41.82\\%$</td></tr>
                  <tr><td>3</td><td>$2.97852$</td><td>$0.96729$</td><td>$0.98902$</td><td>$11.16\\%$</td></tr>
                  <tr><td>8</td><td>$3.00000$</td><td>$1.00000$</td><td>$1.00000$</td><td>$< 0.001\\%$</td></tr>
                </tbody>
              </table>
            </div>
            <p>Konvergen ke solusi eksak <strong>$x_1 = 3,\\; x_2 = 1,\\; x_3 = 1$</strong>.</p>
          `
        },
        {
          no: "Contoh 2",
          title: "Gauss-Seidel 2×2 dengan Cek Toleransi εₛ = 1%",
          scope: ["Gauss-Seidel", "Convergence Check"],
          skill: "Super Easy",
          source: "Tambahan",
          problem: "Selesaikan $5x_1 + x_2 = 7$ dan $x_1 + 4x_2 = 9$ dengan Gauss-Seidel mulai dari $(0, 0)$ hingga $|\\varepsilon_{a,i}| < 1\\%$.",
          solution: `
            <p>Rumus: $x_1 = \\frac{7 - x_2}{5}$ dan $x_2 = \\frac{9 - x_1}{4}$.</p>
            <ul class="step-list">
              <li><strong>Iter 1:</strong> $x_1 = (7-0)/5 = 1.4000$, $x_2 = (9-1.4)/4 = 1.9000$.</li>
              <li><strong>Iter 2:</strong> $x_1 = (7-1.9)/5 = 1.0200$ ($|\\varepsilon_{a,1}| = \\frac{|1.02-1.4|}{1.02}\\times 100\\% = 37.3\\%$), $x_2 = (9-1.02)/4 = 1.9950$ ($|\\varepsilon_{a,2}| = 4.76\\%$).</li>
              <li><strong>Iter 3:</strong> $x_1 = (7-1.995)/5 = 1.0010$ ($|\\varepsilon_{a,1}| = 1.90\\%$), $x_2 = (9-1.001)/4 = 1.99975$ ($|\\varepsilon_{a,2}| = 0.24\\%$).</li>
              <li><strong>Iter 4:</strong> $x_1 = 1.00005$ ($|\\varepsilon_{a,1}| = 0.095\\% < 1\\%$ ✓), $x_2 = 1.99999$ ($|\\varepsilon_{a,2}| = 0.012\\% < 1\\%$ ✓).</li>
            </ul>
            <p>Berhenti di iterasi 4 dengan hasil <strong>$x_1 = 1.000,\\; x_2 = 2.000$</strong>.</p>
          `
        },
        {
          no: "Contoh 3",
          title: "Efek Tidak Diagonally Dominant pada Gauss-Seidel (Divergen vs Konvergen)",
          scope: ["Gauss-Seidel", "Diagonal Dominance"],
          skill: "Medium",
          source: "Tambahan",
          problem: "Tunjukkan mengapa $x_1 + 5x_2 = 11$ dan $4x_1 + x_2 = 6$ divergen jika langsung diiterasi, lalu perbaiki dengan menukar baris.",
          solution: `
            <p><strong>Tanpa tukar baris:</strong> $x_1 = 11 - 5x_2$, $x_2 = 6 - 4x_1$.<br/>
            Iter 1: $x_1 = 11$, $x_2 = 6 - 44 = -38$. Iter 2: $x_1 = 11 - 5(-38) = 201$, $x_2 = -798$ $\\to$ <strong>meledak (divergen)!</strong></p>
            <p><strong>Setelah tukar baris ($4x_1 + x_2 = 6$ dan $x_1 + 5x_2 = 11$):</strong><br/>
            $x_1 = (6 - x_2)/4$, $x_2 = (11 - x_1)/5$.<br/>
            Iter 1: $x_1 = 1.5$, $x_2 = 1.9$. Iter 2: $x_1 = 1.025$, $x_2 = 1.995$. Iter 3: $x_1 = 1.001$, $x_2 = 2.000$ $\\to$ <strong>konvergen cepat ke $(1, 2)$!</strong></p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 35 No. 1a) — Gauss-Seidel (Tukar Baris Dulu!)",
          skill: "Medium",
          source: "Slide",
          problem: "Selesaikan dengan metode Gauss-Seidel:<br/>$$\\begin{bmatrix} -2 & 5 & 9 \\\\ 7 & 1 & 1 \\\\ -3 & 7 & -1 \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 6 \\\\ -26 \\end{bmatrix}$$",
          solution: `
            <p><strong>1. Tukar baris agar diagonally dominant:</strong> $R_2 \\to 1$, $R_3 \\to 2$, $R_1 \\to 3$:</p>
            $$\\begin{bmatrix} 7 & 1 & 1 \\\\ -3 & 7 & -1 \\\\ -2 & 5 & 9 \\end{bmatrix} \\mathbf{x} = \\begin{bmatrix} 6 \\\\ -26 \\\\ 1 \\end{bmatrix}$$
            <p><strong>2. Rumus Iterasi:</strong></p>
            $$\\begin{aligned}
            x_1 &= \\frac{6 - x_2 - x_3}{7} \\\\
            x_2 &= \\frac{-26 + 3x_1 + x_3}{7} \\\\
            x_3 &= \\frac{1 + 2x_1 - 5x_2}{9}
            \\end{aligned}$$
            <p>Iter 1: $(0.8571, -3.3469, 2.1610)$<br/>Iter 2: $(1.0266, -2.9656, 1.9868)$<br/>Konvergen ke <strong>$x_1 = 1,\\; x_2 = -3,\\; x_3 = 2$</strong>.</p>
          `
        },
        {
          title: "Latihan 2 (Exercise Slide 35 No. 1b) — Gauss-Seidel 4×4",
          skill: "Medium",
          source: "Slide",
          problem: "Selesaikan dengan Gauss-Seidel:<br/>$$\\begin{bmatrix} 12 & -2 & 3 & 1 \\\\ -2 & 15 & 6 & -3 \\\\ 1 & 6 & 20 & -4 \\\\ 0 & -3 & 2 & 9 \\end{bmatrix} \\mathbf{x} = \\begin{bmatrix} 0 \\\\ 0 \\\\ 20 \\\\ 0 \\end{bmatrix}$$",
          solution: `
            <p><strong>Langkah 1 — Cek Diagonal Dominance:</strong></p>
            <ul class="step-list">
              <li>Baris 1: $|12| > |-2| + |3| + |1| = 6$ ✓</li>
              <li>Baris 2: $|15| > |-2| + |6| + |-3| = 11$ ✓</li>
              <li>Baris 3: $|20| > |1| + |6| + |-4| = 11$ ✓</li>
              <li>Baris 4: $|9| > |0| + |-3| + |2| = 5$ ✓</li>
            </ul>
            <p><strong>Langkah 2 — Susun rumus iterasi Gauss-Seidel:</strong></p>
            $$\\begin{aligned}
            x_1 &= \\frac{2x_2 - 3x_3 - x_4}{12} \\\\[4pt]
            x_2 &= \\frac{2x_1 - 6x_3 + 3x_4}{15} \\\\[4pt]
            x_3 &= \\frac{20 - x_1 - 6x_2 + 4x_4}{20} \\\\[4pt]
            x_4 &= \\frac{3x_2 - 2x_3}{9}
            \\end{aligned}$$
            <p><strong>Langkah 3 — Iterasi 1 (mulai dari $0, 0, 0, 0$):</strong></p>
            $$\\begin{aligned}
            x_1 &= 0 \\\\
            x_2 &= 0 \\\\
            x_3 &= \\frac{20}{20} = 1.0000 \\\\
            x_4 &= \\frac{0 - 2(1)}{9} = -0.2222
            \\end{aligned}$$
            <p><strong>Langkah 4 — Iterasi 2 (langsung pakai nilai terbaru):</strong></p>
            $$\\begin{aligned}
            x_1 &= \\frac{0 - 3(1) - (-0.2222)}{12} = -0.2315 \\\\
            x_2 &= \\frac{2(-0.2315) - 6(1) + 3(-0.2222)}{15} = -0.4753 \\\\
            x_3 &= \\frac{20 - (-0.2315) - 6(-0.4753) + 4(-0.2222)}{20} = 1.1097 \\\\
            x_4 &= \\frac{3(-0.4753) - 2(1.1097)}{9} = -0.4050
            \\end{aligned}$$
            <p>Dilanjutkan beberapa iterasi akan konvergen ke solusi eksak:</p>
            $$\\begin{aligned}
            x_1 &= -0.3125 \\\\
            x_2 &= -0.5625 \\\\
            x_3 &= 1.1250 \\\\
            x_4 &= -0.4375
            \\end{aligned}$$
          `
        }
      ]
    }
  ]
});
