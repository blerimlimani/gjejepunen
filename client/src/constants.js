// All 38 municipalities of Kosova, sorted alphabetically
export const CITIES = [
  "Deçan", "Dragash", "Drenas", "Ferizaj", "Fushë Kosovë",
  "Gjakovë", "Gjilan", "Graçanicë", "Hani i Elezit", "Istog",
  "Junik", "Kaçanik", "Kamenicë", "Klinë", "Kllokot",
  "Leposaviq", "Lipjan", "Malishevë", "Mamushë", "Mitrovicë e Jugut",
  "Mitrovicë e Veriut", "Novobërdë", "Obiliq", "Partesh", "Pejë",
  "Podujevë", "Prishtinë", "Prizren", "Rahovec", "Ranillug",
  "Skënderaj", "Shtime", "Shtërpcë", "Suharekë", "Viti",
  "Vushtrri", "Zubin Potok", "Zveçan",
];

export const CATEGORIES = [
  "Developer", "Network", "Helpdesk", "Telecom",
  "Cybersecurity", "QA", "DevOps", "Data",
];

export const JOB_TYPES = ["Full-time", "Part-time", "Remote", "Internship"];

export const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric",
  });