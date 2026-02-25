/* ============================================================
   UEFA Champions League 2024/25 — Interactive Scores Site
   All data is simulated for demonstration purposes
   ============================================================ */

// ─── TEAM COLORS ─────────────────────────────────────────────
const TEAM_COLORS = {
  "Real Madrid":        "#00529f",
  "Manchester City":    "#6cabdd",
  "Bayern Munich":      "#dc052d",
  "PSG":                "#004170",
  "Barcelona":          "#a50044",
  "Liverpool":          "#c8102e",
  "Chelsea":            "#034694",
  "Juventus":           "#000000",
  "Atlético Madrid":    "#cb3524",
  "Borussia Dortmund":  "#fde100",
  "Inter Milan":        "#0068a8",
  "AC Milan":           "#fb090b",
  "Porto":              "#013a9c",
  "Benfica":            "#e4002b",
  "Ajax":               "#d2122e",
  "Napoli":             "#12a0d7",
  "Arsenal":            "#ef0107",
  "Tottenham":          "#132257",
  "RB Leipzig":         "#dd0741",
  "Shakhtar":           "#f97316",
  "Feyenoord":          "#d22b2b",
  "Lazio":              "#87ceeb",
  "Sporting CP":        "#1a7d3c",
  "Celtic":             "#1a7d3c",
  "PSV":                "#d52b1e",
  "Bayer Leverkusen":   "#e32219",
  "Atalanta":           "#0033a0",
  "Aston Villa":        "#670e36",
  "Club Brugge":        "#1a56db",
  "Red Star Belgrade":  "#cc0000",
  "Young Boys":         "#ffd700",
  "Galatasaray":        "#cf0a0a",
  "Girona":             "#b22222",
  "Monaco":             "#e4002b",
  "Sturm Graz":         "#1a1a1a",
  "Slavia Prague":      "#cc0000",
};

// ─── LEAGUE LABELS ───────────────────────────────────────────
const TEAM_LEAGUE = {
  "Real Madrid": "La Liga", "Barcelona": "La Liga", "Atlético Madrid": "La Liga", "Girona": "La Liga",
  "Manchester City": "Premier League", "Liverpool": "Premier League", "Chelsea": "Premier League",
  "Arsenal": "Premier League", "Tottenham": "Premier League", "Aston Villa": "Premier League",
  "Bayern Munich": "Bundesliga", "Borussia Dortmund": "Bundesliga", "RB Leipzig": "Bundesliga",
  "Bayer Leverkusen": "Bundesliga", "Sturm Graz": "Österr. Bundesliga",
  "PSG": "Ligue 1", "Monaco": "Ligue 1",
  "Juventus": "Serie A", "Inter Milan": "Serie A", "AC Milan": "Serie A",
  "Napoli": "Serie A", "Atalanta": "Serie A", "Lazio": "Serie A",
  "Porto": "Primeira Liga", "Benfica": "Primeira Liga", "Sporting CP": "Primeira Liga",
  "Ajax": "Eredivisie", "PSV": "Eredivisie", "Feyenoord": "Eredivisie",
  "Celtic": "Scottish Prem", "Club Brugge": "First Division A",
  "Red Star Belgrade": "SuperLiga Serbia", "Galatasaray": "Süper Lig",
  "Young Boys": "Super League CH", "Shakhtar": "Ukrainian PL", "Slavia Prague": "Czech Liga",
};

function teamColor(name) { return TEAM_COLORS[name] || "#1a56db"; }
function teamInitials(name) { return name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase(); }

// ─── MATCH DATA ───────────────────────────────────────────────
const MATCHDAYS = [
  { id: 1, label: "MD 1" },
  { id: 2, label: "MD 2" },
  { id: 3, label: "MD 3" },
  { id: 4, label: "MD 4" },
  { id: 5, label: "MD 5" },
  { id: 6, label: "MD 6" },
];

