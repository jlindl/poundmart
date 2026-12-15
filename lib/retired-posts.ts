/**
 * Blog posts retired in the November 2026 clean-up. Each one overlapped a
 * stronger guide, so its URL 301s to that guide (next.config.ts) and it is
 * left out of the blog, the sitemap and related posts (lib/blog.ts).
 * The MDX files are kept so the SEO engine still sees the topics as taken.
 */
export const retiredPosts: Record<string, string> = {
  "how-to-choose-toothpaste-for-kids-without-the-guesswork": "best-toothpaste-for-kids-uk-parents-can-actually-rely-on",
  "how-to-pick-a-toothpaste-flavour-for-kids": "best-flavoured-toothpaste-for-kids",
  "is-flavoured-toothpaste-as-good-as-mint": "best-flavoured-toothpaste-for-kids",
  "bedtime-brushing-routine-for-kids-that-actually-works": "how-to-get-kids-to-brush-their-teeth",
  "how-to-build-a-brushing-routine-that-actually-sticks": "how-to-get-kids-to-brush-their-teeth",
  "family-brushing-routine": "how-to-get-kids-to-brush-their-teeth",
  "fluoride-toothpaste-explained": "how-to-read-fluoride-levels-on-toothpaste",
  "cruelty-free-toothpaste-uk-an-honest-look-for-parents": "vegan-toothpaste-guide-uk",
  "how-to-check-if-toothpaste-is-vegan-before-you-buy": "vegan-toothpaste-guide-uk",
  "shampoo-bar-mistakes-budget-shoppers-make-and-how-to-fix-them": "shampoo-bar-vs-liquid-shampoo",
  "how-to-store-a-shampoo-bar-for-curly-and-afro-hair": "shampoo-bar-vs-liquid-shampoo",
  "how-to-wash-your-hair-properly-curly-afro-hair": "wash-day-routine-for-afro-hair",
  "leave-in-conditioner-mistakes-that-leave-curls-dry-and-frizzy": "what-is-leave-in-conditioner",
  "post-workout-hair-routine-for-curly-and-afro-hair": "how-often-should-you-wash-your-hair",
  "rosemary-shampoo-vs-rosemary-oil-for-uk-hair": "rosemary-shampoo-benefits",
  "freshers-packing-mistakes-to-avoid-before-moving-into-halls": "university-toiletries-checklist",
  "gym-bag-toiletries-checklist-for-students": "university-toiletries-checklist",
  "packing-mistakes-for-hand-luggage-toiletries-students-make": "travel-toiletries-checklist",
  "travel-toiletries-for-kids-that-actually-work-for-families": "travel-toiletries-checklist",
  "small-bathroom-storage-ideas-for-students": "university-toiletries-checklist",
  "bathroom-storage-mistakes-that-cost-budget-shoppers-money": "how-to-save-money-on-toiletries",
  "eco-friendly-bathroom-products-for-students": "shampoo-bar-vs-liquid-shampoo",
  "are-solid-toiletries-better-for-the-environment": "shampoo-bar-vs-liquid-shampoo",
  "is-buying-toiletries-in-bulk-worth-it-for-students": "how-to-save-money-on-toiletries",
  "how-to-make-toiletries-last-longer-and-spend-less": "how-to-save-money-on-toiletries",
  // December 2026 clean-up: second round, plus the toothpaste cluster.
  "habits-that-make-dry-hair-worse": "best-shampoo-for-dry-hair",
  "how-to-stop-frizz-in-humid-weather": "how-to-stop-frizzy-hair",
  "how-to-use-argan-oil-conditioner-for-curly-and-afro-hair": "argan-oil-conditioner-benefits",
  "leave-in-conditioner-benefits-for-kids-tangly-hair": "what-is-leave-in-conditioner",
  "money-mistakes-in-the-toiletries-aisle-every-student-makes": "how-to-save-money-on-toiletries",
  "monthly-toiletries-shopping-list-for-travellers-who-fly-often": "travel-toiletries-checklist",
  "2-in-1-shampoo-bar-benefits-for-travellers-explained": "shampoo-bar-vs-liquid-shampoo",
  // Never shown by Google since it went up (Oct 2026); the conditioner guide already covers co-washing.
  "is-co-washing-good-for-curly-hair-an-honest-look": "what-does-conditioner-actually-do-for-curly-hair",
  "toothpaste-for-kids-who-hate-mint": "best-flavoured-toothpaste-for-kids",
  "is-whitening-toothpaste-safe-for-kids": "best-toothpaste-for-kids-uk-parents-can-actually-rely-on",
  "how-to-brush-a-toddlers-teeth-without-a-nightly-battle": "how-to-get-kids-to-brush-their-teeth",
  // December 2026 clean-up, third round: posts Google crawled but would not index, or never
  // showed in 28 days, merged into the stronger guide on the same question. Any useful detail
  // (gym wash table, shampoo bar how-to, curl-type leave-in table, pure argan oil) moved across.
  "argan-oil-for-hair-benefits": "argan-oil-conditioner-benefits",
  "are-multipacks-cheaper": "toothpaste-multipack-uk",
  "leave-in-conditioner-for-curly-hair": "what-is-leave-in-conditioner",
  "gym-hair-care-routine": "how-often-should-you-wash-your-hair",
  "plastic-free-bathroom-swaps": "shampoo-bar-vs-liquid-shampoo",
  "how-to-use-a-shampoo-bar": "shampoo-bar-vs-liquid-shampoo",
  "family-toiletries-budget": "how-to-save-money-on-toiletries",
  "family-bathroom-organisation-ideas": "how-to-save-money-on-toiletries",
  "buying-toiletries-on-amazon": "dispatched-by-amazon-vs-fulfilled-by-amazon-explained",
  "toiletry-gift-ideas-for-students-that-actually-get-used": "pamper-gift-ideas-under-20",
  "kids-hair-care-mistakes-parents-make": "what-is-leave-in-conditioner",
};
