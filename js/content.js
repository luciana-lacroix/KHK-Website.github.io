/* TEMPLATE CONTENT. Each key is one tab in the Google Sheet.
   Used (1) to create the sheet and (2) as the site's fallback if the sheet can't load.
   Text in [square brackets] still needs filling in; the site highlights it. */
var CONTENT = {
  Settings: [
    // Change the chapter name here and {chapter} updates everywhere.
    { key: "chapter", value: "Kappa" },
    // Home page hero (from the Figma design). The second line shows in gold.
    { key: "hero_title", value: "Build what’s next." },
    { key: "hero_accent", value: "Together." },
    { key: "hero_intro", value: "Kappa Eta Kappa is a co-ed engineering professional fraternity at the University of Michigan—where ambitious students grow their skills, expand their network, and find a community that lasts." },
    { key: "tagline", value: "Engineering a stronger future through professionalism and brotherhood." },
    { key: "intro", value: "Kappa Eta Kappa is a co-ed professional fraternity for students in electrical engineering, computer engineering, computer science and related fields. We are the {chapter} chapter at the University of Michigan." },
    { key: "about_chapter", value: "[Two or three sentences about the {chapter} chapter: when it started, who is in it and what a normal week looks like.]" },
    { key: "rush_term", value: "[Term and year]" },
    { key: "rush_intro", value: "[A short welcome to rush: what to expect and how people should show up.]" },
    { key: "deadline", value: "[Application deadline]" },
    { key: "applications_open", value: "no" },
    { key: "apply_link", value: "" },
    { key: "interest_form", value: "" },
    // Photos: images/name.jpg or an https:// link. Empty shows a placeholder.
    { key: "emblem", value: "" },
    { key: "who_photo", value: "" },
    { key: "join_photo", value: "" },
    { key: "photo_3", value: "" },
    { key: "address", value: "University of Michigan\nAnn Arbor, MI 48109" },
    { key: "instagram", value: "" },
    { key: "linkedin", value: "" },
    { key: "maize_pages", value: "" }
  ],
  Pillars: [
    { title: "Professional growth", text: "[How members prepare for careers: resume reviews, mock interviews, company visits.]" },
    { title: "Technical work", text: "[What members build and learn together: projects, workshops, hackathons.]" },
    { title: "Fellowship", text: "[What the friendships look like: bigs and littles, retreats, traditions.]" },
    { title: "Service", text: "[How the chapter gives back to campus and Ann Arbor.]" }
  ],
  Stats: [
    { number: "[##]", label: "Active members" },
    { number: "[##]", label: "Majors represented" },
    { number: "[##]", label: "Alumni in our network" }
  ],
  // Just the name finds a logo. Optional: domain (like ti.com) if it picks the wrong one, or logo (images/name.png).
  Companies: [{ name: "[Company]", domain: "", logo: "" }, { name: "[Company]" }, { name: "[Company]" }, { name: "[Company]" }, { name: "[Company]" }, { name: "[Company]" }],
  // Executive board: shown at the top of the Members page, 4 per row.
  Leaders: [
    { role: "President", name: "[Name]", detail: "[Major, year]", photo: "", linkedin: "" },
    { role: "Internal Vice President", name: "[Name]", detail: "[Major, year]", photo: "", linkedin: "" },
    { role: "External Vice President", name: "[Name]", detail: "[Major, year]", photo: "", linkedin: "" },
    { role: "Secretary", name: "[Name]", detail: "[Major, year]", photo: "", linkedin: "" },
    { role: "Treasurer", name: "[Name]", detail: "[Major, year]", photo: "", linkedin: "" },
    { role: "Rush Chair", name: "[Name]", detail: "[Major, year]", photo: "", linkedin: "" },
    { role: "Professional Development Chair", name: "[Name]", detail: "[Major, year]", photo: "", linkedin: "" },
    { role: "Social Chair", name: "[Name]", detail: "[Major, year]", photo: "", linkedin: "" }
  ],
  // Every member. Add or remove rows freely; the page grows to fit.
  Members: [
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" },
    { name: "[Name]", major: "[Major]", year: "[Year]", photo: "", linkedin: "" }
  ],
  Committees: [
    { name: "Professional Development", chair: "[Chair]", description: "[Resume workshops, mock interviews, career fair prep.]", activities: "[Example event]; [Example event]", photo: "" },
    { name: "Technical", chair: "[Chair]", description: "[Member projects, workshops and hackathons.]", activities: "[Example event]; [Example event]", photo: "" },
    { name: "Corporate and Alumni", chair: "[Chair]", description: "[Company relations, sponsorships and alumni networking.]", activities: "[Example event]; [Example event]", photo: "" },
    { name: "New Member Education", chair: "[Chair]", description: "[How new members are welcomed and taught.]", activities: "[Example event]; [Example event]", photo: "" },
    { name: "Academic", chair: "[Chair]", description: "[Study tables, tutoring and class advice.]", activities: "[Example event]; [Example event]", photo: "" },
    { name: "Social", chair: "[Chair]", description: "[Semi-formal, retreats and weekly hangouts.]", activities: "[Example event]; [Example event]", photo: "" },
    { name: "Philanthropy", chair: "[Chair]", description: "[Volunteering and fundraising.]", activities: "[Example event]; [Example event]", photo: "" },
    { name: "Diversity and Wellness", chair: "[Chair]", description: "[Inclusion programming and member wellbeing.]", activities: "[Example event]; [Example event]", photo: "" }
  ],
  // type "Rush" also appears on the Rush page. date must be YYYY-MM-DD; anything else shows as written.
  Events: [
    { type: "Rush", title: "Info session", date: "[Date]", time: "[Time]", location: "[Location]", description: "[What happens here, and what to wear.]", link: "" },
    { type: "Rush", title: "Meet the members", date: "[Date]", time: "[Time]", location: "[Location]", description: "[What happens here.]", link: "" },
    { type: "Rush", title: "Professional night", date: "[Date]", time: "[Time]", location: "[Location]", description: "[What happens here.]", link: "" },
    { type: "Professional", title: "[Workshop or company visit]", date: "[Date]", time: "[Time]", location: "[Location]", description: "[Details]", link: "" },
    { type: "Social", title: "[Social event]", date: "[Date]", time: "[Time]", location: "[Location]", description: "[Details]", link: "" },
    { type: "Service", title: "[Volunteer event]", date: "[Date]", time: "[Time]", location: "[Location]", description: "[Details]", link: "" }
  ],
  FAQ: [
    { question: "What is a professional fraternity?", answer: "It is a fraternity built around a shared field. KHK brings together students in electrical and computer engineering, computer science and related fields, and is co-ed." },
    { question: "Am I eligible?", answer: "KHK membership is for students in electrical engineering, computer engineering, computer science and related disciplines. [Add the chapter's year, GPA and other requirements.]" },
    { question: "What is rushing?", answer: "Rush is the time to meet members and see whether KHK suits you. [Describe how the chapter runs it.]" },
    { question: "How do I join?", answer: "[List the steps from first event to initiation.]" },
    { question: "How much time does it take?", answer: "[Hours per week as a rush, new member and active.]" },
    { question: "Does KHK haze?", answer: "[State the chapter's hazing policy.]" },
    { question: "Are there dues?", answer: "[Amount, and any financial help available.]" }
  ],
  // type: short or long. required: yes or no.
  Questions: [
    { question: "Why do you want to join KHK?", type: "long", required: "yes" },
    { question: "Tell us about something you built or worked hard on.", type: "long", required: "yes" },
    { question: "[Add your own question or delete this row]", type: "short", required: "no" }
  ],
  Contacts: [
    { label: "General", email: "[Email]" },
    { label: "Rush", email: "[Email]" },
    { label: "Corporate", email: "[Email]" }
  ]
};