const MATCHES = [
  // MD1
  { id:1,  md:1, home:"Real Madrid",        away:"Stuttgart",           hg:3, ag:1, status:"FT",       date:"Sep 17, 2024", stadium:"Santiago Bernabéu" },
  { id:2,  md:1, home:"Manchester City",    away:"Inter Milan",         hg:0, ag:0, status:"FT",       date:"Sep 18, 2024", stadium:"Etihad Stadium" },
  { id:3,  md:1, home:"Bayern Munich",      away:"Dinamo Zagreb",       hg:9, ag:2, status:"FT",       date:"Sep 18, 2024", stadium:"Allianz Arena" },
  { id:4,  md:1, home:"Barcelona",          away:"Monaco",              hg:1, ag:1, status:"FT",       date:"Sep 18, 2024", stadium:"Estadi Olímpic" },
  { id:5,  md:1, home:"Liverpool",          away:"AC Milan",            hg:3, ag:1, status:"FT",       date:"Sep 17, 2024", stadium:"Anfield" },
  { id:6,  md:1, home:"PSG",                away:"Girona",              hg:1, ag:0, status:"FT",       date:"Sep 18, 2024", stadium:"Parc des Princes" },
  { id:7,  md:1, home:"Atletico Madrid",    away:"RB Leipzig",          hg:2, ag:1, status:"FT",       date:"Sep 18, 2024", stadium:"Metropolitano" },
  { id:8,  md:1, home:"Borussia Dortmund",  away:"Club Brugge",         hg:3, ag:0, status:"FT",       date:"Sep 18, 2024", stadium:"Signal Iduna Park" },
  // MD2
  { id:9,  md:2, home:"Inter Milan",        away:"Red Star Belgrade",   hg:4, ag:0, status:"FT",       date:"Oct 1, 2024",  stadium:"San Siro" },
  { id:10, md:2, home:"Bayern Munich",      away:"Aston Villa",         hg:1, ag:0, status:"FT",       date:"Oct 2, 2024",  stadium:"Allianz Arena" },
  { id:11, md:2, home:"Liverpool",          away:"Bologna",             hg:2, ag:0, status:"FT",       date:"Oct 2, 2024",  stadium:"Anfield" },
  { id:12, md:2, home:"Real Madrid",        away:"Lille",               hg:1, ag:0, status:"FT",       date:"Oct 1, 2024",  stadium:"Santiago Bernabéu" },
  { id:13, md:2, home:"Manchester City",    away:"Slavia Prague",       hg:3, ag:0, status:"FT",       date:"Oct 2, 2024",  stadium:"Etihad Stadium" },
  { id:14, md:2, home:"PSG",                away:"Arsenal",             hg:2, ag:0, status:"FT",       date:"Oct 1, 2024",  stadium:"Parc des Princes" },
  { id:15, md:2, home:"Bayer Leverkusen",   away:"AC Milan",            hg:1, ag:0, status:"FT",       date:"Oct 1, 2024",  stadium:"BayArena" },
  { id:16, md:2, home:"Atalanta",           away:"Arsenal",             hg:0, ag:0, status:"FT",       date:"Oct 2, 2024",  stadium:"Gewiss Stadium" },
  // MD3
  { id:17, md:3, home:"Barcelona",          away:"Young Boys",          hg:5, ag:0, status:"FT",       date:"Oct 23, 2024", stadium:"Estadi Olímpic" },
  { id:18, md:3, home:"Chelsea",            away:"Juventus",            hg:4, ag:2, status:"FT",       date:"Oct 23, 2024", stadium:"Stamford Bridge" },
  { id:19, md:3, home:"Liverpool",          away:"RB Leipzig",          hg:1, ag:0, status:"FT",       date:"Oct 23, 2024", stadium:"Anfield" },
  { id:20, md:3, home:"Atlético Madrid",    away:"Benfica",             hg:4, ag:0, status:"FT",       date:"Oct 23, 2024", stadium:"Metropolitano" },
  { id:21, md:3, home:"Inter Milan",        away:"Young Boys",          hg:1, ag:1, status:"FT",       date:"Oct 22, 2024", stadium:"San Siro" },
  { id:22, md:3, home:"Sporting CP",        away:"Manchester City",     hg:4, ag:1, status:"FT",       date:"Oct 23, 2024", stadium:"Estádio José Alvalade" },
  { id:23, md:3, home:"PSG",                away:"PSV",                 hg:1, ag:1, status:"FT",       date:"Oct 22, 2024", stadium:"Parc des Princes" },
  { id:24, md:3, home:"Borussia Dortmund",  away:"Celtic",              hg:7, ag:1, status:"FT",       date:"Oct 23, 2024", stadium:"Signal Iduna Park" },
  // MD4
  { id:25, md:4, home:"Bayern Munich",      away:"Benfica",             hg:1, ag:0, status:"FT",       date:"Nov 5, 2024",  stadium:"Allianz Arena" },
  { id:26, md:4, home:"Real Madrid",        away:"AC Milan",            hg:1, ag:3, status:"FT",       date:"Nov 5, 2024",  stadium:"Santiago Bernabéu" },
  { id:27, md:4, home:"Liverpool",          away:"Bayer Leverkusen",    hg:4, ag:0, status:"FT",       date:"Nov 5, 2024",  stadium:"Anfield" },
  { id:28, md:4, home:"Barcelona",          away:"Red Star Belgrade",   hg:5, ag:2, status:"FT",       date:"Nov 6, 2024",  stadium:"Estadi Olímpic" },
  { id:29, md:4, home:"PSG",                away:"Atlético Madrid",     hg:2, ag:3, status:"FT",       date:"Nov 6, 2024",  stadium:"Parc des Princes" },
  { id:30, md:4, home:"Arsenal",            away:"Shakhtar",            hg:1, ag:0, status:"FT",       date:"Nov 6, 2024",  stadium:"Emirates Stadium" },
  { id:31, md:4, home:"Aston Villa",        away:"Club Brugge",         hg:3, ag:0, status:"FT",       date:"Nov 6, 2024",  stadium:"Villa Park" },
  { id:32, md:4, home:"Atalanta",           away:"Celtic",              hg:2, ag:1, status:"FT",       date:"Nov 5, 2024",  stadium:"Gewiss Stadium" },
  // MD5
  { id:33, md:5, home:"Real Madrid",        away:"Atalanta",            hg:3, ag:2, status:"FT",       date:"Nov 26, 2024", stadium:"Santiago Bernabéu" },
  { id:34, md:5, home:"Bayern Munich",      away:"PSG",                 hg:1, ag:0, status:"FT",       date:"Nov 26, 2024", stadium:"Allianz Arena" },
  { id:35, md:5, home:"Liverpool",          away:"Real Madrid",         hg:2, ag:0, status:"FT",       date:"Nov 27, 2024", stadium:"Anfield" },
  { id:36, md:5, home:"Barcelona",          away:"Brest",               hg:3, ag:0, status:"FT",       date:"Nov 26, 2024", stadium:"Estadi Olímpic" },
  { id:37, md:5, home:"Borussia Dortmund",  away:"Shakhtar",            hg:1, ag:1, status:"FT",       date:"Nov 26, 2024", stadium:"Signal Iduna Park" },
  { id:38, md:5, home:"Inter Milan",        away:"Leipzig",             hg:1, ag:0, status:"FT",       date:"Nov 26, 2024", stadium:"San Siro" },
  { id:39, md:5, home:"AC Milan",           away:"Red Star Belgrade",   hg:2, ag:1, status:"FT",       date:"Nov 26, 2024", stadium:"San Siro" },
  { id:40, md:5, home:"Arsenal",            away:"Sporting CP",         hg:5, ag:1, status:"FT",       date:"Nov 26, 2024", stadium:"Emirates Stadium" },
  // MD6
  { id:41, md:6, home:"Manchester City",    away:"Juventus",            hg:2, ag:0, status:"FT",       date:"Dec 11, 2024", stadium:"Etihad Stadium" },
  { id:42, md:6, home:"Bayern Munich",      away:"Shakhtar",            hg:5, ag:0, status:"FT",       date:"Dec 11, 2024", stadium:"Allianz Arena" },
  { id:43, md:6, home:"Liverpool",          away:"Girona",              hg:1, ag:0, status:"FT",       date:"Dec 11, 2024", stadium:"Anfield" },
  { id:44, md:6, home:"Real Madrid",        away:"Salzburg",            hg:5, ag:1, status:"FT",       date:"Dec 10, 2024", stadium:"Santiago Bernabéu" },
  { id:45, md:6, home:"PSG",                away:"Manchester City",     hg:4, ag:2, status:"FT",       date:"Dec 11, 2024", stadium:"Parc des Princes" },
  { id:46, md:6, home:"Barcelona",          away:"Borussia Dortmund",   hg:3, ag:2, status:"FT",       date:"Dec 10, 2024", stadium:"Estadi Olímpic" },
  { id:47, md:6, home:"Atalanta",           away:"Sturm Graz",          hg:5, ag:0, status:"FT",       date:"Dec 10, 2024", stadium:"Gewiss Stadium" },
  { id:48, md:6, home:"Inter Milan",        away:"Feyenoord",           hg:2, ag:1, status:"FT",       date:"Dec 11, 2024", stadium:"San Siro" },
];

