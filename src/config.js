/**
 * Birthday Website Configuration
 * Zia's Special Day ♡
 */

export const SITE_CONFIG = {
  // Birthday date password (13th December 2006)
  passwords: [
    "13122006",     // DDMMYYYY
    "13-12-2006",
    "13/12/2006",
    "1312",         // DDMM
    "12132006",     // MMDDYYYY fallback
    "birthday",     // Quick shortcut
  ],

  // Default displayed placeholder / hint
  defaultDisplayPassword: "13122006",
  defaultHint: "Hint: Her birthday date (DDMMYYYY - 13/12/2006) 🎂",
  
  // Girlfriend's name
  name: "Zia",

  // Cute messages
  welcomeTitle: "Enter Password ♡",
  welcomeSubtitle: "This is a special place... Only for you ♡",
  errorMessages: [
    "Oopsie! That's not the secret date... try again! ♡",
    "Hmm, almost! Remember: your special birthday date 🎂",
    "Not quite! Think of the day you brought joy to this world ✨",
  ],
  successMessage: "Happy Birthday Zia! You unlocked our special place 🎉💖",
}
