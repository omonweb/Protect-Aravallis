# Save Aravalli — Production Launch & Deployment SOP

Step-by-step click-by-click launch checklist for deploying the Save Aravalli campaign platform to Vercel Hobby connected to Sanity CMS with custom DNS on Hostinger.

---

## 1. Sanity Project & Dataset Setup

1. **Log in to Sanity:** Go to [sanity.io/manage](https://www.sanity.io/manage) and sign in.
2. **Create New Project:**
   - Click **Create project**.
   - **Project Name:** `Save Aravalli Campaign`.
   - **Plan:** Select the free **Community / Free Plan**.
   - Note down the generated **Project ID** (e.g., `a1b2c3d4`).
3. **Dataset Creation:**
   - In the project dashboard, go to the **Datasets** tab.
   - Verify that `production` dataset exists (or create it with visibility set to **Public**).
4. **Configure CORS Origins:**
   - In the project dashboard, navigate to **API** → **CORS Origins** → **Add CORS origin**.
   - Add Development Origin:
     - **Origin:** `http://localhost:3000`
     - **Allow credentials:** Checked (Yes)
   - Add Production Domain:
     - **Origin:** `https://savearavalli.org` (and `https://www.savearavalli.org` if used)
     - **Allow credentials:** Checked (Yes)
   - Click **Save**.
5. **Generate API Tokens:**
   - In **API** → **Tokens**, click **Add API token**.
   - **Name:** `Vercel Preview / Read Token`.
   - **Permissions:** **Viewer** (Read only).
   - Save the token value for `SANITY_API_READ_TOKEN`.

---

## 2. Configure Sanity Webhook for Instant On-Demand Revalidation

1. In the Sanity project dashboard, navigate to **API** → **Webhooks** → **Create webhook**.
2. Fill in the webhook parameters:
   - **Name:** `Next.js Production Revalidate`.
   - **URL:** `https://savearavalli.org/api/revalidate` *(use your production Vercel domain until the DNS propagation is complete)*.
   - **Dataset:** `production`.
   - **Trigger on:** Check **Create**, **Update**, and **Delete**.
   - **Filter:** `_type in ["siteSettings", "citizenAppeal", "citizenVideo", "demoVideo", "samplePoster", "region", "partnerNgo"]`.
   - **HTTP method:** `POST`.
   - **Secret:** Generate a strong random token (e.g. `openssl rand -hex 24`) and save it.
   - **Headers:** Add custom header `x-revalidate-secret` with your generated secret (or include `?secret=YOUR_TOKEN` in the URL).
3. Click **Save**.

---

## 3. Deploying to Vercel (Hobby Tier)

1. **Push Codebase to GitHub:**
   - Ensure the repository is committed and pushed to your GitHub organisation or user account.
2. **Import Project in Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new).
   - Select your Git provider and import the `save-aravalli` repository.
3. **Configure Build Settings:**
   - **Framework Preset:** Next.js (automatically detected).
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
   - **Install Command:** `npm install`
4. **Environment Variables in Vercel:**
   Add each of the following under **Project Settings** → **Environment Variables**:

| Variable | Value | Environment |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Your Sanity Project ID (e.g. `a1b2c3d4`) | Production, Preview, Development |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` | Production, Preview, Development |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `2024-03-01` | Production, Preview, Development |
| `SANITY_API_READ_TOKEN` | Generated viewer API token | Production, Preview, Development |
| `SANITY_REVALIDATE_SECRET` | Secret token configured in Sanity Webhook | Production, Preview, Development |

5. **Deploy:** Click **Deploy**. Vercel will build and assign a deployment URL (e.g., `https://save-aravalli.vercel.app`).
6. **Verify Studio on Preview:** Open `https://save-aravalli.vercel.app/studio` and verify that Sanity Studio loads live without displaying Mock Mode.

---

## 4. Hostinger DNS Configuration (CRITICAL: Email Protection)

> [!WARNING]
> ### ⚠️ PRESERVE EMAIL MX & SECURITY RECORDS
> The domain `savearavalli.org` uses existing Hostinger or Google Workspace email routing. **Do NOT delete, replace, or alter any MX, SPF, DKIM, or DMARC records.** Altering them will take down the `appeals@savearavalli.org` campaign monitoring inbox.

### Step-by-Step Hostinger hPanel DNS Setup:
1. Log into your **Hostinger hPanel**.
2. Go to **Domains** → select `savearavalli.org` → click **DNS / Nameservers**.
3. Locate existing root records and make **ONLY** the following adjustments:

#### 1. Apex Domain (`@`)
- Find the existing `A` record where Name/Host is `@`.
- Edit (or add) the record:
  - **Type:** `A`
  - **Name:** `@`
  - **Points to / Value:** `76.76.21.21` *(Vercel Apex IP)*
  - **TTL:** `3600` (or `Automatic`)

#### 2. Subdomain (`www`)
- Find the existing `CNAME` record where Name/Host is `www`.
- Edit (or add) the record:
  - **Type:** `CNAME`
  - **Name:** `www`
  - **Points to / Value:** `cname.vercel-dns.com` *(Vercel CNAME target)*
  - **TTL:** `3600` (or `Automatic`)

#### 3. Verification Checklist — DO NOT TOUCH:
Confirm that all of the following records remain completely intact:
- [x] **MX Records:** (e.g., `mx1.hostinger.com`, `mx2.hostinger.com` or Google `aspmx.l.google.com`) — **UNTOUCHED**.
- [x] **TXT (SPF) Record:** (e.g., `v=spf1 include:_spf.mail... ~all`) — **UNTOUCHED**.
- [x] **TXT / CNAME (DKIM) Records:** (domain keys for mail signing) — **UNTOUCHED**.
- [x] **TXT (DMARC) Record:** (`_dmarc.savearavalli.org`) — **UNTOUCHED**.

---

## 5. Post-Launch Verification

1. In Vercel Project Settings → **Domains**, add `savearavalli.org` and `www.savearavalli.org`.
2. Wait 5–15 minutes for DNS propagation and SSL certificate issuance by Let's Encrypt.
3. Test production endpoints:
   - Visit `https://savearavalli.org` — confirm the campaign site loads with HTTPS and no console errors.
   - Visit `https://savearavalli.org/studio` — confirm Studio authentication works.
   - Send a test email to `appeals@savearavalli.org` to confirm zero MX record interference.
   - Publish a minor text change in Sanity Studio to verify that the webhook fires and revalidates `/` in real time.