// ─── LINEUPS DATA ─────────────────────────────────────────────
const LINEUPS = {
  "Real Madrid": {
    formation: "4-3-3",
    players: [
      { num:1,  name:"Thibaut Courtois",  pos:"GK",  captain:false },
      { num:2,  name:"Dani Carvajal",     pos:"DEF", captain:false },
      { num:4,  name:"David Alaba",       pos:"DEF", captain:false },
      { num:5,  name:"Jude Bellingham",   pos:"MID", captain:false },
      { num:6,  name:"Nacho",             pos:"DEF", captain:false },
      { num:10, name:"Luka Modrić",       pos:"MID", captain:true  },
      { num:11, name:"Rodrygo",           pos:"FWD", captain:false },
      { num:14, name:"Joselu",            pos:"FWD", captain:false },
      { num:15, name:"Federico Valverde", pos:"MID", captain:false },
      { num:21, name:"Brahim Díaz",       pos:"MID", captain:false },
      { num:20, name:"Vinícius Jr.",      pos:"FWD", captain:false },
    ]
  },
  "Manchester City": {
    formation: "4-2-3-1",
    players: [
      { num:31, name:"Ederson",           pos:"GK",  captain:false },
      { num:2,  name:"Kyle Walker",       pos:"DEF", captain:true  },
      { num:3,  name:"Rúben Dias",        pos:"DEF", captain:false },
      { num:5,  name:"John Stones",       pos:"DEF", captain:false },
      { num:11, name:"Jeremy Doku",       pos:"FWD", captain:false },
      { num:16, name:"Rodri",             pos:"MID", captain:false },
      { num:17, name:"Kevin De Bruyne",   pos:"MID", captain:false },
      { num:20, name:"Bernardo Silva",    pos:"MID", captain:false },
      { num:26, name:"Matheus Nunes",     pos:"MID", captain:false },
      { num:47, name:"Phil Foden",        pos:"FWD", captain:false },
      { num:9,  name:"Erling Haaland",    pos:"FWD", captain:false },
    ]
  },
  "Bayern Munich": {
    formation: "4-2-3-1",
    players: [
      { num:1,  name:"Manuel Neuer",      pos:"GK",  captain:true  },
      { num:5,  name:"Benjamin Pavard",   pos:"DEF", captain:false },
      { num:13, name:"Kim Min-jae",       pos:"DEF", captain:false },
      { num:19, name:"Alphonso Davies",   pos:"DEF", captain:false },
      { num:27, name:"Konrad Laimer",     pos:"MID", captain:false },
      { num:6,  name:"Joshua Kimmich",    pos:"MID", captain:false },
      { num:25, name:"Thomas Müller",     pos:"FWD", captain:false },
      { num:10, name:"Leroy Sané",        pos:"FWD", captain:false },
      { num:42, name:"Jamal Musiala",     pos:"MID", captain:false },
      { num:22, name:"Serge Gnabry",      pos:"FWD", captain:false },
      { num:9,  name:"Harry Kane",        pos:"FWD", captain:false },
    ]
  },
  "PSG": {
    formation: "4-3-3",
    players: [
      { num:1,  name:"Gianluigi Donnarumma", pos:"GK",  captain:false },
      { num:2,  name:"Achraf Hakimi",        pos:"DEF", captain:false },
      { num:3,  name:"Presnel Kimpembe",     pos:"DEF", captain:false },
      { num:5,  name:"Marquinhos",           pos:"DEF", captain:true  },
      { num:25, name:"Nuno Mendes",          pos:"DEF", captain:false },
      { num:8,  name:"Fabian Ruiz",          pos:"MID", captain:false },
      { num:17, name:"Vitinha",              pos:"MID", captain:false },
      { num:29, name:"Warren Zaïre-Emery",   pos:"MID", captain:false },
      { num:9,  name:"Gonçalo Ramos",        pos:"FWD", captain:false },
      { num:10, name:"Ousmane Dembélé",      pos:"FWD", captain:false },
      { num:77, name:"Bradley Barcola",      pos:"FWD", captain:false },
    ]
  },
  "Barcelona": {
    formation: "4-3-3",
    players: [
      { num:1,  name:"Marc-André ter Stegen", pos:"GK",  captain:false },
      { num:22, name:"Dani Alves",            pos:"DEF", captain:false },
      { num:15, name:"Andreas Christensen",   pos:"DEF", captain:false },
      { num:3,  name:"Gerard Martín",         pos:"DEF", captain:false },
      { num:23, name:"Jules Koundé",          pos:"DEF", captain:false },
      { num:8,  name:"Pedri",                 pos:"MID", captain:false },
      { num:5,  name:"Gavi",                  pos:"MID", captain:false },
      { num:17, name:"Dani Olmo",             pos:"MID", captain:false },
      { num:9,  name:"Robert Lewandowski",    pos:"FWD", captain:true  },
      { num:11, name:"Raphinha",              pos:"FWD", captain:false },
      { num:27, name:"Lamine Yamal",          pos:"FWD", captain:false },
    ]
  },
  "Liverpool": {
    formation: "4-3-3",
    players: [
      { num:1,  name:"Alisson Becker",   pos:"GK",  captain:false },
      { num:66, name:"Trent Alexander-Arnold", pos:"DEF", captain:false },
      { num:4,  name:"Virgil van Dijk",  pos:"DEF", captain:true  },
      { num:12, name:"Joe Gomez",        pos:"DEF", captain:false },
      { num:26, name:"Andrew Robertson", pos:"DEF", captain:false },
      { num:8,  name:"Dominik Szoboszlai", pos:"MID", captain:false },
      { num:3,  name:"Wataru Endō",      pos:"MID", captain:false },
      { num:38, name:"Ryan Gravenberch", pos:"MID", captain:false },
      { num:11, name:"Mohamed Salah",    pos:"FWD", captain:false },
      { num:9,  name:"Darwin Núñez",     pos:"FWD", captain:false },
      { num:20, name:"Diogo Jota",       pos:"FWD", captain:false },
    ]
  },
  "Inter Milan": {
    formation: "3-5-2",
    players: [
      { num:1,  name:"Yann Sommer",     pos:"GK",  captain:false },
      { num:6,  name:"Federico Dimarco",pos:"DEF", captain:false },
      { num:15, name:"Francesco Acerbi",pos:"DEF", captain:false },
      { num:31, name:"Bisseck",         pos:"DEF", captain:false },
      { num:11, name:"Joaquín Correa",  pos:"FWD", captain:false },
      { num:2,  name:"Denzel Dumfries", pos:"DEF", captain:false },
      { num:22, name:"Henrikh Mkhitaryan", pos:"MID", captain:false },
      { num:23, name:"Nicolò Barella",  pos:"MID", captain:true  },
      { num:20, name:"Hakan Çalhanoğlu",pos:"MID", captain:false },
      { num:9,  name:"Marcus Thuram",   pos:"FWD", captain:false },
      { num:10, name:"Lautaro Martínez",pos:"FWD", captain:false },
    ]
  },
  "AC Milan": {
    formation: "4-2-3-1",
    players: [
      { num:16, name:"Mike Maignan",     pos:"GK",  captain:false },
      { num:2,  name:"Davide Calabria",  pos:"DEF", captain:true  },
      { num:5,  name:"Pierre Kalulu",    pos:"DEF", captain:false },
      { num:20, name:"Matteo Gabbia",    pos:"DEF", captain:false },
      { num:19, name:"Théo Hernández",   pos:"DEF", captain:false },
      { num:4,  name:"Ismaël Bennacer",  pos:"MID", captain:false },
      { num:29, name:"Tijjani Reijnders",pos:"MID", captain:false },
      { num:14, name:"Tijjani Reijnders",pos:"MID", captain:false },
      { num:10, name:"Rafael Leão",      pos:"FWD", captain:false },
      { num:11, name:"Christian Pulisic",pos:"FWD", captain:false },
      { num:9,  name:"Olivier Giroud",   pos:"FWD", captain:false },
    ]
  },
  "Borussia Dortmund": {
    formation: "4-2-3-1",
    players: [
      { num:1,  name:"Gregor Kobel",    pos:"GK",  captain:false },
      { num:26, name:"Julian Ryerson",  pos:"DEF", captain:false },
      { num:29, name:"Mats Hummels",    pos:"DEF", captain:true  },
      { num:4,  name:"Nico Schlotterbeck", pos:"DEF", captain:false },
      { num:18, name:"Pascal Groß",     pos:"MID", captain:false },
      { num:6,  name:"Salih Özcan",     pos:"MID", captain:false },
      { num:14, name:"Niclas Füllkrug", pos:"FWD", captain:false },
      { num:19, name:"Julian Brandt",   pos:"MID", captain:false },
      { num:7,  name:"Giovanni Reyna",  pos:"MID", captain:false },
      { num:21, name:"Donyell Malen",   pos:"FWD", captain:false },
      { num:17, name:"Karim Adeyemi",   pos:"FWD", captain:false },
    ]
  },
  "Atlético Madrid": {
    formation: "4-4-2",
    players: [
      { num:13, name:"Jan Oblak",         pos:"GK",  captain:true  },
      { num:2,  name:"José María Giménez",pos:"DEF", captain:false },
      { num:23, name:"Mario Hermoso",     pos:"DEF", captain:false },
      { num:16, name:"Nahuel Molina",     pos:"DEF", captain:false },
      { num:18, name:"Marcos Llorente",   pos:"MID", captain:false },
      { num:8,  name:"Saúl Ñíguez",      pos:"MID", captain:false },
      { num:14, name:"Rodrigo De Paul",   pos:"MID", captain:false },
      { num:5,  name:"Axel Witsel",       pos:"MID", captain:false },
      { num:7,  name:"Antoine Griezmann", pos:"FWD", captain:false },
      { num:19, name:"Álvaro Morata",     pos:"FWD", captain:false },
      { num:20, name:"Memphis Depay",     pos:"FWD", captain:false },
    ]
  },
  "Arsenal": {
    formation: "4-3-3",
    players: [
      { num:1,  name:"David Raya",        pos:"GK",  captain:false },
      { num:2,  name:"Ben White",         pos:"DEF", captain:false },
      { num:6,  name:"Gabriel Magalhães", pos:"DEF", captain:false },
      { num:12, name:"William Saliba",    pos:"DEF", captain:false },
      { num:35, name:"Oleksandr Zinchenko", pos:"DEF", captain:false },
      { num:41, name:"Declan Rice",       pos:"MID", captain:false },
      { num:8,  name:"Martin Ødegaard",   pos:"MID", captain:true  },
      { num:29, name:"Kai Havertz",       pos:"MID", captain:false },
      { num:11, name:"Gabriel Martinelli",pos:"FWD", captain:false },
      { num:9,  name:"Gabriel Jesus",     pos:"FWD", captain:false },
      { num:7,  name:"Bukayo Saka",       pos:"FWD", captain:false },
    ]
  },
  "Chelsea": {
    formation: "4-2-3-1",
    players: [
      { num:1,  name:"Robert Sánchez",   pos:"GK",  captain:false },
      { num:2,  name:"Reece James",      pos:"DEF", captain:true  },
      { num:6,  name:"Thiago Silva",     pos:"DEF", captain:false },
      { num:26, name:"Renato Veiga",     pos:"DEF", captain:false },
      { num:3,  name:"Marc Cucurella",   pos:"DEF", captain:false },
      { num:17, name:"Carney Chukwuemeka",pos:"MID",captain:false },
      { num:28, name:"Moisés Caicedo",   pos:"MID", captain:false },
      { num:8,  name:"Enzo Fernández",   pos:"MID", captain:false },
      { num:10, name:"Cole Palmer",      pos:"MID", captain:false },
      { num:11, name:"Noni Madueke",     pos:"FWD", captain:false },
      { num:9,  name:"Nicolas Jackson",  pos:"FWD", captain:false },
    ]
  },
  "Atalanta": {
    formation: "3-4-2-1",
    players: [
      { num:57, name:"Marco Carnesecchi", pos:"GK",  captain:false },
      { num:5,  name:"Marten de Roon",    pos:"MID", captain:true  },
      { num:2,  name:"Matteo Ruggeri",    pos:"DEF", captain:false },
      { num:42, name:"Sead Kolašinac",    pos:"DEF", captain:false },
      { num:4,  name:"Giorgio Scalvini",  pos:"DEF", captain:false },
      { num:15, name:"José Luis Palomino",pos:"DEF", captain:false },
      { num:10, name:"Teun Koopmeiners", pos:"MID", captain:false },
      { num:7,  name:"Ademola Lookman",   pos:"FWD", captain:false },
      { num:88, name:"Mario Pašalić",     pos:"MID", captain:false },
      { num:11, name:"Gianluca Scamacca", pos:"FWD", captain:false },
      { num:9,  name:"El Bilal Touré",    pos:"FWD", captain:false },
    ]
  },
};

