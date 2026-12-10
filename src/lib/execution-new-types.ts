/**
 * EXECUTION CONTENT FOR THE NEWER BUSINESS TYPES
 * Dropshipping / Print on demand, AI services, AI-made products, Affiliate / UGC / Creator.
 * Same shape as the originals in execution-helpers.ts.
 * No income promises: every plan is about actions, not results.
 */

import type { RealityCheck } from './execution-helpers';

export type NewKind = 'dropship' | 'aiservice' | 'aiproduct' | 'creator';

export const NEW_FIRST_48_HOURS: Record<NewKind, { day1: string[]; day2: string[] }> = {
  dropship: {
    day1: [
      '9:00 AM – Pick ONE niche and ONE buyer (example: dog moms, nurses, new homeowners). Write them down. A store for everyone sells to no one.',
      '10:00 AM – Search TikTok, Pinterest and Etsy for your niche. Screenshot 10 products that already have lots of saves, comments or reviews.',
      '11:30 AM – Choose 3 to 5 products. Check each one: can it ship in under 10 days, is the supplier rated well, is there room for at least a 30% profit after costs.',
      '12:30 PM – Lunch.',
      '1:30 PM – Order a sample of your top product to your own address. Never sell something you have not seen in real life.',
      '2:30 PM – Open your store (Shopify trial, or print on demand through Printful or Printify). Connect one supplier or app.',
      '4:00 PM – Write your own product page: one clear headline, 5 benefits, a size or shipping note. Do not copy the supplier text word for word.',
      '5:30 PM – Write your shipping time and returns policy in plain words. Honest delivery times protect you from refunds and chargebacks.',
      '6:30 PM – Make your store name and logo match your niche, then place a test order to check the checkout works.',
    ],
    day2: [
      '8:00 AM – Film 3 short videos using supplier clips or your own phone: the problem, the product in use, and a simple "link in bio".',
      '10:00 AM – Post video 1 to TikTok and Reels. Post video 2 to Pinterest as a pin that links to your product page.',
      '11:30 AM – Join 5 Facebook groups or subreddits where your buyer hangs out. Read before posting. Do not spam links.',
      '12:30 PM – Lunch.',
      '1:30 PM – Message 10 people you know who fit your niche. Ask what they think of the product and if they would buy it.',
      '3:00 PM – Check your video views. Which hook kept people watching past 3 seconds? Make 2 more in that style.',
      '4:30 PM – Set a small test budget you can afford to lose (even $5 to $10 a day) ONLY if videos already get views. Never start with ads.',
      '6:00 PM – Journal: views, clicks, add to carts, orders. A store is a test. Write what you will change tomorrow.',
    ],
  },
  aiservice: {
    day1: [
      '9:00 AM – Pick ONE type of local business and ONE problem to solve (example: dental offices missing calls, salons with no online booking).',
      '10:00 AM – Write your offer in one sentence: "I help [business type] [get result] with [AI tool], so they [benefit]."',
      '11:00 AM – Set up one demo you can show in 2 minutes (an AI receptionist, a chatbot, an automated follow-up text). Use a tool you can already run.',
      '12:00 PM – Lunch.',
      '1:00 PM – Build a list of 20 local businesses that fit. Add owner name, phone or Instagram, and one thing they could improve.',
      '2:30 PM – Call or visit 5 businesses on your list as a customer first. Notice what happens when they miss a call or a message. Take notes.',
      '4:00 PM – Write one simple page or PDF: the problem, what you set up, what it costs, how long it takes. No jargon.',
      '5:00 PM – Decide your first price. A starter setup plus a monthly fee for upkeep is common. Say it out loud so it stops feeling scary.',
      '6:00 PM – Send your first 5 personal messages to owners offering to show the demo. Use the script in the First Sale Room.',
    ],
    day2: [
      '8:00 AM – Follow up with every owner who replied. Answer questions in plain words, not tech words.',
      '9:30 AM – Offer one free or heavily discounted pilot to one business in exchange for honest feedback and a testimonial you can use.',
      '11:00 AM – Record a 60-second video showing your demo working. Post it on Instagram and LinkedIn.',
      '12:30 PM – Lunch.',
      '1:30 PM – Message 10 more owners. Mention something specific about THEIR business so it does not read like a mass message.',
      '3:00 PM – Write down what you promise and what you do not. Never promise sales numbers. Promise the work you will do.',
      '4:30 PM – Draft a simple agreement: what you set up, what they pay, how to cancel. Have it checked before you use it with clients.',
      '6:00 PM – Journal: replies, calls booked, objections you heard. Your next script comes from those objections.',
    ],
  },
  aiproduct: {
    day1: [
      '9:00 AM – Pick ONE buyer and ONE use (example: teachers who need classroom printables, small shops that need caption prompts). Write it down.',
      '10:00 AM – Search Etsy and Gumroad for your idea. Note what already sells, what the reviews complain about, and how you can make yours clearer.',
      '11:30 AM – Create your first 10 pieces with your AI tools (prompt pack entries, art prints, pages, templates). Keep a note of every prompt you used.',
      '12:30 PM – Lunch.',
      '1:30 PM – Edit by hand. Remove anything odd, wrong or off brand. Check hands, text, spelling and facts. AI output is a first draft, not a finished product.',
      '3:00 PM – Check the rules: read the terms of your AI tool about selling what you make, and the platform rules about AI content. Some places require you to say it is AI generated.',
      '4:00 PM – Package it: a cover image, a short "what you get" list, a how to use page. Make it look like one clear product.',
      '5:30 PM – Upload to Stan Store, Gumroad or Etsy. Price it simply and add 3 preview images.',
      '6:30 PM – Send the link to 5 friends who fit your buyer and ask them to read your listing and tell you what is confusing.',
    ],
    day2: [
      '8:00 AM – Make 3 short videos showing the product being used: a screen recording, a flip through, and one "how I made it".',
      '10:00 AM – Post to TikTok, Reels and Pinterest. Pin the best one.',
      '11:30 AM – Share in 3 communities where your buyer already hangs out. Offer value first and follow each group\'s rules.',
      '12:30 PM – Lunch.',
      '1:30 PM – Make a free mini version (5 prompts, 3 pages, 1 print) to use as a free sample in exchange for an email.',
      '3:00 PM – Reply to every comment and message. Questions are product ideas.',
      '4:30 PM – Make a second, slightly different product from what people asked about.',
      '6:00 PM – Journal: views, saves, sales. Which piece got saved most? Make more like it.',
    ],
  },
  creator: {
    day1: [
      '9:00 AM – Choose your lane: affiliate (you share links and earn commission), UGC (you make videos and photos FOR brands), or both. Pick one to start.',
      '10:00 AM – Pick ONE niche you actually use and talk about naturally (skin care, home, pets, tech). People can tell when you fake it.',
      '11:00 AM – Film 3 short videos using products you already own: a real review, a "how I use it" and a "before and after". Use natural light.',
      '12:00 PM – Lunch.',
      '1:00 PM – Affiliate: join 2 programs you qualify for (TikTok Shop Affiliate, Amazon Influencer, or a brand\'s own program) and read the commission and disclosure rules.',
      '2:30 PM – UGC: put your 3 videos in one simple portfolio page or folder link, with your niche and your rate written on it.',
      '4:00 PM – Write the disclosure you will use on every post that has a link or a gift ("#ad", "affiliate link"). Honest disclosure is required.',
      '5:00 PM – Make a list of 20 small brands in your niche. Find the contact for their marketing or founder.',
      '6:00 PM – Send 5 pitches (UGC) or post your first affiliate video with your link (affiliate). Use the script in the First Sale Room.',
    ],
    day2: [
      '8:00 AM – Reply to every comment and message. Real conversation helps your videos spread.',
      '9:30 AM – Post 2 more videos. Open with the problem in the first 2 seconds.',
      '11:00 AM – Send 10 more pitches. Mention one real thing you liked about their product.',
      '12:30 PM – Lunch.',
      '1:30 PM – Ask any brand that replied for details: how many videos, how long, what rights, what price, when paid. Get it in writing.',
      '3:00 PM – Check which videos got watched to the end. Copy the opening line of the best one.',
      '4:30 PM – Offer one starter UGC package at a fair first price so you can get your first testimonial.',
      '6:00 PM – Journal: views, clicks, replies, pitches sent. Plan the next 5 videos.',
    ],
  },
};

