const RANK_POINTS = { first: 5, second: 3, third: 1 };
var computedGrandTotals = window.computedGrandTotals || { teamA: 0, teamB: 0 };

function normalizeMatchText(str) {
    return String(str || "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
}

function resolveTeamKey(teamRaw) {
    const t = String(teamRaw || "").trim().toLowerCase();
    if (t === "teamb" || t === "iznik" || t === "team_b") return "teamB";
    return "teamA";
}

function normalizeCategoryKey(catVal) {
    const c = normalizeMatchText(catVal);
    if (c.includes("sub")) return "subjunior";
    if (c.includes("junior")) return "junior";
    if (c.includes("general")) return "general";
    return "senior";
}

function normalizeTeamsData(teams) {
    const base = {
        teamA: { senior: [], junior: [], subjunior: [] },
        teamB: { senior: [], junior: [], subjunior: [] }
    };
    if (!teams || typeof teams !== "object") return base;
    ["teamA", "teamB"].forEach((tk) => {
        ["senior", "junior", "subjunior"].forEach((ck) => {
            if (Array.isArray(teams[tk]?.[ck])) base[tk][ck] = teams[tk][ck].slice();
        });
    });
    return base;
}

function formatTeamDisplayName(teamRaw) {
    return resolveTeamKey(teamRaw) === "teamB" ? "IZNIK" : "ZELLIJ";
}

function recalculateLiveScoresFromResults(dataObj) {
    if (!dataObj || typeof dataObj !== "object") return dataObj;
    const results = Array.isArray(dataObj.results) ? dataObj.results : [];

    const scoresByProgram = {};
    const teamTotals = { teamA: 0, teamB: 0 };
    const seenKeys = new Set();
    const cleanResults = [];

    for (const r of results) {
        const cat = normalizeMatchText(r.category);
        const sec = normalizeMatchText(r.section || "onStage");
        const prog = normalizeMatchText(r.program);
        const key = r.programKey || `${cat}__${sec}__${prog}`;
        if (prog && seenKeys.has(key)) continue;
        if (prog) seenKeys.add(key);
        cleanResults.push(Object.assign({}, r, { section: r.section || "onStage", programKey: key }));
    }

    cleanResults.forEach((r) => {
        const progName = (r.program || "").trim();
        const catName = (r.category || "General").trim();
        const secName = (r.section || "onStage").trim();
        const mapKey = r.programKey || `${normalizeMatchText(catName)}__${normalizeMatchText(secName)}__${normalizeMatchText(progName)}`;

        if (!scoresByProgram[mapKey]) {
            scoresByProgram[mapKey] = {
                category: catName,
                section: secName,
                program: progName,
                teamA: 0,
                teamB: 0
            };
        }

        const addPts = (name, teamRaw, pts) => {
            if (!name || !String(name).trim()) return;
            const tKey = resolveTeamKey(teamRaw);
            scoresByProgram[mapKey][tKey] += pts;
            teamTotals[tKey] += pts;
        };

        addPts(r.win1Name, r.win1Team, RANK_POINTS.first);
        addPts(r.win2Name, r.win2Team, RANK_POINTS.second);
        addPts(r.win3Name, r.win3Team, RANK_POINTS.third);
    });

    dataObj.results = cleanResults;
    dataObj.programScores = scoresByProgram;
    dataObj.totals = teamTotals;
    computedGrandTotals = teamTotals;
    window.computedGrandTotals = teamTotals;

    const homePtsA = document.getElementById("homePtsA");
    const homePtsB = document.getElementById("homePtsB");
    if (homePtsA) homePtsA.textContent = String(teamTotals.teamA);
    if (homePtsB) homePtsB.textContent = String(teamTotals.teamB);

    const totalSum = teamTotals.teamA + teamTotals.teamB;
    const pctA = totalSum > 0 ? Math.round((teamTotals.teamA / totalSum) * 100) : 50;
    const pctB = 100 - pctA;
    const homeBarA = document.getElementById("homeBarA");
    const homeBarB = document.getElementById("homeBarB");
    if (homeBarA) homeBarA.style.width = `${pctA}%`;
    if (homeBarB) homeBarB.style.width = `${pctB}%`;

    return dataObj;
}

window.recalculateLiveScoresFromResults = recalculateLiveScoresFromResults;

(function attachScoreSyncToSaveAppData() {
    if (typeof window.saveAppData !== "function") return;
    const originalSave = window.saveAppData;
    window.saveAppData = function(skipSync, nextData, onDone) {
        const target = nextData && typeof nextData === "object" ? nextData : window.appData;
        if (target) recalculateLiveScoresFromResults(target);
        return originalSave.call(this, skipSync, target, onDone);
    };
})();
