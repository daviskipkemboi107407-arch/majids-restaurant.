export interface MenuItem {
  id: string;
  name: string;
  price: number;
  currency: string;
  category: 'swahili' | 'asian' | 'continental' | 'kids-vegan';
  description: string;
  image: string;
  isSpecial?: boolean;
  tag?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  stars: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'biryani',
    name: 'Swahili Chicken Biryani',
    price: 500,
    currency: 'Ksh',
    category: 'swahili',
    description: 'Fragrant, layered basmati rice cooked with premium aromatic Swahili-infused spices and tender marinated chicken, served with a side of kachumbari.',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=600',
    isSpecial: true,
    tag: 'Signature Dish'
  },
  {
    id: 'samosa',
    name: 'Majid\'s Crispy Samosas',
    price: 50,
    currency: 'Ksh',
    category: 'swahili',
    description: 'Golden-brown, triangular pastry pockets stuffed with perfectly seasoned ground beef or sautéed spicy vegetables. (Price per piece)',
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600',
    isSpecial: true,
    tag: 'Locals\' Favourite'
  },
  {
    id: 'beef-pilau',
    name: 'Aromatic Beef Pilau',
    price: 450,
    currency: 'Ksh',
    category: 'swahili',
    description: 'A coastal classic: slow-cooked spiced rice with tender chunks of beef, infused with cumin, cardamom, and cloves.',
    image: 'https://images.unsplash.com/photo-1545247181-516773cae76d?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'coconut-fish',
    name: 'Samaki wa Kupaka (Coconut Fish)',
    price: 550,
    currency: 'Ksh',
    category: 'swahili',
    description: 'Fresh Lake Victoria tilapia fillet grilled and basted with a rich, creamy, lime-infused coconut curry sauce.',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=600',
    tag: 'Coastal Spiced'
  },
  {
    id: 'butter-chicken',
    name: 'Murgh Makhani (Butter Chicken)',
    price: 650,
    currency: 'Ksh',
    category: 'asian',
    description: 'Succulent tandoori chicken pieces simmered in a velvet-smooth tomato, cashew, and butter gravy, served with fluffy garlic naan.',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=600',
    tag: 'Clay-Oven Cooked'
  },
  {
    id: 'mutton-rogan',
    name: 'Mutton Rogan Josh',
    price: 750,
    currency: 'Ksh',
    category: 'asian',
    description: 'Authentic Kashmiri-style tender lamb slow-cooked with aromatic spices, ginger, garlic, and a rich yogurt-based gravy.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka Masala',
    price: 580,
    currency: 'Ksh',
    category: 'asian',
    description: 'Tender house-made cottage cheese cubes marinated in spices, charred in the tandoor, and tossed in a vibrant spiced gravy.',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'prime-steak',
    name: 'Majid\'s Prime Beef Steak',
    price: 850,
    currency: 'Ksh',
    category: 'continental',
    description: 'Tender, 250g grass-fed beef tenderloin grilled to perfection, glazed with homemade wild mushroom sauce, served with sautéed vegetables and steakhouse fries.',
    image: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&q=80&w=600',
    tag: 'Premium Cut'
  },
  {
    id: 'grilled-herb-chicken',
    name: 'Rosemary Grilled Chicken',
    price: 700,
    currency: 'Ksh',
    category: 'continental',
    description: 'Juicy, flame-grilled boneless chicken breast marinated in fresh rosemary, olive oil, and lemon, served with creamy garlic mashed potatoes.',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'majid-burger',
    name: 'The Classic Majid Burger',
    price: 550,
    currency: 'Ksh',
    category: 'continental',
    description: 'A 100% prime beef hand-pressed patty, melted cheddar cheese, caramelized balsamic onions, fresh lettuce, tomatoes, and house sauce on a toasted brioche bun, served with fries.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'vegan-korma',
    name: 'Garden Vegetable Korma',
    price: 480,
    currency: 'Ksh',
    category: 'kids-vegan',
    description: 'A seasonal selection of fresh local vegetables simmered in a coconut milk-based curry with mild Asian spices and toasted almonds.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600',
    tag: 'Vegan Friendly'
  },
  {
    id: 'penne-arrabiata',
    name: 'Penne Arrabiata',
    price: 500,
    currency: 'Ksh',
    category: 'kids-vegan',
    description: 'Italian penne pasta tossed in a fiery, rich garlic tomato sauce with sliced black olives, extra virgin olive oil, and fresh garden basil.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600',
    tag: 'Vegan'
  },
  {
    id: 'kids-nuggets',
    name: 'Crispy Chicken Nuggets & Chips',
    price: 350,
    currency: 'Ksh',
    category: 'kids-vegan',
    description: 'Golden-fried, breast-meat chicken nuggets served with a side of crispy fries and mild sweet dipping tomato sauce.',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=600',
    tag: 'Kids\' Menu'
  },
  {
    id: 'kids-pancakes',
    name: 'Mini Choco-Drizzle Crepes',
    price: 200,
    currency: 'Ksh',
    category: 'kids-vegan',
    description: 'Two fluffy, soft coastal crepes lightly dusted with powdered sugar, drizzled with sweet chocolate sauce and fresh honey.',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&q=80&w=600',
    tag: 'Kids\' Menu'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: 'My favourite restaurant in Nakuru CBD — professional and friendly staff.',
    author: 'Ratimo A.',
    role: 'Nakuru Local & Regular Guide',
    stars: 5
  },
  {
    id: 't2',
    quote: 'Varied menu, good food, affordable prices, quick service.',
    author: 'Christine R.',
    role: 'Food Blogger & Diner',
    stars: 5
  },
  {
    id: 't3',
    quote: 'The food here is mouth watering and service amazingly amazing!',
    author: 'Dennis K.',
    role: 'Business Executive',
    stars: 5
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Swahili Spiced Feasts',
    category: 'Swahili Cuisine',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=800',
    description: 'Authentic coastal spices and traditional cooking pots that bring Swahili warmth.'
  },
  {
    id: 'g2',
    title: 'Dine-In Elegance',
    category: 'Interior Vibe',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
    description: 'Our beautifully decorated dining room in Nakuru CBD with warm, welcoming ambient lighting.'
  },
  {
    id: 'g3',
    title: 'Sizzling Asian Plates',
    category: 'Asian Cuisine',
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&q=80&w=800',
    description: 'Fresh tandoori, curries, and breads handcrafted by our expert culinary team.'
  },
  {
    id: 'g4',
    title: 'Continental Grills',
    category: 'Continental Cuisine',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    description: 'Perfectly seared steaks and fresh continental ingredients cooked to absolute precision.'
  },
  {
    id: 'g5',
    title: 'The Art of Plating',
    category: 'Chef\'s Station',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800',
    description: 'Every plate is hand-styled and delivered with our signature prompt, professional hospitality.'
  },
  {
    id: 'g6',
    title: 'Warm Swahili Tea & Treats',
    category: 'Coastal Desserts',
    image: 'https://images.unsplash.com/photo-1537130508986-20f4ea850b9e?auto=format&fit=crop&q=80&w=800',
    description: 'Wrap up your Swahili feast with premium spices, cardamom teas, and sweet treats.'
  }
];
