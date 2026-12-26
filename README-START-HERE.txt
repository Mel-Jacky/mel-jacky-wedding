JACKY & MEL — ASH BLUE WEDDING WEBSITE
=====================================

WHAT YOU HAVE
-------------
- index.html: the website page
- styles.css: colors, layout, typography and mobile design
- config.js: the main edit-anytime file for names, date, locations, story, gallery, video, music and entourage
- script.js: countdown, navigation, media and RSVP form behavior
- backend/Code.gs: Google Apps Script code for invitation-code validation and RSVP storage
- assets/: place your own photographs and MP3 file here

GUEST EXPERIENCE
----------------
Once published, guests open one web link in their regular browser. No app or software installation is required. The site is designed to adapt to mobile phones, tablets and computers.

IMPORTANT BEFORE SHARING
------------------------
This is a starter build. Replace all sample venue and entourage details, add your own photos, and connect/test the RSVP backend before sending the public link. The RSVP form does NOT collect responses until the Apps Script endpoint is connected in config.js.

EDITING THE WEBSITE
-------------------
1. Open config.js in a plain text/code editor.
2. Change the text between quotation marks.
3. Save the file and upload the updated files to your GitHub repository.
4. GitHub Pages republishes the site automatically after the update.

Examples:
- Date and countdown: WEDDING.date and WEDDING.displayDate
- Story: WEDDING.story.text
- Church/reception: WEDDING.ceremony and WEDDING.reception
- Photos: WEDDING.gallery
- Video: WEDDING.youtubeUrl
- Music: WEDDING.musicFile
- Entourage: WEDDING.entourage
- RSVP backend: WEDDING.rsvpEndpoint

ADDING PHOTOS
-------------
Copy image files into assets/. Use simple filenames, for example:
hero-couple.jpg
couple-story.jpg
gallery-01.jpg
gallery-02.jpg

The large first-screen photo is assets/hero-couple.jpg.
The story photo is assets/couple-story.jpg.
For the gallery, edit config.js, for example:
gallery: ["assets/gallery-01.jpg", "assets/gallery-02.jpg"],

Use photos you own or have permission to publish. Optimize large photos before uploading so the website loads quickly on mobile data.

ADDING MUSIC
------------
Place an MP3 you have permission to use in assets/, then set:
musicFile: "assets/our-song.mp3"
Guests must tap Play Music; browsers generally block automatic audio playback.

ADDING A VIDEO
-------------
Upload your video to YouTube (unlisted is an option), then paste its share URL into:
youtubeUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID"

FREE PUBLISHING WITH GITHUB PAGES
---------------------------------
A computer is recommended for setup.

A. Create a GitHub account at https://github.com/ if you do not already have one.
B. Create a new repository. Example name: jacky-mel-wedding
C. Choose Public repository (GitHub Pages free hosting is available for public repositories).
D. Upload the contents of this project folder (not just the ZIP) to the repository's main/root folder. Keep index.html at the root.
E. In the repository, open Settings > Pages.
F. Under Build and deployment, choose Deploy from a branch.
G. Select branch main and folder /(root), then Save.
H. Wait a few minutes. GitHub will show your website URL in Settings > Pages. It will look like:
   https://YOUR-GITHUB-USERNAME.github.io/jacky-mel-wedding/
I. Open the link on your phone to test it.

When you change files later, upload the revised files to the same repository. The site will update after GitHub Pages finishes publishing.

CONNECTING RSVP TO GOOGLE SHEETS
--------------------------------
1. Create a Google Sheet named Jacky & Mel Wedding RSVP.
2. Rename the first tab to Invites. Put these exact headers in row 1:
   code | guestName | maxGuests | active
3. Add one row per invitation. Example:
   JM001 | Maria Santos | 2 | TRUE
   JM002 | Pedro Cruz | 1 | TRUE
   maxGuests includes the named invitee. Example: 2 means the invitee plus one companion.
4. Add a second tab named RSVPs. Put these exact headers in row 1:
   submittedAt | code | guestName | attending | guestCount | companions | phone
5. In the Google Sheet URL, copy the long ID between /d/ and /edit.
6. Open Extensions > Apps Script.
7. Replace the editor contents with backend/Code.gs. Replace PASTE_YOUR_GOOGLE_SHEET_ID_HERE with your Sheet ID. Save.
8. Click Deploy > New deployment. Select Web app.
9. Set Execute as: Me. Set Who has access: Anyone (if this option is available for your account). Deploy and authorize the script.
10. Copy the Web app URL ending in /exec.
11. Paste that URL into config.js as the value of rsvpEndpoint.
12. Upload the changed config.js to GitHub.
13. Test using a test invitation code. Check that it appears in the RSVPs tab. Test invalid codes and the maximum guest count too.

SECURITY / PRIVACY NOTES
------------------------
- Treat invitation codes as private. Do not post the guest list or codes publicly.
- The RSVP service validates codes and guest limits on the server before saving.
- This starter uses one response per invitation code; a later submission for that code replaces the earlier response.
- Do not put sensitive personal information in the public website.
- Apps Script and Google Sheets have quotas and Google may change deployment/access options. Test before sharing widely.
- This starter is suitable for a small wedding RSVP workflow, not a high-security ticketing system.
- Public GitHub repositories make website source files visible. Do not store guest names, phone numbers, invitation codes, or private data in the website files or repository. The guest list belongs only in the private Google Sheet.

BEFORE LAUNCH CHECKLIST
-----------------------
[ ] Confirm wedding date and ceremony time.
[ ] Add church name, reception venue, addresses and Google Maps links.
[ ] Replace story text if desired.
[ ] Add couple photos and gallery images.
[ ] Add entourage names.
[ ] Add YouTube video link if using one.
[ ] Add MP3 file if using music.
[ ] Create private RSVP Google Sheet and invitation codes.
[ ] Deploy Apps Script and connect its /exec URL.
[ ] Test RSVP on a computer and phone.
[ ] Check spelling, links, photos and guest limits.
[ ] Only then send the website link to invited guests.

NOTE
----
This project is intentionally built with ordinary web files. Guests need only a browser and internet access. You, as the website owner, can edit the files from your computer; no paid website builder is required.
