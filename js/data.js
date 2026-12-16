const CATEGORY_ICONS = {
  "All": "✨",
  "Home & Fixes": "🛠️",
  "Automotive": "🚗",
  "Health & Safety": "🩺",
  "Cooking": "🍳",
  "Outdoors & Knots": "🧭",
  "Money": "💰",
  "Style": "👔",
  "Social & Mindset": "💬"
};

const ITEMS = [
  // Home, Maintenance & Everyday Fixes
  { n: "1", icon: "🚽", category: "Home & Fixes", title: "Fix a toilet", text: "Understand the basic internal mechanics of how a toilet works and how to troubleshoot and fix common issues." },
  { n: "2", icon: "⚡", category: "Home & Fixes", title: "Reset a circuit breaker", text: "Know where your breaker box is and how to safely flip a tripped switch back on." },
  { n: "3", icon: "🚲", category: "Home & Fixes", title: "Remount a bike chain", text: "Put a slipped chain back onto the gears." },
  { n: "11", icon: "🧵", category: "Home & Fixes", title: "Sew a button", text: "Do basic hand-stitching for emergency wardrobe repairs." },
  { n: "12", icon: "👕", category: "Home & Fixes", title: "Iron a shirt", text: "Properly press clothes so they look sharp." },
  { n: "13", icon: "🚿", category: "Home & Fixes", title: "Restart a water heater", text: "Know how to relight a pilot light or reset a water heater when the hot water goes out." },

  // Automotive & Transport
  { n: "5", icon: "🔋", category: "Automotive", title: "Jump-start a dead car battery", text: "Locate the battery (including in trunks or under rear seats) and connect jumper cables in the proper order without crossing them." },
  { n: "6", icon: "🛞", category: "Automotive", title: "Change a flat tire", text: "Safely jack up a car and swap on a spare tire." },
  { n: "7", icon: "🕹️", category: "Automotive", title: "Drive a manual transmission", text: "Operate a stick shift in case you ever need to move or drive an older or manual car." },
  { n: "14", icon: "🏍️", category: "Automotive", title: "Ride a motorcycle", text: "Understand the fundamentals of operating a motorcycle." },

  // Health, Safety & First Aid
  { n: "4", icon: "🫀", category: "Health & Safety", title: "Perform CPR", text: "Know when and how to administer CPR to keep oxygen flowing until emergency responders arrive." },
  { n: "8", icon: "💪", category: "Health & Safety", title: "Exercise alone without equipment", text: "Maintain fitness using bodyweight routines anywhere." },
  { n: "34", icon: "🧯", category: "Health & Safety", title: "Put out a grease fire", text: "Smother a kitchen grease fire properly, and never throw water on it." },
  { n: "39", icon: "🏋️", category: "Health & Safety", title: "Lift heavy objects safely", text: "Use proper form so you do not injure your back." },

  // Cooking & Kitchen Basics
  { n: "15", icon: "🥩", category: "Cooking", title: "Cook a good steak and grill a burger", text: "Master basic temperature control on a skillet, gas grill, or charcoal grill." },
  { n: "16", icon: "🧅", category: "Cooking", title: "Dice an onion", text: "Cut an onion efficiently and safely." },
  { n: "17", icon: "🍚", category: "Cooking", title: "Cook rice", text: "Make proper stovetop rice using standard water-to-rice ratios and steaming." },

  // Outdoors, Survival & Knots
  { n: "18", icon: "🗺️", category: "Outdoors & Knots", title: "Read a map", text: "Navigate using a physical map without relying on GPS." },
  { n: "19", icon: "🧭", category: "Outdoors & Knots", title: "Find north without a compass", text: "Orient yourself using natural landmarks or the sun." },
  { n: "20", icon: "🏕️", category: "Outdoors & Knots", title: "Start and tend a campfire", text: "Build a proper fire structure and keep it burning safely." },
  { n: "24", icon: "🪢", category: "Outdoors & Knots", title: "Knot: Bowline", text: "Creates a secure loop that will not slip under load." },
  { n: "25", icon: "🪢", category: "Outdoors & Knots", title: "Knot: Alpine Butterfly Loop", text: "Isolates a damaged section of rope or creates a secure mid-line loop." },
  { n: "26", icon: "🪢", category: "Outdoors & Knots", title: "Knot: Sheet Bend", text: "Joins two ropes of different thicknesses together securely." },
  { n: "27", icon: "⛺", category: "Outdoors & Knots", title: "Knot: Taut-Line Hitch", text: "Creates an adjustable loop that holds tight under tension, ideal for tent guy-lines." },
  { n: "28", icon: "🚚", category: "Outdoors & Knots", title: "Knot: Trucker's Hitch", text: "Provides mechanical leverage to cinch down heavy cargo tightly." },

  // Money & Personal Finance
  { n: "9", icon: "📈", category: "Money", title: "Understand compound interest", text: "Grasp how exponential growth works both for investments and against you in debt." },
  { n: "10", icon: "🧾", category: "Money", title: "Understand basic taxes", text: "Know how filing works so you stay compliant and avoid overpaying." },
  { n: "14b", icon: "🔍", category: "Money", title: "Audit your bills", text: "Stop paying for vague recurring fees or subscriptions you do not understand." },

  // Style & Presentation
  { n: "35", icon: "🤵", category: "Style", title: "Dress for a wedding", text: "Follow invitation dress codes and own at least one inexpensive, well-tailored suit." },
  { n: "36", icon: "💼", category: "Style", title: "Dress for a job interview", text: "Research the company's culture and match its level of professionalism." },
  { n: "37", icon: "🧥", category: "Style", title: "Dress as an adult", text: "Stick to timeless, classic staples (think Harrison Ford's enduring style) rather than fleeting trends." },

  // Social Skills, Communication & Mindset
  { n: "21", icon: "🎩", category: "Social & Mindset", title: "Perform one solid party trick", text: "Have a fun, simple skill ready for social gatherings." },
  { n: "22", icon: "🎸", category: "Social & Mindset", title: "Play one song on an instrument", text: "Be able to play at least one song from start to finish." },
  { n: "23", icon: "😄", category: "Social & Mindset", title: "Tell one good long joke", text: "Deliver a well-paced story joke cleanly." },
  { n: "29", icon: "📝", category: "Social & Mindset", title: "Give constructive feedback", text: "Offer actionable ways to improve rather than just criticizing." },
  { n: "30", icon: "🥂", category: "Social & Mindset", title: "Give a good toast or speech", text: "Keep it brief, positive, sincere, and focused on the person being celebrated rather than yourself." },
  { n: "31", icon: "🧠", category: "Social & Mindset", title: "Memorize people's names", text: "Use a new acquaintance's name naturally in conversation right after meeting them." },
  { n: "32", icon: "🤝", category: "Social & Mindset", title: "Introduce two people properly", text: "Share both names, how you know each person, and a shared interest to spark conversation." },
  { n: "33", icon: "🙅", category: "Social & Mindset", title: "Politely decline offers", text: "Turn down invitations honestly and respectfully without making up excuses." },
  { n: "38", icon: "🗣️", category: "Social & Mindset", title: "Talk to strangers", text: "Build confidence making light, friendly small talk in everyday settings." },
  { n: "40", icon: "⚖️", category: "Social & Mindset", title: "Disagree civilly", text: "Debate or express differing views respectfully." },
  { n: "41", icon: "🙏", category: "Social & Mindset", title: "Receive compliments gracefully", text: "Say \"thank you\" sincerely instead of deflecting or self-deprecating." },
  { n: "42", icon: "🎓", category: "Social & Mindset", title: "Learn how to learn new things", text: "Cultivate the habit and willingness to continuously teach yourself unfamiliar skills." }
];
