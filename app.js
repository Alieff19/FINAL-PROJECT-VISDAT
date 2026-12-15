/* ==========================================================================
   BRI Super League 2025/2026 — Matchday Analytics Dashboard
   Dataset: I-League (Klasemen Summary 25/26) + Transfermarkt Indonesia (25/26)
   ========================================================================== */

const superLeagueData = [
  { rank: 1, club: "PERSIB Bandung", island: "Jawa", matchesPlayed: 34, wins: 24, draws: 7, losses: 3, goalsFor: 59, goalsAgainst: 22, goalDiff: 37, points: 79, avgAge: 28.7, foreignPlayers: 13, marketValueM: 158.09 },
  { rank: 2, club: "Borneo FC Samarinda", island: "Kalimantan", matchesPlayed: 34, wins: 25, draws: 4, losses: 5, goalsFor: 74, goalsAgainst: 31, goalDiff: 43, points: 79, avgAge: 26.5, foreignPlayers: 15, marketValueM: 120.54 },
  { rank: 3, club: "Persija Jakarta", island: "Jawa", matchesPlayed: 34, wins: 22, draws: 5, losses: 7, goalsFor: 65, goalsAgainst: 29, goalDiff: 36, points: 71, avgAge: 26.4, foreignPlayers: 14, marketValueM: 152.96 },
  { rank: 4, club: "Persebaya Surabaya", island: "Jawa", matchesPlayed: 34, wins: 16, draws: 10, losses: 8, goalsFor: 61, goalsAgainst: 35, goalDiff: 26, points: 58, avgAge: 26.6, foreignPlayers: 14, marketValueM: 97.77 },
  { rank: 5, club: "Bhayangkara Presisi Lampung FC", island: "Sumatera", matchesPlayed: 34, wins: 16, draws: 5, losses: 13, goalsFor: 53, goalsAgainst: 45, goalDiff: 8, points: 53, avgAge: 27.9, foreignPlayers: 17, marketValueM: 103.16 },
  { rank: 6, club: "Malut United FC", island: "Maluku-Papua", matchesPlayed: 34, wins: 15, draws: 8, losses: 11, goalsFor: 68, goalsAgainst: 53, goalDiff: 15, points: 53, avgAge: 28.3, foreignPlayers: 11, marketValueM: 80.56 },
  { rank: 7, club: "Dewa United Banten FC", island: "Jawa", matchesPlayed: 34, wins: 16, draws: 5, losses: 13, goalsFor: 44, goalsAgainst: 37, goalDiff: 7, points: 53, avgAge: 27.6, foreignPlayers: 13, marketValueM: 116.89 },
  { rank: 8, club: "Bali United FC", island: "Bali-Nusra", matchesPlayed: 34, wins: 14, draws: 9, losses: 11, goalsFor: 57, goalsAgainst: 48, goalDiff: 9, points: 51, avgAge: 26.9, foreignPlayers: 10, marketValueM: 103.77 },
  { rank: 9, club: "Arema FC", island: "Jawa", matchesPlayed: 34, wins: 13, draws: 9, losses: 12, goalsFor: 53, goalsAgainst: 47, goalDiff: 6, points: 48, avgAge: 27.9, foreignPlayers: 16, marketValueM: 83.08 },
  { rank: 10, club: "Persita Tangerang", island: "Jawa", matchesPlayed: 34, wins: 13, draws: 6, losses: 15, goalsFor: 38, goalsAgainst: 37, goalDiff: 1, points: 45, avgAge: 26.9, foreignPlayers: 11, marketValueM: 75.18 },
  { rank: 11, club: "PSIM Yogyakarta", island: "Jawa", matchesPlayed: 34, wins: 11, draws: 12, losses: 11, goalsFor: 43, goalsAgainst: 44, goalDiff: -1, points: 45, avgAge: 26.8, foreignPlayers: 11, marketValueM: 92.99 },
  { rank: 12, club: "Persik Kediri", island: "Jawa", matchesPlayed: 34, wins: 11, draws: 6, losses: 17, goalsFor: 42, goalsAgainst: 61, goalDiff: -19, points: 39, avgAge: 28.9, foreignPlayers: 15, marketValueM: 100.55 },
  { rank: 13, club: "Persijap Jepara", island: "Jawa", matchesPlayed: 34, wins: 9, draws: 9, losses: 16, goalsFor: 31, goalsAgainst: 45, goalDiff: -14, points: 36, avgAge: 26.9, foreignPlayers: 15, marketValueM: 73.44 },
  { rank: 14, club: "Madura United FC", island: "Jawa", matchesPlayed: 34, wins: 9, draws: 8, losses: 17, goalsFor: 37, goalsAgainst: 54, goalDiff: -17, points: 35, avgAge: 27.8, foreignPlayers: 13, marketValueM: 68.14 },
  { rank: 15, club: "PSM Makassar", island: "Sulawesi", matchesPlayed: 34, wins: 8, draws: 10, losses: 16, goalsFor: 39, goalsAgainst: 49, goalDiff: -10, points: 34, avgAge: 25.7, foreignPlayers: 13, marketValueM: 104.29 },
  { rank: 16, club: "PERSIS Solo", island: "Jawa", matchesPlayed: 34, wins: 8, draws: 10, losses: 16, goalsFor: 39, goalsAgainst: 59, goalDiff: -20, points: 34, avgAge: 27.7, foreignPlayers: 20, marketValueM: 95.95 },
  { rank: 17, club: "Semen Padang FC", island: "Sumatera", matchesPlayed: 34, wins: 5, draws: 5, losses: 24, goalsFor: 22, goalsAgainst: 65, goalDiff: -43, points: 20, avgAge: 28.2, foreignPlayers: 17, marketValueM: 76.74 },
  { rank: 18, club: "PSBS Biak", island: "Maluku-Papua", matchesPlayed: 34, wins: 4, draws: 6, losses: 24, goalsFor: 31, goalsAgainst: 95, goalDiff: -64, points: 18, avgAge: 26.0, foreignPlayers: 9, marketValueM: 44.93 }
];

