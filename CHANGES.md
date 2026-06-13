# What Was Added to the Website & How to Use It

This document explains every new feature added to the Dr. Disha Syal website in plain language.

---

## 1. Health Tips Blog

**Where to see it:** Go to `yourwebsite.com/health-tips`

You can publish educational articles about health topics — things like "How to manage a fatty liver" or "What is IBS". Each article has a title, a short summary, and the full article body.

### How to add a Health Tip (Admin only)

1. Log in at `/auth/login` using the admin email and password
2. Go to `/admin/posts`
3. Click **"New Post"**
4. Fill in:
   - **Title** — the headline of the article
   - **Category** — select **Health Tip**
   - **Excerpt** — a one or two sentence summary shown on the listing page
   - **Content** — the full article text
5. Click **Save**

The article will immediately appear on `/health-tips` and also in the "Health Tips" preview section on the homepage.

### How to edit or delete a Health Tip

1. Go to `/admin/posts`
2. Find the post in the list
3. Click **Edit** to change it, or **Delete** to remove it

---

## 2. Press & News Section

**Where to see it:** Go to `yourwebsite.com/press`

This is for press releases, event announcements, and news about Dr. Syal — for example CME events, health camps, or media appearances.

### How to add a Press Release (Admin only)

Same steps as Health Tips above, but in **Step 4** select **Category → Press Release** instead of Health Tip.

The article will appear on `/press`.

---

## 3. Videos Section

**Where to see it:** Go to `yourwebsite.com/videos`

This shows YouTube videos from Dr. Syal's channel, embedded directly on the website.

### How to add a Video (Admin only)

1. Log in and go to `/admin/videos`
2. Paste the **YouTube video URL** (any format works, e.g. `https://www.youtube.com/watch?v=XXXXX`)
3. Add a **title** and optional **description**
4. Click **Add Video**

The video will appear on `/videos` and in the Videos preview section on the homepage.

### How to delete a Video

Go to `/admin/videos` and click **Delete** next to the video.

---

## 4. Admin Dashboard

**Where to find it:** `/admin`

The admin dashboard now shows live counts for:
- Total appointments
- Total patients
- Total contact messages
- Total posts (Health Tips + Press Releases)
- Total videos

It also has quick-action buttons to jump straight to managing each section.

---

## 5. Updated Contact Information

The following real clinic details now appear on the **Contact page** and in the **Footer**:

- **Address:** 146, Phase-II Urban Estate, Jalandhar – 144022, Punjab
- **Phone:** +91-94657-27377
- **Email:** drdishasyal@gmail.com
- **OPD Hours:** Morning 9:00–10:00 AM / Evening 4:00–5:00 PM
- **Social Links:** Facebook, YouTube, LinkedIn (all linked correctly)
- **Google Maps** is now embedded on the Contact page showing the clinic location

---

## 6. Legal Pages

Two new pages were added to meet Indian law requirements (IT Act, DPDP Act 2023, NMC guidelines):

| Page | URL | What it covers |
|------|-----|----------------|
| Privacy Policy | `/privacy-policy` | What patient data is collected, how it is used, your rights, and the Grievance Officer contact |
| Terms & Conditions | `/terms` | Appointment rules, cancellation policy, medical disclaimer, doctor's credentials |

These pages are linked in the **footer** of every page.

### ⚠️ One thing you must update manually

On the Terms page, there is a line that reads:

> **Medical Council Registration: Punjab Medical Council (Registration No. to be updated)**

Please provide your actual Punjab Medical Council registration number so it can be filled in. This is a legal requirement under NMC guidelines.

---

## 7. Consent Checkboxes

Two forms now have a **consent checkbox** that users must tick before submitting:

- **Register page** (`/auth/register`) — patients must agree to the Privacy Policy and Terms before creating an account
- **Book Appointment page** (`/book-appointment`) — patients must confirm they have read the Privacy Policy before booking

This is required under the Digital Personal Data Protection Act, 2023.

---

## 8. Seeding Demo Content

If the website has no posts or videos yet, you can add the real content from drdishasyal.com automatically:

1. Make sure you are logged in as admin
2. Visit: `yourwebsite.com/api/admin/seed-content`
3. This will add 3 Health Tips and 4 Press Releases from the live site

You only need to do this once. Running it again will not create duplicates.

---

## Quick Reference — Admin URLs

| What you want to do | Go to |
|---------------------|-------|
| Log in as admin | `/auth/login` |
| Admin dashboard | `/admin` |
| Manage appointments | `/admin/appointments` |
| Manage patients | `/admin/patients` |
| Manage messages | `/admin/messages` |
| Manage posts (Health Tips & Press) | `/admin/posts` |
| Manage videos | `/admin/videos` |

**Admin login credentials:**
- Email: `admin@drdishasyal.com`
- Password: `Admin@2024`

> It is strongly recommended to change the admin password after the first login.

---

## Quick Reference — Public URLs

| Page | URL |
|------|-----|
| Homepage | `/` |
| About Dr. Syal | `/about` |
| Services | `/services` |
| Health Tips | `/health-tips` |
| Press & News | `/press` |
| Videos | `/videos` |
| Book Appointment | `/book-appointment` |
| Contact & Map | `/contact` |
| Privacy Policy | `/privacy-policy` |
| Terms & Conditions | `/terms` |
| Patient Login | `/auth/login` |
| Patient Register | `/auth/register` |
