/*
 * FORGE — site data
 * ------------------------------------------------------------------
 * Edit training sessions, prices and contact details here. The
 * timetable page, the home page "next session" board, the live
 * "training now" status and the contact form all read this file.
 */
window.FORGE = window.FORGE || {};

FORGE.config = {
  // Paste a form endpoint (Formspree, Basin, Getform…) to receive
  // enquiries. Leave empty and the contact form opens the visitor's
  // email app with the message filled in instead.
  formEndpoint: "",
  email: "hello@forgeboxing.example",
  phone: "+94774220045",
  phoneDisplay: "+94 77 422 0045",
  currency: "LKR",
};

// Training sessions, keyed by JS weekday: 0 = Sunday … 6 = Saturday.
// Each entry is [start, end, type] in 24-hour time.
// type: "boxing" (default), "fitness" or "kids".
FORGE.hours = {
  0: [["06:00", "07:30", "fitness"], ["15:30", "17:30"], ["17:30", "19:30", "kids"]],
  1: [["10:00", "12:00"], ["19:00", "21:00"]],
  2: [["10:00", "12:00"]],
  3: [["10:00", "12:00"], ["19:00", "21:00"]],
  4: [["10:00", "12:00"]],
  5: [["10:00", "12:00"], ["19:00", "21:00"]],
  6: [["10:30", "12:00", "fitness"], ["14:30", "16:00", "kids"], ["16:00", "18:00"]],
};
