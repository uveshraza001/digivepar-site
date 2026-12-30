/* EDIT PRICES, PHONES AND SERVICES HERE. Every page reads this file. */
window.DV = {
  whatsapp: "918780611515",
  phones: ["+91 87806 11515"],
  offerEnds: "2027-05-31",
  formKey: "39adf239-0c3e-4384-8ef3-f23c4cebcc55",          /* Free key from web3forms.com. Entries are emailed to the address you register there. Empty = WhatsApp only. */
  email: "",            /* e.g. "hello@yourdomain.com". Leave empty to hide. */
  reviewUrl: "",        /* your Google review link. Leave empty to hide. */
  analyticsToken: "",   /* Cloudflare Web Analytics token. Leave empty to keep analytics off. */
  testimonials: [],     /* e.g. { name: "Ramesh Patel", business: "Patel Textiles", area: "Ring Road, Surat", text: "..." } */
  launch:  { setup: 9999,  monthly: 1500 },
  regular: { setup: 14999, monthly: 2000 },
  types: { shop: "Shop or showroom", trade: "Textile, wholesale or factory", food: "Food or restaurant",
           care: "Salon, gym or clinic", coach: "Coaching or classes", service: "Other service" },
  groups: { sell: "Sell more", manage: "Manage money and work", special: "For your type of business", web: "Website and setup", team: "Help for your team" },
  /* id, group, name, description, one-time price (null = custom quote), monthly, suited business types ("" = all) */
  addons: [
    ["catalog","sell","QR catalog and UPI payment page","Product list with UPI QR and an order button.",1500,0,"shop food trade"],
    ["directory","sell","Directory listings","JustDial, IndiaMART and other directories.",1500,0,""],
    ["social","sell","Social media care","Page setup and 8 posts a month.",2000,1500,""],
    ["ads","sell","Google and social ads setup","One campaign set up. Ad spend is extra.",2000,0,""],
    ["online","sell","Online selling setup","Marketplace or ONDC seller onboarding help.",3500,0,"shop trade food"],
    ["export","sell","B2B and export catalogue","Product catalogue for bulk and overseas buyers.",3500,0,"trade"],
    ["wabot","sell","WhatsApp order bot","Takes simple orders on WhatsApp.",null,0,"shop food trade"],
    ["logo","sell","Logo and branding kit","Logo, visiting card and letterhead design.",2500,0,""],
    ["photo","sell","Product or shop photo shoot","Up to 20 edited photos shot on a mobile phone.",2000,0,""],
    ["reels","sell","Short reels","4 short reels a month for Instagram and Facebook.",0,2500,""],
    ["broadcast","sell","WhatsApp broadcast campaigns","2 offer or festival broadcasts a month to your customer list.",0,1000,""],
    ["adsmgmt","sell","Google Ads management","Monthly campaign care after setup. Ad spend is extra.",0,2500,""],
    ["seo","sell","Local SEO","Area keywords and Google Maps improvements every month.",0,2000,""],
    ["qrmenu","sell","QR menu","Scan-and-view menu page for restaurants and cafes.",1500,0,"food"],
    ["paylink","sell","Payment link setup","Online payment link or page. Gateway charges are extra.",1500,0,""],
    ["customers","manage","Customer list and reminders","Birthday and repeat-purchase reminders.",2000,0,"shop care food service"],
    ["gst","manage","GST invoice generator","GST invoice PDF, for GST-registered businesses.",3000,0,"shop trade service"],
    ["udhari","manage","Payment due (udhari) tracker","Dues list and follow-up reminders.",3000,0,"shop trade service coach"],
    ["stock","manage","Stock tracker","Stock in, stock out and a low-stock list.",3500,0,"shop trade food"],
    ["staff","manage","Staff attendance and salary","Attendance and salary calculation sheet.",2500,0,""],
    ["crm","manage","Sales enquiry CRM","Leads, follow-up dates and order status.",3500,0,"trade service coach"],
    ["purchase","manage","Purchase and supplier tracker","Supplier rates, orders and payments due.",2500,0,"shop trade food"],
    ["profit","manage","Sales, expense and profit report","A simple dashboard of your daily entries.",3000,0,""],
    ["dispatch","manage","Order and dispatch tracker","For wholesalers, traders and manufacturers.",3500,0,"trade"],
    ["custom","manage","Custom CRM or software","Built around the way you work.",null,0,""],
    ["digitise","manage","Digitise old records","Udhari register, customer lists and stock books into sheets. Starting price; final quote after we see the records.",2000,0,""],
    ["sheets","manage","Google Sheets dashboard","Your sheet with totals, charts and filters.",3000,0,""],
    ["booking","special","Appointment booking","Booking form and schedule.",2500,0,"care service coach"],
    ["jobwork","special","Textile job work tracker","Lots, job workers, returns and balances.",4000,0,"trade"],
    ["fees","special","Coaching fee manager","Student list, fee dues and receipts.",3000,0,"coach"],
    ["loyalty","special","Salon, gym and clinic loyalty","Visits, packages and renewal reminders.",2500,0,"care"],
    ["gem","special","GeM registration help","Seller profile and product listing support.",2500,0,"trade service"],
    ["textilecat","special","Textile design catalogue","Design-wise catalogue to share on WhatsApp.",3500,0,"trade"],
    ["jewel","special","Jewellery price calculator","Calculator with your daily rate and making charges. You update the rate.",4000,0,"shop"],
    ["domain","web","Domain, hosting and business email","We buy and connect your domain and set up a business email. Domain and mailbox charges are extra.",1500,0,""],
    ["page","web","Extra page","About, Gallery, Products or any other page, each.",1000,0,""],
    ["maint","web","Site maintenance plan","Updates, backup and security check.",0,500,""],
    ["training","team","Owner and staff training","A 2-hour session in Gujarati or Hindi.",1500,0,""],
    ["language","team","Extra language version","Website text in Gujarati, Hindi or English.",1500,0,""]
  ]
};
