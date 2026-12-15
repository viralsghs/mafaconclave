# MAFA 2027: website preview (version 4)

One multi-page website for both events:

- MAFA Conclave 2027: 3rd and 4th April 2027, Hyatt Place, Vadodara
- MAFA Physio Connect 2027: Sunday, 4th April 2027, The Grand Ballroom, Hyatt Place

The committee chose the multi-page design (former Option 1), so the one-page design and the "choose an option" page have been removed.
This is a preview. The final website will be built on WordPress.

## 1. Put it on GitHub (replace the old preview)

1. Open your repository on github.com (for example mafa2027-preview).
2. Delete the old files and folders, including the folders option1 and option2:
   open each file or folder, click the "..." menu at the top right, choose "Delete file" (or "Delete directory"), then "Commit changes".
   If that is slow, it is fine to create a new public repository instead.
3. Click "Add file", then "Upload files".
4. On your computer, unzip this package and open the folder. Select EVERYTHING inside it
   (index.html, the other .html pages, css, js, images and the other files) and drag it into the GitHub page.
   index.html must sit at the top level, not inside another folder.
5. Wait until the upload finishes, then click "Commit changes".
6. If GitHub Pages is not switched on yet: "Settings", then "Pages", "Deploy from a branch", branch "main", folder "/ (root)", "Save".
7. After one or two minutes the website opens at:
      https://YOUR-USERNAME.github.io/mafa2027-preview/

## 2. Settings you can change (file: js/config.js)

On GitHub open js/config.js, click the pencil icon, change the text between the quotation marks, then "Commit changes".

- registrationUrl       : link for the "Register Now" buttons of MAFA Conclave 2027 (next to the MAFA logo)
- physioRegistrationUrl : link for the "Register Now" buttons of MAFA Physio Connect 2027 (next to the Physio Connect logo)
- brochureUrl           : link for every "Download Brochure" button
- eventDate             : countdown date and time
- contactPhone          : phone number shown in the footer, registration and travel pages
- contactEmail          : email address shown in the same places
- slideshow             : homepage background photos (see below)
- images                : optional picture replacements

Until a link is filled in, the button shows a short "link will be added soon" message.
The "Register" button in the menu opens the Registration page, where both events are listed with their fees.

## 3. Homepage slideshow photos

SIZE: 1920 x 1000 pixels (landscape). JPG. Each file under 400 KB. Use 3 to 5 photos.
The photos are shown at 50% strength behind the two event panels, so the text stays readable.
How to add:
1. On GitHub open images, then slides. "Add file", "Upload files", upload the photos, "Commit changes".
2. In js/config.js write, with your own file names:
     slideshow: ["images/slides/slide1.jpg", "images/slides/slide2.jpg", "images/slides/slide3.jpg"],
3. Commit. The photos change every 5 seconds.

## 4. People photos

All committee, message and faculty photos are in images/people as transparent WebP files (520 x 520 pixels).
The background has been removed and every head has the same size and position, so the cards look uniform.
To add or replace a photo, send the original to the website team: it needs the same background removal and alignment.
Best results: a clear, front-facing photo of at least 800 x 1000 pixels, head and shoulders visible.
Names: ramesh, hemant, rajiv, nikesh, nasim, shivam, piyush, rajesh, malhar, kishor, jagdish, dhimant (MAFA Conclave);
nehal, nilima, snehal, heena, hardy, nency, anjali, deep, amarah, smit (MAFA Physio Connect);
mark, tanawat, aalap, dharmang, naresh, meeta (faculty).

## 5. Pages

Home, Programme (Day 1, Day 2, MAFA Physio Connect), Faculty (international and national), Committee (MAFA Conclave and MAFA Physio Connect),
Events (workshops with topic icons, Physio Connect, Gala Dinner), Registration (fees), Sponsorship, Venue, Explore Vadodara, Travel.
Direct links to a tab: programme.html#physio, committee.html#physio, faculty.html#nat.

## 6. Good to know

- Anyone with the link can open the preview (search engines are asked not to list it).
- The Explore Vadodara pictures are samples.
- There is no admin panel and no registration form here. Registration happens on the external links.
- When the preview is no longer needed: Settings, Pages, switch publishing off, or delete the repository.

## 7. What changed in version 4 (15 December 2026)

- Multi-page design only; the one-page option and the option chooser are removed; the orange preview strip is removed.
- Home page: MAFA Conclave on the left and MAFA Physio Connect on the right, each with its own Register Now button; taller header and full-height first screen; slideshow photos at 50%.
- Messages: Organising Co-Chairman's message for MAFA Physio Connect added.
- Committee: new simple card design; both committees (MAFA Conclave and MAFA Physio Connect); Mentors section removed.
- All people photos: background removed, same head size and position, brightness and colour tone adjusted (Dr. Rajiv Shah brighter; new photos for Drs. Hemant Mathur, Nasim Jilani and Kishor Dudhat).
- Programme from the agendas: Day 1, Day 2 and MAFA Physio Connect.
- Faculty, final fees, workshop topics with icons, and a new Sponsorship page.
