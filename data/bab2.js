window.CHAPTERS.push({
  number: 2,
  title: "System of Linear Equations",
  summary: "Penyelesaian sistem persamaan linear Ax = b menggunakan metode langsung (Eliminasi Gauss, Dekomposisi LU / Doolittle, Gauss-Jordan), teknik Pivoting (Diagonal Dominance & Scaled Row Pivoting), serta metode iteratif Gauss-Seidel.",
  subbabs: [
    {
      id: "2-1",
      code: "2.1",
      title: "Notasi Persamaan Linear & Eliminasi Gauss",
      conceptMap: [
        "Sistem Ax = b",
        "Augmented Matrix [A|b]",
        "Forward Elimination → U",
        "Back Substitution → x"
      ],
      sections: [
        {
          title: "Notasi Sistem Persamaan Linear & Ringkasan Metode Langsung",
          content: `
            <p>Sekumpulan $n$ persamaan linear dengan $n$ variabel $x_1, x_2, \\dots, x_n$:</p>
            <div class="formula-card">
              $$\\begin{aligned}
              a_{11}x_1 + a_{12}x_2 + \\cdots + a_{1n}x_n &= b_1 \\\\
              a_{21}x_1 + a_{22}x_2 + \\cdots + a_{2n}x_n &= b_2 \\\\
              &\\vdots \\\\
              a_{n1}x_1 + a_{n2}x_2 + \\cdots + a_{nn}x_n &= b_n
              \\end{aligned}$$
            </div>
            <p>dapat ditulis ringkas dalam bentuk matriks $\\mathbf{Ax} = \\mathbf{b}$:</p>
            $$\\begin{bmatrix} a_{11} & a_{12} & \\cdots & a_{1n} \\\\ a_{21} & a_{22} & \\cdots & a_{2n} \\\\ \\vdots & & \\ddots & \\vdots \\\\ a_{n1} & a_{n2} & \\cdots & a_{nn} \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\\\ \\vdots \\\\ x_n \\end{bmatrix} = \\begin{bmatrix} b_1 \\\\ b_2 \\\\ \\vdots \\\\ b_n \\end{bmatrix}$$
            <h3 class="sub-heading">Tiga Metode Langsung (Direct Methods) Populer</h3>
            <p>Setiap metode menggunakan operasi baris elementer (OBE) untuk mengubah $\\mathbf{Ax}=\\mathbf{b}$ ke bentuk akhir yang mudah diselesaikan:</p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Metode</th><th>Bentuk Awal</th><th>Bentuk Akhir</th><th>Keterangan</th></tr></thead>
                <tbody>
                  <tr><td><strong>Gauss Elimination</strong></td><td>$\\mathbf{Ax} = \\mathbf{b}$</td><td>$\\mathbf{Ux} = \\mathbf{c}$</td><td>$\\mathbf{U}$ = matriks segitiga atas</td></tr>
                  <tr><td><strong>LU Decomposition</strong></td><td>$\\mathbf{Ax} = \\mathbf{b}$</td><td>$\\mathbf{LUx} = \\mathbf{b}$</td><td>$\\mathbf{L}$ = segitiga bawah, $\\mathbf{U}$ = segitiga atas</td></tr>
                  <tr><td><strong>Gauss-Jordan Elimination</strong></td><td>$\\mathbf{Ax} = \\mathbf{b}$</td><td>$\\mathbf{Ix} = \\mathbf{c}$</td><td>$\\mathbf{I}$ = matriks identitas (langsung dapat $\\mathbf{x}=\\mathbf{c}$)</td></tr>
                </tbody>
              </table>
            </div>
            <p>Bentuk matriks segitiga atas $\\mathbf{U}$ dan segitiga bawah $\\mathbf{L}$ untuk ukuran $3 \\times 3$:</p>
            $$\\mathbf{U} = \\begin{bmatrix} U_{11} & U_{12} & U_{13} \\\\ 0 & U_{22} & U_{23} \\\\ 0 & 0 & U_{33} \\end{bmatrix}, \\qquad \\mathbf{L} = \\begin{bmatrix} L_{11} & 0 & 0 \\\\ L_{21} & L_{22} & 0 \\\\ L_{31} & L_{32} & L_{33} \\end{bmatrix}$$
          `
        },
        {
          title: "Dua Fase Eliminasi Gauss (Step-by-Step)",
          content: `
            <p>Eliminasi Gauss terdiri dari <strong>dua fase utama</strong>: <strong>Forward Elimination</strong> dan <strong>Back Substitution</strong>. Tanda aksen (<em>prime</em> seperti $a'_{22}, a''_{33}$) menandakan berapa kali elemen tersebut telah berubah.</p>
            <h3 class="sub-heading">Fase 1: Forward Elimination (Membuat Nol di Bawah Diagonal)</h3>
            <p>Mulai dari <em>augmented matrix</em> $[\\mathbf{A}|\\mathbf{b}]$ berukuran $3 \\times 3$:</p>
            $$\\left[\\begin{array}{ccc|c} a_{11} & a_{12} & a_{13} & b_1 \\\\ a_{21} & a_{22} & a_{23} & b_2 \\\\ a_{31} & a_{32} & a_{33} & b_3 \\end{array}\\right]$$
            <ol class="step-list">
              <li><strong>Nolkan kolom ke-1 (di bawah $a_{11}$):</strong><br/>
              Hitung pengali (<em>row multiplier</em>) $l_{21} = \\frac{a_{21}}{a_{11}}$ dan $l_{31} = \\frac{a_{31}}{a_{11}}$.<br/>
              Lakukan: $\\text{Baris } 2 \\leftarrow \\text{Baris } 2 - l_{21} \\times \\text{Baris } 1$ dan $\\text{Baris } 3 \\leftarrow \\text{Baris } 3 - l_{31} \\times \\text{Baris } 1$.</li>
              <li><strong>Nolkan kolom ke-2 (di bawah $a'_{22}$):</strong><br/>
              Hitung $l_{32} = \\frac{a'_{32}}{a'_{22}}$.<br/>
              Lakukan: $\\text{Baris } 3 \\leftarrow \\text{Baris } 3 - l_{32} \\times \\text{Baris } 2$.<br/>
              Hasil akhirnya adalah matriks segitiga atas:
              $$\\left[\\begin{array}{ccc|c} a_{11} & a_{12} & a_{13} & b_1 \\\\ 0 & a'_{22} & a'_{23} & b'_2 \\\\ 0 & 0 & a''_{33} & b''_3 \\end{array}\\right]$$</li>
            </ol>
            <h3 class="sub-heading">Fase 2: Back Substitution (Substitusi Mundur dari Bawah ke Atas)</h3>
            <div class="formula-card">
              <div class="formula-card-title">Rumus Back Substitution (3×3)</div>
              $$\\begin{aligned}
              x_3 &= \\frac{b''_3}{a''_{33}} \\\\[4pt]
              x_2 &= \\frac{b'_2 - a'_{23} x_3}{a'_{22}} \\\\[4pt]
              x_1 &= \\frac{b_1 - a_{12} x_2 - a_{13} x_3}{a_{11}}
              \\end{aligned}$$
            </div>
          `,
          python: `import numpy as np

def gauss_elimination(A, b):
    A = A.astype(float).copy()
    b = b.astype(float).copy()
    n = len(b)
    # Fase 1: Forward Elimination
    for k in range(n - 1):
        for i in range(k + 1, n):
            lam = A[i, k] / A[k, k]
            A[i, k:] = A[i, k:] - lam * A[k, k:]
            b[i] = b[i] - lam * b[k]
    # Fase 2: Back Substitution
    x = np.zeros(n)
    for k in range(n - 1, -1, -1):
        x[k] = (b[k] - np.dot(A[k, k+1:], x[k+1:])) / A[k, k]
    return x

A = np.array([[1, 1, 1], [1, -1, -1], [2, 8, 1]])
b = np.array([4, -2, 19])
print("Solusi x =", gauss_elimination(A, b))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Eliminasi Gauss Sistem 3×3 (dengan Pencatatan Matriks L)",
          scope: ["Gauss Elimination", "Back Substitution"],
          skill: "Easy",
          source: "Slide",
          problem: "Selesaikan sistem persamaan linear berikut menggunakan Eliminasi Gauss:<br/>$$\\begin{aligned} x + y + z &= 4 \\\\ x - y - z &= -2 \\\\ 2x + 8y + z &= 19 \\end{aligned}$$",
          solution: `
            <p><strong>Langkah 1 — Bentuk Augmented Matrix $[\\mathbf{A}|\\mathbf{b}]$:</strong></p>
            $$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 4 \\\\ 1 & -1 & -1 & -2 \\\\ 2 & 8 & 1 & 19 \\end{array}\\right]$$
            <p><strong>Langkah 2 — Nolkan kolom ke-1:</strong><br/>
            Hitung pengali: $l_{21} = \\frac{1}{1} = 1$ dan $l_{31} = \\frac{2}{1} = 2$. (Catat di matriks $\\mathbf{L}$).</p>
            <ul class="step-list">
              <li>$R_2 \\leftarrow R_2 - 1\\cdot R_1$: $[1-1,\\; -1-1,\\; -1-1 \\mid -2-4] = [0,\\; -2,\\; -2 \\mid -6]$</li>
              <li>$R_3 \\leftarrow R_3 - 2\\cdot R_1$: $[2-2,\\; 8-2,\\; 1-2 \\mid 19-8] = [0,\\; 6,\\; -1 \\mid 11]$</li>
            </ul>
            $$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 4 \\\\ 0 & -2 & -2 & -6 \\\\ 0 & 6 & -1 & 11 \\end{array}\\right]$$
            <p><strong>Langkah 3 — Nolkan kolom ke-2:</strong><br/>
            Hitung pengali: $l_{32} = \\frac{a'_{32}}{a'_{22}} = \\frac{6}{-2} = -3$.<br/>
            $R_3 \\leftarrow R_3 - (-3)\\cdot R_2 = R_3 + 3\\cdot R_2$: $[0,\\; 6+(-6),\\; -1+(-6) \\mid 11+(-18)] = [0,\\; 0,\\; -7 \\mid -7]$.</p>
            $$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 4 \\\\ 0 & -2 & -2 & -6 \\\\ 0 & 0 & -7 & -7 \\end{array}\\right], \\qquad \\mathbf{L} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 0 \\\\ 2 & -3 & 1 \\end{bmatrix}$$
            <p><strong>Langkah 4 — Back Substitution:</strong></p>
            $$\\begin{aligned}
            -7z = -7 &\\implies z = \\frac{-7}{-7} = 1 \\\\[4pt]
            -2y - 2(1) = -6 &\\implies y = \\frac{-6 + 2}{-2} = 2 \\\\[4pt]
            x + 2 + 1 = 4 &\\implies x = 4 - 2 - 1 = 1
            \\end{aligned}$$
            <p><strong>Jadi solusinya adalah $x = 1,\\; y = 2,\\; z = 1$.</strong></p>
          `,
          python: `import numpy as np
A = np.array([[1, 1, 1], [1, -1, -1], [2, 8, 1]], dtype=float)
b = np.array([4, -2, 19], dtype=float)
print("x, y, z =", np.linalg.solve(A, b))`
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 22 No. 1) — Eliminasi Gauss 5×5",
          skill: "Medium",
          source: "Slide",
          problem: "Gunakan Eliminasi Gauss (dengan pertukaran baris seperlunya agar pivot tidak nol) untuk menyelesaikan $\\mathbf{Ax} = \\mathbf{b}$ dengan:<br/>$$\\mathbf{A} = \\begin{bmatrix} 0 & 0 & 2 & 1 & 2 \\\\ 0 & 1 & 0 & 2 & -1 \\\\ 1 & 2 & 0 & -2 & 0 \\\\ 0 & 0 & 0 & -1 & 1 \\\\ 0 & 1 & -1 & 1 & -1 \\end{bmatrix}, \\qquad \\mathbf{b} = \\begin{bmatrix} 1 \\\\ 1 \\\\ -4 \\\\ -2 \\\\ -1 \\end{bmatrix}$$",
          solution: `
            <p><strong>Langkah 1 — Susun ulang baris agar elemen diagonal utama tidak nol:</strong><br/>
            Pindahkan $R_3$ ke posisi 1, $R_2$ tetap di posisi 2, $R_1$ ke posisi 3, $R_5$ ke posisi 4, dan $R_4$ ke posisi 5:</p>
            $$\\left[\\begin{array}{ccccc|c}
            1 & 2 & 0 & -2 & 0 & -4 \\\\
            0 & 1 & 0 & 2 & -1 & 1 \\\\
            0 & 0 & 2 & 1 & 2 & 1 \\\\
            0 & 1 & -1 & 1 & -1 & -1 \\\\
            0 & 0 & 0 & -1 & 1 & -2
            \\end{array}\\right]$$
            <p><strong>Langkah 2 — Eliminasi kolom 2 pada baris 4 ($R_4 \\leftarrow R_4 - R_2$):</strong><br/>
            $R_4 = [0, 0, -1, -1, 0 \\mid -2]$.</p>
            <p><strong>Langkah 3 — Eliminasi kolom 3 pada baris 4 ($R_4 \\leftarrow R_4 - (-\\frac{1}{2})R_3 = R_4 + \\frac{1}{2}R_3$):</strong><br/>
            $R_4 = [0, 0, 0, -0.5, 1 \\mid -1.5]$.</p>
            <p><strong>Langkah 4 — Eliminasi kolom 4 pada baris 5 ($R_5 \\leftarrow R_5 - 2R_4$):</strong><br/>
            $R_5 = [0, 0, 0, 0, -1 \\mid 1]$.</p>
            <p><strong>Langkah 5 — Back Substitution:</strong></p>
            $$\\begin{aligned}
            -x_5 = 1 &\\implies x_5 = -1 \\\\
            -0.5x_4 + (-1) = -1.5 &\\implies -0.5x_4 = -0.5 \\implies x_4 = 1 \\\\
            2x_3 + 1(1) + 2(-1) = 1 &\\implies 2x_3 = 2 \\implies x_3 = 1 \\\\
            x_2 + 2(1) - (-1) = 1 &\\implies x_2 + 3 = 1 \\implies x_2 = -2 \\\\
            x_1 + 2(-2) - 2(1) = -4 &\\implies x_1 - 6 = -4 \\implies x_1 = 2
            \\end{aligned}$$
            <p><strong>Solusi:</strong> $\\mathbf{x} = [2,\\; -2,\\; 1,\\; 1,\\; -1]^T$.</p>
          `,
          python: `import numpy as np
A = np.array([
    [0, 0, 2, 1, 2],
    [0, 1, 0, 2, -1],
    [1, 2, 0, -2, 0],
    [0, 0, 0, -1, 1],
    [0, 1, -1, 1, -1]
], dtype=float)
b = np.array([1, 1, -4, -2, -1], dtype=float)
print("x =", np.linalg.solve(A, b))`
        }
      ]
    },
    {
      id: "2-2",
      code: "2.2",
      title: "Dekomposisi LU (Doolittle) & Eliminasi Gauss-Jordan",
      conceptMap: [
        "Faktorisasi A = LU",
        "Doolittle vs Crout vs Choleski",
        "Ly = b (Forward Sub)",
        "Ux = y (Back Sub)",
        "Gauss-Jordan (Ix = c)"
      ],
      sections: [
        {
          title: "Konsep LU Decomposition & Tiga Varian Utama",
          content: `
            <p>Setiap matriks persegi $\\mathbf{A}$ (yang tidak memerlukan <em>pivoting</em>) dapat difaktorkan menjadi hasil kali matriks segitiga bawah $\\mathbf{L}$ dan matriks segitiga atas $\\mathbf{U}$:</p>
            <div class="formula-card">
              $$\\mathbf{A} = \\mathbf{LU}$$
            </div>
            <p>Faktorisasi ini <strong>tidak unik</strong> kecuali kita menambahkan syarat (<em>constraint</em>) tertentu pada $\\mathbf{L}$ atau $\\mathbf{U}$. Tiga jenis dekomposisi LU yang paling umum:</p>
            <div class="table-wrap">
              <table class="notion-table">
                <thead><tr><th>Nama Dekomposisi</th><th>Constraint (Syarat)</th></tr></thead>
                <tbody>
                  <tr><td><strong>Doolittle's decomposition</strong></td><td>$L_{ii} = 1, \\quad i = 1, 2, \\dots, n$ (diagonal utama $\\mathbf{L}$ bernilai 1)</td></tr>
                  <tr><td><strong>Crout's decomposition</strong></td><td>$U_{ii} = 1, \\quad i = 1, 2, \\dots, n$ (diagonal utama $\\mathbf{U}$ bernilai 1)</td></tr>
                  <tr><td><strong>Choleski's decomposition</strong></td><td>$\\mathbf{L} = \\mathbf{U}^T$ (khusus matriks simetris definit positif)</td></tr>
                </tbody>
              </table>
            </div>
            <h3 class="sub-heading">Alur 3 Tahap Menyelesaikan $\\mathbf{Ax} = \\mathbf{b}$ dengan LU</h3>
            <p>Substitusikan $\\mathbf{A} = \\mathbf{LU}$ sehingga menjadi $\\mathbf{LUx} = \\mathbf{b}$. Misalkan $\\mathbf{Ux} = \\mathbf{y}$ (di beberapa buku disebut $\\mathbf{d}$), maka:</p>
            <ol class="step-list">
              <li><strong>Tahap (a) Decomposition:</strong> Pecah $\\mathbf{A}$ menjadi $\\mathbf{L}$ dan $\\mathbf{U}$.</li>
              <li><strong>Tahap (b) Forward Substitution:</strong> Selesaikan $\\mathbf{Ly} = \\mathbf{b}$ untuk mendapatkan vektor $\\mathbf{y}$.</li>
              <li><strong>Tahap (c) Backward Substitution:</strong> Selesaikan $\\mathbf{Ux} = \\mathbf{y}$ untuk mendapatkan solusi $\\mathbf{x}$.</li>
            </ol>
            <p><strong>Keunggulan LU:</strong> Jika kita harus menyelesaikan $\\mathbf{Ax} = \\mathbf{b}$ berkali-kali dengan $\\mathbf{A}$ sama tetapi vektor $\\mathbf{b}$ berbeda-beda, dekomposisi $\\mathbf{A}=\\mathbf{LU}$ cukup dilakukan <strong>sekali saja</strong>!</p>
          `
        },
        {
          title: "Penurunan Metode Doolittle & Rumus Forward Substitution",
          content: `
            <p>Pada <strong>Doolittle's Decomposition</strong> untuk matriks $3 \\times 3$, kita tetapkan diagonal $\\mathbf{L}$ bernilai $1$:</p>
            $$\\mathbf{L} = \\begin{bmatrix} 1 & 0 & 0 \\\\ L_{21} & 1 & 0 \\\\ L_{31} & L_{32} & 1 \\end{bmatrix}, \\qquad \\mathbf{U} = \\begin{bmatrix} U_{11} & U_{12} & U_{13} \\\\ 0 & U_{22} & U_{23} \\\\ 0 & 0 & U_{33} \\end{bmatrix}$$
            <p>Jika dikalikan $\\mathbf{A} = \\mathbf{LU}$:</p>
            $$\\mathbf{A} = \\begin{bmatrix} U_{11} & U_{12} & U_{13} \\\\ U_{11}L_{21} & U_{12}L_{21} + U_{22} & U_{13}L_{21} + U_{23} \\\\ U_{11}L_{31} & U_{12}L_{31} + U_{22}L_{32} & U_{13}L_{31} + U_{23}L_{32} + U_{33} \\end{bmatrix}$$
            <p>Perhatikan keajaibannya! Ketika kita melakukan Eliminasi Gauss pada $\\mathbf{A}$:</p>
            <ul class="step-list">
              <li>Pass 1: $\\text{row } 2 \\leftarrow \\text{row } 2 - L_{21} \\times \\text{row } 1$ dan $\\text{row } 3 \\leftarrow \\text{row } 3 - L_{31} \\times \\text{row } 1$.</li>
              <li>Pass 2: $\\text{row } 3 \\leftarrow \\text{row } 3 - L_{32} \\times \\text{row } 2$.</li>
            </ul>
            <p>Hasil akhir eliminasi Gauss langsung menjadi matriks $\\mathbf{U}$, sedangkan <strong>pengali-pengali eliminasi ($L_{21}, L_{31}, L_{32}$) langsung menjadi elemen segitiga bawah $\\mathbf{L}$</strong>! Keduanya bisa disimpan dalam satu matriks gabungan $[\\mathbf{L}\\backslash\\mathbf{U}]$:</p>
            $$[\\mathbf{L}\\backslash\\mathbf{U}] = \\begin{bmatrix} U_{11} & U_{12} & U_{13} \\\\ L_{21} & U_{22} & U_{23} \\\\ L_{31} & L_{32} & U_{33} \\end{bmatrix}$$
            <div class="formula-card">
              <div class="formula-card-title">Rumus Forward Substitution untuk Ly = b (Doolittle, Lᵢᵢ = 1)</div>
              $$y_1 = b_1, \\qquad y_k = b_k - \\sum_{j=1}^{k-1} L_{kj} y_j, \\quad k = 2, 3, \\dots, n$$
            </div>
          `,
          python: `import numpy as np

def doolittle_lu(A):
    n = A.shape[0]
    L = np.eye(n)
    U = A.astype(float).copy()
    for k in range(n - 1):
        for i in range(k + 1, n):
            L[i, k] = U[i, k] / U[k, k]
            U[i, k:] -= L[i, k] * U[k, k:]
    return L, U

A = np.array([[1, 4, 1], [1, 6, -1], [2, -1, 2]], dtype=float)
b = np.array([7, 13, 5], dtype=float)
L, U = doolittle_lu(A)
# Forward substitution Ly = b
y = np.linalg.solve(L, b)
# Back substitution Ux = y
x = np.linalg.solve(U, y)
print("L =\n", L, "\nU =\n", U, "\ny =", y, "\nx =", x)`
        },
        {
          title: "Eliminasi Gauss-Jordan",
          content: `
            <p>Metode <strong>Gauss-Jordan</strong> adalah pengembangan lanjutan dari Eliminasi Gauss. Jika pada Eliminasi Gauss kita hanya mengenolkan elemen <em>di bawah</em> pivot (sehingga butuh <em>back substitution</em>), maka pada <strong>Gauss-Jordan</strong> kita:</p>
            <ol class="step-list">
              <li>Menormalkan setiap baris pivot agar elemen pivot bernilai $1$.</li>
              <li>Mengenolkan elemen <strong>di bawah sekaligus di atas</strong> elemen pivot.</li>
            </ol>
            <p>Hasil akhirnya adalah bentuk $[\\mathbf{I} \\mid \\mathbf{c}]$, sehingga nilai solusi $\\mathbf{x} = \\mathbf{c}$ dapat langsung dibaca tanpa <em>back substitution</em>.</p>
          `
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Doolittle's Decomposition 3×3 (Example 2 Slide)",
          scope: ["LU Decomposition", "Doolittle"],
          skill: "Medium",
          source: "Slide",
          problem: "Gunakan metode Dekomposisi Doolittle untuk menyelesaikan $\\mathbf{Ax} = \\mathbf{b}$ dengan:<br/>$$\\mathbf{A} = \\begin{bmatrix} 1 & 4 & 1 \\\\ 1 & 6 & -1 \\\\ 2 & -1 & 2 \\end{bmatrix}, \\qquad \\mathbf{b} = \\begin{bmatrix} 7 \\\\ 13 \\\\ 5 \\end{bmatrix}$$",
          solution: `
            <p><strong>Langkah 1 — Dekomposisi $\\mathbf{A}$ (Pass 1):</strong><br/>
            Eliminasi $A_{21}=1$ dengan $L_{21}=1/1=1$: $R_2 \\leftarrow R_2 - 1\\cdot R_1 = [0,\\; 2,\\; -2]$.<br/>
            Eliminasi $A_{31}=2$ dengan $L_{31}=2/1=2$: $R_3 \\leftarrow R_3 - 2\\cdot R_1 = [0,\\; -9,\\; 0]$.<br/>
            Simpan $L_{21}=1$ dan $L_{31}=2$ di tempat angka 0:</p>
            $$\\mathbf{A}' = \\begin{bmatrix} 1 & 4 & 1 \\\\ 1 & 2 & -2 \\\\ 2 & -9 & 0 \\end{bmatrix}$$
            <p><strong>Langkah 2 — Dekomposisi $\\mathbf{A}$ (Pass 2):</strong><br/>
            Eliminasi $A'_{32}=-9$ dengan $L_{32} = -9/2 = -4.5$:<br/>
            $R_3 \\leftarrow R_3 - (-4.5)\\cdot R_2 = [0,\\; 0,\\; 0 - (-4.5)(-2)] = [0,\\; 0,\\; -9]$.<br/>
            Maka diperoleh matriks $\\mathbf{L}$ dan $\\mathbf{U}$:</p>
            $$\\mathbf{L} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 0 \\\\ 2 & -4.5 & 1 \\end{bmatrix}, \\qquad \\mathbf{U} = \\begin{bmatrix} 1 & 4 & 1 \\\\ 0 & 2 & -2 \\\\ 0 & 0 & -9 \\end{bmatrix}$$
            <p><strong>Langkah 3 — Forward Substitution ($\\mathbf{Ly} = \\mathbf{b}$):</strong></p>
            $$\\begin{aligned}
            y_1 &= 7 \\\\
            y_2 &= 13 - 1(y_1) = 13 - 7 = 6 \\\\
            y_3 &= 5 - 2(y_1) - (-4.5)(y_2) = 5 - 2(7) + 4.5(6) = 5 - 14 + 27 = 18
            \\end{aligned}$$
            <p><strong>Langkah 4 — Back Substitution ($\\mathbf{Ux} = \\mathbf{y}$):</strong></p>
            $$\\begin{aligned}
            x_3 &= \\frac{18}{-9} = -2 \\\\
            x_2 &= \\frac{6 - (-2)(-2)}{2} = \\frac{6 - 4}{2} = 1 \\\\
            x_1 &= 7 - 4(1) - 1(-2) = 7 - 4 + 2 = 5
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
          problem: "Selesaikan sistem berikut dengan metode Gauss-Jordan:<br/>$$\\begin{aligned} 2x_1 + 3x_2 &= 7 \\\\ 4x_1 + 5x_2 &= 13 \\end{aligned}$$",
          solution: `
            <p><strong>Matriks awal:</strong> $\\left[\\begin{array}{cc|c} 2 & 3 & 7 \\\\ 4 & 5 & 13 \\end{array}\\right]$</p>
            <ol class="step-list">
              <li><strong>Langkah a:</strong> Bagi baris 1 dengan $2$ ($R_1 \\leftarrow \\frac{1}{2}R_1$):
              $$\\left[\\begin{array}{cc|c} 1 & 3/2 & 7/2 \\\\ 4 & 5 & 13 \\end{array}\\right]$$</li>
              <li><strong>Langkah b:</strong> Nolkan bawah pivot ($R_2 \\leftarrow R_2 - 4R_1$):
              $$\\left[\\begin{array}{cc|c} 1 & 3/2 & 7/2 \\\\ 0 & -1 & -1 \\end{array}\\right]$$</li>
              <li><strong>Langkah c:</strong> Negasikan baris 2 ($R_2 \\leftarrow -R_2$) agar pivot menjadi $1$:
              $$\\left[\\begin{array}{cc|c} 1 & 3/2 & 7/2 \\\\ 0 & 1 & 1 \\end{array}\\right]$$</li>
              <li><strong>Langkah d:</strong> Nolkan atas pivot ($R_1 \\leftarrow R_1 - \\frac{3}{2}R_2$):
              $$\\left[\\begin{array}{cc|c} 1 & 0 & 2 \\\\ 0 & 1 & 1 \\end{array}\\right]$$</li>
            </ol>
            <p><strong>Langsung terbaca solusi:</strong> $x_1 = 2$ dan $x_2 = 1$.</p>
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
            <p><strong>1.</strong> Mulai dari $\\left[\\begin{array}{ccc|c} 2 & -3 & -1 & 3 \\\\ 3 & 2 & -5 & -9 \\\\ 2 & 4 & -1 & -5 \\end{array}\\right]$. Bagi $R_1$ dengan 2: $[1, -1.5, -0.5 \\mid 1.5]$.</p>
            <p><strong>2.</strong> $R_2 \\leftarrow R_2 - 3R_1 = [0, 6.5, -3.5 \\mid -13.5]$ dan $R_3 \\leftarrow R_3 - 2R_1 = [0, 7, 0 \\mid -8]$.</p>
            <p><strong>3.</strong> Bagi $R_2$ dengan $6.5$: $[0, 1, -7/13 \\mid -27/13]$. Eliminasi kolom 2 di $R_1$ dan $R_3$:
            $R_3 \\leftarrow R_3 - 7R_2 = [0, 0, 49/13 \\mid 85/13]$.</p>
            <p><strong>4.</strong> Bagi $R_3$ dengan $49/13$: $x_3 = \\frac{85}{49} \\approx 1.7347$.</p>
            <p><strong>5.</strong> Eliminasi kolom 3 ke atas di $R_2$ dan $R_1$:</p>
            $$x_2 = -\\frac{27}{13} + \\frac{7}{13}\\left(\\frac{85}{49}\\right) = -\\frac{8}{7} \\approx -1.1429$$
            $$x_1 = 1.5 + 1.5\\left(-\\frac{8}{7}\\right) + 0.5\\left(\\frac{85}{49}\\right) = \\frac{32}{49} \\approx 0.6531$$
            <p><strong>Solusi eksak:</strong> $x_1 = \\frac{32}{49},\\; x_2 = -\\frac{8}{7},\\; x_3 = \\frac{85}{49}$.</p>
          `,
          python: `import numpy as np
A = np.array([[2,-3,-1],[3,2,-5],[2,4,-1]], float)
b = np.array([3,-9,-5], float)
print(np.linalg.solve(A, b))`
        },
        {
          title: "Latihan 2 (Exercise Slide 22 No. 3) — Dekomposisi Doolittle",
          skill: "Easy",
          source: "Slide",
          problem: "Carilah matriks $\\mathbf{L}$ dan $\\mathbf{U}$ menggunakan Dekomposisi Doolittle sehingga:<br/>$$\\mathbf{A} = \\mathbf{LU} = \\begin{bmatrix} 4 & -1 & 0 \\\\ -1 & 4 & -1 \\\\ 0 & -1 & 4 \\end{bmatrix}$$",
          solution: `
            <p><strong>Pass 1 (pivot $A_{11}=4$):</strong><br/>
            $L_{21} = \\frac{-1}{4} = -0.25$, $L_{31} = \\frac{0}{4} = 0$.<br/>
            $R_2 \\leftarrow R_2 - (-0.25)R_1 = [0,\\; 4 - 0.25,\\; -1] = [0,\\; 3.75,\\; -1]$ (atau $[0, \\frac{15}{4}, -1]$).<br/>
            $R_3$ tetap $[0,\\; -1,\\; 4]$.</p>
            <p><strong>Pass 2 (pivot $A'_{22}=3.75 = 15/4$):</strong><br/>
            $L_{32} = \\frac{-1}{15/4} = -\\frac{4}{15} \\approx -0.2667$.<br/>
            $R_3 \\leftarrow R_3 - (-\\frac{4}{15})R_2 = [0,\\; 0,\\; 4 - \\frac{4}{15}] = [0,\\; 0,\\; \\frac{56}{15}] \\approx [0,\\; 0,\\; 3.7333]$.</p>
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
        "Masalah Pivot Kecil (ε)",
        "Diagonal Dominance",
        "Scale Factor sᵢ",
        "Relative Size rᵢⱼ",
        "Scaled Row Pivoting"
      ],
      sections: [
        {
          title: "Mengapa Row Pivoting Dibutuhkan?",
          content: `
            <p>Eliminasi Gauss gagal bukan hanya saat elemen pivot bernilai <strong>nol</strong>, tetapi juga saat elemen pivot <strong>sangat kecil ($\\varepsilon$)</strong> dibanding elemen lain di baris yang sama!</p>
            <p>Perhatikan sistem dari slide berikut:</p>
            $$[\\mathbf{A}|\\mathbf{b}] = \\left[\\begin{array}{ccc|c} \\varepsilon & -1 & 1 & 0 \\\\ -1 & 2 & -1 & 0 \\\\ 2 & -1 & 0 & 1 \\end{array}\\right]$$
            <p>Setelah fase pertama Eliminasi Gauss ($R_2 \\leftarrow R_2 + \\frac{1}{\\varepsilon}R_1$ dan $R_3 \\leftarrow R_3 - \\frac{2}{\\varepsilon}R_1$):</p>
            $$[\\mathbf{A}'|\\mathbf{b}'] = \\left[\\begin{array}{ccc|c} \\varepsilon & -1 & 1 & 0 \\\\ 0 & 2 - 1/\\varepsilon & -1 + 1/\\varepsilon & 0 \\\\ 0 & -1 + 2/\\varepsilon & -2/\\varepsilon & 1 \\end{array}\\right]$$
            <p>Jika $\\varepsilon$ sangat kecil, maka $1/\\varepsilon$ sangat besar sehingga dalam presisi terbatas komputer, $2 - 1/\\varepsilon$ dibulatkan menjadi $-1/\\varepsilon$ dan $-1 + 2/\\varepsilon$ dibulatkan menjadi $2/\\varepsilon$:</p>
            $$[\\mathbf{A}'|\\mathbf{b}'] \\approx \\left[\\begin{array}{ccc|c} \\varepsilon & -1 & 1 & 0 \\\\ 0 & -1/\\varepsilon & 1/\\varepsilon & 0 \\\\ 0 & 2/\\varepsilon & -2/\\varepsilon & 1 \\end{array}\\right]$$
            <p>Lihat baris ke-2 dan ke-3: baris 2 menyatakan $-x_2 + x_3 = 0$, sedangkan baris 3 menyatakan $2x_2 - 2x_3 = \\varepsilon \\implies -x_2 + x_3 = -\\varepsilon/2 \\neq 0$ (kontradiksi!). <strong>Round-off error merusak solusi total</strong>, dan ini bisa dihindari dengan <strong>pivoting</strong> (menukar baris).</p>
          `
        },
        {
          title: "Diagonal Dominance",
          content: `
            <div class="quote-block">
              Sebuah matriks $n \\times n$ dikatakan <strong>diagonally dominant</strong> (dominan secara diagonal) jika pada setiap baris, nilai mutlak elemen diagonalnya lebih besar daripada jumlah nilai mutlak seluruh elemen lain di baris tersebut:
            </div>
            <div class="formula-card">
              $$|A_{ii}| > \\sum_{\\substack{j=1 \\\\ j \\neq i}}^{n} |A_{ij}| \\qquad (i = 1, 2, \\dots, n)$$
            </div>
            <p><strong>Contoh dari slide:</strong> Matriks $\\begin{bmatrix} -2 & 4 & -1 \\\\ 1 & -1 & 3 \\\\ 4 & -2 & 1 \\end{bmatrix}$ <em>tidak</em> diagonally dominant (di baris 1: $|-2| < |4|+|-1|$). Namun jika kita menukar urutan barisnya menjadi:</p>
            $$\\begin{bmatrix} 4 & -2 & 1 \\\\ -2 & 4 & -1 \\\\ 1 & -1 & 3 \\end{bmatrix}$$
            <p>Cek setiap baris: Baris 1: $|4| > |-2|+|1|=3$ ✓; Baris 2: $|4| > |-2|+|-1|=3$ ✓; Baris 3: $|3| > |1|+|-1|=2$ ✓. Kini matriks <strong>diagonally dominant</strong>!</p>
          `
        },
        {
          title: "Algoritma Scaled Row Pivoting (Step-by-Step)",
          content: `
            <p>Strategi <em>pivoting</em> terbaik adalah menukar baris agar matriks sedekat mungkin dengan <em>diagonal dominance</em>. Berikut langkah <strong>Scaled Row Pivoting</strong>:</p>
            <ol class="step-list">
              <li><strong>Buat vektor scale factor $\\mathbf{s}$:</strong> untuk setiap baris $i$, cari nilai mutlak elemen terbesar di baris tersebut:
              <div class="formula-card">$$s_i = \\max_{j} |A_{ij}|, \\qquad i = 1, 2, \\dots, n$$</div></li>
              <li><strong>Hitung ukuran relatif (<em>relative size</em>) $r_{ij}$:</strong>
              <div class="formula-card">$$r_{ij} = \\frac{|A_{ij}|}{s_i}$$</div></li>
              <li><strong>Pilih baris pivot pada langkah eliminasi ke-$k$:</strong> bandingkan semua kandidat pada kolom $k$ dari baris $k$ sampai baris $n$, lalu pilih baris $p$ yang memiliki $r_{pk}$ terbesar:
              <div class="formula-card">$$r_{pk} = \\max_{j \\ge k} (r_{jk})$$</div></li>
              <li><strong>Tukar baris $k$ dan baris $p$</strong> (baik pada $[\\mathbf{A}|\\mathbf{b}]$ maupun pada vektor $\\mathbf{s}$!), lalu lakukan eliminasi Gauss seperti biasa.</li>
            </ol>
          `,
          python: `import numpy as np

def gauss_scaled_pivoting(A, b):
    A = A.astype(float).copy()
    b = b.astype(float).copy()
    n = len(b)
    s = np.max(np.abs(A), axis=1)  # scale factor awal

    for k in range(n - 1):
        # Cari baris p >= k dengan relative size |A[j,k]|/s[j] terbesar
        ratios = np.abs(A[k:, k]) / s[k:]
        p = k + np.argmax(ratios)
        if p != k:
            A[[k, p]] = A[[p, k]]
            b[[k, p]] = b[[p, k]]
            s[[k, p]] = s[[p, k]]
        for i in range(k + 1, n):
            lam = A[i, k] / A[k, k]
            A[i, k:] -= lam * A[k, k:]
            b[i] -= lam * b[k]

    x = np.zeros(n)
    for k in range(n - 1, -1, -1):
        x[k] = (b[k] - np.dot(A[k, k+1:], x[k+1:])) / A[k, k]
    return x

A = np.array([[2,-2,6],[-2,4,3],[-1,8,4]], float)
b = np.array([16,0,-1], float)
print("Solusi x =", gauss_scaled_pivoting(A, b))`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Gauss Elimination dengan Scaled Row Pivoting (Example 3 Slide)",
          scope: ["Scaled Row Pivoting", "Gauss Elimination"],
          skill: "Medium",
          source: "Slide",
          problem: "Selesaikan $\\mathbf{Ax} = \\mathbf{b}$ menggunakan Eliminasi Gauss dengan <em>Scaled Row Pivoting</em>:<br/>$$\\mathbf{A} = \\begin{bmatrix} 2 & -2 & 6 \\\\ -2 & 4 & 3 \\\\ -1 & 8 & 4 \\end{bmatrix}, \\qquad \\mathbf{b} = \\begin{bmatrix} 16 \\\\ 0 \\\\ -1 \\end{bmatrix}$$",
          solution: `
            <p><strong>Langkah 1 — Hitung vektor scale factor $\\mathbf{s}$:</strong><br/>
            $s_1 = \\max(|2|,|-2|,|6|) = 6$, $s_2 = \\max(|-2|,|4|,|3|) = 4$, $s_3 = \\max(|-1|,|8|,|4|) = 8$. Jadi $\\mathbf{s} = [6, 4, 8]^T$.</p>
            <p><strong>Langkah 2 — Pilih pivot kolom 1:</strong></p>
            $$\\begin{bmatrix} r_{11} \\\\ r_{21} \\\\ r_{31} \\end{bmatrix} = \\begin{bmatrix} |2|/6 \\\\ |-2|/4 \\\\ |-1|/8 \\end{bmatrix} = \\begin{bmatrix} 1/3 \\\\ 1/2 \\\\ 1/8 \\end{bmatrix}$$
            <p>Nilai terbesar adalah $r_{21} = 1/2$. <strong>Tukar baris 1 dan 2</strong> (termasuk pada $\\mathbf{s}$):</p>
            $$[\\mathbf{A}|\\mathbf{b}] = \\left[\\begin{array}{ccc|c} -2 & 4 & 3 & 0 \\\\ 2 & -2 & 6 & 16 \\\\ -1 & 8 & 4 & -1 \\end{array}\\right], \\qquad \\mathbf{s} = \\begin{bmatrix} 4 \\\\ 6 \\\\ 8 \\end{bmatrix}$$
            <p><strong>Langkah 3 — Eliminasi Pass 1:</strong><br/>
            $R_2 \\leftarrow R_2 - (-1)R_1 = [0,\\; 2,\\; 9 \\mid 16]$.<br/>
            $R_3 \\leftarrow R_3 - (0.5)R_1 = [0,\\; 6,\\; 5/2 \\mid -1]$.</p>
            <p><strong>Langkah 4 — Pilih pivot kolom 2 (hanya cek baris 2 dan 3):</strong></p>
            $$\\begin{bmatrix} * \\\\ r_{22} \\\\ r_{32} \\end{bmatrix} = \\begin{bmatrix} * \\\\ |2|/6 \\\\ |6|/8 \\end{bmatrix} = \\begin{bmatrix} * \\\\ 1/3 \\\\ 3/4 \\end{bmatrix}$$
            <p>Karena $r_{32} = 3/4 > 1/3$, <strong>tukar baris 2 dan 3</strong> (termasuk $\\mathbf{s}$ menjadi $[4, 8, 6]^T$):</p>
            $$[\\mathbf{A}'|\\mathbf{b}'] = \\left[\\begin{array}{ccc|c} -2 & 4 & 3 & 0 \\\\ 0 & 6 & 5/2 & -1 \\\\ 0 & 2 & 9 & 16 \\end{array}\\right]$$
            <p><strong>Langkah 5 — Eliminasi Pass 2:</strong><br/>
            $R_3 \\leftarrow R_3 - \\frac{2}{6}R_2 = R_3 - \\frac{1}{3}R_2$: elemen ke-3 menjadi $9 - \\frac{5}{6} = \\frac{49}{6}$, ruas kanan $16 - (-\\frac{1}{3}) = \\frac{49}{3}$.</p>
            $$[\\mathbf{U}|\\mathbf{c}] = \\left[\\begin{array}{ccc|c} -2 & 4 & 3 & 0 \\\\ 0 & 6 & 5/2 & -1 \\\\ 0 & 0 & 49/6 & 49/3 \\end{array}\\right]$$
            <p><strong>Langkah 6 — Back Substitution:</strong></p>
            $$\\begin{aligned}
            x_3 &= \\frac{49/3}{49/6} = 2 \\\\
            6x_2 + \\frac{5}{2}(2) = -1 &\\implies 6x_2 = -6 \\implies x_2 = -1 \\\\
            -2x_1 + 4(-1) + 3(2) = 0 &\\implies -2x_1 + 2 = 0 \\implies x_1 = 1
            \\end{aligned}$$
            <p><strong>Solusi:</strong> $\\mathbf{x}^T = [1,\\; -1,\\; 2]$.</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 35 No. 2) — Scaled Row Pivoting 4×4",
          skill: "Medium",
          source: "Slide",
          problem: "Selesaikan sistem berikut menggunakan Eliminasi Gauss dengan <em>Scaled Row Pivoting</em>:<br/>$$\\begin{bmatrix} 2 & -1 & 0 & 0 \\\\ 0 & 0 & -1 & 1 \\\\ 0 & -1 & 2 & -1 \\\\ -1 & 2 & -1 & 0 \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\\\ x_4 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}$$",
          solution: `
            <p><strong>1. Scale factor awal:</strong> $s = [2, 1, 2, 2]^T$.</p>
            <p><strong>2. Kolom 1:</strong> $r_{11} = 2/2 = 1$, $r_{41} = 1/2 = 0.5$. Baris 1 tetap pivot. Eliminasi $R_4 \\leftarrow R_4 + 0.5 R_1$: $R_4 = [0,\\; 1.5,\\; -1,\\; 0 \\mid 0.5]$.</p>
            <p><strong>3. Kolom 2 (baris 2–4):</strong> $r_{22}=0$, $r_{32}=1/2=0.5$, $r_{42}=1.5/2=0.75$. Tukar $R_2$ dan $R_4$ (serta $s_2, s_4$). Eliminasi $R_3 \\leftarrow R_3 + \\frac{2}{3}R_2$: $R_3 = [0, 0, \\frac{4}{3}, -1 \\mid \\frac{1}{3}]$.</p>
            <p><strong>4. Kolom 3 (baris 3–4):</strong> $r_{33} = (4/3)/2 = 2/3$, $r_{43} = |-1|/1 = 1$. Tukar $R_3$ dan $R_4$. Eliminasi $R_4 \\leftarrow R_4 + \\frac{4}{3}R_3$: $R_4 = [0, 0, 0, \\frac{1}{3} \\mid \\frac{1}{3}]$.</p>
            <p><strong>5. Back Substitution:</strong></p>
            $$x_4 = 1, \\quad -x_3 + 1 = 0 \\implies x_3 = 1, \\quad 1.5x_2 - 1 = 0.5 \\implies x_2 = 1, \\quad 2x_1 - 1 = 1 \\implies x_1 = 1$$
            <p><strong>Solusi akhir:</strong> $x_1 = 1,\\; x_2 = 1,\\; x_3 = 1,\\; x_4 = 1$.</p>
          `,
          python: `import numpy as np
A = np.array([[2,-1,0,0],[0,0,-1,1],[0,-1,2,-1],[-1,2,-1,0]], float)
b = np.array([1,0,0,0], float)
print("x =", np.linalg.solve(A, b))`
        }
      ]
    },
    {
      id: "2-4",
      code: "2.4",
      title: "Metode Iteratif Gauss-Seidel",
      conceptMap: [
        "Pisahkan Suku Diagonal Aᵢᵢxᵢ",
        "Rumus Iterasi Gauss-Seidel",
        "Update Nilai Terbaru Langsung",
        "Cek Konvergensi |εₐ,ᵢ| < εₛ"
      ],
      sections: [
        {
          title: "Penurunan Rumus & Kriteria Konvergensi Gauss-Seidel",
          content: `
            <p>Berbeda dengan metode langsung (Gauss/LU), <strong>Gauss-Seidel</strong> adalah <strong>metode iteratif</strong>: kita mulai dari tebakan awal (biasanya $x_1 = x_2 = \\dots = x_n = 0$), lalu memperbarui nilai $x_i$ berulang kali sampai mendekati solusi eksak.</p>
            <p><strong>Penurunan rumus tahap demi tahap:</strong></p>
            <ol class="step-list">
              <li>Tulis $\\mathbf{Ax} = \\mathbf{b}$ dalam notasi skalar:
              $$\\sum_{j=1}^{n} A_{ij} x_j = b_i, \\qquad i = 1, 2, \\dots, n$$</li>
              <li>Pisahkan suku diagonal $A_{ii} x_i$ keluar dari tanda sigma:
              $$A_{ii} x_i + \\sum_{\\substack{j=1 \\\\ j \\neq i}}^{n} A_{ij} x_j = b_i$$</li>
              <li>Selesaikan untuk $x_i$:
              <div class="formula-card">
                <div class="formula-card-title">Rumus Iterasi Gauss-Seidel</div>
                $$x_i = \\frac{1}{A_{ii}} \\left( b_i - \\sum_{\\substack{j=1 \\\\ j \\neq i}}^{n} A_{ij} x_j \\right), \\qquad i = 1, 2, \\dots, n$$
              </div></li>
            </ol>
            <div class="callout callout-blue">
              <div class="callout-icon">💡</div>
              <div class="callout-body">
                <strong>Ciri khas Gauss-Seidel:</strong> Begitu nilai baru $x_1$ selesai dihitung, <strong>langsung gunakan nilai baru tersebut</strong> saat menghitung $x_2$, lalu gunakan $x_1$ &amp; $x_2$ baru untuk menghitung $x_3$, dst. Pastikan juga matriks disusun <strong>diagonally dominant</strong> agar iterasi dijamin konvergen!
              </div>
            </div>
            <div class="formula-card">
              <div class="formula-card-title">Kriteria Berhenti (Konvergensi)</div>
              $$|\\varepsilon_{a,i}| = \\left| \\frac{x_i^{(j)} - x_i^{(j-1)}}{x_i^{(j)}} \\right| \\times 100\\% < \\varepsilon_s \\qquad \\text{untuk semua } i$$
            </div>
            <p>dengan $j$ adalah iterasi sekarang, $j-1$ iterasi sebelumnya, dan $\\varepsilon_s$ adalah toleransi error yang ditetapkan.</p>
          `,
          python: `import numpy as np

def gauss_seidel(A, b, x0=None, tol=1e-5, max_iter=100):
    n = len(b)
    x = np.zeros(n) if x0 is None else x0.astype(float).copy()
    for it in range(1, max_iter + 1):
        x_old = x.copy()
        for i in range(n):
            s = sum(A[i, j] * x[j] for j in range(n) if j != i)
            x[i] = (b[i] - s) / A[i, i]
        err = np.max(np.abs((x - x_old) / np.where(x != 0, x, 1.0))) * 100
        if err < tol:
            return x, it
    return x, max_iter

A = np.array([[4,-1,1],[-1,4,-2],[1,-2,4]], float)
b = np.array([12,-1,5], float)
sol, iters = gauss_seidel(A, b)
print(f"Konvergen dalam {iters} iterasi: x = {np.round(sol, 5)}")`
        }
      ],
      examples: [
        {
          no: "Contoh 1",
          title: "Iterasi Gauss-Seidel 3×3 (Example 4 Slide)",
          scope: ["Gauss-Seidel"],
          skill: "Easy",
          source: "Slide",
          problem: "Selesaikan sistem berikut dengan metode Gauss-Seidel (tanpa relaksasi) dimulai dari tebakan awal $x_1 = x_2 = x_3 = 0$:<br/>$$\\begin{bmatrix} 4 & -1 & 1 \\\\ -1 & 4 & -2 \\\\ 1 & -2 & 4 \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{bmatrix} = \\begin{bmatrix} 12 \\\\ -1 \\\\ 5 \\end{bmatrix}$$",
          solution: `
            <p><strong>Langkah 1 — Cek Diagonal Dominance:</strong><br/>
            Baris 1: $|4| > 1+1=2$ ✓; Baris 2: $|4| > 1+2=3$ ✓; Baris 3: $|4| > 1+2=3$ ✓. Aman, pasti konvergen!</p>
            <p><strong>Langkah 2 — Tulis rumus iterasi untuk masing-masing variabel:</strong></p>
            $$\\begin{aligned}
            x_1 &= \\frac{1}{4}(12 + x_2 - x_3) \\\\
            x_2 &= \\frac{1}{4}(-1 + x_1 + 2x_3) \\\\
            x_3 &= \\frac{1}{4}(5 - x_1 + 2x_2)
            \\end{aligned}$$
            <p><strong>Iterasi 1 (mulai dari $x_1=0, x_2=0, x_3=0$):</strong></p>
            $$\\begin{aligned}
            x_1 &= \\frac{1}{4}(12 + 0 - 0) = 3 \\\\
            x_2 &= \\frac{1}{4}(-1 + 3 + 2(0)) = 0.5 \\quad \\text{(langsung pakai } x_1=3\\text{!)} \\\\
            x_3 &= \\frac{1}{4}(5 - 3 + 2(0.5)) = 0.75 \\quad \\text{(pakai } x_1=3,\\; x_2=0.5\\text{!)}
            \\end{aligned}$$
            <p><strong>Iterasi 2:</strong></p>
            $$\\begin{aligned}
            x_1 &= \\frac{1}{4}(12 + 0.5 - 0.75) = 2.9375 \\\\
            x_2 &= \\frac{1}{4}(-1 + 2.9375 + 2(0.75)) = 0.85938 \\\\
            x_3 &= \\frac{1}{4}(5 - 2.9375 + 2(0.85938)) = 0.94531
            \\end{aligned}$$
            <p><strong>Iterasi 3:</strong></p>
            $$\\begin{aligned}
            x_1 &= \\frac{1}{4}(12 + 0.85938 - 0.94531) = 2.97852 \\\\
            x_2 &= \\frac{1}{4}(-1 + 2.97852 + 2(0.94531)) = 0.96729 \\\\
            x_3 &= \\frac{1}{4}(5 - 2.97852 + 2(0.96729)) = 0.98902
            \\end{aligned}$$
            <p>Setelah 5 iterasi tambahan (total ~8 iterasi), hasil konvergen ke solusi eksak <strong>$x_1 = 3,\\; x_2 = 1,\\; x_3 = 1$</strong> sampai 5 angka di belakang koma.</p>
          `
        }
      ],
      exercises: [
        {
          title: "Latihan 1 (Exercise Slide 35 No. 1a) — Gauss-Seidel (Wajib Susun Ulang Baris!)",
          skill: "Medium",
          source: "Slide",
          problem: "Selesaikan dengan metode Gauss-Seidel:<br/>$$\\begin{bmatrix} -2 & 5 & 9 \\\\ 7 & 1 & 1 \\\\ -3 & 7 & -1 \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 6 \\\\ -26 \\end{bmatrix}$$",
          solution: `
            <p><strong>Perhatian Penting!</strong> Matriks awal <em>tidak</em> diagonally dominant (di baris 1: $|-2| < |5|+|9|$). Jika langsung diiterasi, hasilnya akan <strong>divergen</strong>! Tukar baris menjadi:</p>
            $$\\begin{bmatrix} 7 & 1 & 1 \\\\ -3 & 7 & -1 \\\\ -2 & 5 & 9 \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{bmatrix} = \\begin{bmatrix} 6 \\\\ -26 \\\\ 1 \\end{bmatrix}$$
            <p>Sekarang baris 1 ($7>2$), baris 2 ($7>4$), dan baris 3 ($9>7$) sudah <strong>diagonally dominant</strong>!</p>
            <p><strong>Rumus iterasi:</strong></p>
            $$x_1 = \\frac{6 - x_2 - x_3}{7}, \\qquad x_2 = \\frac{-26 + 3x_1 + x_3}{7}, \\qquad x_3 = \\frac{1 + 2x_1 - 5x_2}{9}$$
            <p><strong>Iterasi 1 (awal $0,0,0$):</strong><br/>
            $x_1 = 6/7 = 0.8571$, $x_2 = (-26 + 2.5714)/7 = -3.3469$, $x_3 = (1 + 1.7143 + 16.7347)/9 = 2.1610$.</p>
            <p><strong>Iterasi 2:</strong><br/>
            $x_1 = (6 + 3.3469 - 2.1610)/7 = 1.0266$, $x_2 = (-26 + 3.0797 + 2.1610)/7 = -2.9656$, $x_3 = (1 + 2.0531 + 14.8281)/9 = 1.9868$.</p>
            <p>Diteruskan beberapa iterasi akan konvergen cepat ke solusi eksak: <strong>$x_1 = 1,\\; x_2 = -3,\\; x_3 = 2$</strong>.</p>
          `,
          python: `import numpy as np
A = np.array([[7,1,1],[-3,7,-1],[-2,5,9]], float)
b = np.array([6,-26,1], float)
print("Solusi eksak:", np.linalg.solve(A, b))`
        },
        {
          title: "Latihan 2 (Exercise Slide 35 No. 1b) — Gauss-Seidel 4×4",
          skill: "Medium",
          source: "Slide",
          problem: "Selesaikan dengan metode Gauss-Seidel:<br/>$$\\begin{bmatrix} 12 & -2 & 3 & 1 \\\\ -2 & 15 & 6 & -3 \\\\ 1 & 6 & 20 & -4 \\\\ 0 & -3 & 2 & 9 \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\\\ x_4 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 0 \\\\ 20 \\\\ 0 \\end{bmatrix}$$",
          solution: `
            <p>Matriks sudah <strong>diagonally dominant</strong> ($12>6$, $15>11$, $20>11$, $9>5$). Rumus iterasinya:</p>
            $$\\begin{aligned}
            x_1 &= (2x_2 - 3x_3 - x_4)/12 \\\\
            x_2 &= (2x_1 - 6x_3 + 3x_4)/15 \\\\
            x_3 &= (20 - x_1 - 6x_2 + 4x_4)/20 \\\\
            x_4 &= (3x_2 - 2x_3)/9
            \\end{aligned}$$
            <p><strong>Iterasi 1 (awal nol):</strong> $x_1 = 0$, $x_2 = 0$, $x_3 = 1$, $x_4 = -2/9 \\approx -0.2222$.</p>
            <p><strong>Iterasi 2:</strong> $x_1 = -0.2315$, $x_2 = -0.4753$, $x_3 = 1.1097$, $x_4 = -0.4050$.</p>
            <p>Konvergen ke: <strong>$x_1 \\approx -0.3125,\\; x_2 \\approx -0.5625,\\; x_3 \\approx 1.125,\\; x_4 \\approx -0.4375$</strong> (tepatnya $[-5/16, -9/16, 9/8, -7/16]$).</p>
          `,
          python: `import numpy as np
A = np.array([[12,-2,3,1],[-2,15,6,-3],[1,6,20,-4],[0,-3,2,9]], float)
b = np.array([0,0,20,0], float)
print("Solusi:", np.linalg.solve(A, b))`
        }
      ]
    }
  ]
});