// Global Chart.js styling for Clean Editorial Light Theme
Chart.defaults.color = "#475569";
Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
Chart.defaults.borderColor = "#e2e8f0";

const TOOLTIP_STYLE = {
  backgroundColor: "#0f172a",
  titleColor: "#f8fafc",
  bodyColor: "#e2e8f0",
  borderColor: "#cbd5e1",
  borderWidth: 1,
  padding: 12,
  cornerRadius: 6
};

const CLUB_LOGOS = {
  "PERSIB Bandung": "./logos/logo-persib.png",
  "Borneo FC Samarinda": "./logos/logo-borneo.png",
  "Persija Jakarta": "./logos/logo-persija.png",
  "Persebaya Surabaya": "./logos/logo-persebaya.png",
  "Bhayangkara Presisi Lampung FC": "./logos/logo-bhayangkara.png",
  "Malut United FC": "./logos/logo-malut.png",
  "Dewa United Banten FC": "./logos/logo-dewa.png",
  "Bali United FC": "./logos/logo-bali.png",
  "Arema FC": "./logos/logo-arema.png",
  "Persita Tangerang": "./logos/logo-persita.png",
  "PSIM Yogyakarta": "./logos/logo-psim.png",
  "Persik Kediri": "./logos/logo-persik.png",
  "Persijap Jepara": "./logos/logo-persijap.png",
  "Madura United FC": "./logos/logo-madura.png",
  "PSM Makassar": "./logos/logo-psm.png",
  "PERSIS Solo": "./logos/logo-persis.png",
  "Semen Padang FC": "./logos/logo-semen-padang.png",
  "PSBS Biak": "./logos/logo-psbs.png"
};

const clubLogoImages = {};
Object.entries(CLUB_LOGOS).forEach(([clubName, src]) => {
  const img = new Image(24, 24);
  img.src = src;
  img.onload = () => {
    if (scatterChartInstance) {
      scatterChartInstance.update();
    }
  };
  clubLogoImages[clubName] = img;
});

// Chart instances
let scatterChartInstance = null;
let goalsChartInstance = null;
let rankingChartInstance = null;
let regionChartInstance = null;

// Track active count-up animation frames per element
const activeAnimations = new WeakMap();

/**
 * Animates a numeric KPI element from 0 to targetValue.
 */
function animateCountUp(element, targetValue, formatter, duration = 700) {
  if (activeAnimations.has(element)) {
    cancelAnimationFrame(activeAnimations.get(element));
  }

  const startTime = performance.now();

  function step(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const currentValue = targetValue * eased;

    element.textContent = formatter(currentValue);

    if (progress < 1) {
      const frameId = requestAnimationFrame(step);
      activeAnimations.set(element, frameId);
    } else {
      element.textContent = formatter(targetValue);
      activeAnimations.delete(element);
    }
  }

  const frameId = requestAnimationFrame(step);
  activeAnimations.set(element, frameId);
}

