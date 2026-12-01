/* ==========================================================
   EDIT YOUR CONTENT HERE — no need to touch the HTML.
   - thumb: image path or URL (e.g. "assets/work/brand1.jpg")
   - video: YouTube / Vimeo link, or an .mp4 path
   Leave a field "" to skip it.
   ========================================================== */
window.SITE = {
  name: "Boubaker",
  birth: "2002-08-23",          // age is calculated automatically
  city: "Tiaret, Algeria",

  // Contact buttons only appear when filled in
  email: "",                    // e.g. "you@mail.com"
  whatsapp: "",                 // digits only, with country code, e.g. "213555000000"
  behance: "",                  // full URL
  instagram: "",                // full URL
  youtube: "",                  // full URL

  bio: {
    edit:   "I’m Boubaker, {age}, from Tiaret. I started in design, found motion along the way, and now I cut it all into edits that feel effortless.",
    design: "I’m Boubaker, {age}, from Tiaret. I design brands, 3D and visuals with clear ideas and clean details."
  },

  /* ---------- Editing portfolio ---------- */
  editing: [
    { title:"Featured Edit 01", cat:"Short-form",      desc:"Fast, rhythmic and made for the scroll.", thumb:"", video:"", featured:true },
    { title:"Featured Edit 02", cat:"YouTube",         desc:"Story-first long-form edit.",             thumb:"", video:"", featured:true },
    { title:"Featured Edit 03", cat:"Motion Graphics", desc:"Type, shape and movement.",               thumb:"", video:"", featured:true },
    { title:"Featured Edit 04", cat:"Commercial",      desc:"Clean product and brand spots.",          thumb:"", video:"", featured:true },
    { title:"Edit 05", cat:"Short-form",      thumb:"", video:"" },
    { title:"Edit 06", cat:"YouTube",         thumb:"", video:"" },
    { title:"Edit 07", cat:"Motion Graphics", thumb:"", video:"" },
    { title:"Edit 08", cat:"Commercial",      thumb:"", video:"" }
  ],

  /* ---------- Design portfolio (one section per category) ---------- */
  design: [
    { id:"branding", title:"Branding", blurb:"Logos and identities with a clear idea.", ar:"4/3",
      items:[ {title:"Brand 01",cat:"Identity",thumb:""},{title:"Brand 02",cat:"Identity",thumb:""},
              {title:"Brand 03",cat:"Logo",thumb:""},{title:"Brand 04",cat:"Logo",thumb:""} ] },
    { id:"3d", title:"3D", blurb:"Objects, scenes and renders.", ar:"1/1",
      items:[ {title:"3D 01",cat:"Render",thumb:""},{title:"3D 02",cat:"Render",thumb:""},
              {title:"3D 03",cat:"Scene",thumb:""},{title:"3D 04",cat:"Scene",thumb:""} ] },
    { id:"posters", title:"Posters", blurb:"Type-led and bold.", ar:"3/4",
      items:[ {title:"Poster 01",cat:"Poster",thumb:""},{title:"Poster 02",cat:"Poster",thumb:""},
              {title:"Poster 03",cat:"Poster",thumb:""},{title:"Poster 04",cat:"Poster",thumb:""} ] },
    { id:"social", title:"Social Media", blurb:"Posts and campaigns that stop the scroll.", ar:"1/1",
      items:[ {title:"Social 01",cat:"Campaign",thumb:""},{title:"Social 02",cat:"Campaign",thumb:""},
              {title:"Social 03",cat:"Post",thumb:""},{title:"Social 04",cat:"Post",thumb:""} ] }
  ]
};