export const NEW_FIRST_SALE_SCRIPTS: Record<NewKind, { script: string; context: string }> = {
  dropship: {
    script: `Hey [Name]!

I just opened a little store with [product type] for [specific person, example: dog moms]. I thought of you because [reason].

Here is what makes this one different:
• [one real benefit]
• Honest delivery time: [X to Y days]
• Easy returns if it is not right

Would you take a look and tell me what you think? [link]

If you like it, the first 3 orders get [discount or small bonus].

[Your name]`,
    context: 'Send to friends and family who fit your niche. Ask for honest feedback first and a sale second. Always state the real delivery time so nobody is surprised.',
  },
  aiservice: {
    script: `Hi [Owner name],

I called [Business name] yesterday as a customer and [specific thing you noticed, example: nobody picked up after 5pm].

I help [business type] set up AI that [specific job, example: answers calls after hours and books appointments], so they stop losing customers who do not leave a message.

Could I show you a 2 minute demo this week? No pressure, and no tech knowledge needed on your side.

[Your name]
[Phone or link]`,
    context: 'Send to owners, not front desk staff. One specific observation about THEIR business beats any general pitch. Never promise a sales number, promise the setup you will do.',
  },
  aiproduct: {
    script: `Hey [Name]!

I made [product name]: [what it is in one line] for [specific person].

It is [format, example: 50 caption prompts you can copy and paste] and it is ready to use right after you buy it. It was made with AI and edited by me so it sounds natural.

First 3 buyers get [bonus or discount]. Here is the link: [link]

Would love to know what you think!

[Your name]`,
    context: 'Be upfront that AI helped make it. Buyers respect honesty, and some platforms require it. Focus on the result they get, not the tool.',
  },
  creator: {
    script: `Hi [Brand or founder name],

I have been using [product] for [time] and made a short video showing how I use it: [link to your video].

I make UGC videos for brands in [niche], with natural light and a real voice (no actors). I would love to make 1 to 3 videos for [Brand] that you can use on your page or in ads.

My starter package is [price] for [number] videos. Would you like me to send details?

[Your name]
[Portfolio link]`,
    context: 'Lead with a real video you already made. Brands say yes to proof. For affiliate, skip the pitch: post an honest video with your link and disclose it clearly.',
  },
};