/**
 * Shortens long club names for compact chart axis labels while preserving full names in tooltips.
 */
function shortClubName(name) {
  return name
    .replace("Bhayangkara Presisi Lampung FC", "Bhayangkara FC")
    .replace("Dewa United Banten FC", "Dewa United")
    .replace("Borneo FC Samarinda", "Borneo FC")
    .replace("Persebaya Surabaya", "Persebaya")
    .replace("Persita Tangerang", "Persita")
    .replace("PSIM Yogyakarta", "PSIM")
    .replace("Persijap Jepara", "Persijap")
    .replace("Madura United FC", "Madura Utd")
    .replace("Malut United FC", "Malut Utd")
    .replace("Bali United FC", "Bali Utd")
    .replace("Semen Padang FC", "Semen Padang")
    .replace("PERSIB Bandung", "PERSIB")
    .replace("Persija Jakarta", "Persija")
    .replace("Persik Kediri", "Persik")
    .replace("PSM Makassar", "PSM")
    .replace("PERSIS Solo", "PERSIS")
    .replace("Arema FC", "Arema")
    .replace("PSBS Biak", "PSBS Biak");
}

/**
 * Updates the 4 KPI scoreboard cards with animated count-up numbers.
 */
function updateKPIs(filteredData, selectedIsland) {
  const totalClubs = filteredData.length;
  const avgMarket =
    totalClubs > 0
      ? filteredData.reduce((sum, item) => sum + item.marketValueM, 0) / totalClubs
      : 0;
  const totalGoals = filteredData.reduce((sum, item) => sum + item.goalsFor, 0);
  const avgAge =
    totalClubs > 0
      ? filteredData.reduce((sum, item) => sum + item.avgAge, 0) / totalClubs
      : 0;

  const clubsEl = document.getElementById("kpiTotalClubs");
  const marketEl = document.getElementById("kpiAvgMarket");
  const goalsEl = document.getElementById("kpiTotalGoals");
  const ageEl = document.getElementById("kpiAvgAge");

  animateCountUp(clubsEl, totalClubs, (v) => Math.round(v).toString(), 550);
  animateCountUp(marketEl, avgMarket, (v) => `Rp ${v.toFixed(2)} M`, 750);
  animateCountUp(goalsEl, totalGoals, (v) => Math.round(v).toLocaleString("id-ID"), 750);
  animateCountUp(ageEl, avgAge, (v) => `${v.toFixed(1)} Thn`, 700);

  document.getElementById("kpiClubsSub").textContent =
    selectedIsland === "ALL"
      ? "Seluruh kontestan BRI Super League"
      : `Klub asal wilayah ${selectedIsland}`;

  document.getElementById("kpiGoalsSub").textContent =
    selectedIsland === "ALL"
      ? "Akumulasi gol liga (34 pekan)"
      : `Total gol dicetak klub ${selectedIsland}`;
}

/**
 * Chart 1: Scatter Plot — Efisiensi Nilai Pasar (X) vs Total Poin (Y)
 */