// Fallback lineup generator
function getLineup(teamName) {
  if (LINEUPS[teamName]) return LINEUPS[teamName];
  return {
    formation: "4-3-3",
    players: [
      { num:1,  name:"Goalkeeper",       pos:"GK",  captain:false },
      { num:2,  name:"Right Back",       pos:"DEF", captain:false },
      { num:5,  name:"Centre Back",      pos:"DEF", captain:true  },
      { num:6,  name:"Centre Back",      pos:"DEF", captain:false },
      { num:3,  name:"Left Back",        pos:"DEF", captain:false },
      { num:8,  name:"Central Mid",      pos:"MID", captain:false },
      { num:4,  name:"Defensive Mid",    pos:"MID", captain:false },
      { num:10, name:"Attacking Mid",    pos:"MID", captain:false },
      { num:7,  name:"Right Winger",     pos:"FWD", captain:false },
      { num:11, name:"Left Winger",      pos:"FWD", captain:false },
      { num:9,  name:"Striker",          pos:"FWD", captain:false },
    ]
  };
}

// ─── LAST 5 FORM ──────────────────────────────────────────────
const TEAM_FORM = {
  "Real Madrid":       [
    { result:"W", score:"3-1", opponent:"Stuttgart",   comp:"UCL" },
    { result:"W", score:"2-0", opponent:"Villarreal",  comp:"La Liga" },
    { result:"L", score:"1-3", opponent:"AC Milan",    comp:"UCL" },
    { result:"W", score:"3-0", opponent:"Osasuna",     comp:"La Liga" },
    { result:"W", score:"5-1", opponent:"Salzburg",    comp:"UCL" },
  ],
  "Manchester City": [
    { result:"D", score:"0-0", opponent:"Inter Milan", comp:"UCL" },
    { result:"W", score:"3-1", opponent:"Arsenal",     comp:"Premier League" },
    { result:"L", score:"1-4", opponent:"Sporting CP", comp:"UCL" },
    { result:"W", score:"4-0", opponent:"Bournemouth", comp:"Premier League" },
    { result:"L", score:"2-4", opponent:"PSG",         comp:"UCL" },
  ],
  "Bayern Munich": [
    { result:"W", score:"9-2", opponent:"Dinamo Zagreb",comp:"UCL" },
    { result:"W", score:"4-0", opponent:"Stuttgart",   comp:"Bundesliga" },
    { result:"W", score:"1-0", opponent:"Aston Villa", comp:"UCL" },
    { result:"D", score:"1-1", opponent:"Bayer Leverkusen",comp:"Bundesliga" },
    { result:"W", score:"5-0", opponent:"Shakhtar",    comp:"UCL" },
  ],
  "Barcelona": [
    { result:"D", score:"1-1", opponent:"Monaco",      comp:"UCL" },
    { result:"W", score:"4-1", opponent:"Real Betis",  comp:"La Liga" },
    { result:"W", score:"5-0", opponent:"Young Boys",  comp:"UCL" },
    { result:"W", score:"3-0", opponent:"Osasuna",     comp:"La Liga" },
    { result:"W", score:"3-2", opponent:"Borussia Dortmund",comp:"UCL" },
  ],
  "Liverpool": [
    { result:"W", score:"3-1", opponent:"AC Milan",    comp:"UCL" },
    { result:"W", score:"2-0", opponent:"Chelsea",     comp:"Premier League" },
    { result:"W", score:"2-0", opponent:"RB Leipzig",  comp:"UCL" },
    { result:"W", score:"3-1", opponent:"Tottenham",   comp:"Premier League" },
    { result:"W", score:"2-0", opponent:"Real Madrid", comp:"UCL" },
  ],
  "PSG": [
    { result:"W", score:"1-0", opponent:"Girona",      comp:"UCL" },
    { result:"D", score:"1-1", opponent:"Marseille",   comp:"Ligue 1" },
    { result:"L", score:"2-3", opponent:"Atlético Madrid",comp:"UCL" },
    { result:"W", score:"3-0", opponent:"Lens",        comp:"Ligue 1" },
    { result:"W", score:"4-2", opponent:"Man City",    comp:"UCL" },
  ],
  "Inter Milan": [
    { result:"D", score:"0-0", opponent:"Man City",    comp:"UCL" },
    { result:"W", score:"2-0", opponent:"Empoli",      comp:"Serie A" },
    { result:"W", score:"4-0", opponent:"Red Star",    comp:"UCL" },
    { result:"W", score:"3-1", opponent:"Lazio",       comp:"Serie A" },
    { result:"W", score:"2-1", opponent:"Feyenoord",   comp:"UCL" },
  ],
  "AC Milan": [
    { result:"L", score:"1-3", opponent:"Liverpool",   comp:"UCL" },
    { result:"W", score:"2-1", opponent:"Atalanta",    comp:"Serie A" },
    { result:"W", score:"3-1", opponent:"Real Madrid", comp:"UCL" },
    { result:"D", score:"2-2", opponent:"Napoli",      comp:"Serie A" },
    { result:"W", score:"2-1", opponent:"Red Star",    comp:"UCL" },
  ],
  "Borussia Dortmund": [
    { result:"W", score:"3-0", opponent:"Club Brugge", comp:"UCL" },
    { result:"W", score:"2-1", opponent:"RB Leipzig",  comp:"Bundesliga" },
    { result:"W", score:"7-1", opponent:"Celtic",      comp:"UCL" },
    { result:"D", score:"0-0", opponent:"Bayern Munich",comp:"Bundesliga" },
    { result:"L", score:"2-3", opponent:"Barcelona",   comp:"UCL" },
  ],
  "Chelsea": [
    { result:"W", score:"4-2", opponent:"Juventus",    comp:"UCL" },
    { result:"W", score:"2-0", opponent:"Tottenham",   comp:"Premier League" },
    { result:"L", score:"1-2", opponent:"Arsenal",     comp:"Premier League" },
    { result:"W", score:"3-0", opponent:"Wolves",      comp:"Premier League" },
    { result:"W", score:"2-0", opponent:"Servette",    comp:"UCL" },
  ],
  "Atlético Madrid": [
    { result:"W", score:"2-1", opponent:"RB Leipzig",  comp:"UCL" },
    { result:"W", score:"3-0", opponent:"Valencia",    comp:"La Liga" },
    { result:"W", score:"4-0", opponent:"Benfica",     comp:"UCL" },
    { result:"L", score:"2-3", opponent:"Girona",      comp:"La Liga" },
    { result:"W", score:"3-2", opponent:"PSG",         comp:"UCL" },
  ],
  "Arsenal": [
    { result:"D", score:"0-0", opponent:"Atalanta",    comp:"UCL" },
    { result:"W", score:"3-1", opponent:"Leicester",   comp:"Premier League" },
    { result:"W", score:"1-0", opponent:"Shakhtar",    comp:"UCL" },
    { result:"W", score:"4-0", opponent:"Everton",     comp:"Premier League" },
    { result:"W", score:"5-1", opponent:"Sporting CP", comp:"UCL" },
  ],
  "Atalanta": [
    { result:"D", score:"0-0", opponent:"Arsenal",     comp:"UCL" },
    { result:"W", score:"3-0", opponent:"Parma",       comp:"Serie A" },
    { result:"W", score:"2-1", opponent:"Celtic",      comp:"UCL" },
    { result:"W", score:"2-0", opponent:"Verona",      comp:"Serie A" },
    { result:"W", score:"5-0", opponent:"Sturm Graz",  comp:"UCL" },
  ],
};

