// Auto-generated long-form blog content for Crafted Kitchen & Bath.
// Each entry powers a /blog/[slug] route and the blog listing cards.

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type BlogArticle = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  /** Real project photo for the card and the article header. */
  image: string;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  readMinutes: number;
  body: BlogBlock[];
  related: { label: string; href: string }[];
};

export const blogArticles: BlogArticle[] = [
  {
    slug: "kitchen-remodel-cost-tampa-bay",
    title: "How Much Does a Kitchen Remodel Cost in Tampa Bay? (2026 Guide)",
    category: "Cost Guides",
    excerpt:
      "A clear, honest look at what kitchen remodels cost in the Tampa Bay area in 2026 — what drives the price and how to budget with confidence.",
    image: "/images/wp/IMG_2580-scaled.jpeg",
    imageAlt: "Two-tone kitchen with brass pendants remodeled by Crafted Kitchen and Bath in Oldsmar, Florida",
    metaTitle: "Kitchen Remodel Cost in Tampa Bay (2026 Guide)",
    metaDescription:
      "What does a kitchen remodel cost in Tampa Bay in 2026? Realistic budget ranges, the factors that move the price, and how to plan. Free in-home estimates.",
    readMinutes: 8,
    body: [
      { type: "p", text: "It is the first question almost every homeowner asks us, and it is a fair one: how much does a kitchen remodel actually cost? The honest answer is that it depends on the size of your kitchen, the materials you choose, and how much of the layout you want to change. But \"it depends\" is not a helpful place to start a budget, so in this guide we will walk you through the realistic ranges we see across Tampa Bay in 2026, what pushes a project to the higher or lower end, and how to plan so there are no surprises along the way." },
      { type: "p", text: "Every figure below is a general range meant to help you think through your project. The only way to know what your kitchen will cost is a free in-home estimate, where we measure the space, talk through your goals, and put real numbers on paper. Consider these brackets a starting point, not a quote." },
      { type: "h2", text: "Typical Kitchen Remodel Price Ranges in 2026" },
      { type: "p", text: "Across Pinellas, Hillsborough, and Pasco counties, kitchen remodels generally fall into a few broad tiers. These ranges reflect general industry norms for the Tampa Bay market and assume professional, licensed work with a permit where one is required." },
      { type: "ul", items: [
        "Light refresh (roughly $15,000 to $30,000): new countertops, a backsplash, cabinet refacing or paint, updated fixtures, and minor electrical or plumbing. The footprint stays the same.",
        "Mid-range remodel (roughly $30,000 to $65,000): new semi-custom cabinets, quartz or granite counters, new flooring, lighting, and appliances, often with a few layout tweaks.",
        "Upscale or full gut (roughly $65,000 to $120,000+): custom cabinetry, premium stone, moved walls or relocated plumbing, high-end appliances, and structural changes such as opening up to a living area.",
      ] },
      { type: "p", text: "Most homeowners we work with land somewhere in the mid-range tier. Where you fall inside it usually comes down to cabinetry and countertops, which together are often the two largest line items in any kitchen." },
      { type: "h2", text: "What Actually Drives the Price" },
      { type: "p", text: "Two kitchens of the same size can differ by tens of thousands of dollars based on a handful of choices. Understanding these levers helps you steer the budget toward what matters most to you." },
      { type: "ul", items: [
        "Cabinetry: stock, semi-custom, and fully custom cabinets span a wide price range, and they typically represent the single biggest portion of a kitchen budget.",
        "Countertops: laminate is the most affordable, while quartz, granite, and quartzite cost more but last for decades. Square footage and edge details add up.",
        "Layout changes: keeping plumbing and gas lines where they are saves money. Moving a sink, relocating appliances, or removing a wall adds labor and trade work.",
        "Appliances: a builder-grade package and a professional-grade suite can differ by many thousands of dollars on their own.",
        "Flooring, lighting, and finishes: these are easy to underestimate but meaningfully shape both the look and the final number.",
      ] },
      { type: "h2", text: "Florida-Specific Factors to Plan For" },
      { type: "p", text: "Remodeling in Tampa Bay comes with a few local realities that affect both cost and material choices. Our year-round humidity is hard on cabinetry and finishes, so we steer clients toward moisture-resistant boxes, quality hardware, and finishes that hold up. Homes closer to the coast in Pinellas County also deal with salt air, which is another reason durable materials pay off over time." },
      { type: "p", text: "Older Tampa Bay homes can hide surprises behind the walls, from outdated wiring to plumbing that no longer meets code. We always recommend a small contingency in your budget for these unknowns. It is far better to plan for them up front than to be caught off guard mid-project." },
      { type: "h2", text: "Where Your Money Goes the Furthest" },
      { type: "p", text: "If your budget is tighter than your wish list, the good news is that a kitchen does not have to be gutted to feel brand new. Cabinet refacing, for example, keeps your existing boxes and replaces the doors, drawer fronts, and visible surfaces for a fraction of full replacement. Pairing that with new countertops, a fresh backsplash, and updated lighting can transform a space dramatically." },
      { type: "p", text: "On the other hand, if your layout genuinely does not work for how you live, do not spend good money making a bad floor plan look prettier. Sometimes the smartest investment is opening up a wall or relocating the island so the kitchen finally functions the way you need it to." },
      { type: "h2", text: "How to Budget With Confidence" },
      { type: "p", text: "The homeowners who feel best about their remodels are the ones who set priorities early. Decide what is non-negotiable, what is nice to have, and where you are willing to flex. A clear priority list lets us guide you toward materials and approaches that protect the parts you care about most while keeping the overall project in range." },
      { type: "p", text: "We also encourage building in a contingency of around ten to fifteen percent for the unexpected, especially in older homes. A realistic budget with a cushion almost always leads to a smoother project and a happier ending than a tight budget with no room to breathe." },
      { type: "p", text: "The best next step is simple. We come to you, measure your kitchen, listen to what you want, and give you honest numbers based on your actual space and goals. If you are weighing a kitchen remodel anywhere in Tampa Bay, schedule a free in-home consultation and we will help you build a plan and a budget that fit your home." },
    ],
    related: [
      { label: "Kitchen Remodeling", href: "/kitchen-remodeling" },
      { label: "Countertops", href: "/services/countertops" },
      { label: "Cabinet Refacing", href: "/services/cabinet-refacing" },
    ],
  },
  {
    slug: "bathroom-remodel-cost-pinellas",
    title: "Bathroom Remodel Cost in Pinellas County: What to Budget",
    category: "Cost Guides",
    excerpt:
      "From a simple guest bath to a full primary suite, here is what bathroom remodels realistically cost in Pinellas County and how to plan your budget.",
    image: "/images/wp/IMG_6061-1-scaled.jpg",
    imageAlt: "Modern master bathroom with vessel sink and marble shower by Crafted Kitchen and Bath",
    metaTitle: "Bathroom Remodel Cost in Pinellas County",
    metaDescription:
      "What should you budget for a bathroom remodel in Pinellas County? Realistic price ranges by project type, what drives cost, and how to plan. Free estimates.",
    readMinutes: 7,
    body: [
      { type: "p", text: "A bathroom remodel is one of the most satisfying upgrades you can make to a home, and in Pinellas County it is also one of the most popular. Whether you are tired of a dated guest bath or dreaming of a spa-like primary suite, the same question always comes first: what will it cost? In this guide we break down realistic budget ranges, explain what moves the price, and share how to plan a remodel that fits your home and your goals." },
      { type: "p", text: "Keep in mind that every bathroom is different. The ranges below reflect general industry norms for our area and are meant to help you plan, not to serve as a quote. The only way to know your real number is a free in-home estimate where we see the space in person." },
      { type: "h2", text: "Bathroom Remodel Price Ranges in Pinellas County" },
      { type: "p", text: "Bathrooms vary enormously in size and scope, so it helps to think in tiers. A powder room is a very different project from a primary bath with a freestanding tub and a custom shower." },
      { type: "ul", items: [
        "Guest or hall bath refresh (roughly $8,000 to $18,000): new vanity, toilet, fixtures, flooring, and paint, keeping the existing layout.",
        "Mid-range full bath (roughly $18,000 to $35,000): new tile, a rebuilt tub or shower, updated vanity and lighting, and minor plumbing changes.",
        "Primary suite or high-end remodel (roughly $35,000 to $70,000+): custom walk-in shower, freestanding tub, double vanity, premium tile and stone, and possible layout changes.",
      ] },
      { type: "p", text: "Most Pinellas homeowners land in the mid-range tier. Where you fall depends largely on tile selection, the shower, and whether you keep the plumbing where it is." },
      { type: "h2", text: "What Drives the Cost of a Bathroom" },
      { type: "p", text: "Bathrooms pack a lot of trades into a small space, which is why labor is such a significant part of the budget. A handful of decisions tend to move the number the most." },
      { type: "ul", items: [
        "The shower: a basic tub-shower combo is the most affordable option, while a custom tiled walk-in shower with a glass enclosure and a bench adds meaningfully to the cost.",
        "Tile and stone: square footage, material grade, and intricate patterns all add labor and material cost.",
        "Plumbing layout: leaving the toilet, sink, and shower in place keeps costs down. Relocating any of them means opening walls or floors.",
        "Vanity and counters: stock vanities are economical, while custom cabinetry and stone tops cost more.",
        "Fixtures and finishes: faucets, lighting, mirrors, and hardware add up quickly when you choose premium lines.",
      ] },
      { type: "h2", text: "Why Florida Bathrooms Need Extra Attention" },
      { type: "p", text: "Bathrooms are already the most moisture-heavy rooms in any house, and in Pinellas County our humidity makes proper waterproofing absolutely essential. Cutting corners on shower waterproofing or ventilation is the most common cause of mold and rot we are called in to fix later. A correctly built shower with proper membranes, slope, and an effective exhaust fan is not where you want to save money." },
      { type: "p", text: "Coastal homes near the water also contend with salt air, so durable, corrosion-resistant fixtures and quality finishes are a smart long-term investment. Doing it right the first time protects both your home and your budget down the road." },
      { type: "h2", text: "Smart Ways to Control Your Budget" },
      { type: "p", text: "If you love the idea of a fresh bathroom but the higher tiers feel out of reach, there are real ways to bring the number down without sacrificing quality. Keeping your existing layout is the single biggest money saver, since it avoids moving plumbing. Choosing a beautiful but mid-priced tile for the bulk of the room and reserving a premium accent tile for a feature wall gives you a high-end look at a sensible cost." },
      { type: "p", text: "Standard-size vanities and stock shower bases also stretch a budget further than fully custom builds, while still looking clean and modern. The goal is to spend where it shows and lasts, and to be practical everywhere else." },
      { type: "h2", text: "Planning Your Pinellas Bathroom Remodel" },
      { type: "p", text: "The smoothest bathroom projects start with clear priorities. Decide whether the shower, the storage, the finishes, or accessibility matters most to you, and let that guide the budget. If anyone in the household is planning to age in place, this is also the ideal moment to build in safe, attractive features like curbless showers and reinforced walls for grab bars." },
      { type: "p", text: "We are a licensed Tampa Bay contractor and we come to you. If you are considering a bathroom remodel anywhere in Pinellas County, schedule a free in-home consultation. We will look at your space, talk through your goals, and give you honest numbers so you can plan with confidence." },
    ],
    related: [
      { label: "Bathroom Remodeling", href: "/bathroom-remodeling" },
      { label: "Walk-In Showers", href: "/bathroom-remodeling" },
      { label: "ADA & Aging-in-Place Bathrooms", href: "/services/ada-aging-in-place-bathrooms" },
    ],
  },
  {
    slug: "quartz-vs-granite-vs-quartzite",
    title: "Quartz vs. Granite vs. Quartzite: Choosing a Countertop for Your Florida Kitchen",
    category: "Materials",
    excerpt:
      "Quartz, granite, and quartzite all make beautiful Florida countertops, but they behave very differently. Here is how to choose the right one.",
    image: "/images/wp/countertops.jpg",
    imageAlt: "Quartz countertop and island in a remodeled Tampa Bay kitchen",
    metaTitle: "Quartz vs. Granite vs. Quartzite Countertops",
    metaDescription:
      "Quartz, granite, or quartzite for your Florida kitchen? Compare durability, maintenance, looks, and cost so you can choose the right countertop with confidence.",
    readMinutes: 8,
    body: [
      { type: "p", text: "When homeowners start picking countertops, three names come up again and again: quartz, granite, and quartzite. The names sound almost identical, which is exactly why so many people get them confused. They are very different materials, though, and the right one for your Florida kitchen depends on how you cook, how much upkeep you want, and the look you are after. Here is a clear, practical comparison to help you choose with confidence." },
      { type: "h2", text: "Quartz: Engineered for Low Maintenance" },
      { type: "p", text: "Quartz is an engineered stone made from crushed natural quartz bound with resin. Because it is manufactured, it is non-porous, which means it never needs sealing and resists stains from wine, coffee, and oil better than almost anything else. For busy households and anyone who wants a countertop they can essentially forget about, quartz is hard to beat." },
      { type: "p", text: "The engineering also means consistency. If you want a clean, uniform look or a precise pattern that mimics marble, quartz delivers it slab after slab. The main trade-offs are that quartz can be damaged by high heat, so you should always use trivets, and prolonged direct sunlight can affect some colors, which is worth noting for kitchens with big Florida windows." },
      { type: "h2", text: "Granite: Natural Stone That Handles Heat" },
      { type: "p", text: "Granite is 100 percent natural stone, quarried in slabs and cut to fit your kitchen. No two pieces are exactly alike, so granite has a depth and movement that many homeowners love. It is genuinely heat resistant, which makes it forgiving when a hot pan lands on it, and it is very hard and durable for everyday use." },
      { type: "p", text: "The trade-off is maintenance. Granite is porous, so it needs to be sealed periodically to resist stains and bacteria. In a humid climate like ours, staying on top of sealing is important. If you appreciate the character of true natural stone and do not mind a little routine care, granite is a timeless choice." },
      { type: "h2", text: "Quartzite: The Best of Both Worlds, at a Price" },
      { type: "p", text: "Quartzite is the one people most often confuse with quartz, but it is entirely different. It is a natural stone, like granite, formed when sandstone is transformed under heat and pressure. The result is a material that often looks remarkably like marble, with soft veining and bright tones, but is far harder and more durable. For homeowners who love the marble look but cannot live with marble's fragility, quartzite is often the answer." },
      { type: "p", text: "Quartzite is extremely hard and heat resistant, but it is still natural stone, so it needs sealing like granite. It also tends to sit at the higher end of the price range, and because it is so hard, fabrication requires real skill. When it is done well, the result is stunning and built to last." },
      { type: "h2", text: "How They Compare at a Glance" },
      { type: "p", text: "If you are weighing the three side by side, these are the practical differences that matter most in a real kitchen." },
      { type: "ul", items: [
        "Maintenance: quartz needs no sealing; granite and quartzite both need periodic sealing.",
        "Heat resistance: granite and quartzite handle heat well; quartz needs trivets to avoid damage.",
        "Stain resistance: quartz is the most stain resistant thanks to its non-porous surface.",
        "Look: quartz offers consistent, controlled patterns; granite and quartzite offer one-of-a-kind natural character.",
        "Cost: quartz and granite span a wide mid-range, while quartzite usually sits at the higher end.",
      ] },
      { type: "h2", text: "Which Is Right for a Florida Kitchen?" },
      { type: "p", text: "There is no single best countertop, only the best one for your household. If you want maximum durability with minimum upkeep, quartz is usually the easiest choice to live with. If you love natural stone and the idea of a surface that handles a hot pan without a second thought, granite is a classic for good reason. And if your heart is set on that bright, marble-like look but you need it to survive real family life, quartzite is worth the investment." },
      { type: "p", text: "Florida's humidity makes the maintenance question especially worth thinking through, since natural stone in a humid kitchen rewards consistent sealing. Whichever direction you lean, seeing full slabs in person matters, because photos never capture the true movement and color of natural stone." },
      { type: "p", text: "Choosing a countertop is much easier with someone who installs them every week. We are happy to walk you through samples, talk through how you actually use your kitchen, and help you pick a surface you will love for years. Schedule a free in-home consultation and we will help you find the right fit for your Tampa Bay kitchen." },
    ],
    related: [
      { label: "Countertops", href: "/services/countertops" },
      { label: "Kitchen Remodeling", href: "/kitchen-remodeling" },
      { label: "Cabinet Refacing", href: "/services/cabinet-refacing" },
    ],
  },
  {
    slug: "best-flooring-for-florida-homes",
    title: "LVP vs. Tile vs. Hardwood: The Best Flooring for Florida Homes",
    category: "Materials",
    excerpt:
      "Florida's humidity changes the flooring conversation. Here is an honest look at LVP, tile, and hardwood so you can pick the right floor for your home.",
    image: "/images/wp/IMG_1419-scaled.jpg",
    imageAlt: "White kitchen with wood-look plank flooring installed by Crafted Kitchen and Bath",
    metaTitle: "Best Flooring for Florida Homes: LVP, Tile, Wood",
    metaDescription:
      "LVP, tile, or hardwood for your Florida home? Compare durability, humidity resistance, comfort, and cost to choose the best flooring for Tampa Bay living.",
    readMinutes: 7,
    body: [
      { type: "p", text: "Flooring is one of the biggest visual decisions in any home, and in Florida it is also one of the most practical. Our humidity, our love of indoor-outdoor living, and the sand we all track in from the beach make some floors a much smarter fit than others. If you are choosing between luxury vinyl plank, tile, and hardwood, this guide will help you understand how each one really performs in a Tampa Bay home." },
      { type: "h2", text: "Luxury Vinyl Plank (LVP): The Florida Favorite" },
      { type: "p", text: "Luxury vinyl plank has become one of the most popular flooring choices in our area, and for good reason. It is highly water resistant, with many products rated fully waterproof, which makes it forgiving in our humid climate and a strong option for kitchens, bathrooms, and laundry rooms. It looks convincingly like wood, feels warmer and softer underfoot than tile, and stands up well to kids, pets, and sandy feet." },
      { type: "p", text: "LVP is also one of the more budget-friendly options, and it installs quickly. The main considerations are quality and heat. Cheaper vinyl can fade or feel hollow, so choosing a reputable product matters, and any vinyl can be affected by extreme, prolonged direct sun, which is worth noting for rooms with large unshaded windows." },
      { type: "h2", text: "Tile: Built for the Florida Climate" },
      { type: "p", text: "Porcelain and ceramic tile are, in many ways, the ideal Florida flooring. Tile is impervious to water, completely unbothered by humidity, and keeps a home feeling cool in the summer heat. It is extremely durable, easy to clean, and modern tile can convincingly mimic wood, marble, or concrete. For coastal homes and anyone who wants flooring that will last for decades, tile is hard to beat." },
      { type: "p", text: "The trade-offs are comfort and cost. Tile is hard underfoot, which some people dislike, and it can be unforgiving if a glass is dropped. Proper installation is also critical, since the substrate and grout work determine how long the floor lasts. Done well, a tile floor can outlive almost everything else in the house." },
      { type: "h2", text: "Hardwood: Warmth and Timeless Appeal" },
      { type: "p", text: "Nothing quite matches the warmth and resale appeal of real hardwood. It brings character to a home that other materials imitate but never fully replicate, and it can be refinished multiple times over its life. For living rooms, dining rooms, and bedrooms in the right home, hardwood is a beautiful, lasting choice." },
      { type: "p", text: "Florida's humidity is the catch. Solid hardwood expands and contracts with moisture, so it is not ideal for bathrooms, and it requires a well-controlled indoor climate. Engineered hardwood, which has a real wood top layer over a more stable core, handles our humidity far better and is usually the smarter wood option for Tampa Bay homes." },
      { type: "h2", text: "Matching the Floor to the Room" },
      { type: "p", text: "One of the best ways to choose is to think room by room rather than picking a single floor for the whole house. A combination often gives you the best of every material." },
      { type: "ul", items: [
        "Kitchens and bathrooms: LVP or tile, where water resistance matters most.",
        "Living and dining rooms: hardwood, engineered wood, or premium LVP for warmth and style.",
        "Bedrooms: LVP or engineered wood for comfort and a quieter feel.",
        "Entryways and high-traffic areas: tile or quality LVP to stand up to sand and wear.",
        "Coastal and beach homes: tile or waterproof LVP for maximum resistance to moisture and salt air.",
      ] },
      { type: "h2", text: "Making the Right Choice for Your Home" },
      { type: "p", text: "The best flooring is the one that fits how you live, the rooms you are covering, and the climate realities of Florida. For most Tampa Bay homeowners, waterproof LVP and porcelain tile cover the vast majority of needs, with engineered hardwood reserved for the spaces where warmth and character matter most." },
      { type: "p", text: "Whatever you choose, installation quality makes or breaks the result, especially with tile and wood. As a licensed local contractor, we install all three every week and we are glad to help you weigh the options against your budget and your rooms. Schedule a free in-home consultation and we will help you choose a floor that looks great and lasts in our Florida climate." },
    ],
    related: [
      { label: "Flooring Installation", href: "/flooring-installation" },
      { label: "Luxury Vinyl Plank Flooring", href: "/flooring-installation" },
      { label: "Complete Interior Home Remodeling", href: "/complete-interior-home-remodeling" },
    ],
  },
  {
    slug: "cabinet-refacing-vs-replacement",
    title: "Cabinet Refacing vs. Replacement: Which Is Right for You?",
    category: "Planning",
    excerpt:
      "Refacing keeps your cabinet boxes and refreshes the look for less; replacement starts fresh. Here is how to decide which fits your kitchen and budget.",
    image: "/images/wp/cabinet-refacing.jpg",
    imageAlt: "Refaced kitchen cabinets with new doors and hardware",
    metaTitle: "Cabinet Refacing vs. Replacement: Which to Choose",
    metaDescription:
      "Cabinet refacing vs. replacement? Compare cost, timeline, and results to decide which makes sense for your Tampa Bay kitchen. Free in-home consultations.",
    readMinutes: 7,
    body: [
      { type: "p", text: "When a kitchen feels dated, the cabinets are usually the first thing you notice. They take up more visual space than anything else in the room, so updating them transforms the whole kitchen. But you do not always have to tear them out to get a dramatic change. Cabinet refacing and full replacement are two very different paths, and the right one depends on the condition of your cabinets, your budget, and whether your layout still works. Here is how to decide." },
      { type: "h2", text: "What Cabinet Refacing Actually Involves" },
      { type: "p", text: "Refacing keeps your existing cabinet boxes in place and replaces everything you see. That means new doors, new drawer fronts, and a fresh veneer or finish applied to the exposed sides and face frames. You can also add new hinges, handles, and soft-close hardware. The result is a kitchen that looks brand new, even though the structural boxes are the same ones you already own." },
      { type: "p", text: "Because there is no demolition of the cabinet boxes, refacing is faster, cleaner, and less disruptive than a full replacement. It is often completed in a matter of days rather than weeks, and you keep the use of your kitchen for most of the process." },
      { type: "h2", text: "When Refacing Is the Smart Choice" },
      { type: "p", text: "Refacing shines when the bones of your kitchen are still good. If your boxes are solid and your layout works for how you live, refacing gives you a major visual upgrade for a fraction of the cost of new cabinets." },
      { type: "ul", items: [
        "Your cabinet boxes are structurally sound and not water damaged.",
        "You are happy with your current kitchen layout and storage.",
        "You want a new look without the cost and disruption of a full remodel.",
        "You would rather put more of your budget toward countertops, flooring, or appliances.",
        "You want the project done quickly with minimal mess.",
      ] },
      { type: "h2", text: "When Replacement Makes More Sense" },
      { type: "p", text: "Sometimes refacing is putting a nice face on the wrong cabinets, and full replacement is the better investment. If the boxes themselves are failing or the layout fights you every day, new cabinets let you start fresh and fix the underlying problems." },
      { type: "ul", items: [
        "The cabinet boxes are damaged, sagging, or have suffered water or moisture damage.",
        "You want to change the layout, add an island, or reconfigure storage.",
        "You need different cabinet sizes, taller uppers, or new functional features.",
        "Your current cabinets are low-quality particleboard that will not last.",
        "You are doing a full gut remodel anyway and want everything new.",
      ] },
      { type: "p", text: "In Florida especially, water damage is the deciding factor we see most often. Our humidity and the occasional plumbing leak can quietly degrade cabinet boxes from the inside. If the boxes have absorbed moisture, refacing only hides a problem that will keep getting worse, and replacement is the responsible choice." },
      { type: "h2", text: "Comparing Cost, Time, and Results" },
      { type: "p", text: "The two approaches differ most in cost and timeline. Refacing typically costs significantly less than full replacement and wraps up far faster, because there is no demolition or reconstruction of the boxes. Replacement costs more and takes longer, but it gives you complete freedom over layout, sizing, and features." },
      { type: "p", text: "On results, both can look stunning when done by skilled hands. A well-executed refacing is genuinely difficult to distinguish from new cabinets to the everyday eye. The real question is not which one looks better, but which one solves your actual problem. If the issue is the look, refacing usually wins. If the issue is the function or the condition of the boxes, replacement wins." },
      { type: "h2", text: "How to Make the Decision" },
      { type: "p", text: "Start by being honest about two things: the physical condition of your cabinet boxes, and how well your current layout serves you. If the boxes are solid and the layout works, refacing is often the clear, cost-effective winner. If either of those is failing, replacement is the wiser long-term investment, even though it costs more up front." },
      { type: "p", text: "The easiest way to know for sure is to have someone evaluate your cabinets in person. We come to you, assess the condition of your boxes, talk through your goals, and give you a straight recommendation, even when that means refacing instead of a bigger project. Schedule a free in-home consultation and we will help you choose the approach that makes the most sense for your Tampa Bay kitchen." },
    ],
    related: [
      { label: "Cabinet Refacing", href: "/services/cabinet-refacing" },
      { label: "Kitchen Remodeling", href: "/kitchen-remodeling" },
      { label: "Countertops", href: "/services/countertops" },
    ],
  },
  {
    slug: "aging-in-place-bathroom-guide",
    title: "Aging-in-Place Bathroom Remodeling: A Guide for Tampa Bay Homeowners",
    category: "Accessible Design",
    excerpt:
      "Stay in the home you love, safely. A practical guide to aging-in-place bathroom upgrades that are both accessible and beautiful for Tampa Bay homeowners.",
    image: "/images/wp/ada-bathroom.jpg",
    imageAlt: "Accessible walk-in shower with grab bars and a bench seat",
    metaTitle: "Aging-in-Place Bathroom Remodeling Guide",
    metaDescription:
      "Plan a safer, accessible bathroom that still looks beautiful. Aging-in-place remodeling tips for Tampa Bay homeowners who want to stay in the home they love.",
    readMinutes: 8,
    body: [
      { type: "p", text: "Tampa Bay is home to one of the largest populations of older adults in the country, and most of them share the same goal: to stay in the home they love for as long as possible. The bathroom is where that goal is won or lost, because it is statistically the most dangerous room in the house for slips and falls. The good news is that an aging-in-place bathroom does not have to look like a hospital. With thoughtful design, it can be safer and more beautiful at the same time." },
      { type: "p", text: "This guide covers the upgrades that matter most, why they are worth doing before you need them, and how to plan a bathroom that will serve you well for decades. Whether you are planning for yourself or for a parent, these are the features that make the biggest difference." },
      { type: "h2", text: "Start With the Shower" },
      { type: "p", text: "The single most impactful change is replacing a high-sided tub or a curbed shower with a curbless, walk-in shower. Stepping over a tub wall is one of the most common causes of bathroom falls, and a zero-threshold shower removes that risk entirely. It also makes the bathroom usable with a walker or wheelchair if that ever becomes necessary." },
      { type: "p", text: "A well-designed walk-in shower can include a built-in bench or fold-down seat, a handheld shower wand on a slide bar, and a low-threshold or fully curbless entry. None of these features look clinical when they are designed well. In fact, a sleek curbless shower with a glass panel and modern tile is one of the most desirable looks in bathrooms today, accessible or not." },
      { type: "h2", text: "Grab Bars That Look Intentional" },
      { type: "p", text: "Grab bars have come a long way from the institutional steel bars of the past. Today they come in finishes that match your faucets and fixtures, and some even double as towel bars or shower shelves. The key is to install them properly, anchored into reinforced blocking inside the wall so they can bear real weight." },
      { type: "p", text: "The smartest move is to add blocking in the walls during a remodel even if you do not install every bar right away. Reinforcing the walls is inexpensive while they are open, and it means grab bars can be added easily later, exactly where they are needed, without tearing into finished tile." },
      { type: "h2", text: "Flooring, Lighting, and Fixtures" },
      { type: "p", text: "Slip resistance is critical in any aging-in-place bathroom, especially in our humid climate where surfaces stay damp. Beyond the shower, a handful of changes make daily use safer and easier for everyone in the household." },
      { type: "ul", items: [
        "Slip-resistant flooring and shower surfaces that stay grippy when wet.",
        "Comfort-height toilets that are easier to sit down on and rise from.",
        "Lever-style faucet handles that work without gripping or twisting.",
        "Bright, even, layered lighting to reduce shadows and improve visibility.",
        "A curbless or low-threshold entry to the bathroom itself for walker and wheelchair access.",
        "A wider doorway where possible, ideally allowing comfortable mobility-aid access.",
      ] },
      { type: "h2", text: "Designing for Today and Tomorrow" },
      { type: "p", text: "One of the most reassuring parts of aging-in-place design is that it is genuinely universal design. The same features that help an older adult also help a parent with young children, a guest recovering from surgery, or anyone carrying a basket of laundry. A curbless shower, lever handles, and good lighting simply make a bathroom better for everyone, at every age." },
      { type: "p", text: "That is why we encourage homeowners to think about these features even if they do not feel necessary yet. Building them in during a remodel you are already doing costs far less than coming back to retrofit later, and it means the bathroom is ready whenever life changes. It is far easier to plan ahead than to scramble after a fall or a hospital stay." },
      { type: "h2", text: "Why Do It Before You Need It" },
      { type: "p", text: "The hardest time to remodel a bathroom is in a hurry, after an injury or a sudden change in mobility. Rushed projects mean fewer choices, more stress, and often compromises on both safety and style. Planning ahead lets you take your time, choose finishes you love, and create a space that feels like an upgrade rather than a medical necessity." },
      { type: "p", text: "Done thoughtfully, an aging-in-place remodel can also add value to your home and broaden its appeal, since accessible, single-level living is increasingly sought after across Tampa Bay. You are investing in both your independence and your home." },
      { type: "h2", text: "Planning Your Accessible Bathroom" },
      { type: "p", text: "Every home and every body is different, so the best aging-in-place bathroom is the one designed around your specific needs and your specific space. The right combination of curbless shower, reinforced walls, slip-resistant surfaces, and thoughtful fixtures can make a bathroom dramatically safer while still feeling like a beautiful, modern room." },
      { type: "p", text: "As a licensed Tampa Bay contractor, we specialize in accessible bathrooms that do not sacrifice style, and we come to you to plan them. If you are thinking about staying in your home for the long run, schedule a free in-home consultation. We will walk through your bathroom with you, listen to your needs, and design a space that keeps you safe and feels like home for years to come." },
    ],
    related: [
      { label: "ADA & Aging-in-Place Bathrooms", href: "/services/ada-aging-in-place-bathrooms" },
      { label: "Walk-In Showers", href: "/bathroom-remodeling" },
      { label: "Bathroom Remodeling", href: "/bathroom-remodeling" },
    ],
  },
  {
    slug: "what-to-expect-free-design-consultation",
    title: "What to Expect at Your Free Design Consultation",
    category: "Planning",
    excerpt:
      "Wondering what happens when you book a consultation with Crafted? Here is exactly how the visit works, what to have ready, and what you walk away with.",
    image: "/images/wp/IMG_6133-scaled.jpeg",
    imageAlt: "Walnut kitchen with a waterfall island designed and built by Crafted Kitchen and Bath",
    metaTitle: "What to Expect at a Free Remodel Design Consultation",
    metaDescription:
      "How a free kitchen or bathroom design consultation with Crafted Kitchen & Bath works, what to prepare, and what you get afterward. Tampa Bay homeowners.",
    readMinutes: 5,
    body: [
      { type: "p", text: "Booking a consultation is the first real step toward a new kitchen or bathroom, and it is normal to wonder what you are signing up for. Will there be a sales pitch? Do you need to know exactly what you want? How long does it take? This guide walks through what happens at a free design consultation with Crafted Kitchen & Bath, so you can show up relaxed and get the most out of the visit." },
      { type: "h2", text: "Before the Visit: Pick a Time That Works" },
      { type: "p", text: "You choose a time that fits your schedule, and we confirm it by email. Most consultations take about an hour. It helps if everyone who will be making decisions about the project can be there, because hearing everyone's priorities at the same time saves a lot of back and forth later." },
      { type: "h2", text: "What to Have Ready" },
      { type: "p", text: "You do not need a finished plan. Most homeowners start with a feeling (the kitchen is too dark, the shower is too cramped, the layout does not work for how the family lives) and that is a perfect place to begin. A few things make the conversation more productive:" },
      { type: "ul", items: [
        "Photos you have saved from Instagram, Pinterest or Houzz, even if they are all different styles.",
        "A list of what bothers you most about the current space.",
        "A rough budget range you are comfortable with. A range helps us suggest options that make sense instead of guessing.",
        "Any timing you are working around, such as holidays, guests or a move.",
      ] },
      { type: "h2", text: "During the Visit: Listen, Measure, Explore" },
      { type: "p", text: "We start by listening. How do you cook? Who uses the bathroom and when? What do you love about your home and what would you change tomorrow if you could? Then we walk the space, take measurements and look at the things that shape what is possible, such as plumbing locations, load-bearing walls and the condition of what is already there." },
      { type: "p", text: "From there we talk through ideas together: layout changes, cabinet and countertop options, tile and flooring, lighting and storage. You will see real materials and finishes, and we will be honest about which choices give you the most impact for the money and which ones can wait." },
      { type: "h2", text: "After the Visit: A Clear Plan and Real Numbers" },
      { type: "p", text: "After the consultation, you receive a written estimate based on your actual space and the options we discussed, not a generic price per square foot. If you want to adjust the scope, swap materials or phase the project, we revise it with you. There is no pressure to decide on the spot. A remodel is a big decision, and the right contractor should make you feel more confident, not rushed." },
      { type: "h2", text: "Frequently Asked Questions" },
      { type: "p", text: "Is the consultation really free? Yes. There is no cost and no obligation." },
      { type: "p", text: "Do you only do full remodels? No. We handle everything from cabinet refacing and new countertops to complete kitchen and bathroom renovations." },
      { type: "p", text: "Which areas do you serve? We work across Pinellas, Hillsborough and Pasco counties, including Palm Harbor, Oldsmar, Clearwater, Tampa and the surrounding communities." },
      { type: "h2", text: "Ready to Get Started?" },
      { type: "p", text: "If you have been thinking about a remodel, a consultation is the easiest way to find out what is possible in your home and what it will take. Request your free design consultation and we will be in touch to set up a time that works for you." },
    ],
    related: [
      { label: "Request a Free Consultation", href: "/quote" },
      { label: "Kitchen Remodeling", href: "/kitchen-remodeling" },
      { label: "Bathroom Remodeling", href: "/bathroom-remodeling" },
    ],
  },
  {
    slug: "tub-to-shower-conversion-guide",
    title: "Tub-to-Shower Conversions: Is a Walk-In Shower Right for Your Florida Home?",
    category: "Bathroom Ideas",
    excerpt:
      "Thinking about trading the tub for a walk-in shower? The pros, the trade-offs and the design choices that make a conversion feel like a true upgrade.",
    image: "/images/wp/IMG_6153-scaled.jpeg",
    imageAlt: "Spa-inspired walk-in shower in a primary bathroom remodeled by Crafted Kitchen and Bath",
    metaTitle: "Tub-to-Shower Conversion Guide for Florida Homes",
    metaDescription:
      "Is a tub-to-shower conversion right for you? Pros, trade-offs, design options and resale considerations for Tampa Bay homeowners planning a walk-in shower.",
    readMinutes: 6,
    body: [
      { type: "p", text: "Many Tampa Bay bathrooms still have a tub that hardly gets used. It takes up a lot of space, it is awkward to step over, and it makes cleaning harder than it needs to be. Converting that tub into a walk-in shower is one of the most popular bathroom upgrades we do, and for good reason. Here is how to decide whether it is right for your home." },
      { type: "h2", text: "Why Homeowners Make the Switch" },
      { type: "ul", items: [
        "Easier, safer access, with no tall tub wall to step over.",
        "A bathroom that looks larger and more open, especially with clear glass.",
        "Room for features a tub combo cannot fit well, such as a bench, a niche or a rain head.",
        "Less to clean: no tub ledge collecting soap and grime.",
        "A space that keeps working as you age, without a separate accessibility project later.",
      ] },
      { type: "h2", text: "Should You Keep at Least One Tub?" },
      { type: "p", text: "This is the most common question we hear. If you have young children, or you expect to sell to a family in the next few years, keeping one tub somewhere in the home is usually a good idea. If your home has a second bathroom with a tub, converting the primary bath to a large walk-in shower is often the best of both worlds. If there is only one bathroom, we will talk through how you actually live and how long you plan to stay before recommending a direction." },
      { type: "h2", text: "Design Choices That Make the Difference" },
      { type: "p", text: "A conversion should look like it was always meant to be there, not like a tub was simply pulled out. These are the decisions that matter most:" },
      { type: "ul", items: [
        "Entry: a low curb is simple and reliable, while a curbless entry looks seamless and works for walkers and wheelchairs.",
        "Glass: a fixed panel keeps things open and easy to clean; a hinged door holds in more warmth and steam.",
        "Tile: large-format wall tile means fewer grout lines; smaller tile or a textured finish on the floor adds grip.",
        "Storage: a recessed niche keeps bottles off the floor and out of sight.",
        "Fixtures: a handheld wand on a slide bar is useful for everyone, plus a fixed or rain head for everyday showers.",
        "Seating: a built-in bench or a fold-down seat adds comfort and safety.",
      ] },
      { type: "h2", text: "What Happens Behind the Walls" },
      { type: "p", text: "The part you never see is the part that matters most. A walk-in shower needs proper waterproofing, correct slope to the drain and solid blocking in the walls for future grab bars. In older homes we often find plumbing that should be updated while the wall is open. Planning for these details up front is what keeps a shower beautiful and leak-free for years in Florida's humid climate." },
      { type: "h2", text: "Is a Conversion Right for You?" },
      { type: "p", text: "If your tub mostly collects dust, you want a bathroom that feels bigger, or you are planning to stay in your home long term, a walk-in shower is usually a smart move. The best way to know for sure is to see the space in person. Book a free design consultation and we will measure your bathroom, show you options and give you a clear estimate." },
    ],
    related: [
      { label: "Bathroom Remodeling", href: "/bathroom-remodeling" },
      { label: "ADA & Aging-in-Place Bathrooms", href: "/services/ada-aging-in-place-bathrooms" },
      { label: "Aging-in-Place Bathroom Guide", href: "/blog/aging-in-place-bathroom-guide" },
    ],
  },
  {
    slug: "kitchen-remodeling-palm-harbor",
    title: "Kitchen Remodeling in Palm Harbor: Ideas That Fit Florida Living",
    category: "Local Guides",
    excerpt:
      "Planning a kitchen remodel in Palm Harbor? Layout, material and lighting ideas that suit Gulf Coast homes, plus how to plan the project start to finish.",
    image: "/images/wp/Hunter-Kitchen-hires.png",
    imageAlt: "Open-concept coastal kitchen remodeled by Crafted Kitchen and Bath in Pinellas County",
    metaTitle: "Kitchen Remodeling in Palm Harbor, FL: Ideas & Planning",
    metaDescription:
      "Kitchen remodeling ideas for Palm Harbor homes: open layouts, islands, humidity-friendly materials and lighting. Free design consultations from Crafted.",
    readMinutes: 6,
    body: [
      { type: "p", text: "Palm Harbor homeowners love where they live: close to the Gulf, near Crystal Beach and the Pinellas Trail, with a strong sense of neighborhood. What many of them do not love is a kitchen that feels closed off, dark or dated. If that sounds familiar, this guide covers the kitchen ideas that work especially well in Palm Harbor homes and how to plan a remodel that fits the way you live." },
      { type: "h2", text: "Open Up the Layout" },
      { type: "p", text: "Many kitchens in the area were designed as separate rooms, walled off from the living and dining spaces. Opening a wall or widening a doorway can transform how the whole home feels, letting light in and keeping the cook part of the conversation. Not every wall can come down, and some carry plumbing, wiring or structural load, so this is one of the first things we evaluate at a consultation." },
      { type: "h2", text: "Make the Island Work Hard" },
      { type: "p", text: "An island is often the centerpiece of a remodeled kitchen. The best ones combine prep space, seating and storage, and sometimes a prep sink or a beverage fridge. Leave comfortable walkways around it so the kitchen still flows when several people are using it, especially when family and friends gather during the holidays." },
      { type: "h2", text: "Choose Materials for Gulf Coast Humidity" },
      { type: "p", text: "Florida's humidity is hard on some materials. Quartz countertops are popular because they do not need sealing and resist stains. Well-built cabinet boxes and quality finishes hold up better to moisture over time. For flooring, porcelain tile and quality luxury vinyl plank are both strong choices for a busy kitchen. We cover the trade-offs in detail in our countertop and flooring guides." },
      { type: "h2", text: "Bring In Light, Keep Out Heat" },
      { type: "p", text: "Natural light is one of the best parts of living here, but a west-facing kitchen can heat up quickly. Layered lighting (recessed lights for general light, pendants over the island and under-cabinet lights for tasks) lets you keep the room bright without depending on the afternoon sun. Light cabinet colors and reflective backsplashes help a smaller kitchen feel larger." },
      { type: "h2", text: "Refresh or Full Remodel?" },
      { type: "ul", items: [
        "A refresh keeps the layout and updates surfaces: cabinet refacing, new countertops, backsplash, lighting and hardware.",
        "A full remodel changes the layout, moves plumbing or walls, and replaces cabinets and appliances.",
        "Many projects land in between, keeping what works and changing what does not.",
      ] },
      { type: "h2", text: "Planning Your Palm Harbor Kitchen" },
      { type: "p", text: "Crafted Kitchen & Bath designs and builds kitchens across Palm Harbor and the surrounding communities, from Oldsmar and Tarpon Springs to Dunedin and Clearwater. Book a free design consultation and we will visit your home, talk through what you want, and give you a clear plan and estimate for your new kitchen." },
    ],
    related: [
      { label: "Remodeling in Palm Harbor", href: "/areas-of-service/palm-harbor" },
      { label: "Kitchen Remodeling", href: "/kitchen-remodeling" },
      { label: "Kitchen Remodel Cost Guide", href: "/blog/kitchen-remodel-cost-tampa-bay" },
    ],
  },
  {
    slug: "bathroom-materials-florida-humidity",
    title: "Bathroom Materials That Stand Up to Florida Humidity",
    category: "Materials",
    excerpt:
      "Florida bathrooms deal with steam, humidity and heat all year. The tile, vanity, countertop and ventilation choices that keep a remodel looking new.",
    image: "/images/wp/bathroom-home-hero.jpg",
    imageAlt: "Bright remodeled bathroom with tile shower and modern vanity by Crafted Kitchen and Bath",
    metaTitle: "Best Bathroom Materials for Florida Humidity",
    metaDescription:
      "Which tile, vanities, countertops and fans hold up best in humid Florida bathrooms? A practical materials guide for Tampa Bay bathroom remodels.",
    readMinutes: 6,
    body: [
      { type: "p", text: "In Tampa Bay, a bathroom deals with more than daily showers. The air outside is humid much of the year, so moisture has fewer places to go. The wrong materials can lead to peeling paint, swollen cabinets, stained grout and mildew. The right ones keep a remodel looking new for years. Here is what we recommend." },
      { type: "h2", text: "Tile: Porcelain First" },
      { type: "p", text: "Porcelain tile is our go-to for Florida bathrooms. It is dense, absorbs very little water and comes in looks that range from marble to wood to concrete. Large-format tiles mean fewer grout lines to clean. On shower floors, smaller tiles or a textured finish add grip where it matters most." },
      { type: "h2", text: "Grout and Waterproofing" },
      { type: "p", text: "Tile is only as good as what is behind it. A proper waterproofing membrane behind the shower walls and under the floor is essential, along with careful slope to the drain. Upgraded grouts resist stains and mildew far better than standard cement grout and are worth considering in showers." },
      { type: "h2", text: "Vanities and Cabinets" },
      { type: "p", text: "Cabinet construction matters in a humid room. Look for quality boxes with durable finishes, sealed edges and good hardware. A floating vanity also makes the floor easier to clean and keeps the cabinet away from any water on the floor." },
      { type: "h2", text: "Countertops" },
      { type: "p", text: "Quartz is a popular bathroom choice because it does not need sealing and resists stains from cosmetics and toiletries. Natural stone like granite and quartzite works beautifully too, with periodic sealing. Our countertop guide compares all three in detail." },
      { type: "h2", text: "Ventilation Is Not Optional" },
      { type: "ul", items: [
        "Size the exhaust fan to the room, and vent it outside, not into the attic.",
        "Choose a quiet fan so it actually gets used.",
        "Consider a humidity-sensing fan or a timer switch that runs after you leave.",
        "Use paint made for bathrooms, which resists moisture and mildew.",
      ] },
      { type: "h2", text: "Fixtures and Finishes" },
      { type: "p", text: "Solid brass fixtures with quality finishes hold up best. Matte black, brushed nickel and brushed gold are popular choices that also hide water spots better than polished chrome." },
      { type: "h2", text: "Plan Your Bathroom With Us" },
      { type: "p", text: "Choosing materials is easier when you can see and touch them in your own space. Book a free design consultation with Crafted Kitchen & Bath and we will walk through your bathroom, recommend materials that fit your style and budget, and give you a clear estimate." },
    ],
    related: [
      { label: "Bathroom Remodeling", href: "/bathroom-remodeling" },
      { label: "Countertops", href: "/services/countertops" },
      { label: "Best Flooring for Florida Homes", href: "/blog/best-flooring-for-florida-homes" },
    ],
  },
];

// Publish dates (ISO) keyed by slug.
export const articleDates: Record<string, string> = {
  "what-to-expect-free-design-consultation": "2026-11-27",
  "tub-to-shower-conversion-guide": "2026-11-27",
  "kitchen-remodeling-palm-harbor": "2026-11-27",
  "bathroom-materials-florida-humidity": "2026-11-27",
  "kitchen-remodel-cost-tampa-bay": "2026-06-20",
  "bathroom-remodel-cost-pinellas": "2026-06-13",
  "quartz-vs-granite-vs-quartzite": "2026-06-06",
  "best-flooring-for-florida-homes": "2026-05-30",
  "cabinet-refacing-vs-replacement": "2026-05-23",
  "aging-in-place-bathroom-guide": "2026-05-16",
};

export function getArticle(slug: string): BlogArticle | undefined {
  return blogArticles.find((a) => a.slug === slug);
}

export function articleDate(slug: string): string {
  return articleDates[slug] || "2026-05-01";
}

export function articleDisplayDate(slug: string): string {
  const d = new Date(articleDate(slug) + "T12:00:00Z");
  return d.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
}

