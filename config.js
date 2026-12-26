/*
  EDIT THIS FILE TO PERSONALIZE YOUR WEBSITE.
  You can change the wording, dates, locations, photos, video, music and entourage here.
  Keep quotation marks and commas in place.
*/
const WEDDING = {
  couple: { firstNameOne: "Mel", firstNameTwo: "Jacky" },
  date: "2027-05-18T16:00:00+08:00", // Change time if needed; Philippines time (+08:00)
  displayDate: "MAY 18, 2027",

  story: {
    text: "Every love story is beautiful, but ours is our favorite. Through ordinary days, unexpected moments, laughter, and lessons, we found in each other a partner and a home. Now, with grateful hearts, we are beginning our next chapter.",
    image: "assets/couple-story.jpg"
  },

  ceremony: {
    name: "Church name to be announced",
    address: "Church address will be added here",
    time: "Ceremony time to be announced",
    mapUrl: ""
  },
  reception: {
    name: "Reception venue to be announced",
    address: "Reception address will be added here",
    time: "Reception time to be announced",
    mapUrl: ""
  },

  dressCode: {
    title: "Formal / Semi-formal",
    text: "Please wear your preferred formal attire. Wedding motif: Ash Blue."
  },

  gifts: {
    message: "Your presence and prayers are more than enough. Should you wish to give, a monetary gift will be gratefully appreciated.",
    details: "Gift details or preferred options can be added here."
  },

  // Add your own images to the assets folder, then list their paths below.
  // Example: "assets/photo-1.jpg"
  gallery: [],

  // Paste a YouTube video URL. Leave blank to show a placeholder.
  youtubeUrl: "",

  // Add an MP3 file to assets (example: assets/our-song.mp3), then enter its path.
  musicFile: "",

  // RSVP endpoint: paste your deployed Google Apps Script Web App URL here.
  // Until this is set up, the RSVP form will show a setup message and will not collect responses.
  rsvpEndpoint: "",

  // Entourage details: replace sample entries with the confirmed names and roles.
  entourage: [
    { title: "PRINCIPAL SPONSORS", names: ["Names to be added"] },
    { title: "MAID OF HONOR & BEST MAN", names: ["Maid of Honor name", "Best Man name"] },
    { title: "BRIDESMAIDS & GROOMSMEN", names: ["Add your pairs here"] },
    { title: "FLOWER GIRLS & RING BEARER", names: ["Names to be added"] },
    { title: "OTHER BEARERS", names: ["Names to be added"] }
  ]
};
