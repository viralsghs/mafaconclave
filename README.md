# MAFA Conclave 2027: website preview (two options)

This package gives the committee two designs to compare:

- Option 1: multi-page website  (open: option1/index.html)
- Option 2: one-page website    (open: option2/index.html)

The first page (index.html) lets visitors choose between them.
Both options share the same settings file (js/config.js), the same pictures (images folder) and the same colours.
This is a preview. The final website will be built on WordPress.

## 1. Put it on GitHub (about 10 minutes, no coding)

1. Create a free account at github.com and sign in.
2. Click "+" at the top right, then "New repository". Name: mafa2027-preview. Choose "Public". Click "Create repository".
   (If you already made this repository: open it, delete the old files, or simply create a new repository.)
3. Click "Add file", then "Upload files".
4. On your computer, unzip this package and open the folder. Select EVERYTHING inside it
   (index.html, option1, option2, css, js, images and the other files) and drag it into the GitHub page.
   Do not upload the outer folder itself: index.html must sit at the top level.
5. Wait until the upload finishes, then click "Commit changes".
6. Click "Settings", then "Pages". Under "Build and deployment" choose "Deploy from a branch", branch "main", folder "/ (root)". Click "Save".
7. After one or two minutes GitHub shows your link:
      https://YOUR-USERNAME.github.io/mafa2027-preview/            (choose Option 1 or 2)
      https://YOUR-USERNAME.github.io/mafa2027-preview/option1/    (multi-page)
      https://YOUR-USERNAME.github.io/mafa2027-preview/option2/    (one-page)

## 2. Settings you can change (file: js/config.js)

On GitHub open js/config.js, click the pencil icon, change the text between the quotation marks, then "Commit changes".
The website updates in about one minute, in both options.

- registrationUrl : link for every "Register Now" button
- brochureUrl     : link for every "Download Brochure" button
- eventDate       : countdown date and time
- contactPhone    : phone number shown in the footer and on the registration and travel sections
- contactEmail    : email address shown in the same places
- slideshow       : homepage background photos (see below)
- images          : optional picture replacements

## 3. Homepage slideshow photos

SIZE: 1920 x 1000 pixels (landscape, about 2:1). JPG. Each file under 400 KB. Use 3 to 5 photos.
Tips:
- Keep the important part of the photo in the middle or right. On a computer the logo card covers the left side.
- On a phone the left and right edges are trimmed, so keep the subject near the centre.
- Use bright, sharp photos of Vadodara and foot and ankle subjects. No text on the photos.
How to add:
1. On GitHub open the folder images, then the folder slides. Click "Add file", "Upload files", upload the photos, "Commit changes".
2. Open js/config.js and write, with your own file names:
     slideshow: ["images/slides/slide1.jpg", "images/slides/slide2.jpg", "images/slides/slide3.jpg"],
3. Commit. The photos change every 5 seconds. The photo is shown with a light shade only, so the colours stay natural.

## 4. Team photos (portrait)

All team photos are portrait (4:5) JPG files of 640 x 800 pixels in the folder images.
To replace one, upload a new file with exactly the same name (for example rajiv.jpg) and commit.
Best results: send a clear, front-facing photo of at least 800 x 1000 pixels.
Names: rajiv, shivam, ramesh, hemant, nikesh, rajesh, piyush, navin, kamlesh, kumar, malhar, kishor, jagdish, dhimant.
All team photos now share the same soft-blue background. Replacement photos should use the same background, so send new photos to the website team rather than uploading them directly.

## 5. Google Drive

Keep the original photos in your shared Google Drive folder so the whole team can find them.
Put the web-size copies in the images folder on GitHub (this is reliable).
Optional: in config.js, inside images, add a Drive link such as
     rajiv: "https://drive.google.com/thumbnail?id=FILE_ID&sz=w1000",
Google does not officially support showing Drive pictures on other websites, so this can stop working. Use it only for the preview.

## 6. Good to know

- Anyone with the link can open the preview (search engines are asked not to list it). Share the link only when the committee agrees.
- The programme, fees, faculty and Vadodara pictures are samples. Dr. Nasim Jilani's photo is awaited.
- There is no admin panel and no registration form here. Registration happens on the external link.
- The partners section has been removed.
- When the preview is no longer needed: Settings, Pages, switch publishing off, or delete the repository.
- The IFAS and GOA logos are transparent PNG files (images/ifas.png and images/goa.png), so they sit cleanly on the coloured background.

## 7. What changed in version 3 (3 December 2026)

- Soft section colours (sky blue, mint, peach, lavender, aqua, sand), with a faint foot-and-ankle watermark and a small foot icon beside each section label.
- Committee titles shown in navy ribbons with an orange accent and a foot icon.
- IFAS and GOA logos without the white rectangle.
- The "Be part of MAFA Conclave 2027" band removed from both options.
- Committee and message photos replaced with the common-background portraits.

