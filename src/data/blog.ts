export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  coverImage: string;
  date: string;
  readTime: string;
  category: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "packing-for-a-family-trip",
    title: "The Family Packing List That Actually Works",
    excerpt:
      "From snack strategy to the one toy that always saves a long-haul flight, our tried-and-tested packing checklist for travelling with kids.",
    coverImage: "/images/tours/thailand-2.jpg",
    date: "2026-01-14",
    readTime: "5 min read",
    category: "Family Travel Tips",
    content: [
      "Packing for a family holiday is a different sport entirely from packing for yourself. The goal isn't minimalism, it's having exactly the right things within arm's reach when a toddler melts down at 30,000 feet.",
      "Start with a shared checklist a week before departure, and let older kids pack their own carry-on backpack. It builds excitement and means fewer 'are we there yet' complaints because they picked their own in-flight entertainment.",
      "Our golden rule: one comfort item, one surprise item, and snacks that don't melt. A new colouring book wrapped up as a 'flight present' has bought us more peaceful hours than any tablet ever has.",
      "Finally, always pack a change of clothes for every family member in the cabin bag, not just the kids. Spills happen to everyone, and gate delays are far more bearable in dry clothes.",
    ],
  },
  {
    slug: "best-family-destinations-from-colombo",
    title: "5 Easy Family Destinations Within 5 Hours of Colombo",
    excerpt:
      "Short flights, big smiles: the best nearby destinations for families who want maximum adventure with minimum jet lag.",
    coverImage: "/images/tours/malaysia-4.jpg",
    date: "2025-11-02",
    readTime: "6 min read",
    category: "Destination Guides",
    content: [
      "Not every family holiday needs a 10-hour flight to feel like an adventure. Some of the best trips we plan from Colombo are under five hours in the air, which means less jet lag and more time actually enjoying the destination.",
      "Thailand remains a firm favourite. Pattaya's calm beaches suit younger children, while Bangkok's temples and night markets give older kids something to explore.",
      "Malaysia is a close second, especially for families with thrill-seekers. Genting Highlands' cool mountain air and Sunway Lagoon's six theme parks in one ticket are hard to beat.",
      "Whichever you choose, book direct flights where possible and aim for afternoon arrivals, it gives little ones a full night's sleep before day one of exploring.",
    ],
  },
  {
    slug: "budgeting-for-your-next-family-holiday",
    title: "How to Budget a Multi-Generational Family Holiday",
    excerpt:
      "Travelling with grandparents, parents and kids? Here's how to plan a trip that suits every generation's pace and pocket.",
    coverImage: "/images/tours/vietnam-3.jpg",
    date: "2025-09-20",
    readTime: "4 min read",
    category: "Planning & Budgeting",
    content: [
      "Multi-generational trips are some of our favourite ones to plan, but they do need a slightly different budget conversation than a couple's getaway.",
      "Start by agreeing on a shared 'big three': accommodation standard, must-do excursions, and daily food budget. Everything else can flex around individual preferences.",
      "Group discounts are your best friend. Most of our tour packages offer meaningfully lower per-person rates once you cross 5 or 9 travellers, so ask us to run the numbers before you finalise headcount.",
      "Finally, always add a 10% buffer for spontaneous fun: an extra cable car ride, a sunset boat trip, or that one souvenir stall everyone falls in love with.",
    ],
  },
  {
    slug: "planning-a-solo-or-business-trip",
    title: "Travelling Solo or on Business? Here's What to Ask For",
    excerpt:
      "Group tours aren't the only way to see the world. Here's how we plan efficient, comfortable trips for solo travellers and business itineraries.",
    coverImage: "/images/tours/azerbaijan-3.jpg",
    date: "2025-12-05",
    readTime: "4 min read",
    category: "Solo & Business Travel",
    content: [
      "Not every trip needs a group itinerary. Solo travellers and business guests often want the opposite: a tight schedule, minimal downtime, and a hotel close to where the actual work or exploring happens.",
      "When you book with us, tell us your non-negotiables upfront: a late checkout for a red-eye flight home, a hotel gym, or a private guide instead of a shared group tour. Small requests like these are easy to build in from the start.",
      "For short business extensions, a single guided city tour or a half-day excursion can turn a work trip into a memorable one without adding real risk to your schedule.",
      "Visas and travel insurance still apply whether you're travelling for one person or twelve, so we handle that paperwork exactly the same way no matter the group size.",
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