function renderScatterChart(filteredData) {
  const ctx = document.getElementById("scatterChart").getContext("2d");

  const pointsData = filteredData.map((d) => ({
    x: d.marketValueM,
    y: d.points,
    club: d.club,
    rank: d.rank,
    island: d.island
  }));

  const pointColors = filteredData.map((d) => {
    if (d.rank === 1) return "#d97706";
    if (d.rank === 2) return "#0284c7";
    return "#16a34a";
  });

  const pointBorders = filteredData.map((d) => {
    if (d.rank === 1) return "#b45309";
    if (d.rank === 2) return "#0369a1";
    return "#15803d";
  });

  if (scatterChartInstance) {
    scatterChartInstance.destroy();
  }

  const avgMarket =
    filteredData.length > 0
      ? filteredData.reduce((s, d) => s + d.marketValueM, 0) / filteredData.length
      : 0;
  const avgPoints =
    filteredData.length > 0
      ? filteredData.reduce((s, d) => s + d.points, 0) / filteredData.length
      : 0;

  const quadrantLinesPlugin = {
    id: "quadrantLines",
    beforeDatasetsDraw(chart) {
      if (filteredData.length <= 1) return;
      const { ctx: c, chartArea, scales } = chart;
      const xPos = scales.x.getPixelForValue(avgMarket);
      const yPos = scales.y.getPixelForValue(avgPoints);

      c.save();
      c.strokeStyle = "rgba(100, 116, 139, 0.45)";
      c.lineWidth = 1.2;
      c.setLineDash([5, 5]);

      // Vertical average market value line
      c.beginPath();
      c.moveTo(xPos, chartArea.top);
      c.lineTo(xPos, chartArea.bottom);
      c.stroke();

      // Horizontal average points line
      c.beginPath();
      c.moveTo(chartArea.left, yPos);
      c.lineTo(chartArea.right, yPos);
      c.stroke();

      // Subtle average labels
      c.setLineDash([]);
      c.fillStyle = "#64748b";
      c.font = "600 10px 'Plus Jakarta Sans', sans-serif";
      c.textAlign = "left";
      c.fillText(`Avg: Rp ${avgMarket.toFixed(1)} M`, xPos + 5, chartArea.top + 12);
      c.textAlign = "right";
      c.fillText(`Avg: ${avgPoints.toFixed(1)} Poin`, chartArea.right - 4, yPos - 5);
      c.restore();
    }
  };

  scatterChartInstance = new Chart(ctx, {
    type: "scatter",
    plugins: [quadrantLinesPlugin],
    data: {
      datasets: [
        {
          label: "Klub BRI Super League",
          data: pointsData,
          backgroundColor: pointColors,
          borderColor: pointBorders,
          borderWidth: 2,
          pointStyle: (ctxItem) => {
            const item = ctxItem.raw;
            const logoImg = item ? clubLogoImages[item.club] : null;
            return logoImg && logoImg.complete && logoImg.naturalWidth > 0
              ? logoImg
              : "circle";
          },
          pointRadius: 6,
          pointHoverRadius: 9
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          ...TOOLTIP_STYLE,
          callbacks: {
            title: (items) => {
              const raw = items[0].raw;
              return `#${raw.rank} ${raw.club}`;
            },
            label: (ctxItem) => {
              const raw = ctxItem.raw;
              return [
                `Wilayah: ${raw.island}`,
                `Nilai Pasar: Rp ${raw.x.toFixed(2)} M`,
                `Total Poin: ${raw.y} Poin`
              ];
            }
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: "Nilai Pasar Skuad (Rp Miliar)",
            color: "#334155",
            font: { weight: "600" }
          },
          grid: { color: "#e2e8f0" }
        },
        y: {
          title: {
            display: true,
            text: "Total Poin Klasemen",
            color: "#334155",
            font: { weight: "600" }
          },
          suggestedMin: 10,
          suggestedMax: 85,
          grid: { color: "#e2e8f0" }
        }
      }
    }
  });
}

/**
 * Chart 2: Grouped Bar Chart — Gol Dicetak (goalsFor) vs Kebobolan (goalsAgainst)
 */
function renderGoalsChart(filteredData) {
  const ctx = document.getElementById("goalsChart").getContext("2d");

  if (goalsChartInstance) {
    goalsChartInstance.destroy();
  }

  goalsChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: filteredData.map((d) => shortClubName(d.club)),
      datasets: [
        {
          label: "Gol Dicetak (GM)",
          data: filteredData.map((d) => d.goalsFor),
          backgroundColor: "#16a34a",
          borderRadius: 4,
          barPercentage: 0.8,
          categoryPercentage: 0.72
        },
        {
          label: "Kebobolan (GK)",
          data: filteredData.map((d) => d.goalsAgainst),
          backgroundColor: "#dc2626",
          borderRadius: 4,
          barPercentage: 0.8,
          categoryPercentage: 0.72
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "top",
          labels: {
            boxWidth: 12,
            color: "#334155",
            font: { weight: "600" }
          }
        },
        tooltip: {
          ...TOOLTIP_STYLE,
          callbacks: {
            title: (items) => {
              const idx = items[0].dataIndex;
              const club = filteredData[idx];
              return `#${club.rank} ${club.club}`;
            },
            afterBody: (items) => {
              const idx = items[0].dataIndex;
              const club = filteredData[idx];
              const sign = club.goalDiff > 0 ? "+" : "";
              return `Selisih Gol (SG): ${sign}${club.goalDiff}`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            maxRotation: 45,
            minRotation: 30,
            font: { size: 11 }
          }
        },
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: "Jumlah Gol",
            color: "#334155",
            font: { weight: "600" }
          },
          grid: { color: "#e2e8f0" }
        }
      }
    }
  });
}

