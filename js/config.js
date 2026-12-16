// ============================================================
//  MAFA 2027 website preview: simple settings
//  Change only the text between the quotation marks, then save.
// ============================================================
window.MAFA_CONFIG = {
  // 1) MAFA Conclave 2027: link opened by the "Register Now" buttons for the conclave.
  registrationUrl: "",

  // 2) MAFA Physio Connect 2027: link opened by the "Register Now" buttons for Physio Connect.
  physioRegistrationUrl: "",

  // 3) Brochure links (PDF links). The two events have different brochures.
  brochureUrl: "",           // MAFA Conclave 2027 brochure
  physioBrochureUrl: "",     // MAFA Physio Connect 2027 brochure

  // 4) Countdown target: date and time the conclave starts (India time).
  eventDate: "2027-04-03T08:00:00+05:30",

  // 5) Footer contact details. Fill in when ready.
  contactPhone: "",          // example: "+91 98765 43210"
  contactEmail: "",          // example: "info@yourdomain.com"

  // 6) Homepage background slideshow (shown at 50% strength behind the two event panels).
  //    Upload photos to the folder  images/slides  and list them here.
  //    SIZE: 1920 x 1000 pixels (landscape), JPG, each under 400 KB.
  //    Example: slideshow: ["images/slides/slide1.jpg", "images/slides/slide2.jpg", "images/slides/slide3.jpg"],
  slideshow: ["images/slides/slide1.jpg", "images/slides/slide2.jpg", "images/slides/slide3.jpg"],

  // 7) Optional picture replacements (see README). Example:
  //    images: { rajiv: "images/people/new-rajiv.webp" }
  images: {}
};
