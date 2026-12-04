// ============================================================
//  MAFA 2027 website preview: simple settings (used by BOTH options)
//  Change only the text between the quotation marks, then save.
// ============================================================
window.MAFA_CONFIG = {
  // 1) Link opened by every "Register Now" button (the external registration website).
  registrationUrl: "",

  // 2) Link opened by every "Download Brochure" button (a PDF link).
  brochureUrl: "",

  // 3) Countdown target: date and time the conclave starts (India time).
  eventDate: "2027-04-03T08:00:00+05:30",

  // 4) Footer contact details. Fill in when ready.
  contactPhone: "+91 93767 36203",          // example: "+91 98765 43210"
  contactEmail: "info@mafaconclave.com",          // example: "info@yourdomain.com"

  // 5) Homepage background slideshow.
  //    Upload photos to the folder  images/slides  and list them here.
  //    SIZE: 1920 x 1000 pixels (landscape), JPG, each under 400 KB.
  //    Example: slideshow: ["images/slides/slide1.jpg", "images/slides/slide2.jpg", "images/slides/slide3.jpg"],
  slideshow: ["images/vadodara1.jpg", "images/vadodara2.jpg","images/vadodara3.jpg", "images/vadodara4.jpg"],

  // 6) Optional picture replacements (see README). Example:
  //    images: { rajiv: "images/new-rajiv.jpg" }
  images: {}
};