/**
 * Chart 3: Horizontal Bar Chart — Peringkat Poin Klasemen Akhir
 */
function renderRankingChart(filteredData) {
  const ctx = document.getElementById("rankingChart").getContext("2d");

  const barColors = filteredData.map((d) => {
    if (d.rank === 1) return "#d97706"; // Posisi 1: Juara & AFC Champions League Two
    if (d.rank === 2) return "#0284c7"; // Posisi 2: Kualifikasi AFC Champions League Two
    if (d.rank >= 16) return "#dc2626"; // Posisi 16-18: Degradasi
    return "#94a3b8"; // Posisi 3-15: Bertahan (Abu-abu netral)
  });

  if (rankingChartInstance) {
    rankingChartInstance.destroy();
  }

  rankingChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: filteredData.map((d) => `#${d.rank} ${shortClubName(d.club)}`),
      datasets: [
        {
          label: "Total Poin",
          data: filteredData.map((d) => d.points),
          backgroundColor: barColors,
          borderRadius: 5,
          barThickness: filteredData.length > 10 ? 16 : 26
        }
      ]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          ...TOOLTIP_STYLE,
          callbacks: {
            title: (items) => {
              const club = filteredData[items[0].dataIndex];
              return `#${club.rank} ${club.club}`;
            },
            label: (ctxItem) => {
              const club = filteredData[ctxItem.dataIndex];
              return [
                `Poin: ${club.points}`,
                `Rekor (M-S-K): ${club.wins}-${club.draws}-${club.losses}`,
                `Wilayah: ${club.island}`
              ];
            }
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          suggestedMax: 85,
          title: {
            display: true,
            text: "Total Poin",
            color: "#334155",
            font: { weight: "600" }
          },
          grid: { color: "#e2e8f0" }
        },
        y: {
          grid: { display: false },
          ticks: {
            color: "#0f172a",
            font: { size: 11, weight: "600" }
          }
        }
      }
    }
  });
}

/**
 * Chart 4: Doughnut Chart — Proporsi Total Poin Liga Berdasarkan Wilayah (island)
 */
function renderRegionChart(selectedIsland) {
  const ctx = document.getElementById("regionChart").getContext("2d");

  const islandTotals = {};
  superLeagueData.forEach((d) => {
    islandTotals[d.island] = (islandTotals[d.island] || 0) + d.points;
  });

  const entries = Object.entries(islandTotals).sort((a, b) => b[1] - a[1]);
  const labels = entries.map((e) => e[0]);
  const values = entries.map((e) => e[1]);
  const totalLeaguePoints = values.reduce((a, b) => a + b, 0);

  const palette = {
    "Jawa": "#00529b",
    "Sumatera": "#16a34a",
    "Kalimantan": "#d97706",
    "Maluku-Papua": "#ea580c",
    "Bali-Nusra": "#7c3aed",
    "Sulawesi": "#dc2626"
  };

  const bgColors = labels.map((island) => {
    const base = palette[island] || "#4ade80";
    if (selectedIsland === "ALL" || selectedIsland === island) {
      return base;
    }
    return `${base}33`; // Dim non-selected islands when filtered
  });

  const offsets = labels.map((island) =>
    selectedIsland !== "ALL" && selectedIsland === island ? 14 : 0
  );

  const subtitleEl = document.getElementById("doughnutSubtitle");
  subtitleEl.textContent =
    selectedIsland === "ALL"
      ? "Distribusi akumulasi poin liga berdasarkan pulau asal klub"
      : `Menyorot kontribusi poin wilayah ${selectedIsland} terhadap total liga`;

  if (regionChartInstance) {
    regionChartInstance.destroy();
  }

  regionChartInstance = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: bgColors,
          borderColor: "#ffffff",
          borderWidth: 3,
          offset: offsets,
          hoverOffset: 10
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "60%",
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            padding: 16,
            usePointStyle: true,
            pointStyle: "circle",
            color: "#334155",
            font: { size: 12, weight: "600" }
          }
        },
        tooltip: {
          ...TOOLTIP_STYLE,
          callbacks: {
            label: (ctxItem) => {
              const pts = ctxItem.raw;
              const pct = ((pts / totalLeaguePoints) * 100).toFixed(1);
              return ` ${ctxItem.label}: ${pts} Poin (${pct}%)`;
            }
          }
        }
      }
    }
  });
}

