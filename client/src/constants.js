export const CITIES = [
  "Prishtinë", "Prizren", "Pejë", "Gjakovë", "Ferizaj",
  "Gjilan", "Mitrovicë", "Fushë Kosovë", "Podujevë", "Vushtrri",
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