function getForm(teamName) {
  return TEAM_FORM[teamName] || [
    { result:"W", score:"2-0", opponent:"Opponent",   comp:"League" },
    { result:"D", score:"1-1", opponent:"Opponent",   comp:"UCL" },
    { result:"W", score:"3-1", opponent:"Opponent",   comp:"League" },
    { result:"L", score:"0-2", opponent:"Opponent",   comp:"UCL" },
    { result:"W", score:"2-1", opponent:"Opponent",   comp:"League" },
  ];
}

// ─── STANDINGS DATA ────────────────────────────────────────────
const STANDINGS = [
  { pos:1,  team:"Liverpool",          p:8, w:7, d:1, l:0, gf:23, ga:5,  pts:22, form:["W","W","W","W","W"] },
  { pos:2,  team:"Barcelona",          p:8, w:6, d:2, l:0, gf:27, ga:10, pts:20, form:["W","D","W","W","W"] },
  { pos:3,  team:"Arsenal",            p:8, w:6, d:1, l:1, gf:16, ga:5,  pts:19, form:["W","W","W","D","W"] },
  { pos:4,  team:"Inter Milan",        p:8, w:6, d:1, l:1, gf:19, ga:6,  pts:19, form:["W","W","W","W","D"] },
  { pos:5,  team:"Atlético Madrid",    p:8, w:6, d:0, l:2, gf:18, ga:10, pts:18, form:["W","W","L","W","W"] },
  { pos:6,  team:"Borussia Dortmund",  p:8, w:5, d:2, l:1, gf:21, ga:9,  pts:17, form:["W","W","D","L","W"] },
  { pos:7,  team:"Atalanta",           p:8, w:5, d:2, l:1, gf:20, ga:7,  pts:17, form:["W","D","W","W","W"] },
  { pos:8,  team:"Bayer Leverkusen",   p:8, w:5, d:1, l:2, gf:12, ga:8,  pts:16, form:["W","L","W","W","D"] },
  { pos:9,  team:"Bayern Munich",      p:8, w:5, d:0, l:3, gf:27, ga:12, pts:15, form:["W","W","W","L","W"] },
  { pos:10, team:"Real Madrid",        p:8, w:4, d:1, l:3, gf:21, ga:17, pts:13, form:["W","L","W","W","D"] },
  { pos:11, team:"PSG",                p:8, w:4, d:1, l:3, gf:16, ga:11, pts:13, form:["W","W","L","D","W"] },
  { pos:12, team:"Juventus",           p:8, w:3, d:3, l:2, gf:9,  ga:8,  pts:12, form:["D","W","D","L","W"] },
  { pos:13, team:"Feyenoord",          p:8, w:3, d:3, l:2, gf:12, ga:12, pts:12, form:["W","D","L","D","W"] },
  { pos:14, team:"PSV",                p:8, w:3, d:2, l:3, gf:11, ga:13, pts:11, form:["W","L","D","W","L"] },
  { pos:15, team:"Manchester City",    p:8, w:3, d:1, l:4, gf:13, ga:18, pts:10, form:["D","L","W","L","W"] },
  { pos:16, team:"Monaco",             p:8, w:3, d:1, l:4, gf:11, ga:14, pts:10, form:["L","W","D","L","W"] },
  { pos:17, team:"Club Brugge",        p:8, w:3, d:1, l:4, gf:11, ga:18, pts:10, form:["L","L","W","W","L"] },
  { pos:18, team:"Benfica",            p:8, w:3, d:1, l:4, gf:9,  ga:12, pts:10, form:["L","W","D","L","W"] },
  { pos:19, team:"Sporting CP",        p:8, w:3, d:0, l:5, gf:12, ga:17, pts:9,  form:["W","L","L","W","L"] },
  { pos:20, team:"AC Milan",           p:8, w:3, d:0, l:5, gf:9,  ga:13, pts:9,  form:["L","W","L","D","W"] },
  { pos:21, team:"Chelsea",            p:8, w:2, d:2, l:4, gf:12, ga:16, pts:8,  form:["W","L","W","D","L"] },
  { pos:22, team:"Aston Villa",        p:8, w:2, d:1, l:5, gf:9,  ga:17, pts:7,  form:["W","L","L","L","W"] },
  { pos:23, team:"Girona",             p:8, w:2, d:1, l:5, gf:6,  ga:13, pts:7,  form:["L","L","W","D","L"] },
  { pos:24, team:"Red Star Belgrade",  p:8, w:2, d:0, l:6, gf:9,  ga:22, pts:6,  form:["L","L","L","W","L"] },
  { pos:25, team:"Celtic",             p:8, w:1, d:2, l:5, gf:8,  ga:21, pts:5,  form:["L","L","D","W","L"] },
  { pos:26, team:"Shakhtar",           p:8, w:1, d:2, l:5, gf:5,  ga:15, pts:5,  form:["L","D","L","L","D"] },
  { pos:27, team:"Lazio",              p:8, w:1, d:1, l:6, gf:8,  ga:20, pts:4,  form:["L","L","L","W","L"] },
  { pos:28, team:"RB Leipzig",         p:8, w:1, d:1, l:6, gf:6,  ga:18, pts:4,  form:["L","L","L","D","L"] },
  { pos:29, team:"Sturm Graz",         p:8, w:1, d:1, l:6, gf:4,  ga:18, pts:4,  form:["L","L","L","D","L"] },
  { pos:30, team:"Young Boys",         p:8, w:0, d:2, l:6, gf:4,  ga:29, pts:2,  form:["L","D","L","D","L"] },
];

