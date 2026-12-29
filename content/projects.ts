export const projects = {
  rks: {
    name: "RKS Jewellers",
    page: "/work/rks-jewellers",
    live: "https://www.rksjewellers.com",
    description:
      "An online shop, staff dashboard and API for a gold seller in Nepal, built alone from the first screen to deployment.",
  },
  vybe: {
    name: "Vybe",
    page: "/work/vybe",
    live: "https://vybe-7cxc.onrender.com/",
    code: "https://github.com/RonakKedia7/vybe",
    description: "A social app with posts, 24-hour stories and live chat that survives reloads, extra tabs and lost replies.",
  },
  scorehive: { name: "ScoreHive", code: "https://github.com/RonakKedia7/scorehive" },
  echo: { name: "Echo", code: "https://github.com/RonakKedia7/twitter-clone" },
} as const;

/** The three RKS rules shown on the homepage. */
export const goldRules = [
  { title: "The price moves", text: "It follows the daily Nepal gold board rate." },
  { title: "The price holds", text: "Checkout locks it for three minutes." },
  { title: "Stock is reserved", text: "Two customers can’t buy the same last piece." },
];
