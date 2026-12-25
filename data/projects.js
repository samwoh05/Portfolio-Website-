/* PROJECTS
   Add or edit projects here. The projects page rebuilds itself from this list.

   Fields
     slug    required. Becomes the detail-page address: project.html?p=<slug>
     blurb   the one-liner shown on the projects list
     detail  array of paragraphs for the detail page. Omit it and the row
             links straight out to `href` instead of opening a detail page.
     shots   photos for the detail page: { src, alt, caption? }
     links   outbound buttons on the detail page: { label, href }
     cover   the image that follows the cursor on the projects list
     film    a film of the project, served from this site. Shown on the detail
             page with controls and sound, and `preload="none"` so nobody who
             scrolls past pays for it. filmPoster, filmW, filmH and
             filmCaption go with it; the width and height reserve its space.
     beats   [label, text] pairs on the detail page. The last one on a
             written-up project is "What it was for": the same work described
             for someone hiring a marketer rather than an engineer. It is the
             cheapest honest argument on the site — nothing invented, just the
             problem the build was actually solving.
*/
window.PROJECTS_DATA = {
  "items": [
    {
      "slug": "sonic",
      "title": "S.O.N.I.C",
      "year": "2024",
      "role": "Lighting, Systems & Game Logic",
      "org": "Nanyang Polytechnic",
      "blurb": "A game station that tests your directional hearing — three targets, audio cues and shurikens. Built with two groupmates on Raspberry Pi, grandMA3 and OSC.",
      "tags": [
        "grandMA3",
        "Raspberry Pi",
        "OSC",
        "L-ISA Studio",
        "Reaper DAW",
        "Game Logic"
      ],
      "href": "https://www.linkedin.com/in/samuel-yee-573164284/",
      "cover": "assets/img/covers/sonic.svg",
      "detail": [
        "Game Station 1 of Project S.O.N.I.C is an interactive target practice game, built with two groupmates. There are three boards — left, right and centre — and players throw shurikens at them. The only thing telling you which board to hit is where the sound is coming from: a cue plays from one direction, and that target becomes yours. It runs over three rounds, each one giving you less time than the last.",
        "Everything talks over OSC — OpenSoundControl, a protocol for passing messages between music software and hardware. A Raspberry Pi sits in the middle of it, running the game logic while keeping the lighting and the audio in step with each other at the same time: grandMA3 for the lights, L-ISA Studio and Reaper DAW for the sound.",
        "My contribution was the lighting and the plumbing between the two. I programmed the lightshow in grandMA3 so the lighting reacted to the game rather than just running alongside it, and I wrote the Pi's side of that communication — the bridge that kept grandMA3, L-ISA Studio and Reaper in sync while the game ran. I also helped program the game logic, and helped configure the sensors into the cardboard target boards that let the Pi know when a target had been hit. The shuriken were designed and 3D printed by our lecturer, Mr Fu Yong Wei; we built a Styrofoam placeholder to work against while they were being made."
      ],
      "shots": [
        {
          "src": "assets/img/projects/sonic-1-shuriken-placeholder.webp",
          "title": "Shuriken placeholder",
          "caption": "A Styrofoam placeholder we built for the shuriken. The 3D shuriken themselves were designed, 3D printed and kindly provided by our lecturer, Mr Fu Yong Wei.",
          "alt": "A black-taped Styrofoam block holding red and black 3D-printed shuriken"
        },
        {
          "src": "assets/img/projects/sonic-2-raspberry-pi.webp",
          "title": "Raspberry Pi configuration",
          "caption": "The Pi and breadboard that ran the game logic and carried the messages between the lighting and the audio.",
          "alt": "A Raspberry Pi and breadboard wired up inside a foam-lined box"
        },
        {
          "src": "assets/img/projects/sonic-3-target-boards.webp",
          "title": "Sensory target boards",
          "caption": "The boards are cardboard with sensors on the back, wired down to the Raspberry Pi hidden in the black box below. Hit the right target and its lightshow and audio fire; hit the wrong one and you get the opposite.",
          "alt": "Three cardboard target boards with ninja prints, wired to a black box"
        }
      ],
      "links": [
        {
          "label": "Watch the reel on Instagram",
          "href": "https://www.instagram.com/reel/C-329N1CH8-/"
        },
        {
          "label": "Read it on LinkedIn",
          "href": "https://www.linkedin.com/in/samuel-yee-573164284/"
        }
      ],
      "beats": [
        [
          "Brief",
          "A game station that tests directional hearing. Three boards — left, right and centre — hit with shurikens, with nothing but where the sound comes from telling you which one is yours. Three rounds, each shorter than the last."
        ],
        [
          "My Contributions",
          "The grandMA3 lightshow, the Raspberry Pi bridge between the lighting and the audio, part of the game logic, and the sensors that turned three plain boards into targets that know when they have been hit."
        ],
        [
          "The call",
          "Everything runs over OSC. One Pi keeps grandMA3, L-ISA Studio and Reaper in step while the game is running, so the lighting reacts to the game rather than playing alongside it."
        ],
        [
          "What it was for",
          "A game station only earns its floor space if a stranger walks up to it unprompted. Everything in this one is arranged to buy the next thirty seconds: the sound that tells you where to aim, the lights answering a hit, and three rounds that each give you less time than the last. I didn't have a word for that at the time. It was audience retention."
        ]
      ],
      "expansion": "Sensory Observation Ninja Immersive Challenge",
      "reel": "https://www.instagram.com/reel/C-329N1CH8-/"
    },
    {
      "slug": "nyp-open-house",
      "title": "Nanyang Polytechnic Open House",
      "year": "2024",
      "role": "LED Tunnel Design & Lighting",
      "org": "Nanyang Polytechnic",
      "blurb": "An LED tunnel leading visitors towards the lecture theatre hosting the drone show — designed, built and programmed with two others.",
      "tags": [
        "Lighting Design",
        "LED Tunnel",
        "Event Production",
        "Rigging & Patching"
      ],
      "href": "https://www.linkedin.com/in/samuel-yee-573164284/",
      "cover": "assets/img/covers/open-house.svg",
      "detail": [
        "For the 2024 Nanyang Polytechnic Open House, three of us designed and built an LED tunnel leading towards the lecture theatre that was hosting the drone show. It was the approach to the main event — the thing every visitor walked through on the way in.",
        "I designed the tunnel, then helped build it: putting up the structure, patching the LED tubes onto it, laying black cloth over the whole thing so the effects still read in daylight, and setting the printed foam board cutout our lecturer produced at the entrance. There were also the haze and smoke machines to patch, and the power and DMX runs to re-organise around the setup we had planned.",
        "Of the two light shows displayed over the Open House, I programmed one. I also patched the lights in the lecture theatre itself for the drone show."
      ],
      "shots": [
        {
          "src": "assets/img/projects/openhouse-1-end-product.webp",
          "title": "End product",
          "caption": "One of the two light shows displayed at the 2024 Nanyang Polytechnic Open House — this is the one I programmed.",
          "alt": "The finished LED tunnel lit in magenta and cyan, looking towards the entrance"
        },
        {
          "src": "assets/img/projects/openhouse-2-tunnel-entrance.webp",
          "title": "Tunnel entrance",
          "caption": "Setting up the printed foam board cutout, produced by our lecturer, at the entrance.",
          "alt": "The ENGIMAGICA archway at the tunnel entrance being rigged from a ladder"
        },
        {
          "src": "assets/img/projects/openhouse-3-patching-led-tubes.webp",
          "title": "Patching the LED tubes",
          "caption": "Patching the LED tubes and fixing them to the tunnel structure according to the design we had.",
          "alt": "LED tubes lit in colour, laid out in flight cases during patching"
        },
        {
          "src": "assets/img/projects/openhouse-4-black-cloth.webp",
          "title": "Laying black cloth over the structure",
          "caption": "Blocking out the daylight so the lighting effects still read properly while the tunnel ran during the day.",
          "alt": "Two people draping black cloth over the tunnel frame from a scaffold"
        },
        {
          "src": "assets/img/projects/openhouse-5-building-structure.webp",
          "title": "Building the LED tunnel",
          "caption": "Putting up the structure the whole tunnel hangs off.",
          "alt": "The bare metal pipe structure of the tunnel, taped off with caution tape"
        },
        {
          "src": "assets/img/projects/openhouse-6-power-dmx-cables.webp",
          "title": "Managing power and DMX",
          "caption": "Re-organising the power and DMX runs to fit the lighting setup we had planned.",
          "alt": "Running power and DMX cable along a lighting truss"
        },
        {
          "src": "assets/img/projects/openhouse-7-teardown-fixtures.webp",
          "title": "Tearing down from the classroom",
          "caption": "Taking the lighting fixtures down from our classroom to bring to the venue.",
          "alt": "A moving-head lighting fixture packed onto its flight case"
        }
      ],
      "links": [
        {
          "label": "Read it on LinkedIn",
          "href": "https://www.linkedin.com/in/samuel-yee-573164284/"
        }
      ],
      "beats": [
        [
          "Brief",
          "An LED tunnel leading visitors towards the lecture theatre hosting the drone show — the approach to the main event, and the first thing anyone walked through."
        ],
        [
          "My Contributions",
          "Designed the tunnel and helped build it: the structure, patching the LED tubes, the haze and smoke machines, the power and DMX runs. Programmed one of the two light shows, and patched the lecture theatre rig for the drone show."
        ],
        [
          "The call",
          "Black cloth over the whole structure. Without it the effects washed out in daylight, and the tunnel ran through the day."
        ],
        [
          "What it was for",
          "An open house is a competition for attention — a few thousand visitors, a fixed number of hours, and every course wanting them in its room. The tunnel was not decoration. It was the reason one corridor was more attractive to walk down than the one beside it."
        ]
      ]
    },
    {
      "slug": "mini-python-games",
      "title": "Mini Python Games",
      "year": "2025",
      "role": "",
      "org": "",
      "blurb": "A small arcade of games built in Python over free evenings — game loops, state handling and input, one self-contained script at a time.",
      "tags": [
        "Python",
        "Game Logic",
        "Open Source",
        "MIT"
      ],
      "href": "https://github.com/samwoh05/Mini-Python-Games",
      "cover": "assets/img/covers/python.svg"
    },
    {
      "slug": "this-portfolio",
      "title": "This Portfolio",
      "year": "2026",
      "role": "",
      "org": "",
      "blurb": "A hand-built portfolio — poster-led layout, scroll-driven parallax, a mosaic pixel cursor, and a gallery that rebuilds itself from one data file. No frameworks, no build step.",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript",
        "No Build Step"
      ],
      "href": "https://github.com/samwoh05/Portfolio-Website-",
      "cover": "assets/img/covers/portfolio.svg"
    },
    {
      "slug": "nativity-church",
      "title": "Nativity Church Website",
      "year": "2026",
      "role": "Design & Build",
      "org": "Nativity Church, Singapore",
      "blurb": "A parish website built from scratch \u2014 Mass timings, sacraments and thirty-three ministries, the whole of it in English, Chinese and Tamil. Live at nativitybvm.sg.",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript",
        "Multilingual",
        "No Build Step"
      ],
      "href": "https://nativitybvm.sg",
      "cover": "assets/img/covers/nativity.webp",
      "expansion": "Church of the Nativity of the Blessed Virgin Mary",
      "film": "assets/video/nativity.mp4",
      "filmPoster": "assets/video/nativity.jpg",
      "filmW": 1920,
      "filmH": 1080,
      "filmCaption": "Twenty-three seconds of the site \u2014 the front door, the three languages, the ministries. Sound on.",
      "detail": [
        "A website for the Church of the Nativity of the Blessed Virgin Mary, built from scratch in HTML, CSS and JavaScript \u2014 no framework and no build step, the same way this portfolio is built. It is live at nativitybvm.sg. The home page leads with the three things someone is most often there to find: Confession, Mass Timings and Holy Hour, as buttons in the hero rather than items buried in a menu.",
        "The whole site runs in English, Chinese and Tamil, and picking a language does not hand the page to a translation widget. The navigation, the headings and the Mass timings table all re-render together, so \u201cMass Timings\u201d becomes \u5f25\u6492\u65f6\u95f4 and \u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0bb2\u0bbf \u0ba8\u0bc7\u0bb0\u0b99\u0bcd\u0b95\u0bb3\u0bcd and the table underneath follows it. The timings say which language each Mass is said in, and that column translates too \u2014 a Tamil reader sees \u0b86\u0b99\u0bcd\u0b95\u0bbf\u0bb2\u0bae\u0bcd and \u0b9a\u0bc0\u0ba9 \u0bae\u0bc6\u0bbe\u0bb4\u0bbf, which is the detail that decides whether a 9:30 is any use to them.",
        "Thirty-three ministries, each with its own card and crest \u2014 the Seraphim Choir, the Lectors, the AV Team, Care for Creation, the Teochew Choir, the St Elizabeth Ann Seton Bereavement Ministry \u2014 under a line that states the page\u2019s job plainly: we\u2019ll connect you with the right team. The count runs up to thirty-three as the section arrives, which is a small thing that makes a number read as a community rather than a statistic."
      ],
      "shots": [
        {
          "src": "assets/img/projects/nativity-hero.webp",
          "title": "The front door",
          "caption": "Confession, Mass Timings and Holy Hour sit in the hero as buttons, ahead of the menu. The language switch is in the navigation beside Donate.",
          "alt": "The Nativity Church home page: the church facade and Marian statue behind the words Nativity Church, with Confession, Mass Timings and Holy Hour buttons"
        },
        {
          "src": "assets/img/projects/nativity-languages.webp",
          "title": "Three languages, one switch",
          "caption": "English, \u4e2d\u6587 and \u0ba4\u0bae\u0bbf\u0bb4\u0bcd. The whole page changes with it, not just the body text.",
          "alt": "The Mass timings table in English with the language menu open, offering English, Chinese and Tamil"
        },
        {
          "src": "assets/img/projects/nativity-tamil.webp",
          "title": "The same page in Tamil",
          "caption": "Navigation, heading and the table together. The right-hand column still says which language each Mass is in \u2014 in Tamil.",
          "alt": "The same Mass timings page rendered in Tamil, with the navigation and headings translated"
        },
        {
          "src": "assets/img/projects/nativity-ministries.webp",
          "title": "Thirty-three ways in",
          "caption": "Every ministry as a card with its own crest, under a promise: we\u2019ll connect you with the right team.",
          "alt": "A ministries section counting thirty-three, with cards for the Seraphim Choir, Lectors, Care for Creation, the AV Team and the Teochew Choir"
        }
      ],
      "links": [
        {
          "label": "Visit nativitybvm.sg",
          "href": "https://nativitybvm.sg"
        }
      ],
      "beats": [
        [
          "Brief",
          "A website for a Singapore parish whose congregation worships in more than one language: Mass timings, sacraments, pastoral services and thirty-three ministries, all of it needing to be findable in a hurry."
        ],
        [
          "My Contributions",
          "All of it. Design and build, from an empty folder to a live domain, in hand-written HTML, CSS and JavaScript \u2014 including the language system that swaps the entire page between English, Chinese and Tamil."
        ],
        [
          "The call",
          "Three buttons in the hero, ahead of everything else: Confession, Mass Timings, Holy Hour. A parish website is rarely browsed. It is checked, usually for one fact, usually by somebody about to leave the house."
        ],
        [
          "What it was for",
          "A church door is open on Sunday morning. The website is the door for the six days in between, and for the person who has not yet worked up to walking through the real one. The film puts it in a line: every church has a door, and this one opens online."
        ]
      ]
    }
  ]
};
