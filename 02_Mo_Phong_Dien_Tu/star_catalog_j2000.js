// Verified J2000 Star Catalog & 30 Vietnamese Constellations
window.STARS = {
  // Ursa Minor (Gấu Nhỏ)
  polaris:  [2.530,  89.264, 1.98, "#fff6d6", "Sao Bắc Cực", "Polaris"],
  kochab:   [14.845, 74.155, 2.07, "#ffd2a1", "Kochab", "Kochab"],
  pherkad:  [15.345, 71.834, 3.00, "#cad8ff", "Pherkad", "Pherkad"],
  yildun:   [17.537, 86.586, 4.35, "#dbe6ff", "", "Yildun"],
  eps_umi:  [16.766, 82.037, 4.21, "#ffe8c2", "", "ε UMi"],
  zeta_umi: [15.734, 77.794, 4.29, "#cad8ff", "", "ζ UMi"],
  eta_umi:  [16.292, 75.755, 4.95, "#f4f6ff", "", "η UMi"],

  // Ursa Major (Gấu Lớn / Bắc Đẩu)
  dubhe:    [11.062, 61.751, 1.79, "#ffd2a1", "Dubhe (Thiên Xu)", "Dubhe"],
  merak:    [11.031, 56.382, 2.37, "#dce6ff", "Merak (Thiên Toàn)", "Merak"],
  phecda:   [11.897, 53.695, 2.44, "#dce6ff", "Phecda", "Phecda"],
  megrez:   [12.257, 57.033, 3.32, "#e4ecff", "Megrez", "Megrez"],
  alioth:   [12.900, 55.960, 1.76, "#e4ecff", "Alioth (Ngọc Hành)", "Alioth"],
  mizar:    [13.399, 54.925, 2.23, "#e4ecff", "Mizar", "Mizar"],
  alkaid:   [13.792, 49.313, 1.85, "#b5cdff", "Alkaid (Dao Quang)", "Alkaid"],
  muscida:  [8.504,  60.718, 3.35, "#ffe4b5", "", "Muscida"],
  talitha:  [8.987,  48.042, 3.12, "#e4ecff", "", "Talitha"],
  tania_b:  [10.285, 42.914, 3.45, "#dce6ff", "", "Tania"],
  alula_b:  [11.307, 33.094, 3.48, "#ffd2a1", "", "Alula"],

  // Cassiopeia (Thiên Hậu)
  caph:     [0.153,  59.150, 2.28, "#f8f4e3", "Caph", "Caph"],
  schedar:  [0.675,  56.537, 2.24, "#ffd2a1", "Schedar", "Schedar"],
  gamma_cas:[0.945,  60.717, 2.15, "#b5cdff", "Gamma Cas", "γ Cas"],
  ruchbah:  [1.430,  60.235, 2.68, "#dce6ff", "Ruchbah", "Ruchbah"],
  segin:    [1.907,  63.670, 3.35, "#b5cdff", "Segin", "Segin"],

  // Cepheus (Tiên Vương)
  alderamin:[21.310, 62.586, 2.45, "#e8eeff", "Alderamin", "Alderamin"],
  alfirk:   [21.478, 70.561, 3.23, "#b5cdff", "", "Alfirk"],
  errai:    [23.656, 77.632, 3.21, "#ffd9a8", "Errai", "Errai"],
  zeta_cep: [22.181, 58.201, 3.39, "#ffca94", "", "ζ Cep"],
  iota_cep: [22.828, 66.200, 3.50, "#ffd9a8", "", "ι Cep"],

  // Draco (Thiên Long)
  eltanin:  [17.943, 51.489, 2.24, "#ffc48a", "Eltanin", "Eltanin"],
  rastaban: [17.507, 52.301, 2.79, "#ffe2b2", "", "Rastaban"],
  kuma:     [17.537, 55.184, 4.86, "#dce6ff", "", "ν Dra"],
  xi_dra:   [17.892, 56.873, 3.73, "#ffd2a1", "", "ξ Dra"],
  aldhibah: [17.146, 65.715, 3.17, "#b5cdff", "", "ζ Dra"],
  eta_dra:  [16.400, 61.514, 2.73, "#ffe4b5", "", "η Dra"],
  thuban:   [14.073, 64.376, 3.67, "#dce6ff", "Thuban", "Thuban"],
  giausar:  [11.523, 69.331, 3.85, "#ffbd82", "", "λ Dra"],

  // Orion (Lạp Hộ)
  betelgeuse:[5.919,  7.407, 0.45, "#ff9e66", "Betelgeuse", "Betelgeuse"],
  rigel:    [5.242,  -8.202, 0.18, "#b7d0ff", "Rigel", "Rigel"],
  bellatrix:[5.419,   6.350, 1.64, "#bcd4ff", "Bellatrix", "Bellatrix"],
  saiph:    [5.796,  -9.670, 2.07, "#b7d0ff", "Saiph", "Saiph"],
  alnitak:  [5.679,  -1.943, 1.74, "#b2cbff", "Alnitak", "Alnitak"],
  alnilam:  [5.603,  -1.202, 1.69, "#b2cbff", "Alnilam", "Alnilam"],
  mintaka:  [5.533,  -0.299, 2.25, "#b2cbff", "Mintaka", "Mintaka"],
  meissa:   [5.585,   9.934, 3.39, "#b2cbff", "", "Meissa"],

  // Canis Major (Đại Khuyển)
  sirius:   [6.752, -16.716, -1.46, "#d9e8ff", "Thiên Lang (Sirius)", "Sirius"],
  adhara:   [6.977, -28.972, 1.50, "#b5cdff", "Adhara", "Adhara"],
  wezen:    [7.140, -26.393, 1.83, "#fff4d6", "Wezen", "Wezen"],
  mirzam:   [6.378, -17.956, 1.98, "#b5cdff", "Mirzam", "Mirzam"],
  aludra:   [7.402, -29.303, 2.45, "#b5cdff", "", "Aludra"],
  muliphein:[7.063, -15.633, 4.11, "#b5cdff", "", "γ CMa"],

  // Canis Minor (Tiểu Khuyển)
  procyon:  [7.655,   5.225, 0.40, "#fff7df", "Procyon (Nam Hà)", "Procyon"],
  gomeisa:  [7.453,   8.289, 2.89, "#c4daff", "Gomeisa", "Gomeisa"],

  // Auriga (Ngự Phu)
  capella:  [5.278,  45.998, 0.08, "#ffebb5", "Capella (Ngũ Xa)", "Capella"],
  menkalinan:[5.992, 44.947, 1.90, "#dce6ff", "Menkalinan", "Menkalinan"],
  theta_aur:[5.995,  37.213, 2.65, "#dce6ff", "", "θ Aur"],
  hassaleh: [4.950,  33.166, 2.69, "#ffc994", "", "ι Aur"],
  elnath:   [5.438,  28.608, 1.65, "#c4daff", "Elnath", "Elnath"],

  // Cygnus (Thiên Nga)
  deneb:    [20.690, 45.280, 1.25, "#e0ecff", "Deneb (Thiên Tân)", "Deneb"],
  sadr:     [20.370, 40.257, 2.23, "#fff4d4", "Sadr", "Sadr"],
  gienah_c: [20.770, 33.970, 2.48, "#ffd9a8", "", "ε Cyg"],
  delta_cyg:[19.750, 45.131, 2.86, "#d4e3ff", "", "δ Cyg"],
  albireo:  [19.512, 27.960, 3.05, "#ffd49e", "Albireo", "Albireo"],

  // Lyra (Thiên Cầm)
  vega:     [18.616, 38.784, 0.03, "#d4e6ff", "Chức Nữ (Vega)", "Vega"],
  sheliak:  [18.835, 33.363, 3.52, "#cadcff", "", "β Lyr"],
  sulafat:  [18.982, 32.690, 3.25, "#cadcff", "", "γ Lyr"],
  delta_lyr:[18.908, 36.899, 4.22, "#ffb37a", "", "δ Lyr"],
  zeta_lyr: [18.746, 37.605, 4.34, "#e4ecff", "", "ζ Lyr"],

  // Aquila (Thiên Ưng)
  altair:   [19.846,  8.868, 0.76, "#eef4ff", "Ngưu Lang (Altair)", "Altair"],
  tarazed:  [19.771, 10.613, 2.72, "#ffc88e", "", "γ Aql"],
  alshain:  [19.922,  6.407, 3.71, "#ffe8bd", "", "β Aql"],
  zeta_aql: [19.090, 13.863, 2.99, "#dce6ff", "", "ζ Aql"],
  delta_aql:[19.425,  3.115, 3.36, "#f4f6ff", "", "δ Aql"],
  theta_aql:[20.188, -0.821, 3.24, "#cadcff", "", "θ Aql"],
  lambda_aql:[19.104,-4.883, 3.43, "#c4daff", "", "λ Aql"],

  // Boötes (Mục Phu)
  arcturus: [14.261, 19.182, -0.05, "#ffbe7a", "Đại Giác (Arcturus)", "Arcturus"],
  izar:     [14.750, 27.074, 2.35, "#ffd49e", "Izar", "Izar"],
  muphrid:  [13.911, 18.398, 2.68, "#fff0c9", "", "η Boo"],
  seginus:  [14.535, 38.308, 3.04, "#e8eeff", "", "γ Boo"],
  nekkar:   [15.032, 40.391, 3.49, "#ffe4b5", "", "β Boo"],
  delta_boo:[15.258, 33.315, 3.46, "#ffe4b5", "", "δ Boo"],
  rho_boo:  [14.531, 30.371, 3.57, "#ffc88e", "", "ρ Boo"],

  // Pegasus (Phi Mã)
  markab:   [23.079, 15.205, 2.49, "#d4e3ff", "Markab", "Markab"],
  scheat:   [23.063, 28.083, 2.44, "#ffb074", "Scheat", "Scheat"],
  algenib:  [0.220,  15.184, 2.83, "#b5cdff", "Algenib", "Algenib"],
  enif:     [21.736,  9.875, 2.38, "#ffc68a", "Enif", "Enif"],
  homam:    [22.691, 10.831, 3.41, "#cadcff", "", "ζ Peg"],
  matar:    [22.717, 30.221, 2.93, "#ffe4b5", "", "η Peg"],

  // Andromeda (Tiên Nữ)
  alpheratz:[0.140,  29.091, 2.07, "#c8dcff", "Alpheratz", "Alpheratz"],
  mirach:   [1.162,  35.621, 2.07, "#ffae70", "Mirach", "Mirach"],
  almach:   [2.065,  42.330, 2.10, "#ffc68a", "Almach", "Almach"],
  delta_and:[0.655,  30.861, 3.27, "#ffc88e", "", "δ And"],
  mu_and:   [0.946,  38.500, 3.86, "#e8eeff", "", "μ And"],

  // Perseus (Anh Tiên)
  mirfak:   [3.405,  49.861, 1.79, "#fff4d6", "Mirfak", "Mirfak"],
  algol:    [3.136,  40.956, 2.12, "#cadcff", "Algol", "Algol"],
  zeta_per: [3.902,  31.884, 2.84, "#b5cdff", "", "ζ Per"],
  eps_per:  [3.964,  40.010, 2.90, "#b5cdff", "", "ε Per"],
  delta_per:[3.715,  47.788, 3.01, "#b5cdff", "", "δ Per"],
  gamma_per:[3.079,  53.506, 2.91, "#ffe8bd", "", "γ Per"],

  // Crux (Nam Thập Tự) & Centaurus (Bán Nhân Mã)
  acrux:    [12.443, -63.099, 0.77, "#b2cbff", "Acrux", "Acrux"],
  mimosa:   [12.795, -59.689, 1.25, "#b2cbff", "Mimosa", "Mimosa"],
  gacrux:   [12.519, -57.113, 1.59, "#ff9e66", "Gacrux", "Gacrux"],
  imai:     [12.252, -58.749, 2.79, "#b5cdff", "", "δ Cru"],
  rigil_ken:[14.660, -60.834, -0.01,"#fff1c2", "Alpha Centauri", "α Cen"],
  hadar:    [14.064, -60.373, 0.61, "#b2cbff", "Hadar", "Hadar"],
  menkent:  [14.111, -36.370, 2.06, "#ffd2a1", "", "θ Cen"],

  // ---- 12 ZODIAC CONSTELLATIONS (12 CHÒM HOÀNG ĐẠO) ----
  // 1. Aries (Bạch Dương)
  hamal:    [2.120,  23.462, 2.01, "#ffc88e", "Hamal", "Hamal"],
  sheratan: [1.911,  20.808, 2.64, "#e4ecff", "Sheratan", "Sheratan"],
  mesarthim:[1.892,  19.294, 3.88, "#dce6ff", "", "γ Ari"],
  c_ari:    [2.833,  27.260, 3.61, "#b5cdff", "", "41 Ari"],

  // 2. Taurus (Kim Ngưu)
  aldebaran:[4.599,  16.509, 0.87, "#ffaa66", "Aldebaran (Tất Tú)", "Aldebaran"],
  zeta_tau: [5.627,  21.143, 2.97, "#b5cdff", "", "ζ Tau"],
  gamma_tau:[4.330,  15.628, 3.65, "#ffd9a8", "", "γ Tau"],
  delta_tau:[4.382,  17.543, 3.77, "#ffd9a8", "", "δ Tau"],
  eps_tau:  [4.477,  19.180, 3.53, "#ffd9a8", "", "ε Tau"],
  alcyone:  [3.791,  24.105, 2.85, "#b7d0ff", "Cụm sao Thất Nữ (M45)", "Pleiades"],
  lambda_tau:[4.011, 12.490, 3.41, "#b5cdff", "", "λ Tau"],

  // 3. Gemini (Song Tử)
  pollux:   [7.755,  28.026, 1.16, "#ffd199", "Pollux", "Pollux"],
  castor:   [7.577,  31.888, 1.58, "#e0ecff", "Castor", "Castor"],
  alhena:   [6.629,  16.399, 1.93, "#e4ecff", "Alhena", "Alhena"],
  tejat:    [6.383,  22.514, 2.87, "#ffae70", "", "μ Gem"],
  mebsuta:  [6.732,  25.131, 3.06, "#ffe0a8", "", "ε Gem"],
  wasat:    [7.335,  21.982, 3.50, "#f4f6ff", "", "δ Gem"],
  alzirr:   [6.755,  12.896, 3.35, "#f4f6ff", "", "ξ Gem"],

  // 4. Cancer (Cự Giải)
  acubens:  [8.975,  11.858, 4.26, "#e8eeff", "", "α Cnc"],
  altarf:   [8.275,   9.186, 3.53, "#ffc68a", "Altarf", "β Cnc"],
  asellus_b:[8.721,  21.469, 4.66, "#e4ecff", "", "γ Cnc"],
  asellus_a:[8.745,  18.154, 3.94, "#ffd9a8", "", "δ Cnc"],
  iota_cnc: [8.778,  28.760, 4.03, "#ffe4b5", "", "ι Cnc"],

  // 5. Leo (Sư Tử)
  regulus:  [10.140, 11.967, 1.36, "#c4daff", "Regulus (Hiên Viên)", "Regulus"],
  denebola: [11.818, 14.572, 2.14, "#e4ecff", "Denebola", "Denebola"],
  algieba:  [10.333, 19.842, 2.01, "#ffd2a1", "Algieba", "Algieba"],
  zosma:    [11.235, 20.524, 2.56, "#e8eeff", "", "δ Leo"],
  chertan:  [11.237, 15.430, 3.33, "#e4ecff", "", "θ Leo"],
  adhafara: [10.278, 23.417, 3.44, "#f4f6ff", "", "ζ Leo"],
  rasalas:  [9.879,  26.007, 3.88, "#ffd2a1", "", "μ Leo"],
  eps_leo:  [9.764,  23.774, 2.97, "#ffe4b5", "", "ε Leo"],
  eta_leo:  [10.122, 16.763, 3.48, "#e4ecff", "", "η Leo"],

  // 6. Virgo (Xử Nữ)
  spica:    [13.420, -11.161, 0.98, "#b5cdff", "Giác Tú (Spica)", "Spica"],
  porrima:  [12.694,  -1.449, 2.74, "#f4f6ff", "Porrima", "γ Vir"],
  vindemiatrix:[13.036,10.959, 2.85, "#ffe4b5", "", "ε Vir"],
  heze:     [13.578,  -0.596, 3.38, "#e4ecff", "", "ζ Vir"],
  auva:     [12.927,   3.397, 3.39, "#ffae70", "", "δ Vir"],
  zavijava: [11.845,   1.765, 3.59, "#fff4d6", "", "β Vir"],
  zaniah:   [12.332,  -0.667, 3.89, "#e4ecff", "", "η Vir"],
  syrma:    [14.267,  -6.001, 4.07, "#f4f6ff", "", "ι Vir"],

  // 7. Libra (Thiên Bình)
  zubenelgenubi:[14.848,-16.042, 2.75, "#e4ecff", "Zubenelgenubi", "α Lib"],
  zubeneschamali:[15.283,-9.383, 2.61, "#c8e4ff", "Zubeneschamali", "β Lib"],
  brachium: [15.068, -25.282, 3.25, "#ffae70", "", "σ Lib"],
  gamma_lib:[15.592, -14.790, 3.91, "#ffd9a8", "", "γ Lib"],

  // 8. Scorpius (Bọ Cạp / Thiên Yết)
  antares:  [16.490, -26.432, 1.06, "#ff8855", "Tâm Tú (Antares)", "Antares"],
  shaula:   [17.560, -37.104, 1.62, "#b5cdff", "Shaula", "Shaula"],
  sargas:   [17.622, -42.998, 1.86, "#fff0c9", "Sargas", "θ Sco"],
  dschubba: [16.006, -22.622, 2.29, "#b5cdff", "Dschubba", "δ Sco"],
  acrab:    [16.091, -19.805, 2.56, "#b5cdff", "", "β Sco"],
  pi_sco:   [15.981, -26.114, 2.89, "#b5cdff", "", "π Sco"],
  tau_sco:  [16.598, -28.216, 2.82, "#b5cdff", "", "τ Sco"],
  larawag:  [16.836, -34.293, 2.29, "#ffc88e", "", "ε Sco"],
  zeta_sco: [16.900, -42.361, 3.62, "#ffc68a", "", "ζ Sco"],
  eta_sco:  [17.202, -43.239, 3.32, "#f4f6ff", "", "η Sco"],
  kappa_sco:[17.708, -39.030, 2.39, "#b5cdff", "", "κ Sco"],
  lesath:   [17.513, -37.296, 2.70, "#b5cdff", "", "υ Sco"],

  // 9. Sagittarius (Nhân Mã)
  kaus_aus: [18.403, -34.385, 1.79, "#cadcff", "Kaus Australis", "ε Sgr"],
  nunki:    [18.921, -26.297, 2.05, "#b5cdff", "Nunki", "σ Sgr"],
  ascella:  [19.043, -29.880, 2.60, "#e4ecff", "", "ζ Sgr"],
  kaus_med: [18.350, -29.828, 2.72, "#ffc68a", "", "δ Sgr"],
  kaus_bor: [18.466, -25.422, 2.82, "#ffd2a1", "", "λ Sgr"],
  alnasl:   [18.097, -30.424, 2.98, "#ffd2a1", "", "γ Sgr"],
  phi_sgr:  [18.761, -26.991, 3.17, "#cadcff", "", "φ Sgr"],
  tau_sgr:  [19.115, -27.670, 3.32, "#ffd2a1", "", "τ Sgr"],

  // 10. Capricornus (Ma Kết)
  deneb_alg:[21.784, -16.127, 2.85, "#e8eeff", "Deneb Algedi", "δ Cap"],
  dabih:    [20.350, -14.781, 3.05, "#ffe4b5", "Dabih", "β Cap"],
  algedi:   [20.301, -12.545, 3.57, "#ffe4b5", "", "α Cap"],
  nashira:  [21.668, -16.662, 3.69, "#f0f4ff", "", "γ Cap"],
  omega_cap:[20.862, -26.919, 4.12, "#ffb37a", "", "ω Cap"],
  zeta_cap: [21.445, -22.411, 3.77, "#ffe4b5", "", "ζ Cap"],
  theta_cap:[21.099, -17.233, 4.08, "#e4ecff", "", "θ Cap"],

  // 11. Aquarius (Bảo Bình)
  sadalsuud:[21.526,  -5.571, 2.90, "#ffe8bd", "Sadalsuud", "β Aqr"],
  sadalmelik:[22.096, -0.320, 2.95, "#ffe8bd", "Sadalmelik", "α Aqr"],
  skat:     [22.911, -15.821, 3.27, "#e4ecff", "", "δ Aqr"],
  sadachbia:[22.361,  -1.387, 3.86, "#dce6ff", "", "γ Aqr"],
  albali:   [20.795,  -9.496, 3.78, "#dce6ff", "", "ε Aqr"],
  ancha:    [22.281,  -7.783, 4.17, "#ffe4b5", "", "θ Aqr"],
  lambda_aqr:[22.877, -7.580, 3.73, "#ffae70", "", "λ Aqr"],

  // 12. Pisces (Song Ngư)
  alrescha: [2.034,    2.764, 3.82, "#dce6ff", "Alrescha", "α Psc"],
  kullat:   [1.525,   15.346, 3.62, "#ffe4b5", "", "η Psc"],
  fumalsam: [23.065,   3.820, 4.48, "#cadcff", "", "β Psc"],
  gamma_psc:[23.286,   3.282, 3.70, "#ffe4b5", "", "γ Psc"],
  omega_psc:[23.988,   6.863, 4.03, "#f4f6ff", "", "ω Psc"],
  iota_psc: [23.666,   5.626, 4.13, "#fff4d6", "", "ι Psc"],
  nu_psc:   [1.690,    5.488, 4.45, "#ffc88e", "", "ν Psc"],
  omicron_p:[1.756,    9.158, 4.26, "#ffe4b5", "", "ο Psc"],
  tau_psc:  [1.193,   30.090, 4.51, "#ffd2a1", "", "τ Psc"],
  upsilon_p:[1.324,   27.264, 4.74, "#e4ecff", "", "υ Psc"],

  // Extra bright reference stars
  fomalhaut:[22.961, -29.622, 1.16, "#e4ecff", "Fomalhaut", "Fomalhaut"],
  canopus:  [6.399,  -52.696, -0.72,"#fff6de", "Canopus (Lão Nhân)", "Canopus"]
};

