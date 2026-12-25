# Publish your portfolio (free)

## 1. Add your details
- Edit `content.js` (any text editor, e.g. VS Code). Keep the quotes and commas.
- Optional: put `cv.pdf` in this folder and set `cv: "cv.pdf"`. Remove private data (home address, ID number) first.
- Double-click `index.html` to preview. The form only works after publishing.

## 2. Get an email key (Resend)
1. Sign up at https://resend.com **with the email where you want to receive messages**.
2. Open API Keys, create a key and copy it. Never paste it into your code.

## 3. Upload to GitHub
1. Sign up at https://github.com and create a new repository named `portfolio`.
2. Choose "uploading an existing file" and drag in everything **inside** this folder, including the `api` folder. Commit.

## 4. Publish on Vercel
1. Sign up at https://vercel.com with GitHub (free Hobby plan, for personal non-commercial use).
2. Add New > Project > import `portfolio`. Framework preset: Other. Leave build settings empty.
3. Add two Environment Variables:
   - `RESEND_API_KEY` = your key
   - `CONTACT_TO` = the email of your Resend account
4. Click Deploy. You get a free `something.vercel.app` address.

## 5. Test
Send yourself a message from the live site. Check spam too.
If it fails: check both variables, then Vercel > your project > Logs. After changing a variable, redeploy.

## Updating
Edit files on GitHub and commit; Vercel republishes automatically.

## Limits
Resend free: 100 emails a day, 3,000 a month. Without your own domain it can only send to your own account email, which is all a contact form needs.
