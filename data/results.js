// Weekly results. Add a new entry at the bottom each week; the page sorts newest first.
// type: "match" | "bye" | "cancelled"
// note: text shown with an asterisk after the score (e.g. an abandoned game).
// playoff: text shown under the row in Season Results for playoff games.
// forfeit: true marks a win awarded when the opponent forfeits.
// For matches, "warriors" is Warriors FC's score and "opponent" is the other team's score.
window.WFC_RESULTS = [
  { date: "2026-09-13", type: "match", label: "Season Opener", opponent: "Lions FC", warriors: 4, opponentScore: 2, venue: "Troy Park #2",
    scorers: ["Tyler D’Anna", "Jordan Armstead", "Emmanuel Audu (P)", "Adeayo Gbadehan"] },
  { date: "2026-09-20", type: "match", opponent: "Silver Spring United FC", warriors: 2, opponentScore: 2,
    scorers: ["Hugo Palomo Saldivar", "Osman Tholley-Braxton"] },
  { date: "2026-09-27", type: "bye" },
  { date: "2026-10-04", type: "match", opponent: "CF Pheonix", warriors: 3, opponentScore: 0,
    scorers: ["Lawan Usman", "Hugo Palomo Saldivar", "Tyler D’Anna"] },
  { date: "2026-10-11", type: "cancelled" },
  { date: "2026-10-18", type: "match", opponent: "Real Pelayo", warriors: 0, opponentScore: 1 },
  { date: "2026-10-25", type: "match", opponent: "Cheverly FC", warriors: 5, opponentScore: 3,
    scorers: ["Peter Gansallo ×2", "Bryson Baker", "Adeayo Gbadehan", "Jinmi Ismail"] },
  { date: "2026-11-01", type: "match", label: "Forfeit Win", forfeit: true, opponent: "Ittihad FC", warriors: 3, opponentScore: 0 },
  { date: "2026-11-08", type: "match", opponent: "Terebinth FC", warriors: 9, opponentScore: 1,
    scorers: ["Adeayo Gbadehan ×3", "Jonathan Makmot ×2", "Precious Ozoh ×2", "Daviddi Mohoney", "Micheal Ilodigwe"] },
  { date: "2026-11-15", type: "match", opponent: "Motions FC", warriors: 3, opponentScore: 1,
    scorers: ["Lawan Usman", "Adeayo Gbadehan", "Markel Deflorimonte"] },
  { date: "2026-11-22", type: "match", opponent: "Mavericks FC", warriors: 4, opponentScore: 3, venue: "Latrobe Park",
    scorers: ["Precious Ozoh", "Peter Gansallo", "Own goal", "Bryson Baker"] },
  { date: "2026-11-29", type: "match", opponent: "Baltimore Valors", warriors: 2, opponentScore: 1, venue: "Latrobe Park",
    scorers: ["Peter Gansallo", "Lawan Usman"] },
  { date: "2026-12-06", type: "match", opponent: "Bridge Sports", warriors: 1, opponentScore: 7, venue: "Troy Park #2",
    scorers: ["Lawan Usman"] },
  { date: "2026-12-13", type: "match", opponent: "Jessup FC", warriors: 5, opponentScore: 0,
    scorers: ["Adeayo Gbadehan ×2", "Peter Gansallo ×2", "Bryson Baker"] },
  { date: "2026-12-16", type: "match", label: "Playoff Quarterfinal", playoff: "Playoff Quarterfinal • #2 seed vs #7 seed", opponent: "Jessup FC", warriors: 6, opponentScore: 0, venue: "Troy Park",
    scorers: ["Bryson Baker ×2", "Peter Gansallo", "Lawan Usman", "Seun Oyeneyin", "Hugo Palomo Saldivar"] }
];
