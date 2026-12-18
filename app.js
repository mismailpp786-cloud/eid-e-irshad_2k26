const firebaseConfig = {
    apiKey: "AIzaSyBJ7gw3JRcvYIft5vA-4nxhE1AVPrpTDmw",
    authDomain: "eid-e-irshad-2k26.firebaseapp.com",
    projectId: "eid-e-irshad-2k26",
    storageBucket: "eid-e-irshad-2k26.firebasestorage.app",
    messagingSenderId: "926291213815",
    appId: "1:926291213815:web:50729ca345f5d6b0d002f2"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();
const auth = firebase.auth();

const LOCAL_CACHE_KEY = "eid_irshad_2k26_live_cache_v6";

const defaultData = {
    teams: {
        teamA: {
            name: "ZELLIJ",
            senior: [
                "300. Safwan", "301. Ramees", "302. Fayiz", "303. Thangal",
                "304. Asaf", "305. Thasnif", "306. Thwahir", "307. Irfan"
            ],
            junior: ["308. Qasim", "309. Sinan MT", "310. Ashiq", "311. Saeed"],
            subjunior: ["312. Shahin", "313. Muhsin", "314. Razi", "315. Anshid"],
            general: ["300. Safwan", "301. Ramees", "308. Qasim", "312. Shahin"]
        },
        teamB: {
            name: "IZNIK",
            senior: [
                "100. Shibili", "101. Ismail", "102. Abdul Vahab", "103. Sinan P.K",
                "104. Adhil", "105. Rahees", "106. Amir", "107. Afsal"
            ],
            junior: ["108. Sinan Edayoor", "109. Sinan Cherushola", "110. Aslam", "111. Hijaz", "112. Jazeel"],
            subjunior: ["113. Nijad", "114. Farhan", "115. Nusaif"],
            general: ["100. Shibili", "101. Ismail", "108. Sinan Edayoor", "113. Nijad"]
        }
    },
    programs: {
        senior: {
            onStage: ["ഖിറാഅത്ത്", "മലയാള പ്രസംഗം", "അറബിക് പ്രസംഗം", "മധുരമലയാളം", "ഖുർആൻ പ്രഭാഷണം", "അനൗൺസ്മെന്റ്", "മലയാള ഗാനം", "അറബി ഗാനം", "നിമിഷ പ്രസംഗം", "സംഘഗാനം"],
            offStage: ["മലയാള പ്രബന്ധം", "ഇംഗ്ലീഷ് പ്രബന്ധം", "അറബിക് പ്രബന്ധം", "മലയാളം കയ്യെഴുത്ത്", "ഇംഗ്ലീഷ് കയ്യെഴുത്ത്", "അറബിക് കയ്യെഴുത്ത്", "ചിത്ര രചന", "പോസ്റ്റർ ഡിസൈൻ", "അറബി വായന", "കഥാരചന", "അടിക്കുറിപ്പ് രചന", "Al Poster Design", "സുഡോക്കോ", "ഹിഫ്ള്", "കാലിഗ്രഫി", "കമ്പ്യൂട്ടർ ടൈപ്പിംഗ്", "ട്രാൻസിലേഷൻ M to A", "ട്രാൻസിലേഷൻ M to E", "അറബിക് പദപ്പയറ്റ്", "ക്വിസ്", "Writing", "മദ്ഹ്ഗാന രചന"]
        },
        junior: {
            onStage: ["ഖിറാഅത്ത്", "മലയാള പ്രസംഗം", "ഇംഗ്ലീഷ് പ്രസംഗം", "മധുരമലയാളം", "അനൗൺസ്മെന്റ്", "മലയാള ഗാനം", "അറബി ഗാനം", "കവിത പാരായണം", "സംഘഗാനം"],
            offStage: ["മലയാള പ്രബന്ധം", "ഇംഗ്ലീഷ് പ്രബന്ധം", "അറബിക് പ്രബന്ധം", "മലയാളം കയ്യെഴുത്ത്", "ഇംഗ്ലീഷ് കയ്യെഴുത്ത്", "അറബിക് കയ്യെഴുത്ത്", "ചിത്ര രചന", "പോസ്റ്റർ ഡിസൈൻ", "അറബി വായന", "കഥാരചന", "അടിക്കുറിപ്പ് രചന", "ഇംഗ്ലീഷ് വായന", "IQ Test", "അറബിക് പദപ്പയറ്റ്", "ഹിഫ്ള്", "കാലിഗ്രഫി", "ക്വിസ്"]
        },
        subjunior: {
            onStage: ["ഖിറാഅത്ത്", "മലയാള പ്രസംഗം", "കഥ പറയൽ", "ബാങ്ക് വിളി", "മലയാള ഗാനം", "അറബി ഗാനം", "സംഘഗാനം"],
            offStage: ["മലയാള പ്രബന്ധം", "പെൻസിൽ ഡ്രോയിംഗ്", "ഇംഗ്ലീഷ് വായന", "മലയാളം കയ്യെഴുത്ത്", "ഇംഗ്ലീഷ് കയ്യെഴുത്ത്", "അറബിക് കയ്യെഴുത്ത്", "ചിത്ര രചന", "മലയാളം വായന", "കാലിഗ്രഫി", "ഖുർആൻ മെമ്മറി", "കഥാരചന", "ക്വിസ്", "മെമ്മറി ടെസ്റ്റ്"]
        },
        general: {
            onStage: ["മോട്ടിവേഷൻ സ്പീച്ച്", "കഥാപ്രസംഗം", "ബുർദ", "റീൽ മേക്കിങ്", "ക്യാമ്പസ് സോങ്", "തദ്‌രീസ്", "ഖുതുബ & മആശറ", "സയൻസ് പ്രൊജക്ട്", "Table Talk", "ഖവാലി", "സ്പോട്ട് മാഗസിൻ"],
            offStage: []
        }
    },
    results: [],
    registrations: {},
    matrixScores: {},
    pointPreset: "5-3-1",
    manualScoreOverride: { enabled: false, teamA: 0, teamB: 0 },
    updatedAt: 0
};

function cleanRoleTags(str) {
    return String(str || "")
        .replace(/\(\s*(C|Vc|VC|V|c|vc|v)\s*\)/g, "")
        .replace(/\s{2,}/g, " ")
        .trim();
}

function normalizeProgName(name) {
    return String(name || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function loadCachedData() {
    try {
        const raw = localStorage.getItem(LOCAL_CACHE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === "object") {
                const merged = Object.assign({}, JSON.parse(JSON.stringify(defaultData)), parsed);
                merged.teams = normalizeTeamsData(merged.teams);
                merged.programs = normalizeProgramsData(merged.programs);
                return merged;
            }
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(defaultData));
}

function writeCachedData(dataObj) {
    try { localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(dataObj)); } catch (e) {}
}

let appData = loadCachedData();
let isAdmin = false;
let currentPosterLayout = "scene-tree-art";
let computedGrandTotals = {
    teamA: 0, teamB: 0,
    medalsA: { gold: 0, silver: 0, bronze: 0 },
    medalsB: { gold: 0, silver: 0, bronze: 0 }
};

let lastCloudSyncAt = 0;

window.addEventListener("DOMContentLoaded", () => {
    ensureAdminModalExists();
    refreshAllPageViews();

    auth.onAuthStateChanged((user) => {
        isAdmin = !!user;
        document.body.classList.toggle("admin-mode", isAdmin);
        const adminBar = document.getElementById("adminBar");
        if (adminBar) adminBar.style.display = isAdmin ? "flex" : "none";
        const loginBtn = document.getElementById("adminLoginBtn");
        if (loginBtn) loginBtn.textContent = isAdmin ? "✅ Admin" : "🔐 Admin";
        refreshAllPageViews();
    });

    window.addEventListener("storage", (e) => {
        if (e.key === LOCAL_CACHE_KEY && e.newValue) {
            appData = loadCachedData();
            refreshAllPageViews();
        }
    });

    initRealtimeSync();

    const savedTheme = localStorage.getItem("eid_theme") || document.documentElement.getAttribute("data-theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    updateThemeToggleButton(savedTheme);
});

function ensureAdminModalExists() {
    let modal = document.getElementById("adminLoginModal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "adminLoginModal";
        modal.className = "modal";
        document.body.appendChild(modal);
    }
    if (!document.getElementById("adminEmailInput") || !document.getElementById("adminPassInput")) {
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-btn" onclick="closeAdminLoginModal()">&times;</span>
                <h3 style="margin: 0 0 12px; font-weight: 900; color: var(--accent-gold);">🔐 Admin Login</h3>
                <div class="form-group">
                    <label>Admin Email:</label>
                    <input type="email" id="adminEmailInput" class="form-control" placeholder="admin@irshad.com" style="margin-bottom:10px;">
                    <label>Password:</label>
                    <input type="password" id="adminPassInput" class="form-control" placeholder="പാസ്‌വേഡ് നൽകുക">
                </div>
                <button class="btn-submit" onclick="submitAdminLogin()">Login</button>
            </div>
        `;
    }
}

function openAdminLoginModal() {
    ensureAdminModalExists();
    const modal = document.getElementById("adminLoginModal");
    if (modal) modal.style.display = "flex";
}

function closeAdminLoginModal() {
    const modal = document.getElementById("adminLoginModal");
    if (modal) modal.style.display = "none";
}

function submitAdminLogin() {
    const email = document.getElementById("adminEmailInput")?.value.trim() || "";
    const password = document.getElementById("adminPassInput")?.value.trim() || "";
    if (!email || !password) { alert("ദയവായി ജിമെയിലും പാസ്‌വേഡും നൽകുക!"); return; }

    auth.signInWithEmailAndPassword(email, password)
        .then(() => {
            isAdmin = true;
            document.body.classList.add("admin-mode");
            closeAdminLoginModal();
            refreshAllPageViews();
            alert("അഡ്മിൻ ലോഗിൻ വിജയം!");
        })
        .catch((error) => alert("ലോഗിൻ പരാജയപ്പെട്ടു: " + error.message));
}

function logoutAdmin() {
    auth.signOut().then(() => {
        isAdmin = false;
        document.body.classList.remove("admin-mode");
        alert("അഡ്മിൻ മോഡ് ലോഗ്ഔട്ട് ചെയ്തു.");
        location.reload();
    }).catch(() => {});
}

function applyCloudPayload(cloudData) {
    if (!cloudData || typeof cloudData !== "object") return;
    const remoteTs = Number(cloudData.updatedAt) || 0;
    const localTs = Number(appData.updatedAt) || 0;
    const remoteResults = Array.isArray(cloudData.results) ? cloudData.results : (cloudData.results ? Object.values(cloudData.results) : []);
    const localResults = Array.isArray(appData.results) ? appData.results : [];

    // Avoid regressing newer local edits before Firestore confirms
    if (remoteTs < localTs && Date.now() - lastCloudSyncAt < 15000 && localResults.length >= remoteResults.length) {
        return;
    }

    appData = Object.assign({}, JSON.parse(JSON.stringify(defaultData)), cloudData);
    appData.teams = normalizeTeamsData(appData.teams);
    appData.programs = normalizeProgramsData(appData.programs);
    if (!appData.registrations) appData.registrations = {};
    if (!appData.matrixScores) appData.matrixScores = {};
    appData.results = remoteResults;
    if (!appData.manualScoreOverride) {
        appData.manualScoreOverride = { enabled: false, teamA: 0, teamB: 0 };
    }
    writeCachedData(appData);
    refreshAllPageViews();
}

function initRealtimeSync() {
    const docRef = db.collection("fiesta2k26").doc("mainData");
    docRef.onSnapshot({ includeMetadataChanges: true }, (doc) => {
        if (doc.exists) {
            applyCloudPayload(doc.data() || {});
        }
    }, (err) => {
        console.error("Realtime sync error:", err);
    });

    setInterval(() => {
        docRef.get({ source: "server" }).then((snap) => {
            if (snap.exists) {
                applyCloudPayload(snap.data() || {});
            }
        }).catch(() => {});
    }, 8000);
}

function refreshAllPageViews() {
    calculateAndDisplayHomeScores();
    if (typeof syncAdminBuilderAccess === "function") syncAdminBuilderAccess();
    if (typeof updateUIOnDataLoad === "function") updateUIOnDataLoad();
    if (typeof renderRegistrationMatrix === "function") renderRegistrationMatrix();
    if (typeof renderMasterScoreMatrix === "function") renderMasterScoreMatrix();
    if (typeof renderPublishedResults === "function") renderPublishedResults();
    if (typeof onResultCategoryChange === "function" && document.getElementById("resCatSelect")) {
        const currentProg = document.getElementById("resProgSelect")?.value;
        onResultCategoryChange();
        if (currentProg && document.getElementById("resProgSelect")) {
            document.getElementById("resProgSelect").value = currentProg;
        }
        if (typeof updatePosterPreview === "function") updatePosterPreview();
    }
    if (typeof renderTeamsRosterWithPoints === "function") renderTeamsRosterWithPoints();
}

// Recompute matrixScores strictly from published results while preserving manual cells without a result
function syncMatrixScoresFromResults(dataObj) {
    if (!dataObj || typeof dataObj !== "object") return;
    if (!dataObj.matrixScores || typeof dataObj.matrixScores !== "object") {
        dataObj.matrixScores = {};
    }

    const results = Array.isArray(dataObj.results) ? dataObj.results : [];
    const resultCellKeys = new Set();

    // Deduplicate by category + normalized program (newest first)
    const seen = new Set();
    const deduped = [];
    results.forEach((res) => {
        if (!res || !res.program) return;
        const cKey = normalizeCategoryKey(res.category);
        const pNorm = normalizeProgName(res.program);
        const key = `${cKey}__${pNorm}`;
        if (seen.has(key)) return;
        seen.add(key);
        deduped.push(res);
    });
    dataObj.results = deduped;

    // Clear stale auto-synced entries for result cells, then rebuild accurately
    Object.keys(dataObj.matrixScores).forEach((k) => {
        const parts = k.split("__");
        if (parts.length >= 2) {
            const cKey = normalizeCategoryKey(parts[0]);
            const pNorm = normalizeProgName(parts.slice(1).join("__"));
            const hasResult = deduped.some((r) => normalizeCategoryKey(r.category) === cKey && normalizeProgName(r.program) === pNorm);
            if (hasResult) delete dataObj.matrixScores[k];
        }
    });

    deduped.forEach((res) => {
        const cKey = normalizeCategoryKey(res.category);
        const cellKey = buildCellKey(cKey, res.program);
        resultCellKeys.add(cellKey);

        const ptsMap = getPointsMapForProgram(res.program);
        const teamA = [];
        const teamB = [];

        if (res.win1Name && String(res.win1Name).trim()) {
            (resolveTeamKey(res.win1Team || res.team1) === "teamA" ? teamA : teamB).push(ptsMap[1]);
        }
        if (res.win2Name && String(res.win2Name).trim()) {
            (resolveTeamKey(res.win2Team || res.team2) === "teamA" ? teamA : teamB).push(ptsMap[2]);
        }
        if (res.win3Name && String(res.win3Name).trim() && ptsMap[3] > 0) {
            (resolveTeamKey(res.win3Team || res.team3) === "teamA" ? teamA : teamB).push(ptsMap[3]);
        }

        dataObj.matrixScores[cellKey] = { teamA, teamB };
    });
}

function recalculateLiveScoresFromResults(dataObj) {
    if (!dataObj || typeof dataObj !== "object") return dataObj;
    syncMatrixScoresFromResults(dataObj);
    return dataObj;
}
window.recalculateLiveScoresFromResults = recalculateLiveScoresFromResults;

function saveAppData(showAlert = true, customData = null, callback = null) {
    const currentUser = auth.currentUser;
    if (!isAdmin && !currentUser) {
        alert("അഡ്മിൻ ലോഗിൻ ആവശ്യമാണ്!");
        openAdminLoginModal();
        return;
    }

    const dataToSave = Object.assign({}, customData || appData, {
        updatedAt: Date.now(),
        updatedBy: currentUser?.email || "admin"
    });
    dataToSave.teams = normalizeTeamsData(dataToSave.teams);
    dataToSave.programs = normalizeProgramsData(dataToSave.programs);
    syncMatrixScoresFromResults(dataToSave);

    appData = dataToSave;
    lastCloudSyncAt = Date.now();
    writeCachedData(dataToSave);
    refreshAllPageViews();

    db.collection("fiesta2k26").doc("mainData").set(dataToSave, { merge: false }).then(() => {
        if (showAlert) alert("മാറ്റങ്ങൾ ക്ലൗഡിൽ സേവ് ചെയ്തു!");
        if (callback) callback(true);
    }).catch((err) => {
        console.error("Firestore save failed:", err);
        alert("ക്ലൗഡിൽ സേവ് ചെയ്യാനായില്ല (Firestore Rules പരിശോധിക്കുക): " + err.message);
        if (callback) callback(false);
    });
}

function normalizeCategoryKey(cat) {
    const raw = String(cat || "senior").toLowerCase().replace(/[\s_-]+/g, "");
    if (raw.includes("subjunior") || raw.includes("sub")) return "subjunior";
    if (raw.includes("junior")) return "junior";
    if (raw.includes("general") || raw.includes("genaral")) return "general";
    return "senior";
}

function resolveTeamKey(teamVal) {
    const val = String(teamVal || "").trim().toLowerCase();
    if (val === "teamb" || val.includes("iznik") || val === "b" || val === "team b") return "teamB";
    return "teamA";
}

function formatTeamDisplayName(teamVal) {
    return resolveTeamKey(teamVal) === "teamB" ? "Team IZNIK" : "Team ZELLIJ";
}

function buildCellKey(catKey, progName) {
    return `${normalizeCategoryKey(catKey)}__${String(progName || "").trim()}`;
}

function normalizeTeamsData(teams) {
    const fallback = JSON.parse(JSON.stringify(defaultData.teams));
    if (!teams || typeof teams !== "object") return fallback;
    ["teamA", "teamB"].forEach(tKey => {
        if (!teams[tKey] || typeof teams[tKey] !== "object") {
            teams[tKey] = fallback[tKey];
        } else {
            ["senior", "junior", "subjunior", "general"].forEach(cKey => {
                if (!Array.isArray(teams[tKey][cKey]) || teams[tKey][cKey].length === 0) {
                    teams[tKey][cKey] = fallback[tKey][cKey];
                } else {
                    teams[tKey][cKey] = teams[tKey][cKey].map(cleanRoleTags);
                }
            });
        }
    });
    return teams;
}

function normalizeProgramsData(programs) {
    const fallback = JSON.parse(JSON.stringify(defaultData.programs));
    if (!programs || typeof programs !== "object") return fallback;
    ["senior", "junior", "subjunior", "general"].forEach(cKey => {
        const catObj = programs[cKey];
        if (!catObj || typeof catObj !== "object" || Array.isArray(catObj)) programs[cKey] = fallback[cKey];
        else {
            if (!Array.isArray(catObj.onStage) || catObj.onStage.length === 0) catObj.onStage = fallback[cKey].onStage;
            if (!Array.isArray(catObj.offStage)) catObj.offStage = fallback[cKey].offStage;
            delete catObj.sports;
        }
    });
    return programs;
}

function isSpotMagazineProgram(progName) {
    const p = String(progName || "").trim().toLowerCase();
    return p.includes("സ്പോട്ട് മാഗസിൻ") || p.includes("spot magazine") || p.includes("മാഗസിൻ");
}

function getPointsMapForProgram(progName) {
    if (isSpotMagazineProgram(progName)) return { 1: 30, 2: 15, 3: 0 };
    return { 1: 5, 2: 3, 3: 1 };
}

function getProgramScoresForCell(catKey, progName) {
    const cKey = normalizeCategoryKey(catKey);
    const cellKey = buildCellKey(cKey, progName);

    if (appData.matrixScores && appData.matrixScores[cellKey]) {
        const m = appData.matrixScores[cellKey];
        return {
            teamA: Array.isArray(m.teamA) ? m.teamA.map(Number).filter(n => Number.isFinite(n) && n > 0) : [],
            teamB: Array.isArray(m.teamB) ? m.teamB.map(Number).filter(n => Number.isFinite(n) && n > 0) : []
        };
    }

    const teamAScores = [], teamBScores = [];
    const results = Array.isArray(appData.results) ? appData.results : [];
    const targetProg = normalizeProgName(progName);

    results.forEach(res => {
        if (!res || !res.program) return;
        if (normalizeCategoryKey(res.category) === cKey && normalizeProgName(res.program) === targetProg) {
            const ptsMap = getPointsMapForProgram(res.program);
            if (res.win1Name && String(res.win1Name).trim()) (resolveTeamKey(res.win1Team || res.team1) === "teamA" ? teamAScores : teamBScores).push(ptsMap[1]);
            if (res.win2Name && String(res.win2Name).trim()) (resolveTeamKey(res.win2Team || res.team2) === "teamA" ? teamAScores : teamBScores).push(ptsMap[2]);
            if (res.win3Name && String(res.win3Name).trim() && ptsMap[3] > 0) (resolveTeamKey(res.win3Team || res.team3) === "teamA" ? teamAScores : teamBScores).push(ptsMap[3]);
        }
    });
    return { teamA: teamAScores, teamB: teamBScores };
}

function calculateAndDisplayHomeScores() {
    let ptsA = 0, ptsB = 0;
    let medalsA = { gold: 0, silver: 0, bronze: 0 };
    let medalsB = { gold: 0, silver: 0, bronze: 0 };

    const results = Array.isArray(appData.results) ? appData.results : Object.values(appData.results || {});
    const seenResultKeys = new Set();

    results.forEach(res => {
        if (!res || !res.program) return;
        const cKey = normalizeCategoryKey(res.category);
        const dedupKey = `${cKey}__${normalizeProgName(res.program)}`;
        if (seenResultKeys.has(dedupKey)) return;
        seenResultKeys.add(dedupKey);

        const ptsMap = getPointsMapForProgram(res.program);
        const t1 = resolveTeamKey(res.win1Team || res.team1);
        const t2 = resolveTeamKey(res.win2Team || res.team2);
        const t3 = resolveTeamKey(res.win3Team || res.team3);

        if (res.win1Name && String(res.win1Name).trim()) {
            if (t1 === "teamA") { medalsA.gold++; ptsA += ptsMap[1]; }
            else { medalsB.gold++; ptsB += ptsMap[1]; }
        }
        if (res.win2Name && String(res.win2Name).trim()) {
            if (t2 === "teamA") { medalsA.silver++; ptsA += ptsMap[2]; }
            else { medalsB.silver++; ptsB += ptsMap[2]; }
        }
        if (res.win3Name && String(res.win3Name).trim() && ptsMap[3] > 0) {
            if (t3 === "teamA") { medalsA.bronze++; ptsA += ptsMap[3]; }
            else { medalsB.bronze++; ptsB += ptsMap[3]; }
        }
    });

    // Add only manual matrixScores entries that do NOT correspond to a published result
    if (appData.matrixScores && typeof appData.matrixScores === "object") {
        Object.keys(appData.matrixScores).forEach(k => {
            const parts = k.split("__");
            const cKey = normalizeCategoryKey(parts[0]);
            const pNorm = normalizeProgName(parts.slice(1).join("__"));
            if (seenResultKeys.has(`${cKey}__${pNorm}`)) return;

            const entry = appData.matrixScores[k];
            if (entry) {
                if (Array.isArray(entry.teamA)) ptsA += entry.teamA.reduce((a, b) => a + (Number(b) || 0), 0);
                if (Array.isArray(entry.teamB)) ptsB += entry.teamB.reduce((a, b) => a + (Number(b) || 0), 0);
            }
        });
    }

    if (appData.manualScoreOverride && appData.manualScoreOverride.enabled) {
        ptsA = Number(appData.manualScoreOverride.teamA) || 0;
        ptsB = Number(appData.manualScoreOverride.teamB) || 0;
    }

    computedGrandTotals = { teamA: ptsA, teamB: ptsB, medalsA, medalsB };
    updateIndexScoreboard(ptsA, ptsB);

    const bigPtsA = document.getElementById("bigPtsA"), bigPtsB = document.getElementById("bigPtsB");
    const medalsAEl = document.getElementById("medalsA"), medalsBEl = document.getElementById("medalsB");
    if (bigPtsA) bigPtsA.textContent = ptsA;
    if (bigPtsB) bigPtsB.textContent = ptsB;
    if (medalsAEl) medalsAEl.textContent = `🥇${medalsA.gold} 🥈${medalsA.silver} 🥉${medalsA.bronze}`;
    if (medalsBEl) medalsBEl.textContent = `🥇${medalsB.gold} 🥈${medalsB.silver} 🥉${medalsB.bronze}`;
}

function updateIndexScoreboard(ptsA, ptsB) {
    const finalPtsA = Number.isFinite(Number(ptsA)) && Number(ptsA) >= 0 ? Number(ptsA) : 0;
    const finalPtsB = Number.isFinite(Number(ptsB)) && Number(ptsB) >= 0 ? Number(ptsB) : 0;
    const elPtsA = document.getElementById("homePtsA"), elPtsB = document.getElementById("homePtsB");
    const elBarA = document.getElementById("homeBarA"), elBarB = document.getElementById("homeBarB");
    if (elPtsA) elPtsA.textContent = finalPtsA;
    if (elPtsB) elPtsB.textContent = finalPtsB;
    const total = finalPtsA + finalPtsB;
    if (elBarA) elBarA.style.width = (total > 0 ? (finalPtsA / total) * 100 : 50) + "%";
    if (elBarB) elBarB.style.width = (total > 0 ? (finalPtsB / total) * 100 : 50) + "%";
}

function openCellScoreModal(catKey, progName) {
    if (!isAdmin) return;
    const cellKey = buildCellKey(catKey, progName);
    const current = getProgramScoresForCell(catKey, progName);
    document.getElementById("cellModalTitle").textContent = `${catKey.toUpperCase()} • ${progName}`;
    document.getElementById("editCellKey").value = cellKey;
    document.getElementById("editCellTeamA").value = current.teamA.join(", ");
    document.getElementById("editCellTeamB").value = current.teamB.join(", ");
    document.getElementById("cellScoreModal").style.display = "flex";
}

function closeCellScoreModal() { document.getElementById("cellScoreModal").style.display = "none"; }

function saveCellScoreModal() {
    if (!isAdmin) return;
    const cellKey = document.getElementById("editCellKey")?.value;
    if (!cellKey) return;
    const parseMarks = (str) => String(str || "").split(",").map(s => Number(s.trim())).filter(n => Number.isFinite(n) && n > 0);
    let cloned = JSON.parse(JSON.stringify(appData));
    if (!cloned.matrixScores) cloned.matrixScores = {};
    cloned.matrixScores[cellKey] = { teamA: parseMarks(document.getElementById("editCellTeamA")?.value), teamB: parseMarks(document.getElementById("editCellTeamB")?.value) };
    saveAppData(false, cloned, () => closeCellScoreModal());
}

function clearCellScoreModal() {
    if (!isAdmin) return;
    const cellKey = document.getElementById("editCellKey")?.value;
    let cloned = JSON.parse(JSON.stringify(appData));
    if (cloned.matrixScores && cloned.matrixScores[cellKey]) delete cloned.matrixScores[cellKey];
    saveAppData(false, cloned, () => closeCellScoreModal());
}

function changePointPreset(presetVal) {
    if (!isAdmin) return;
    let cloned = JSON.parse(JSON.stringify(appData));
    cloned.pointPreset = presetVal;
    saveAppData(false, cloned);
}

function saveManualScoreFromUI() {
    if (!isAdmin) return;
    let cloned = JSON.parse(JSON.stringify(appData));
    cloned.manualScoreOverride = {
        enabled: !!document.getElementById("manualScoreToggle")?.checked,
        teamA: Number(document.getElementById("manualPtsAInput")?.value) || 0,
        teamB: Number(document.getElementById("manualPtsBInput")?.value) || 0
    };
    saveAppData(true, cloned);
}

function generatePosterCanvas(elementId) {
    const posterEl = document.getElementById(elementId);
    if (!posterEl || typeof html2canvas !== "function") return Promise.reject(new Error("Poster library not loaded"));
    return html2canvas(posterEl, { scale: 3, useCORS: true, backgroundColor: null });
}

function downloadElementAsPng(elementId, fileNamePrefix = "EID-E-IRSHAD-Poster") {
    generatePosterCanvas(elementId).then((canvas) => {
        const link = document.createElement("a");
        link.download = `${fileNamePrefix}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
    }).catch(() => alert("പോസ്റ്റർ സേവ് ചെയ്യുന്നതിൽ പിശക് നേരിട്ടു."));
}

function sharePosterToWhatsApp(elementId, shareTitle, shareText) {
    generatePosterCanvas(elementId).then((canvas) => {
        canvas.toBlob(async (blob) => {
            if (!blob) {
                window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, "_blank");
                return;
            }
            const file = new File([blob], `${shareTitle.replace(/\s+/g, "-")}.png`, { type: "image/png" });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                try {
                    await navigator.share({ title: shareTitle, text: shareText, files: [file] });
                    return;
                } catch (e) {}
            }
            window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, "_blank");
        }, "image/png");
    }).catch(() => {
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, "_blank");
    });
}

function downloadResultPoster() {
    const resNo = document.getElementById("resNoInput")?.value || "01";
    downloadElementAsPng("posterCanvas", `EID-E-IRSHAD-Result-${resNo}`);
}

function exportBackupJSON() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appData, null, 2));
    const a = document.createElement("a");
    a.setAttribute("href", dataStr);
    a.setAttribute("download", "eid_irshad_backup.json");
    document.body.appendChild(a);
    a.click();
    a.remove();
}

function toggleTheme() {
    const html = document.documentElement;
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("eid_theme", next);
    updateThemeToggleButton(next);
}

function updateThemeToggleButton(theme) {
    const btn = document.getElementById("themeToggleBtn");
    if (btn) btn.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
}
