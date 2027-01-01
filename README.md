# Petrossoft Digital

The Petrossoft Digital website. It has two pages that share one stylesheet and one settings file.

| File | What it is |
|---|---|
| `index.html` | Home page: three services, work, sign language booking, project form |
| `store-check/index.html` | Link check for stores, websites and social pages |
| `store-check.html` | Sends old links to the new address |
| `assets/settings.js` | **Your details, work, reviews and keys. The only file you normally edit** |
| `assets/reels.css`, `assets/reels.js` | The moving reels on the home page |
| `work/` | Still pictures, reel videos and the showreel with its music |
| `assets/site.css`, `assets/site.js` | Look and shared functions, used by both pages |
| `share.png` | Picture shown when the link is shared |
| `brand/` | Logo files and the app icon |
| `DESIGN-SYSTEM.md` | Colors, type, shapes and components |
| `logo.jpg` | The first logo, no longer used by the site |

## Update the site

**Upload the files. Do not paste them.** The earlier pages were cut off at about 20,000 characters, which removed the contact form and every script.

1. On the repository page choose **Add file**, then **Upload files**.
2. From a computer, drag in everything from the zip, with its folders, and commit. The pages need the `assets` folder to work.
3. 
 Open each changed file on GitHub and scroll to the bottom. The last line of each page and each `assets` file must say `END OF FILE`. If it does not, upload it again.

## Change your details

Open `assets/settings.js`. Changes there appear on both pages. This file is short, so editing it on GitHub from a phone is safe.

**Add an ad or a website you made.** Upload the file into a folder called `work`, then add a line inside `work: [ ]`:

```js
{ file: "work/ad-1.mp4", poster: "work/ad-1.jpg", title: "Product name", note: "AI commercial, 15 seconds" },
```

Keep each video under 25 MB, which is GitHub's limit for browser uploads. Under 8 MB is kinder to visitors on mobile data.

**Show a real before and after.** Put the product photos in `work`, then list them under `example` in `settings.js`, with the reel code of the ad made from them.

**Make the background reels move.** Put the original video in `work`, then fill `video: ""` on its line under `reels`. Until then the still picture is shown. Use short clips under 8 MB.

**Add a review.** Use a real client's words, with their permission, inside `reviews: [ ]`:

```js
{ quote: "What they said", name: "Their name", role: "Their business" },
```

Both sections stay hidden until they have something in them.

## Send the form straight to your inbox

The form works with WhatsApp and email from the start. EmailJS adds **Send from this page**.

1. Create an account at emailjs.com and add an email service, such as the Gmail account that should receive enquiries.
2. Create an email template. Set **To** to your address and **Reply To** to `{{reply_to}}`. Use this subject and content:

   ```
   Subject: Project enquiry from {{from_name}}

   Services: {{services}}

   {{message}}
   ```
3. Copy the service ID, template ID and **public** key into `emailjs` in `assets/settings.js`. Never put the private key there.
4. In the EmailJS security settings, allow only `petrossoft-digital.github.io` if your plan offers it, because the public key can be read in the page.
5. Send yourself a test from the live site.

The free plan allows 200 emails a month. If a message cannot be sent, the visitor is told and offered WhatsApp with the same words.

## Turn on the automatic scan

Without a key the check asks six questions. With a key, Google loads the visitor's page and measures it.

1. In Google Cloud Console, create a project and enable **PageSpeed Insights API**.
2. Go to **Credentials** and create an API key.
3. Restrict the key **before** publishing it, because anyone can read it in the page:
   - Application restriction: **Websites**, `https://petrossoft-digital.github.io/*`
   - API restriction: **PageSpeed Insights API** only
4. Paste it into `pagespeedKey` in `assets/settings.js`.

If Google is unavailable or the daily limit is reached, visitors get the six questions.

## Send someone straight to their check

Add their address to the end of the link and the box is already filled in when they open it:

`https://petrossoft-digital.github.io/petrossoft-dgtl/store-check/?url=theirstore.com`

