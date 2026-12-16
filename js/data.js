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

// Cards are numbered automatically by their position in this list.
const ITEMS = [
  // Home, Maintenance & Everyday Fixes
  { icon: "🚽", category: "Home & Fixes", title: "Fix a toilet", text: "Understand the basic internal mechanics of how a toilet works and how to troubleshoot and fix common issues." },
  { icon: "⚡", category: "Home & Fixes", title: "Reset a circuit breaker", text: "Know where your breaker box is and how to safely flip a tripped switch back on." },
  { icon: "🚲", category: "Home & Fixes", title: "Remount a bike chain", text: "Put a slipped chain back onto the gears." },
  { icon: "🧵", category: "Home & Fixes", title: "Sew a button", text: "Do basic hand-stitching for emergency wardrobe repairs." },
  { icon: "👕", category: "Home & Fixes", title: "Iron a shirt", text: "Properly press clothes so they look sharp." },
  { icon: "🚿", category: "Home & Fixes", title: "Restart a water heater", text: "Know how to relight a pilot light or reset a water heater when the hot water goes out." },
  { icon: "🔌", category: "Home & Fixes", title: "Fix an electrical plug", text: "Safely rewire or replace a damaged plug, with the power unplugged and the wires connected correctly." },
  { icon: "🌐", category: "Home & Fixes", title: "Patch a network cable", text: "Crimp an Ethernet connector onto a cable or make a replacement patch cable when one breaks." },

  // Automotive & Transport
  { icon: "🔋", category: "Automotive", title: "Jump-start a dead car battery", text: "Locate the battery (including in trunks or under rear seats) and connect jumper cables in the proper order without crossing them." },
  { icon: "🛞", category: "Automotive", title: "Change a flat tire", text: "Safely jack up a car and swap on a spare tire." },
  { icon: "🕹️", category: "Automotive", title: "Drive a manual transmission", text: "Operate a stick shift in case you ever need to move or drive an older or manual car." },
  { icon: "🏍️", category: "Automotive", title: "Ride a motorcycle", text: "Understand the fundamentals of operating a motorcycle." },

  // Health, Safety & First Aid
  { icon: "🫀", category: "Health & Safety", title: "Perform CPR", text: "Know when and how to administer CPR to keep oxygen flowing until emergency responders arrive." },
  { icon: "💪", category: "Health & Safety", title: "Exercise alone without equipment", text: "Maintain fitness using bodyweight routines anywhere." },
  { icon: "🧯", category: "Health & Safety", title: "Put out a grease fire", text: "Smother a kitchen grease fire properly, and never throw water on it." },
  { icon: "🏋️", category: "Health & Safety", title: "Lift heavy objects safely", text: "Use proper form so you do not injure your back." },

  // Cooking & Kitchen Basics
  { icon: "🥩", category: "Cooking", title: "Cook a good steak and grill a burger", text: "Master basic temperature control on a skillet, gas grill, or charcoal grill." },
  { icon: "🧅", category: "Cooking", title: "Dice an onion", text: "Cut an onion efficiently and safely." },
  { icon: "🍚", category: "Cooking", title: "Cook rice", text: "Make proper stovetop rice using standard water-to-rice ratios and steaming." },

  // Outdoors, Survival & Knots
  { icon: "🗺️", category: "Outdoors & Knots", title: "Read a map", text: "Navigate using a physical map without relying on GPS." },
  { icon: "🧭", category: "Outdoors & Knots", title: "Find north without a compass", text: "Orient yourself using natural landmarks or the sun." },
  { icon: "🏕️", category: "Outdoors & Knots", title: "Start and tend a campfire", text: "Build a proper fire structure and keep it burning safely." },
  { icon: "🪢", category: "Outdoors & Knots", title: "Tie some basic knots", text: "Know how to tie a few basic knots for securing loads, making loops and joining rope." },

  // Money & Personal Finance
  { icon: "📈", category: "Money", title: "Understand compound interest", text: "Grasp how exponential growth works both for investments and against you in debt." },
  { icon: "🧾", category: "Money", title: "Understand basic taxes", text: "Know how filing works so you stay compliant and avoid overpaying." },
  { icon: "🔍", category: "Money", title: "Audit your bills", text: "Stop paying for vague recurring fees or subscriptions you do not understand." },

  // Style & Presentation
  { icon: "🤵", category: "Style", title: "Dress for a wedding", text: "Follow invitation dress codes and own at least one inexpensive, well-tailored suit." },
  { icon: "💼", category: "Style", title: "Dress for a job interview", text: "Research the company's culture and match its level of professionalism." },
  { icon: "🧥", category: "Style", title: "Dress as an adult", text: "Stick to timeless, classic staples (think Harrison Ford's enduring style) rather than fleeting trends." },

  // Social Skills, Communication & Mindset
  { icon: "🎩", category: "Social & Mindset", title: "Perform one solid party trick", text: "Have a fun, simple skill ready for social gatherings." },
  { icon: "🎸", category: "Social & Mindset", title: "Play one song on an instrument", text: "Be able to play at least one song from start to finish." },
  { icon: "😄", category: "Social & Mindset", title: "Tell one good long joke", text: "Deliver a well-paced story joke cleanly." },
  { icon: "📝", category: "Social & Mindset", title: "Give constructive feedback", text: "Offer actionable ways to improve rather than just criticizing." },
  { icon: "🥂", category: "Social & Mindset", title: "Give a good toast or speech", text: "Keep it brief, positive, sincere, and focused on the person being celebrated rather than yourself." },
  { icon: "🧠", category: "Social & Mindset", title: "Memorize people's names", text: "Use a new acquaintance's name naturally in conversation right after meeting them." },
  { icon: "🤝", category: "Social & Mindset", title: "Introduce two people properly", text: "Share both names, how you know each person, and a shared interest to spark conversation." },
  { icon: "🙅", category: "Social & Mindset", title: "Politely decline offers", text: "Turn down invitations honestly and respectfully without making up excuses." },
  { icon: "🗣️", category: "Social & Mindset", title: "Talk to strangers", text: "Build confidence making light, friendly small talk in everyday settings." },
  { icon: "⚖️", category: "Social & Mindset", title: "Disagree civilly", text: "Debate or express differing views respectfully." },
  { icon: "🙏", category: "Social & Mindset", title: "Receive compliments gracefully", text: "Say \"thank you\" sincerely instead of deflecting or self-deprecating." },
  { icon: "🎓", category: "Social & Mindset", title: "Learn how to learn new things", text: "Cultivate the habit and willingness to continuously teach yourself unfamiliar skills." }
].map((item, i) => ({ ...item, n: i + 1 }));
