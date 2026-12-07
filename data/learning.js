/* LEARNING — the marketing side, stated in the open.

   This is the section that carries the career change, so it has to be true.
   Everything here is a real credential; there are no placeholders left. Add
   the next course by copying the block below.

   Fields
     issuer   required. Who ran it — Simplilearn, Google, Meta, HubSpot, NYP.
     title    required. The course as it is actually named on the certificate.
     done     the month you finished it, e.g. "June 2026".
     code     the certificate number, if it carries one. Printed in the foot.
     href     link to the certificate. An issuer's own verification page is
              the strongest kind, because a reader can check it without
              taking the picture on trust. Leave it out and no link shows.
     cover    a picture of the certificate itself. Crop the viewer's chrome
              off first — the page shows it at about 520px wide.
     w, h     the image's pixel size. They reserve its space while it loads,
              so the card can't jump when the picture arrives.
     alt      required with `cover`. Describe what the certificate says.
     took     THE IMPORTANT ONE. Not what the syllabus covered — one sentence
              on what it changed about how you read a shop window, an ad, a
              menu, a checkout. A list of course names proves attendance.
              This line is the only part that proves thinking. Leave it out
              and the card simply doesn't show one.
     draft    true while the card is a placeholder. Delete it when it's real.

   Order them newest first; the section shows them in the order given.
*/
window.LEARNING_DATA = {
  "items": [
    {
      "issuer": "Alison · CPD Certified",
      "title": "Marketing and Consumer Behaviour",
      "done": "December 2026",
      "code": "3772-60010941",
      "href": "https://alison.com/verify/1b76f4bc73",
      "cover": "assets/img/certs/marketing-consumer-behaviour-alison.webp",
      "w": 900,
      "h": 636,
      "alt": "Alison certificate: Marketing and Consumer Behaviour, awarded to Yee Zheng Xi Samuel on 2 December 2026, CPD certified, certificate number 3772-60010941"
    },
    {
      "issuer": "Singapore Civil Defence Force",
      "title": "Responders Plus Programme (In-Person)",
      "done": "September 2026",
      "href": "https://letters.gov.sg/sxqsn-rcegu-ckilf-bzgyu",
      "cover": "assets/img/certs/responders-plus-scdf.webp",
      "w": 637,
      "h": 900,
      "alt": "Singapore Civil Defence Force certificate of participation: Responders Plus Programme, In-Person, awarded to Yee Zheng Xi Samuel on 29 September 2026, valid for two years"
    },
    {
      "issuer": "Simplilearn SkillUp",
      "title": "Digital Marketing Tools and Techniques",
      "done": "June 2026",
      "code": "10333384",
      "href": "https://www.linkedin.com/in/samuel-yee-573164284/recent-activity/documents/",
      "cover": "assets/img/certs/digital-marketing-simplilearn.webp",
      "w": 900,
      "h": 627,
      "alt": "Simplilearn SkillUp certificate of completion: Digital Marketing Tools and Techniques, awarded to Yee Zheng Xi Samuel on 11 June 2026, certificate code 10333384"
    }
  ]
};
