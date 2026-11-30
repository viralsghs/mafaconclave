# MAFA Conclave 2027: website preview for GitHub Pages

This folder is a complete, clickable preview of the MAFA 2027 website.
It uses plain HTML, CSS and JavaScript, so it can be shown free on GitHub Pages.
It is for committee review. The final website will be built on WordPress.

## 1. Put it on GitHub (about 10 minutes, no coding)

1. Create a free account at github.com and sign in.
2. Click the "+" at the top right, then "New repository".
3. Repository name: mafa2027-preview. Choose "Public". Tick "Add a README file". Click "Create repository".
4. In the new repository click "Add file", then "Upload files".
5. On your computer, unzip this package and open the folder. Select EVERYTHING inside it
   (index.html, the css, js and images folders, and all the other files) and drag it into the GitHub page.
   Do not upload the outer folder itself: index.html must sit at the top level of the repository.
6. Wait until the upload finishes, then click "Commit changes".
7. Click "Settings" (repository tab), then "Pages" in the left menu.
8. Under "Build and deployment", set Source to "Deploy from a branch". Branch: main. Folder: / (root). Click "Save".
9. Wait one or two minutes and refresh. GitHub shows your link, which looks like:
   https://YOUR-USERNAME.github.io/mafa2027-preview/
10. Send that link to the committee. Menu names on GitHub can look slightly different; the idea is the same.

## 2. Change the registration link, brochure and date

1. In the repository open the folder "js", then the file "config.js".
2. Click the pencil icon (Edit this file).
3. Type your links between the quotation marks:
   - registrationUrl: the external registration website. Every "Register Now" button then opens it.
   - brochureUrl: a link to the brochure PDF. Every "Download Brochure" button opens it.
   - eventDate: the countdown date and time (already set to 3 April 2027, 8:00 AM India time).
4. Click "Commit changes". The website updates in about one minute.

## 3. Photos and Google Drive

Recommended way (reliable):
- Keep the original photos in your shared Google Drive folder, so the whole team can find them.
- Put the web-size copy of each photo in the "images" folder on GitHub.
- To replace a photo: on GitHub open the "images" folder, click "Add file", "Upload files", and upload the new
  JPG with exactly the same file name (for example rajiv.jpg). Click "Commit changes".

Optional way (using a Google Drive link directly):
- In Google Drive set the picture to "Anyone with the link can view".
- Copy the file ID from the link (the long text between /d/ and /view).
- In config.js, inside images, add a line such as:
    rajiv: "https://drive.google.com/thumbnail?id=FILE_ID&sz=w1000",
- Warning: Google does not officially support showing Drive pictures on other websites. It works today but can
  stop working without notice, and it can be slow. Use it only for the preview, never for the final website.

Picture names you can use: rajiv, shivam, ramesh, hemant, nikesh, piyush, navin, kamlesh, kumar, malhar,
kishor, jagdish, dhimant, rajesh, hotel1, hotel2, goa, ifas.

## 4. Homepage background slideshow and partners (optional)

- Slideshow: upload pictures to the images folder, then in config.js write
    slideshow: ["images/vadodara1.jpg", "images/vadodara2.jpg"],
- Partners: in config.js write, for example,
    partners: [ { name: "Partner name", logo: "images/partner1.png", url: "https://partner.example" } ],

## 5. Good to know

- The preview tells search engines not to list it (noindex), but anyone with the link can open it.
  Photos of the committee are visible to anyone with the link, so share it only when the committee agrees.
- Programme, fees, faculty, partner logos and Vadodara pictures are samples.
- Dr. Nasim Jilani's photo is awaited, so a placeholder is shown.
- There is no admin panel and no registration form here. Registration happens on the external link.
- Never put passwords or personal data of delegates in this repository.
- When the preview is no longer needed: Settings, Pages, and switch publishing off, or delete the repository.
