export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  tag?: string;
  personalization: boolean;
};

export const categories = ['All gifts', 'Personalized', 'Keepsakes', 'For her', 'For him', 'Little ones'];

export const initialProducts: Product[] = [
  { id: 'memory-box', slug: 'personalized-memory-box', name: 'Personalized Memory Box', category: 'Keepsakes', price: 1890, description: 'A keepsake box for all the little things worth keeping. Add a name or date to make it unmistakably theirs.', image: 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=1000&q=85', tag: 'BEST LOVED', personalization: true },
  { id: 'flower-candle', slug: 'botanical-candle-set', name: 'Botanical Candle Set', category: 'For her', price: 1290, description: 'A softly scented pair, finished with a botanical touch. A warm, lovely gift for slow evenings and new beginnings.', image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=85', tag: 'HAND POURED', personalization: false },
  { id: 'initial-journal', slug: 'initial-journal', name: 'The Initial Journal', category: 'Personalized', price: 990, description: 'A linen-look journal with a thoughtful initial on the cover. For plans, lists, and the ideas that arrive at midnight.', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=1000&q=85', tag: 'MADE PERSONAL', personalization: true },
  { id: 'gift-hamper', slug: 'little-joy-gift-hamper', name: 'Little Joy Gift Hamper', category: 'For her', price: 2490, description: 'A considered mix of small comforts, arranged and wrapped by hand. Send a note and we will include it with your gift.', image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1000&q=85', tag: 'READY TO GIFT', personalization: true },
  { id: 'baby-blanket', slug: 'little-one-keepsake-blanket', name: 'Little One Keepsake', category: 'Little ones', price: 1590, description: 'A soft, gentle welcome for a very little person. Add their name to make this a keepsake for years to come.', image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=85', tag: 'NEW ARRIVAL', personalization: true },
  { id: 'desk-set', slug: 'thoughtful-desk-set', name: 'Thoughtful Desk Set', category: 'For him', price: 1790, description: 'A tidy little set for a favorite desk: useful, handsome, and just personal enough to feel considered.', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85', tag: 'STUDIO FAVORITE', personalization: false },
  { id: 'pressed-flowers', slug: 'pressed-flower-frame', name: 'Pressed Flower Frame', category: 'Keepsakes', price: 1450, description: 'A delicate botanical keepsake made to bring a little calm to a shelf or wall. Each arrangement has its own character.', image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=85', personalization: false },
  { id: 'letter-kit', slug: 'letters-to-you-kit', name: 'Letters to You Kit', category: 'Personalized', price: 1190, description: 'A beautiful way to hold the words you want to remember. Personalize the cover with a name or a meaningful date.', image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=85', tag: 'GIFT WITH A NOTE', personalization: true }
];

export const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