export const NEW_SALES_PAGE_OUTLINES: Record<NewKind, string> = {
  dropship: `
YOUR PRODUCT PAGE OUTLINE

1. HEADLINE: Name the buyer and the problem. ("The cozy blanket dog moms actually wash.")
2. HERO IMAGE OR VIDEO: The product in real use, not a plain supplier photo.
3. THE PROBLEM: Two sentences in your buyer's own words.
4. BENEFITS (not features): 5 short lines. "Fits any size" beats "100% polyester."
5. REAL DETAILS: Size, material, what is in the box.
6. SHIPPING: Honest delivery time, written clearly above the buy button.
7. RETURNS: Plain words. It builds trust.
8. FAQ: 4 questions you already got from friends.
9. BUY BUTTON: One. Repeat it at the bottom.
`,
  aiservice: `
YOUR SERVICE PAGE OUTLINE

1. HEADLINE: "[Business type] AI setup that [specific job]." Be specific.
2. THE PROBLEM: What it costs them when it is not handled (missed calls, slow replies).
3. WHAT YOU SET UP: Three steps in plain words. No tool names unless they ask.
4. A 60 SECOND DEMO: Video or recorded call of it working.
5. WHAT IT COSTS: Setup fee plus monthly upkeep. Show it clearly.
6. HOW LONG: A realistic start to finish time.
7. WHAT YOU DO NOT PROMISE: Be clear you set it up and support it, you do not guarantee sales.
8. PROOF: One pilot client quote, even a small one.
9. BOOK A CALL: One button.
`,
  aiproduct: `
YOUR LISTING OUTLINE

1. TITLE: Say what it is and who it is for. ("50 AI caption prompts for bakeries.")
2. PREVIEW IMAGES: 3 to 5 showing exactly what they get.
3. WHAT YOU GET: A short list: format, number of items, how it is delivered.
4. HOW TO USE IT: Three steps.
5. WHO IT IS FOR: And who it is not for.
6. HONEST NOTE: One line saying AI helped create it and you edited it.
7. LICENSE: Personal use or commercial use. Say it clearly.
8. FAQ: Refunds, file types, support.
9. BUY BUTTON.
`,
  creator: `
YOUR PORTFOLIO OR LINK PAGE OUTLINE

1. HEADLINE: "UGC videos for [niche] brands" or "Honest picks for [niche]."
2. YOUR 3 BEST VIDEOS: Put the strongest first.
3. WHO YOU ARE: Two lines. Real face, real voice.
4. WHAT BRANDS GET: Number of videos, length, formats, raw footage, turnaround time.
5. RIGHTS: Say how long they can use it and where. Put it in writing.
6. PACKAGES: Starter, Standard, Full. One price each.
7. FOR AFFILIATE: Your top 3 picks with an honest reason each and a clear "affiliate link" note.
8. CONTACT: One email or button.
`,
};

