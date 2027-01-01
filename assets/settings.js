/* ============================================================
   SETTINGS. This is the only file you need to edit.
   Keep the quote marks. Leave a value as "" to switch it off.
   Nothing written here is shown to visitors as a note.
   ============================================================ */
const SITE = {
  whatsapp:  "2348160932148",             // digits only, country code first
  email:     "petrossoft.dgt@gmail.com",
  instagram: "petrossoftdgtl",
  behance:   "oyatowopetero",

  // Sends the project form straight to your inbox. README.md has the steps.
  // The form uses WhatsApp and email until all three are filled.
  emailjs: {
    serviceId:  "",
    templateId: "",
    publicKey:  ""                        // the PUBLIC key only, never the private one
  },

  // Turns on the automatic Google scan on the link check page. Steps in README.md.
  pagespeedKey: "",

  // Optional. Adds a "Visit the store" link to the Shopify work.
  storeUrl: "",

  // Reels shown behind the top of the page, in the reel shelf and in the footer.
  // still: a picture in the work folder. video: "" until you add the file, then
  // "work/name.mp4" (under 8 MB, no sound needed). post: the Instagram reel code.
  reels: [
    { still: "work/zobo-bottle.jpg", video: "", post: "Dhiq5mvNFmO", title: "GoldenCrest Zobo", kind: "AI concept reel" },
    { still: "work/newyear.jpg", video: "work/newyear.mp4", post: "DhoDicrN3ef", title: "New Year, miniature town", kind: "AI reel" },
    { still: "work/chewmoore-jar.jpg", video: "work/chewmoore-jar.mp4", post: "Dhk-lPxNXCg", title: "Chewmoore Snacks", kind: "AI product reel" },
    { still: "work/fragrance.jpg", video: "work/fragrance.mp4", post: "DhpNL_2NhGe", title: "Tabitha Heavenly Fragrance", kind: "New Year commercial" },
    { still: "work/puffpuff.jpg", video: "", post: "DhkxIAoN2yQ", title: "GoldenCrest puff-puff", kind: "AI concept reel" },
    { still: "work/chewmoore-pour.jpg", video: "work/chewmoore-pour.mp4", post: "DhnD4gYtLbm", title: "Chewmoore Snacks, the pour", kind: "AI product reel" },
    { still: "work/zobo-kitchen.jpg", video: "work/zobo-kitchen.mp4", post: "DhnOTLdtwKw", title: "Zobo in the kitchen", kind: "AI concept reel" },
    { still: "work/puffpuff-tray.jpg", video: "", post: "DhiuNg9N3ie", title: "Puff-puff and Zobo", kind: "AI concept reel" },
    { still: "work/zobo-fridge.jpg", video: "work/zobo-fridge.mp4", post: "Dhlj-H0tTrF", title: "The last bottle", kind: "AI concept reel" },
    { still: "work/perfume-screen.jpg", video: "", post: "DhkF-3rt5A8", title: "Product photo to video ad", kind: "AI reel" },
  ],

  // "Send photos. Get an ad." section. post: the reel code of one reel listed above.
  // photos: leave empty to show drawings. Add only the photos that ad was really made
  // from, for example ["work/front.jpg", "work/back.jpg", "work/side.jpg"].
  example: { post: "Dhiq5mvNFmO", photos: [] },

  // Your ads and sites. The section appears once there is one entry.
  // Video: { file: "work/ad-1.mp4", poster: "work/ad-1.jpg", title: "Product name", note: "AI commercial, 15 seconds" },
  // Image: { file: "work/site-1.jpg", title: "Client name", note: "Website" },
  work: [
  ],

  // Real client words only. The section appears once there is one entry.
  // { quote: "What they said", name: "Their name", role: "Their business" },
  reviews: [
  ]
};

/* END OF FILE. If this line is missing on GitHub, the file was cut off. Upload it again instead of pasting. */