// ─── STATE ────────────────────────────────────────────────────
let currentMatchday = 6;
let currentView = "scores";

// ─── HELPERS ─────────────────────────────────────────────────
function badge(team, size = "sm") {
  const cls = size === "lg" ? "modal-team-badge" : size === "xs" ? "team-badge-xs" : "team-badge-sm";
  const bg  = teamColor(team);
  const initials = teamInitials(team);
  return `<div class="${cls}" style="background:${bg}">${initials}</div>`;
}

function formDot(r) {
  return `<span class="form-dot ${r}">${r}</span>`;
}

function statusClass(status) {
  if (status === "FT")   return "status-ft";
  if (status === "Live") return "status-live";
  return "status-upcoming";
}

// ─── RENDER MATCHDAY TABS ─────────────────────────────────────
function renderMatchdayTabs() {
  const container = document.getElementById("matchday-tabs");
  container.innerHTML = MATCHDAYS.map(md => `
    <button class="md-tab ${md.id === currentMatchday ? "active" : ""}" data-md="${md.id}">
      ${md.label}
    </button>
  `).join("");
  container.querySelectorAll(".md-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      currentMatchday = parseInt(btn.dataset.md);
      renderMatchdayTabs();
      renderMatches();
    });
  });
}

// ─── RENDER MATCHES ───────────────────────────────────────────
function renderMatches() {
  const matches = MATCHES.filter(m => m.md === currentMatchday);
  const grid = document.getElementById("matches-grid");
  grid.innerHTML = matches.map(m => `
    <div class="match-card" data-id="${m.id}">
      <div class="match-meta">
        <span class="match-group">MD ${m.md}</span>
        <span class="match-status ${statusClass(m.status)}">${m.status}</span>
      </div>
      <div class="match-teams">
        <div class="team-side">
          ${badge(m.home)}
          <span class="team-name">${m.home}</span>
        </div>
        <div class="score-box">
          <span class="score-num">${m.hg !== null ? m.hg : "-"}</span>
          <span class="score-sep">:</span>
          <span class="score-num">${m.ag !== null ? m.ag : "-"}</span>
        </div>
        <div class="team-side">
          ${badge(m.away)}
          <span class="team-name">${m.away}</span>
        </div>
      </div>
      <div class="match-footer">
        <span class="match-stadium">${m.stadium}</span>
        <span class="view-detail">View details →</span>
      </div>
    </div>
  `).join("");

  grid.querySelectorAll(".match-card").forEach(card => {
    card.addEventListener("click", () => {
      const id = parseInt(card.dataset.id);
      openModal(id);
    });
  });
}