export const NEW_REALITY_CHECKS: Record<NewKind, RealityCheck> = {
  dropship: {
    trapName: 'The Ad Money Trap',
    trapEmoji: '📦',
    content: `
Anyone can open a store. Very few people can make it profitable.

The Trap:
You find a cool product, build a store in a weekend, spend your budget on ads, and get nothing back. The money is gone and the product is not special.

Reality Check:
• The product is the easy part. Marketing and trust are the work.
• Long shipping times lead to refunds, bad reviews and chargebacks. Be honest about delivery.
• Margins are thin after product cost, shipping, fees and ads. Do the math BEFORE you launch.
• You are responsible for the customer even if the supplier ships it. Keep proof and answer messages fast.
• Never copy someone else's brand images or text. Check the product is allowed to be sold.
• Many first stores make no sales. Treat the first one as a test you can afford to lose.

What Actually Works:
1. Pick one narrow niche, not a general store.
2. Order the product yourself first.
3. Get views with free videos BEFORE you spend on ads.
4. Start with a tiny test budget you can lose.
5. Build an email list so you do not rent every customer.

Your Mantra:
"Test small, learn fast, and never spend money I cannot afford to lose."
    `,
  },
  aiservice: {
    trapName: 'The Hype Trap',
    trapEmoji: '🤖',
    content: `
AI is everywhere right now, and so are people selling it. Owners are tired of hype.

The Trap:
You learn a lot of tools, make a fancy pitch, and talk about technology. The owner just wants to know: will this save me time, and will it be reliable?

Reality Check:
• Owners buy a solved problem, not an AI tool. Lead with the problem.
• Things break. You are selling setup AND support. Plan for upkeep and fix things fast.
• Never promise sales numbers or results you do not control.
• Be careful with customer data. Know what each tool stores, and ask for permission when needed.
• Recording or texting customers has rules (call recording notice, text consent). Check the rules where you and your client live.
• Tool prices and features change. Keep a buffer in your monthly price.
• You need a simple written agreement. Have it checked before you use it.

What Actually Works:
1. Pick one business type and one problem.
2. Show a working demo in 2 minutes.
3. Start with one small pilot and get a real testimonial.
4. Charge a setup fee plus a monthly fee for support.
5. Keep your promises small and your delivery reliable.

Your Mantra:
"I sell a solved problem, not a tool."
    `,
  },
  aiproduct: {
    trapName: 'The Sea of Sameness Trap',
    trapEmoji: '🌊',
    content: `
AI makes it easy to create. It also makes it easy for everyone else to create the exact same thing.

The Trap:
You generate a pile of art, prompts or pages, upload them, and wait. They look like thousands of other listings, so nobody stops to buy.

Reality Check:
• Anything AI makes in one click, others can make too. Your edge is your taste, your niche and your edits.
• Check what your AI tool allows. Some limit commercial use, and some platforms require you to say it is AI generated.
• Quality control is your job. Wrong facts, odd hands and typos kill trust.
• Do not copy living artists' styles or use brand names, characters or celebrities in your products.
• Check copyright rules for AI work where you sell. They are still changing.
• Pretending it is hand made is not worth it. Be honest.

What Actually Works:
1. Make it for ONE specific buyer, not everyone.
2. Edit by hand and add your own voice.
3. Make a clean cover and clear previews.
4. Offer a free sample to collect emails.
5. Listen to buyer questions and build the next product from them.

Your Mantra:
"AI is my first draft. My taste is the product."
    `,
  },
  creator: {
    trapName: 'The Free Work Trap',
    trapEmoji: '🎥',
    content: `
Creating content for brands and earning from links is real. It is also slow at first and mostly unpaid until it clicks.

The Trap:
You post a lot, add a lot of links, and earn very little. Or you say yes to lots of "exposure" and free products, and never get paid.

Reality Check:
• Affiliate earnings depend on views AND trust. Spammy links lose both.
• You must disclose affiliate links and gifted products. It is required and it protects you.
• UGC is a service: agree on number of videos, edits, rights, price and payment date in writing BEFORE you film.
• Do not give away your raw files or unlimited usage rights for a small fee.
• Platforms change their programs and payouts. Do not depend on only one.
• Only promote what you would use. Your audience can tell.

What Actually Works:
1. Pick one niche and make it easy to remember you.
2. Build a small portfolio of 3 great videos.
3. Pitch brands with a video you already made for them.
4. Raise your price after each 3 happy clients.
5. Keep a simple sheet of pitches, replies and payments.

Your Mantra:
"My trust is my product, and I get paid for my work."
    `,
  },
};
