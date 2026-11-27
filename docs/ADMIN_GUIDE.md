# Save Aravalli — Non-Technical Admin Guide & SOP

Standard Operating Procedures (SOP) for campaign volunteers, communications leads, and non-technical administrators managing the Save Aravalli platform via Sanity Studio.

---

## 1. Accessing Sanity Studio

1. Open your browser and navigate to:
   ```
   https://savearavalli.org/studio
   ```
   *(Or `http://localhost:3000/studio` during local development).*
2. Log in using your authorized Google, GitHub, or email credentials invited in the Sanity management console.
3. Once logged in, the Studio sidebar displays all campaign document collections:
   - **Site Settings & Header**
   - **Citizen Appeals (HPC)**
   - **Citizen Videos (Dispatches)**
   - **Tutorial Demo Videos**
   - **Downloadable Protest Posters**
   - **Regions & Range States**
   - **Partner NGOs & Coalitions**

---

## 2. Managing Citizen Appeals (HPC Representations)

Citizens who use the **Send Appeal to HPC** button will send an email with the HPC email in `To:` and `appeals@savearavalli.org` in `CC:`. As campaign administrators, you will monitor this CC inbox and publish sanitized snapshots to the public archive.

> [!CAUTION]
> ### ⚠️ MANDATORY PRIVACY & REDACTION CHECKLIST (DO NOT SKIP)
> Citizen privacy is paramount. Publishing unredacted personal contact information violates privacy principles and damages citizen trust.
>
> **Before uploading any email screenshot to Sanity Studio:**
> 1. **Capture the Screenshot:** Open the received email in your desktop email client or browser and take a screenshot showing the timestamp, subject line, and body text.
> 2. **Apply Redactions in your image editor (Preview, Paint, Photoshop, or Canva):**
>    - **BLUR OR CROP OUT the sender's personal email address** (e.g. `john.doe@gmail.com`).
>    - **BLUR OR CROP OUT personal phone numbers** if present in signature blocks.
>    - **BLUR OR CROP OUT street addresses or residential locations**.
>    - **Leave intact:** First name or initials (e.g., "R. Sharma", "Aravalli Resident"), town/city (e.g., "Faridabad", "Jaipur", "Gurugram"), date sent, and the body of the objection.
> 3. **Export the Sanitized Image:** Save the file strictly as **PNG**, **JPG**, or **WebP** (PDF files are rejected by the appeal snapshot uploader).
> 4. **Upload to Studio:**
>    - Click **Citizen Appeals (HPC)** in the sidebar and choose **Create New**.
>    - Enter an identifier (e.g., `Appeal #042 - South Delhi Resident`).
>    - Upload the redacted image under **Snapshot Image**.
>    - Specify **City / Region** (e.g., `Delhi-NCR`).
>    - Toggle **Featured on Top Carousel** to `ON` if this representation should appear in the primary sliding carousel (recommended for high-quality, articulate objections).
>    - Click **Publish** at the bottom right.

---

## 3. Updating HPC Email Addresses & Draft Letter

If the Supreme Court High-Powered Committee updates its designated submission email, or if campaign legal counsel revises the objection draft:

1. Click **Site Settings & Header** in the Studio sidebar.
2. Under the **HPC Action Box & Draft Letter** section:
   - **HPC Committee Submission Email (To):** Update the official committee address (e.g., `hpc-aravalli@nic.in`).
   - **Save Aravalli CC Desk Email (CC):** Ensure this is set to your active monitoring inbox (e.g., `appeals@savearavalli.org`).
   - **Default Appeal Subject Line:** Enter the pre-filled subject line.
   - **Pre-Filled Objection Letter Body:** Edit or paste the draft legal letter. Newlines and paragraph breaks are preserved and will automatically populate both the **Open Pre-Filled in Gmail** and **Open Default Email App** buttons on the live site.
3. Click **Publish**. The website updates instantly via automated webhook revalidation.

---

## 4. Managing Citizen Video Dispatches

Videos submitted by citizens via WhatsApp to the campaign desk must be reviewed and published to the public archive.

### The 8 MB / `.mp4` Rule
To ensure instant loading on mobile devices and avoid bandwidth bottlenecks, all videos in the archive must satisfy:
- **Format:** `.mp4` container (`video/mp4` MIME type).
- **Maximum Size:** Strictly **8.0 MB** or smaller.
- **Aspect Ratio:** Vertical `9:16` preferred (shot on mobile phone).
- **Duration:** 10 to 15 seconds.

### Handling iPhone `.MOV` or Oversized Videos
If a citizen submits an iPhone `.MOV` (QuickTime) file or a clip exceeding 8 MB:
1. **Free Online / Mobile Converter:** Use a tool like [Handbrake](https://handbrake.fr/), [CloudConvert](https://cloudconvert.com/), or WhatsApp Web's built-in compression.
2. **Settings:** Select `MP4`, codec `H.264`, resolution `1080x1920` (or `720x1280`), and target size `< 8 MB`.
3. Save the resulting `.mp4` and upload it to Studio.

### Uploading the Video Dispatch:
1. Click **Citizen Videos (Dispatches)** → **Create New**.
2. **Title / Contributor:** e.g., "Mangar Bani Mining Breach - Geotagged Proof".
3. **Region Reference:** Select the appropriate state or country from the dropdown (e.g., `Haryana`, `Delhi-NCR`, `Rajasthan`, `Gujarat`).
4. **Coordinates / Location Note:** e.g., `28.37° N, 77.18° E · Faridabad Border`.
5. **Video File:** Upload the `.mp4` file. *(Note: You do not need to create or upload a thumbnail image; the website automatically extracts and displays the first video frame).*
6. **Featured Dispatch:** Toggle to `ON` if this video should appear in the primary featured horizontal carousel.
7. Click **Publish**.

---

## 5. Managing Other Site Content

### Tutorial Demo Videos
Under **Tutorial Demo Videos**, maintain the 3 demo clips shown in Step 02 of `#participate`:
- Keep exactly 3 demo videos active to maintain the 3-column desktop layout.
- Order them using the `Display Order` field (`1`, `2`, `3`).

### Downloadable Protest Posters
Under **Downloadable Protest Posters**, maintain campaign printables:
- Upload an **SVG or high-res Image** for on-screen preview and image download.
- Upload a print-ready **PDF file** for the vector download button.
- Provide a clean slogan title (e.g., "Aravalli Bachao Range Bachao - Hindi Vector Edition").

### Regions & Coalition NGOs
- **Regions:** Add or re-order regional filter tabs.
- **Partner NGOs:** Add new partner environmental organisations. Include an optional website link; when provided, the organization name on the live site becomes an external hyperlink.