// Table sort state & current filtered dataset
let currentSort = { key: "rank", direction: "asc" };
let currentFilteredData = superLeagueData;

/**
 * Returns a sorted shallow copy of the provided club array.
 */
function getSortedData(data) {
  const { key, direction } = currentSort;
  const factor = direction === "asc" ? 1 : -1;

  return [...data].sort((a, b) => {
    const valA = a[key];
    const valB = b[key];

    if (typeof valA === "string") {
      return valA.localeCompare(valB, "id") * factor;
    }
    return (valA - valB) * factor;
  });
}

/**
 * Updates sort indicator classes on table headers.
 */
function updateSortHeaders() {
  document.querySelectorAll(".sortable-th").forEach((th) => {
    th.classList.remove("sort-asc", "sort-desc");
    if (th.dataset.sort === currentSort.key) {
      th.classList.add(currentSort.direction === "asc" ? "sort-asc" : "sort-desc");
    }
  });
}

/**
 * Renders the responsive league standings table with zone strips.
 */
function renderStandingsTable(filteredData) {
  const tbody = document.getElementById("standingsBody");
  tbody.innerHTML = "";

  const sortedData = getSortedData(filteredData);

  sortedData.forEach((club) => {
    const tr = document.createElement("tr");
    if (club.rank === 1) {
      tr.classList.add("zone-champ-row");
    } else if (club.rank === 2) {
      tr.classList.add("zone-qual-row");
    } else if (club.rank >= 16) {
      tr.classList.add("zone-rel-row");
    }

    const gdClass =
      club.goalDiff > 0 ? "gd-pos" : club.goalDiff < 0 ? "gd-neg" : "gd-zero";
    const gdSign = club.goalDiff > 0 ? "+" : "";

    const logoHtml = CLUB_LOGOS[club.club]
      ? `<img src="${CLUB_LOGOS[club.club]}" alt="Logo ${club.club}" class="club-crest" />`
      : "";

    tr.innerHTML = `
      <td class="col-center"><span class="rank-badge">${club.rank}</span></td>
      <td><div class="club-cell">${logoHtml}<span class="club-name">${club.club}</span></div></td>
      <td><span class="island-tag">${club.island}</span></td>
      <td class="col-center">${club.wins}-${club.draws}-${club.losses}</td>
      <td class="col-center">${club.goalsFor}/${club.goalsAgainst}</td>
      <td class="col-center ${gdClass}">${gdSign}${club.goalDiff}</td>
      <td class="col-center points-cell">${club.points}</td>
      <td class="col-center">${club.avgAge.toFixed(1)} Thn</td>
      <td class="col-center">${club.foreignPlayers}</td>
      <td class="col-right market-cell">Rp ${club.marketValueM.toFixed(2)} M</td>
    `;

    tbody.appendChild(tr);
  });
}

/**
 * Updates the entire dashboard based on the selected island filter.
 */
function updateDashboard(selectedIsland) {
  const filteredData =
    selectedIsland === "ALL"
      ? superLeagueData
      : superLeagueData.filter((club) => club.island === selectedIsland);

  currentFilteredData = filteredData;

  updateKPIs(filteredData, selectedIsland);
  renderScatterChart(filteredData);
  renderGoalsChart(filteredData);
  renderRankingChart(filteredData);
  renderRegionChart(selectedIsland);
  renderStandingsTable(filteredData);
}

// Initialize Dashboard on DOM Ready
document.addEventListener("DOMContentLoaded", () => {
  const filterSelect = document.getElementById("islandFilter");

  filterSelect.addEventListener("change", (event) => {
    updateDashboard(event.target.value);
  });

  document.querySelectorAll(".sortable-th").forEach((th) => {
    th.addEventListener("click", () => {
      const sortKey = th.dataset.sort;
      const textKeys = new Set(["rank", "club", "island"]);

      if (currentSort.key === sortKey) {
        currentSort.direction = currentSort.direction === "asc" ? "desc" : "asc";
      } else {
        currentSort.key = sortKey;
        currentSort.direction = textKeys.has(sortKey) ? "asc" : "desc";
      }

      updateSortHeaders();
      renderStandingsTable(currentFilteredData);
    });
  });

  updateDashboard("ALL");
});
