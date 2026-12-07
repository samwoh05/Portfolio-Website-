/* HERO — the films that can open the page.

   site.js picks one at random on each visit. Every one of them is a single
   continuous take from the Joo Chiat master, folded back on itself so it
   loops without a jump, and every one has to pass the same four tests before
   it earns a place here:

     One take.        A cut behind the headline reads as a glitch. Find the
                      shot boundaries before trusting a range:
                      ffmpeg -i MASTER -vf "select='gt(scene,0.25)',showinfo"
                             -an -f null -
     A dark left.     The headline sits in the left third, in white. Keep that
                      third under about 95/255 mean or the type needs a
                      heavier scrim, and the scrim is already doing enough.
     No writing.      Shop signage and the film's own title card read as a
                      watermark behind the type.
     Nobody's face.   Half the master is faces. They are not this page's to
                      publish, and a stranger in the frame pulls the eye off
                      the sentence.

   That is a strict filter: of the thirty shots in the master, three pass.
   Add a fourth only if it passes all four, and keep the first entry in step
   with the `src` and `poster` written into index.html — that one is the
   fallback a reader without JavaScript gets.

   Fields
     src     the looping mp4, 1280x720, 24fps, silent.
     poster  the still, taken from the loop's own first frame so the picture
             a reader sees before it plays is the one that starts.
     from    where it is cut from in the master, for whoever re-cuts it.
     note    what the shot is, in plain words.
*/
window.HERO_DATA = {
  "shots": [
    {
      "src": "assets/video/hero-corner.mp4",
      "poster": "assets/video/hero-corner.jpg",
      "from": "84.2s, inside the take at 83.55–90.52s",
      "note": "The terracotta shophouse corner, camera orbiting slowly right. Left third about 54/255 — the darkest ground of the three, and the closest to the page's own tungsten."
    },
    {
      "src": "assets/video/hero-shutters.mp4",
      "poster": "assets/video/hero-shutters.jpg",
      "from": "134.3s, inside the take at 133.27–140.07s",
      "note": "A Peranakan shophouse with ornate blue shutters, panning right off a grey party wall. Left third about 51/255."
    },
    {
      "src": "assets/video/hero-mural.mp4",
      "poster": "assets/video/hero-mural.jpg",
      "from": "91.3s, inside the take at 90.52–97.52s",
      "note": "The cream block with the painted mural, orbiting right. Left third about 80/255 — the brightest that still clears the bar, and the only one with any lettering in frame: a street sign inside the artwork, far too small to read as text at this size."
    }
  ]
};
