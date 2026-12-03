(function () {
  var PHOTO = "2026/photos/";
  var LOGO = "2026/logos/";

  // Roster from spreadsheet tab "SPL - 2026 2026-11-15 2326".
  // teamName is the squad name. Captain stays the sheet tab name.
  var teams = [
    {
      teamName: "King Fighters 2.0",
      captain: "Nallapati Rajaram",
      serial: 11,
      photo: "11.jpeg",
      logo: "Rajaram_logo.jpeg",
      category: "Bowler",
      players: [
        { serial: 1, name: "VANARASA SAI SREEKAR", photo: "1.png", category: "All-Rounder" },
        { serial: 19, name: "V Chiranjeevi Remo", photo: "19.png", category: "Bowler" },
        { serial: 24, name: "Nallapati dasarath sai abhilash", photo: "24.jpg", category: "All-Rounder" },
        { serial: 25, name: "Satish raj", photo: "25.jpg", category: "All-Rounder" },
        { serial: 30, name: "V Mohan", photo: "30.png", category: "All-Rounder" },
        { serial: 33, name: "R Venkatesh", photo: "33.jpg", category: "All-Rounder" },
        { serial: 36, name: "R Srinivas", photo: "36.jpg", category: "All-Rounder" },
        { serial: 39, name: "Muvvapati koushik", photo: "39.jpg", category: "All-Rounder" },
        { serial: 42, name: "R koushik", photo: "42.jpg", category: "All-Rounder" },
        { serial: 57, name: "V Revanth", photo: "57.jpeg", category: "All-Rounder" },
        { serial: 58, name: "G Suresh", photo: "58.jpg", category: "All-Rounder" },
        { serial: 72, name: "V Vinod Kumar", photo: "72.jpg", category: "Bowler" },
        { serial: 78, name: "V Rahul", photo: "78.jpg", category: "All-Rounder" }
      ]
    },
    {
      teamName: "Black Panthers",
      captain: "SA GNANA SAI MOHAN",
      serial: 18,
      photo: "18.jpeg",
      logo: "gnanasai_logo.jpg",
      category: "Keeper",
      players: [
        { serial: 16, name: "T Gopi krishna", photo: "16.jpg", category: "Batsman" },
        { serial: 20, name: "Y PRAVEEN KUMAR", photo: "20.jpeg", category: "All-Rounder" },
        { serial: 45, name: "R Kalyan", photo: "45.jpg", category: "All-Rounder" },
        { serial: 46, name: "Vijay Neeraj Kumar Surabhi Aveti", photo: "46.jpg", category: "All-Rounder" },
        { serial: 48, name: "V Jayavardhan", photo: "48.jpg", category: "Keeper" },
        { serial: 52, name: "S A Sai Dheeraj kumar", photo: "52.jpeg", category: "All-Rounder" },
        { serial: 56, name: "S A Raghava", photo: "56.jpeg", category: "All-Rounder" },
        { serial: 60, name: "R Pruthvi Achyut", photo: "60.jpg", category: "All-Rounder" },
        { serial: 62, name: "V Uday", photo: "62.jpg", category: "Batsman" },
        { serial: 67, name: "VANARASA CHENNAKESHAVA RAO", photo: "67.jpg", category: "All-Rounder" },
        { serial: 76, name: "Rekender Sharath", photo: "76.jpg", category: "All-Rounder" },
        { serial: 81, name: "M Santhosh", photo: "81.jpg", category: "All-Rounder" }
      ]
    },
    {
      teamName: "RBR Returns",
      captain: "R Charan",
      serial: 26,
      photo: "26.jpg",
      logo: "Charan_logo.jpg",
      category: "All-Rounder",
      players: [
        { serial: 2, name: "V MANJUNAATH", photo: "2.jpg", category: "Batsman" },
        { serial: 3, name: "S A Prakash", photo: "3.jpg", category: "All-Rounder" },
        { serial: 8, name: "R Jayanand", photo: "8.jpg", category: "Batsman" },
        { serial: 9, name: "R Chandramohan", photo: "9.jpg", category: "All-Rounder" },
        { serial: 12, name: "S SHARATH", photo: "12.jpg", category: "All-Rounder" },
        { serial: 14, name: "M Sai", photo: "14.png", category: "All-Rounder" },
        { serial: 21, name: "V Shivasaketh", photo: "21.jpg", category: "All-Rounder" },
        { serial: 28, name: "A Sai Chand", photo: "28.jpg", category: "All-Rounder" },
        { serial: 29, name: "V Sairohith", photo: "29.jpeg", category: "All-Rounder" },
        { serial: 40, name: "V MOHANA KRISHNA", photo: "40.jpg", category: "All-Rounder" },
        { serial: 49, name: "V JITHENDER REDDY", photo: "49.jpg", category: "Batsman" },
        { serial: 69, name: "Rekandar srinivas", photo: "69.jpg", category: "All-Rounder" },
        { serial: 79, name: "Hem Harshith Reddy", photo: "79.jpeg", category: "Batsman" }
      ]
    },
    {
      teamName: "Rising Warriors",
      captain: "V Sai Subhakar",
      serial: 32,
      photo: "32.jpg",
      logo: "Subhakar_logo.jpeg",
      category: "Bowler",
      players: [
        { serial: 4, name: "Rekandar Yashwanth", photo: "04.jpg", category: "Batsman" },
        { serial: 5, name: "Rekandar chakri", photo: "5.jpg", category: "All-Rounder" },
        { serial: 7, name: "V Rajeev", photo: "7.jpeg", category: "Batsman" },
        { serial: 10, name: "V Giri", photo: "10.jpg", category: "Batsman" },
        { serial: 22, name: "R Laxmi Narasimha Rao", photo: "22.jpg", category: "Batsman" },
        { serial: 23, name: "Vanarasa Sreenivasa Rao", photo: "23.jpg", category: "Bowler" },
        { serial: 27, name: "S A Revanth", photo: "27.jpg", category: "All-Rounder" },
        { serial: 35, name: "V Manimohan", photo: "35.jpg", category: "All-Rounder" },
        { serial: 43, name: "V Surya Kumar", photo: "43.jpeg", category: "Batsman" },
        { serial: 55, name: "R Bhanuprasad", photo: "55.jpg", category: "All-Rounder" },
        { serial: 61, name: "Vadde Harikumar", photo: "61.jpg", category: "All-Rounder" },
        { serial: 71, name: "S Sravan kumar", photo: "71.jpeg", category: "All-Rounder" }
      ]
    },
    {
      teamName: "BULLS",
      captain: "V Sairam",
      serial: 47,
      photo: "47.jpg",
      logo: "Sairam_logo.jpeg",
      category: "All-Rounder",
      players: [
        { serial: 17, name: "R Venkatreddy", photo: "17.jpg", category: "All-Rounder" },
        { serial: 31, name: "Bobby", photo: "31.jpeg", category: "All-Rounder" },
        { serial: 44, name: "VANARASA SANJAY", photo: "44.jpeg", category: "All-Rounder" },
        { serial: 54, name: "V Srikanth", photo: "54.jpg", category: "All-Rounder" },
        { serial: 63, name: "Sindhuri venkat", photo: "63.jpg", category: "All-Rounder" },
        { serial: 65, name: "Surya teja", photo: "65.jpg", category: "All-Rounder" },
        { serial: 66, name: "V Maharshi", photo: "66.jpg", category: "Bowler" },
        { serial: 68, name: "R Sai Teja", photo: "68.jpg", category: "Bowler" },
        { serial: 70, name: "Rekandar Saikiran", photo: "70.jpg", category: "All-Rounder" },
        { serial: 73, name: "V Manohar", photo: "73.jpeg", category: "Batsman" },
        { serial: 80, name: "R Karthik", photo: "80.jpeg", category: "Batsman" },
        { serial: 82, name: "Sindhe Avinash", photo: "82.jpeg", category: "All-Rounder" },
        { serial: 83, name: "DJ NANI", photo: "83.jpg", category: "All-Rounder" }
      ]
    },
    {
      teamName: "Bakaabeka Strikers",
      captain: "CV BHANU",
      serial: 59,
      photo: "59.jpg",
      logo: "Bhanu_logo.jpeg",
      category: "All-Rounder",
      players: [
        { serial: 6, name: "V Ajay Kumar", photo: "6.jpeg", category: "All-Rounder" },
        { serial: 15, name: "V Raghava Sai", photo: "15.jpeg", category: "Keeper" },
        { serial: 34, name: "R Vamsi Krishna", photo: "34.jpg", category: "Batsman" },
        { serial: 37, name: "Ajay Rekandar", photo: "37.jpg", category: "All-Rounder" },
        { serial: 38, name: "S A MANOHAR", photo: "38.jpg", category: "Keeper" },
        { serial: 41, name: "R Rajesh", photo: "41.jpg", category: "All-Rounder" },
        { serial: 50, name: "V PAVAN", photo: "50.jpg", category: "All-Rounder" },
        { serial: 51, name: "V SAI KUMAR", photo: "51.jpg", category: "Batsman" },
        { serial: 53, name: "S A Saman Prashanth", photo: "53.jpg", category: "Batsman" },
        { serial: 64, name: "Harishivakrishna", photo: "64.jpg", category: "Batsman" },
        { serial: 74, name: "CV Yashwanth", photo: "74.jpeg", category: "All-Rounder" },
        { serial: 75, name: "Satya Sreenadh", photo: "75.jpg", category: "Batsman" },
        { serial: 77, name: "R Venkat rao", photo: "77.jpg", category: "Bowler" }
      ]
    }
  ];

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function image(file, alt, className) {
    return '<img class="' + className + '" src="' + PHOTO + file + '" alt="' + esc(alt) + '" onerror="this.onerror=null;this.classList.add(\'photo-missing\');this.removeAttribute(\'src\');">';
  }

  function logoSlot(team) {
    var file = team.logo ? PHOTO + team.logo : LOGO + team.serial + ".png";
    var tone = team.logo && (team.logo.indexOf("Charan") === 0 || team.logo.indexOf("Rajaram") === 0) ? " light" : "";
    return '<div class="team-logo-slot' + (team.logo ? " has-logo" + tone : "") + '"><img class="team-logo" src="' + file + '" alt="" onerror="this.remove()"></div>';
  }

  var SHEET = "https://docs.google.com/spreadsheets/d/1V9QfdJGwysPZUPXXQzIjvGHF4Ve1bCqTM_DjyqTo1ys/gviz/tq?tqx=out:json&sheet=";
  var sheetCache = {};
  var sheetRequest = 0;

  function cellText(cell) {
    if (!cell) return "";
    if (cell.f != null && String(cell.f) !== "") return String(cell.f);
    if (cell.v == null) return "";
    return String(cell.v);
  }

  function loadSheet(name) {
    if (sheetCache[name]) return Promise.resolve(sheetCache[name]);
    return fetch(SHEET + encodeURIComponent(name)).then(function (response) {
      if (!response.ok) throw new Error("sheet");
      return response.text();
    }).then(function (text) {
      var start = text.indexOf("{");
      var end = text.lastIndexOf("}");
      var table = JSON.parse(text.slice(start, end + 1)).table;
      var rows = (table.rows || []).filter(function (row) {
        return row.c && row.c.some(function (cell) { return cellText(cell) !== ""; });
      });
      var parsed = { cols: table.cols || [], rows: rows };
      sheetCache[name] = parsed;
      return parsed;
    });
  }

  function visibleColumn(col) {
    var label = String(col.label || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    return label !== "sno";
  }

  function renderSheet(table) {
    var columns = table.cols.map(function (col, index) {
      return { col: col, index: index };
    }).filter(function (item) { return visibleColumn(item.col); });
    var head = "<tr>" + columns.map(function (item) {
      return "<th>" + esc(item.col.label || "") + "</th>";
    }).join("") + "</tr>";
    var body = table.rows.map(function (row) {
      var cells = columns.map(function (item) {
        return "<td>" + esc(cellText(row.c[item.index])) + "</td>";
      }).join("");
      return "<tr>" + cells + "</tr>";
    }).join("");
    return '<table class="team-sheet"><thead>' + head + "</thead><tbody>" + body + "</tbody></table>";
  }

  // Completed matches. Group games are 16 overs; an all-out innings counts as 16 overs for NRR.
  var results = [
    {
      team1: "RBR Returns", team1Runs: 173, team1Overs: "16.0", team1AllOut: false,
      team2: "Bakaabeka Strikers", team2Runs: 117, team2Overs: "16.0", team2AllOut: false,
      winner: "RBR Returns"
    },
    {
      team1: "BULLS", team1Runs: 108, team1Overs: "16.0", team1AllOut: false,
      team2: "King Fighters 2.0", team2Runs: 111, team2Overs: "12.3", team2AllOut: false,
      winner: "King Fighters 2.0"
    },
    {
      team1: "Black Panthers", team1Runs: 96, team1Overs: "15.4", team1AllOut: true,
      team2: "Rising Warriors", team2Runs: 97, team2Overs: "11.1", team2AllOut: false,
      winner: "Rising Warriors"
    },
    {
      team1: "BULLS", team1Runs: 121, team1Overs: "16.0", team1AllOut: false,
      team2: "RBR Returns", team2Runs: 120, team2Overs: "16.0", team2AllOut: false,
      winner: "BULLS"
    },
    {
      team1: "Rising Warriors", team1Runs: 151, team1Overs: "16.0", team1AllOut: false,
      team2: "Bakaabeka Strikers", team2Runs: 110, team2Overs: "14.0", team2AllOut: true,
      winner: "Rising Warriors"
    },
    {
      team1: "Black Panthers", team1Runs: 178, team1Overs: "16.0", team1AllOut: false,
      team2: "King Fighters 2.0", team2Runs: 129, team2Overs: "15.4", team2AllOut: true,
      winner: "Black Panthers"
    }
  ];

  function oversDecimal(overs, allOut) {
    if (allOut) return 16;
    var parts = String(overs).split(".");
    var whole = parseInt(parts[0], 10) || 0;
    var balls = parts.length > 1 ? parseInt(parts[1], 10) || 0 : 0;
    return whole + balls / 6;
  }

  function oversLabel(list) {
    if (!list.length) return "0";
    var whole = 0;
    var balls = 0;
    list.forEach(function (overs) {
      var parts = String(overs).split(".");
      whole += parseInt(parts[0], 10) || 0;
      balls += parts.length > 1 ? parseInt(parts[1], 10) || 0 : 0;
    });
    whole += Math.floor(balls / 6);
    balls = balls % 6;
    return balls ? whole + "." + balls : String(whole);
  }

  function teamRecord(name) {
    var record = { played: 0, won: 0, lost: 0, points: 0, scored: 0, conceded: 0, faced: [], bowled: [], facedDec: 0, bowledDec: 0 };
    results.forEach(function (match) {
      var side = match.team1 === name ? 1 : match.team2 === name ? 2 : 0;
      if (!side) return;
      var scored = side === 1 ? match.team1Runs : match.team2Runs;
      var conceded = side === 1 ? match.team2Runs : match.team1Runs;
      var faced = side === 1 ? match.team1Overs : match.team2Overs;
      var bowled = side === 1 ? match.team2Overs : match.team1Overs;
      var facedOut = side === 1 ? match.team1AllOut : match.team2AllOut;
      var bowledOut = side === 1 ? match.team2AllOut : match.team1AllOut;
      record.played += 1;
      record.scored += scored;
      record.conceded += conceded;
      record.faced.push(facedOut ? "16.0" : faced);
      record.bowled.push(bowledOut ? "16.0" : bowled);
      record.facedDec += oversDecimal(faced, facedOut);
      record.bowledDec += oversDecimal(bowled, bowledOut);
      if (match.winner === name) {
        record.won += 1;
        record.points += 2;
      } else if (match.winner) {
        record.lost += 1;
      }
    });
    var forRate = record.facedDec ? record.scored / record.facedDec : 0;
    var againstRate = record.bowledDec ? record.conceded / record.bowledDec : 0;
    record.nrr = forRate - againstRate;
    return record;
  }

  function renderPoints() {
    var body = document.getElementById("points-table-body");
    if (!body) return;
    var rows = teams.map(function (team, index) {
      return { team: team, record: teamRecord(team.teamName), order: index };
    });
    rows.sort(function (a, b) {
      if (b.record.points !== a.record.points) return b.record.points - a.record.points;
      if (b.record.nrr !== a.record.nrr) return b.record.nrr - a.record.nrr;
      return a.order - b.order;
    });
    body.innerHTML = rows.map(function (row) {
      var team = row.team;
      var record = row.record;
      var named = !!team.logo;
      var label = named ? team.teamName : team.captain;
      var src = named ? PHOTO + team.logo : PHOTO + team.photo;
      var nrrClass = record.nrr > 0 ? "nrr-positive" : record.nrr < 0 ? "nrr-negative" : "nrr-neutral";
      var scored = record.played ? record.scored + " (" + oversLabel(record.faced) + ")" : "0 (0)";
      var conceded = record.played ? record.conceded + " (" + oversLabel(record.bowled) + ")" : "0 (0)";
      return "<tr><td><div class=\"team-cell\">" +
        "<img class=\"points-mark " + (named ? "logo" : "photo") + "\" src=\"" + src + "\" alt=\"" + esc(label) + "\" onerror=\"this.remove()\">" +
        "<span class=\"team-name-cell\">" + esc(label) + "</span></div></td>" +
        "<td>" + record.played + "</td><td>" + record.won + "</td><td>" + record.lost + "</td>" +
        "<td class=\"points-highlight\">" + record.points + "</td>" +
        "<td>" + scored + "</td><td>" + conceded + "</td>" +
        "<td class=\"" + nrrClass + "\">" + record.nrr.toFixed(3) + "</td></tr>";
    }).join("");
  }

  function renderList() {
    var grid = document.getElementById("teams-grid");
    if (!grid) return;
    grid.innerHTML = teams.map(function (team) {
      var count = team.players.length + 1;
      return '<button type="button" class="captain-card" data-serial="' + team.serial + '">' +
        logoSlot(team) +
        image(team.photo, team.captain, "captain-photo") +
        '<div class="captain-name">' + esc(team.captain) + '</div>' +
        '<div class="team-name">' + esc(team.teamName) + '</div>' +
        '<div class="team-count">' + count + " Players</div>" +
      "</button>";
    }).join("");
    grid.querySelectorAll(".captain-card").forEach(function (card) {
      card.addEventListener("click", function () {
        showTeam(Number(card.getAttribute("data-serial")));
      });
    });
  }

  function showTeam(serial) {
    var team = null;
    for (var i = 0; i < teams.length; i++) {
      if (teams[i].serial === serial) team = teams[i];
    }
    if (!team) return;
    document.getElementById("teams-list").hidden = true;
    document.getElementById("team-detail").hidden = false;
    var url = new URL(window.location.href);
    url.searchParams.set("view", "teams");
    url.searchParams.set("team", String(serial));
    history.replaceState(null, "", url);
    document.getElementById("team-detail-logo").innerHTML = logoSlot(team);
    document.getElementById("team-detail-title").textContent = team.teamName;
    var request = ++sheetRequest;
    var sheetBox = document.getElementById("team-sheet");
    sheetBox.innerHTML = '<p class="team-sheet-status">Loading team list...</p>';
    loadSheet(team.captain).then(function (table) {
      if (request !== sheetRequest) return;
      sheetBox.innerHTML = renderSheet(table);
    }).catch(function () {
      if (request !== sheetRequest) return;
      sheetBox.innerHTML = '<p class="team-sheet-status">The team list could not be loaded.</p>';
    });
    var people = [{ name: team.captain, photo: team.photo, category: team.category, captain: true }].concat(
      team.players.slice().sort(function (a, b) { return a.serial - b.serial; })
    );
    document.getElementById("players-grid").innerHTML = people.map(function (player) {
      return '<div class="player-card' + (player.captain ? " captain" : "") + '">' +
        image(player.photo, player.name, "player-photo") +
        '<div class="player-name">' + esc(player.name) + "</div>" +
        '<div class="player-category">' + esc(player.category || "") + "</div>" +
        (player.captain ? '<div class="player-role">Captain</div>' : "") +
      "</div>";
    }).join("");
    window.scrollTo(0, 0);
  }

  var back = document.getElementById("teams-back");
  if (back) {
    back.addEventListener("click", function () {
      document.getElementById("team-detail").hidden = true;
      document.getElementById("teams-list").hidden = false;
      var url = new URL(window.location.href);
      url.searchParams.set("view", "teams");
      url.searchParams.delete("team");
      history.replaceState(null, "", url);
      window.scrollTo(0, 0);
    });
  }
  renderList();
  renderPoints();
  var requestedTeam = Number(new URLSearchParams(window.location.search).get("team"));
  if (requestedTeam) showTeam(requestedTeam);
})();