// ─── RENDER STANDINGS ─────────────────────────────────────────
function renderStandings() {
  const tbody = document.getElementById("standings-body");
  tbody.innerHTML = STANDINGS.map(row => {
    const gd = row.gf - row.ga;
    const gdClass = gd > 0 ? "pos" : gd < 0 ? "neg" : "";
    let rowClass = "";
    if (row.pos <= 8)  rowClass = "row-knockout";
    else if (row.pos <= 24) rowClass = "row-playoff";
    else rowClass = "row-eliminated";

    const formDots = row.form.map(r => formDot(r)).join("");

    return `
      <tr class="${rowClass}">
        <td class="rank-cell">${row.pos}</td>
        <td class="team-col">
          <div class="team-cell">
            ${badge(row.team)}
            <span class="team-cell-name">${row.team}</span>
          </div>
        </td>
        <td>${row.p}</td>
        <td>${row.w}</td>
        <td>${row.d}</td>
        <td>${row.l}</td>
        <td>${row.gf}</td>
        <td>${row.ga}</td>
        <td class="gd-cell ${gdClass}">${gd > 0 ? "+" : ""}${gd}</td>
        <td class="pts-cell">${row.pts}</td>
        <td class="form-col"><div class="form-dots">${formDots}</div></td>
      </tr>
    `;
  }).join("");
}