window.CONSTELLATIONS = [
  { id:"UMi", vi:"Gấu Nhỏ", en:"Ursa Minor", zodiac:false, labelStar:"kochab",
    desc:"Chứa Sao Bắc Cực (Polaris) ở đầu đuôi — mốc định hướng quan trọng nhất ở Bắc bán cầu.",
    lines:[["polaris","yildun"],["yildun","eps_umi"],["eps_umi","zeta_umi"],["zeta_umi","kochab"],["kochab","pherkad"],["pherkad","eta_umi"],["eta_umi","zeta_umi"]] },
  { id:"UMa", vi:"Gấu Lớn (Bắc Đẩu)", en:"Ursa Major", zodiac:false, labelStar:"alioth",
    desc:"Nổi tiếng với 7 ngôi sao Bắc Đẩu hình cái gáo. Nối Merak → Dubhe kéo dài 5 lần sẽ gặp Sao Bắc Cực.",
    lines:[["dubhe","merak"],["merak","phecda"],["phecda","megrez"],["megrez","dubhe"],["megrez","alioth"],["alioth","mizar"],["mizar","alkaid"],["dubhe","muscida"],["muscida","talitha"],["merak","tania_b"],["phecda","alula_b"]] },
  { id:"Cas", vi:"Thiên Hậu", en:"Cassiopeia", zodiac:false, labelStar:"gamma_cas",
    desc:"Có hình chữ W (hoặc M) rất dễ nhận biết, nằm đối diện Gấu Lớn qua Sao Bắc Cực.",
    lines:[["caph","schedar"],["schedar","gamma_cas"],["gamma_cas","ruchbah"],["ruchbah","segin"]] },
  { id:"Cep", vi:"Tiên Vương", en:"Cepheus", zodiac:false, labelStar:"alfirk",
    desc:"Hình ngôi nhà có mái nhọn hướng gần về phía Sao Bắc Cực.",
    lines:[["errai","alfirk"],["alfirk","alderamin"],["alderamin","zeta_cep"],["zeta_cep","iota_cep"],["iota_cep","errai"],["alfirk","iota_cep"]] },
  { id:"Dra", vi:"Thiên Long", en:"Draco", zodiac:false, labelStar:"eta_dra",
    desc:"Chòm sao uốn lượn quanh Gấu Nhỏ ở vùng cực Bắc.",
    lines:[["eltanin","rastaban"],["rastaban","kuma"],["kuma","xi_dra"],["xi_dra","eltanin"],["xi_dra","aldhibah"],["aldhibah","eta_dra"],["eta_dra","thuban"],["thuban","giausar"]] },
  { id:"Ori", vi:"Lạp Hộ", en:"Orion", zodiac:false, labelStar:"alnilam",
    desc:"Chòm sao mùa đông nổi bật nhất với 3 ngôi sao thẳng hàng (Đai Lạp Hộ), Betelgeuse đỏ cam và Rigel xanh trắng.",
    lines:[["betelgeuse","bellatrix"],["bellatrix","mintaka"],["mintaka","alnilam"],["alnilam","alnitak"],["alnitak","betelgeuse"],["mintaka","rigel"],["alnitak","saiph"],["rigel","saiph"],["betelgeuse","meissa"],["bellatrix","meissa"]] },
  { id:"CMa", vi:"Đại Khuyển", en:"Canis Major", zodiac:false, labelStar:"sirius",
    desc:"Chứa Sirius (Sao Thiên Lang) — ngôi sao sáng nhất trên toàn bộ bầu trời đêm.",
    lines:[["sirius","mirzam"],["sirius","muliphein"],["sirius","wezen"],["wezen","adhara"],["wezen","aludra"]] },
  { id:"CMi", vi:"Tiểu Khuyển", en:"Canis Minor", zodiac:false, labelStar:"procyon",
    desc:"Cùng Sirius và Betelgeuse tạo thành Tam Giác Mùa Đông rực rỡ.",
    lines:[["procyon","gomeisa"]] },
  { id:"Aur", vi:"Ngự Phu", en:"Auriga", zodiac:false, labelStar:"capella",
    desc:"Hình ngũ giác lớn trên bầu trời mùa đông với ngôi sao vàng sáng Capella.",
    lines:[["capella","menkalinan"],["menkalinan","theta_aur"],["theta_aur","elnath"],["elnath","hassaleh"],["hassaleh","capella"]] },
  { id:"Cyg", vi:"Thiên Nga", en:"Cygnus", zodiac:false, labelStar:"sadr",
    desc:"Hình chữ thập Bắc sải cánh dọc dải Ngân Hà mùa hè, chứa sao Deneb.",
    lines:[["deneb","sadr"],["sadr","albireo"],["delta_cyg","sadr"],["sadr","gienah_c"]] },
  { id:"Lyr", vi:"Thiên Cầm", en:"Lyra", zodiac:false, labelStar:"vega",
    desc:"Chứa sao Vega (Chức Nữ) — một trong ba đỉnh của Tam Giác Mùa Hè.",
    lines:[["vega","zeta_lyr"],["zeta_lyr","delta_lyr"],["delta_lyr","sulafat"],["sulafat","sheliak"],["sheliak","zeta_lyr"]] },
  { id:"Aql", vi:"Thiên Ưng", en:"Aquila", zodiac:false, labelStar:"altair",
    desc:"Chứa sao Altair (Ngưu Lang) cùng hai sao kề bên tạo hình chim ưng bay dọc Ngân Hà.",
    lines:[["tarazed","altair"],["altair","alshain"],["altair","delta_aql"],["delta_aql","zeta_aql"],["delta_aql","lambda_aql"],["alshain","theta_aql"]] },
  { id:"Boo", vi:"Mục Phu", en:"Boötes", zodiac:false, labelStar:"arcturus",
    desc:"Hình cánh diều lớn mùa xuân với sao cam rực rỡ Arcturus (Đại Giác).",
    lines:[["arcturus","muphrid"],["arcturus","izar"],["izar","delta_boo"],["delta_boo","nekkar"],["nekkar","seginus"],["seginus","rho_boo"],["rho_boo","arcturus"]] },
  { id:"Peg", vi:"Phi Mã", en:"Pegasus", zodiac:false, labelStar:"markab",
    desc:"Nổi bật với Hình Vuông Lớn mùa thu (Markab, Scheat, Algenib, Alpheratz).",
    lines:[["markab","scheat"],["scheat","alpheratz"],["alpheratz","algenib"],["algenib","markab"],["markab","homam"],["homam","enif"],["scheat","matar"]] },
  { id:"And", vi:"Tiên Nữ", en:"Andromeda", zodiac:false, labelStar:"mirach",
    desc:"Nối tiếp từ Hình Vuông Phi Mã, chứa thiên hà Tiên Nữ (M31) cách Trái Đất 2,5 triệu năm ánh sáng.",
    lines:[["alpheratz","delta_and"],["delta_and","mirach"],["mirach","almach"],["mirach","mu_and"]] },
  { id:"Per", vi:"Anh Tiên", en:"Perseus", zodiac:false, labelStar:"mirfak",
    desc:"Nằm dọc dải Ngân Hà mùa thu - đông, chứa sao biến quang Algol.",
    lines:[["gamma_per","mirfak"],["mirfak","delta_per"],["delta_per","eps_per"],["eps_per","zeta_per"],["mirfak","algol"]] },
  { id:"Cru", vi:"Nam Thập Tự", en:"Crux", zodiac:false, labelStar:"gacrux",
    desc:"Chòm sao đặc trưng bầu trời phương Nam — tại Kinh Môn (21°N) có thể thấy thấp sát chân trời Nam vào tối tháng 4–5.",
    lines:[["acrux","gacrux"],["mimosa","imai"]] },
  { id:"Cen", vi:"Bán Nhân Mã", en:"Centaurus", zodiac:false, labelStar:"hadar",
    desc:"Chứa Alpha Centauri — hệ sao gần Mặt Trời nhất (4,37 năm ánh sáng).",
    lines:[["rigil_ken","hadar"],["hadar","menkent"]] },

  // 12 ZODIAC
  { id:"Ari", vi:"Bạch Dương", en:"Aries", zodiac:true, labelStar:"hamal",
    desc:"Chòm sao Hoàng Đạo thứ 1. Nổi bật với bộ ba sao cong Hamal, Sheratan và Mesarthim.",
    lines:[["mesarthim","sheratan"],["sheratan","hamal"],["hamal","c_ari"]] },
  { id:"Tau", vi:"Kim Ngưu", en:"Taurus", zodiac:true, labelStar:"aldebaran",
    desc:"Chòm sao Hoàng Đạo thứ 2. Có sao đỏ Aldebaran (mắt bò), cụm Hyades hình chữ V và cụm sao Thất Nữ (Pleiades).",
    lines:[["elnath","eps_tau"],["eps_tau","delta_tau"],["delta_tau","gamma_tau"],["gamma_tau","aldebaran"],["aldebaran","zeta_tau"],["gamma_tau","lambda_tau"]] },
  { id:"Gem", vi:"Song Tử", en:"Gemini", zodiac:true, labelStar:"pollux",
    desc:"Chòm sao Hoàng Đạo thứ 3. Dễ nhận ra nhờ cặp sao đôi sáng Castor và Pollux.",
    lines:[["castor","pollux"],["castor","mebsuta"],["mebsuta","tejat"],["pollux","wasat"],["wasat","alhena"],["wasat","alzirr"]] },
  { id:"Cnc", vi:"Cự Giải", en:"Cancer", zodiac:true, labelStar:"asellus_a",
    desc:"Chòm sao Hoàng Đạo thứ 4, nằm giữa Song Tử và Sư Tử.",
    lines:[["iota_cnc","asellus_b"],["asellus_b","asellus_a"],["asellus_a","altarf"],["asellus_a","acubens"]] },
  { id:"Leo", vi:"Sư Tử", en:"Leo", zodiac:true, labelStar:"regulus",
    desc:"Chòm sao Hoàng Đạo thứ 5, đặc trưng bầu trời mùa xuân với đầu hình lưỡi liềm và sao Regulus.",
    lines:[["eps_leo","rasalas"],["rasalas","adhafara"],["adhafara","algieba"],["algieba","eta_leo"],["eta_leo","regulus"],["algieba","zosma"],["zosma","denebola"],["denebola","chertan"],["chertan","regulus"],["zosma","chertan"]] },
  { id:"Vir", vi:"Xử Nữ", en:"Virgo", zodiac:true, labelStar:"spica",
    desc:"Chòm sao Hoàng Đạo thứ 6, có sao xanh trắng sáng rực Spica (Giác Tú).",
    lines:[["zavijava","zaniah"],["zaniah","porrima"],["porrima","auva"],["auva","vindemiatrix"],["porrima","spica"],["spica","heze"],["heze","auva"],["heze","syrma"]] },
  { id:"Lib", vi:"Thiên Bình", en:"Libra", zodiac:true, labelStar:"zubeneschamali",
    desc:"Chòm sao Hoàng Đạo thứ 7, nằm giữa Xử Nữ và Bọ Cạp.",
    lines:[["zubenelgenubi","zubeneschamali"],["zubeneschamali","gamma_lib"],["gamma_lib","zubenelgenubi"],["zubenelgenubi","brachium"]] },
  { id:"Sco", vi:"Bọ Cạp (Thiên Yết)", en:"Scorpius", zodiac:true, labelStar:"antares",
    desc:"Chòm sao Hoàng Đạo thứ 8, rất nổi bật vào mùa hè với hình lưỡi câu khổng lồ và sao đỏ Antares.",
    lines:[["acrab","dschubba"],["dschubba","pi_sco"],["dschubba","antares"],["antares","tau_sco"],["tau_sco","larawag"],["larawag","zeta_sco"],["zeta_sco","eta_sco"],["eta_sco","sargas"],["sargas","kappa_sco"],["kappa_sco","shaula"],["shaula","lesath"]] },
  { id:"Sgr", vi:"Nhân Mã", en:"Sagittarius", zodiac:true, labelStar:"nunki",
    desc:"Chòm sao Hoàng Đạo thứ 9, có hình chiếc Ấm Trà (Teapot) hướng về tâm Dải Ngân Hà.",
    lines:[["alnasl","kaus_med"],["kaus_med","kaus_bor"],["kaus_bor","phi_sgr"],["phi_sgr","nunki"],["nunki","tau_sgr"],["tau_sgr","ascella"],["ascella","kaus_aus"],["kaus_aus","kaus_med"],["kaus_med","phi_sgr"],["phi_sgr","ascella"]] },
  { id:"Cap", vi:"Ma Kết", en:"Capricornus", zodiac:true, labelStar:"deneb_alg",
    desc:"Chòm sao Hoàng Đạo thứ 10, có hình tam giác cong đặc trưng trên bầu trời mùa thu.",
    lines:[["algedi","dabih"],["dabih","theta_cap"],["theta_cap","nashira"],["nashira","deneb_alg"],["deneb_alg","zeta_cap"],["zeta_cap","omega_cap"],["omega_cap","dabih"]] },
  { id:"Aqr", vi:"Bảo Bình", en:"Aquarius", zodiac:true, labelStar:"sadalmelik",
    desc:"Chòm sao Hoàng Đạo thứ 11, trải rộng trên bầu trời phương Nam vào mùa thu.",
    lines:[["albali","sadalsuud"],["sadalsuud","sadalmelik"],["sadalmelik","sadachbia"],["sadalmelik","ancha"],["ancha","lambda_aqr"],["lambda_aqr","skat"]] },
  { id:"Psc", vi:"Song Ngư", en:"Pisces", zodiac:true, labelStar:"alrescha",
    desc:"Chòm sao Hoàng Đạo thứ 12, hình chữ V lớn ôm lấy phía dưới Hình Vuông Phi Mã.",
    lines:[["fumalsam","gamma_psc"],["gamma_psc","iota_psc"],["iota_psc","omega_psc"],["omega_psc","alrescha"],["alrescha","nu_psc"],["nu_psc","omicron_p"],["omicron_p","kullat"],["kullat","upsilon_p"],["upsilon_p","tau_psc"]] }
];
