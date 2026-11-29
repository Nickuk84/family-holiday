# Family holiday plans

- **Big Family Holiday 2027** (Center Parcs / Eurocamp shortlist, dates poll and vote): https://nickuk84.github.io/family-holiday/summer-2027/
- Virginia & D.C. 2027: https://nickuk84.github.io/family-holiday/

Photos from Wikimedia Commons, credited on each photo in the pages.

## Big Family Holiday 2027: switch on shared answers

The dates poll and the vote on `summer-2027/` save answers to a Google Sheet you own. Until it's
connected, each answer stays on the person's own device and they get a "Send on WhatsApp" button.

1. Create a new Google Sheet (e.g. "Family holiday answers").
2. In the sheet: **Extensions → Apps Script**. Delete what's there and paste in everything from
   [`summer-2027/apps-script.gs`](summer-2027/apps-script.gs). Save.
3. **Deploy → New deployment → ⚙ Select type: Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy**, allow the permissions, and copy the **Web app URL** (ends in `/exec`).
4. Open [`summer-2027/config.js`](summer-2027/config.js) and paste the URL between the quotes:
   `endpoint: "https://script.google.com/macros/s/…/exec",` then commit.

Answers appear in the sheet's **Responses** tab. If someone answers twice with the same name, the
page counts only their latest answer. To remove an answer, delete its row.

To change the date options, edit the `dates` list in `summer-2027/config.js`.