// ─── MODAL ────────────────────────────────────────────────────
function openModal(matchId) {
  const m = MATCHES.find(x => x.id === matchId);
  if (!m) return;

  // Score header
  const homeLeague = TEAM_LEAGUE[m.home] || "League";
  const awayLeague = TEAM_LEAGUE[m.away] || "League";
  document.getElementById("modal-score-header").innerHTML = `
    <div class="modal-score-row">
      <div class="modal-team">
        <div class="modal-team-badge" style="background:${teamColor(m.home)}">${teamInitials(m.home)}</div>
        <div class="modal-team-name">${m.home}</div>
        <div class="modal-team-league">${homeLeague}</div>
      </div>
      <div class="modal-score-center">
        <div class="modal-score-nums">
          <span>${m.hg !== null ? m.hg : "-"}</span>
          <span class="modal-score-sep">:</span>
          <span>${m.ag !== null ? m.ag : "-"}</span>
        </div>
        <div class="modal-score-status">${m.status}</div>
      </div>
      <div class="modal-team">
        <div class="modal-team-badge" style="background:${teamColor(m.away)}">${teamInitials(m.away)}</div>
        <div class="modal-team-name">${m.away}</div>
        <div class="modal-team-league">${awayLeague}</div>
      </div>
    </div>
    <div class="modal-score-date">${m.date}</div>
    <div class="modal-score-venue">🏟 ${m.stadium}</div>
  `;

  // Lineups
  const homeLineup = getLineup(m.home);
  const awayLineup = getLineup(m.away);

  function renderPlayers(lineup) {
    return lineup.players.map(p => `
      <li class="lineup-player">
        <span class="player-num">${p.num}</span>
        <span class="player-pos-badge pos-${p.pos}">${p.pos}</span>
        <span class="player-name">${p.name}</span>
        ${p.captain ? `<span class="player-captain">C</span>` : ""}
      </li>
    `).join("");
  }

  document.getElementById("lineups-container").innerHTML = `
    <div class="lineup-team">
      <h3>
        <div class="team-badge-xs" style="background:${teamColor(m.home)}">${teamInitials(m.home)}</div>
        ${m.home}
      </h3>
      <div class="formation-label">Formation: ${homeLineup.formation}</div>
      <ul class="lineup-list">${renderPlayers(homeLineup)}</ul>
    </div>
    <div class="lineup-team">
      <h3>
        <div class="team-badge-xs" style="background:${teamColor(m.away)}">${teamInitials(m.away)}</div>
        ${m.away}
      </h3>
      <div class="formation-label">Formation: ${awayLineup.formation}</div>
      <ul class="lineup-list">${renderPlayers(awayLineup)}</ul>
    </div>
  `;

  // Form
  const homeForm = getForm(m.home);
  const awayForm = getForm(m.away);

  function renderFormList(form, teamName) {
    return form.map(g => `
      <div class="form-game">
        <div class="form-result-pill result-${g.result}">${g.result}</div>
        <div class="form-game-info">
          <div class="form-game-teams">${teamName} ${g.score} ${g.opponent}</div>
          <div class="form-game-comp">${g.comp}</div>
        </div>
        <div class="form-game-score">${g.score}</div>
      </div>
    `).join("");
  }

  document.getElementById("form-container").innerHTML = `
    <div class="form-team">
      <h3>${m.home} — Last 5</h3>
      ${renderFormList(homeForm, m.home)}
    </div>
    <div class="form-team">
      <h3>${m.away} — Last 5</h3>
      ${renderFormList(awayForm, m.away)}
    </div>
  `;

  // Reset to lineups tab
  switchModalTab("lineups");

  // Open overlay
  document.getElementById("modal-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

function switchModalTab(tab) {
  document.querySelectorAll(".modal-tab").forEach(t => {
    t.classList.toggle("active", t.dataset.tab === tab);
  });
  document.querySelectorAll(".modal-tab-content").forEach(c => {
    c.classList.toggle("active", c.id === `tab-${tab}`);
  });
}

// ─── NAVIGATION ───────────────────────────────────────────────
function switchView(view) {
  currentView = view;
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));

  document.getElementById(`view-${view}`).classList.add("active");
  document.querySelector(`[data-view="${view}"]`).classList.add("active");
}

// ─── INIT ─────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderMatchdayTabs();
  renderMatches();
  renderStandings();

  // Nav buttons
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  // Modal tabs
  document.querySelectorAll(".modal-tab").forEach(tab => {
    tab.addEventListener("click", () => switchModalTab(tab.dataset.tab));
  });

  // Close modal
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-overlay").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
});
