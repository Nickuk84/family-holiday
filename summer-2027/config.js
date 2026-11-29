/* ===== Edit this file to change the poll dates or switch on shared answers ===== */
window.HOLIDAY_CONFIG = {

  /* Paste your Google Apps Script "Web app" URL here (see README.md, "Switch on shared answers").
     While it's empty, answers are only saved on each person's own device and they get a
     "Send on WhatsApp" button instead. */
  endpoint: "",

  /* The weeks people can say Yes / Maybe / No to. Add, remove or rename freely;
     keep each id short and unique, and don't change an id once people have answered. */
  dates: [
    { id: "ht",  short: "Half term", label: "May half term",          range: "Sat 29 May – Sat 5 Jun 2027", note: "England half term (31 May bank holiday). Check your school" },
    { id: "j24", short: "24 Jul",    label: "Start of summer hols",   range: "Sat 24 – Sat 31 Jul 2027",    note: "Most English schools break up 21–23 July" },
    { id: "j31", short: "31 Jul",    label: "End of July",            range: "Sat 31 Jul – Sat 7 Aug 2027" }
  ]
};
