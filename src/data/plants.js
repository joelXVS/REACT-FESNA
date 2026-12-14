export const categories = [
  { id: 'easy', name: 'Easy Care Plants', description: 'Beautiful greenery for everyday living.' },
  { id: 'tropical', name: 'Tropical Plants', description: 'Bold leaves and a lush atmosphere.' },
  { id: 'decorative', name: 'Decorative Plants', description: 'Distinctive shapes for thoughtful spaces.' }
];

export const plants = [
  { id: 1, name: 'Snake Plant', category: 'easy', price: 45000, image: 'https://images.unsplash.com/photo-1593482892290-f54927ae2b75?auto=format&fit=crop&w=900&q=85', description: 'A resilient plant with upright sculptural leaves.' },
  { id: 2, name: 'ZZ Plant', category: 'easy', price: 52000, image: 'https://images.unsplash.com/photo-1632207691143-643e2b6f3b1f?auto=format&fit=crop&w=900&q=85', description: 'Glossy foliage and very simple care.' },
  { id: 3, name: 'Golden Pothos', category: 'easy', price: 38000, image: 'https://images.unsplash.com/photo-1600411832986-5a4476c3c5a8?auto=format&fit=crop&w=900&q=85', description: 'A trailing favorite for shelves and hanging pots.' },
  { id: 4, name: 'Spider Plant', category: 'easy', price: 41000, image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=900&q=85', description: 'Fresh arching leaves for bright interiors.' },
  { id: 5, name: 'Peace Lily', category: 'easy', price: 49000, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=900&q=85', description: 'Elegant foliage with graceful white blooms.' },
  { id: 6, name: 'Aloe Vera', category: 'easy', price: 33000, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=85', description: 'A compact succulent with architectural leaves.' },

  { id: 7, name: 'Monstera Deliciosa', category: 'tropical', price: 89000, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=900&q=85', description: 'Large split leaves make a bold statement.' },
  { id: 8, name: 'Calathea Orbifolia', category: 'tropical', price: 76000, image: 'https://images.unsplash.com/photo-1597055181300-c6c7b9f9b8e8?auto=format&fit=crop&w=900&q=85', description: 'Rounded leaves with soft silvery patterns.' },
  { id: 9, name: 'Areca Palm', category: 'tropical', price: 68000, image: 'https://images.unsplash.com/photo-1597055181449-4f3f2e9f3d91?auto=format&fit=crop&w=900&q=85', description: 'Feathery fronds bring a tropical feeling.' },
  { id: 10, name: 'Bird of Paradise', category: 'tropical', price: 115000, image: 'https://images.unsplash.com/photo-1597055181300-c6c7b9f9b8e8?auto=format&fit=crop&w=900&q=85', description: 'Upright leaves create a dramatic focal point.' },
  { id: 11, name: 'Philodendron', category: 'tropical', price: 64000, image: 'https://images.unsplash.com/photo-1612363148957-2c8f2f3a1f6b?auto=format&fit=crop&w=900&q=85', description: 'Heart-shaped foliage for a lush corner.' },
  { id: 12, name: 'Anthurium', category: 'tropical', price: 59000, image: 'https://images.unsplash.com/photo-1597055181300-c6c7b9f9b8e8?auto=format&fit=crop&w=900&q=85', description: 'Glossy leaves and colorful long-lasting flowers.' },

  { id: 13, name: 'Rubber Plant', category: 'decorative', price: 72000, image: 'https://images.unsplash.com/photo-1616627451515-cbc80e5ece35?auto=format&fit=crop&w=900&q=85', description: 'Deep green leaves with a polished finish.' },
  { id: 14, name: 'Peperomia', category: 'decorative', price: 34000, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=900&q=85', description: 'A compact choice for desks and small tables.' },
  { id: 15, name: 'Dracaena Marginata', category: 'decorative', price: 61000, image: 'https://images.unsplash.com/photo-1597055181300-c6c7b9f9b8e8?auto=format&fit=crop&w=900&q=85', description: 'A slim silhouette with elegant narrow leaves.' },
  { id: 16, name: 'Bird Nest Fern', category: 'decorative', price: 47000, image: 'https://images.unsplash.com/photo-1597055181449-4f3f2e9f3d91?auto=format&fit=crop&w=900&q=85', description: 'Soft rippled fronds form a sculptural rosette.' },
  { id: 17, name: 'Chinese Money Plant', category: 'decorative', price: 43000, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=85', description: 'Round leaves on delicate upright stems.' },
  { id: 18, name: 'Fiddle Leaf Fig', category: 'decorative', price: 99000, image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=85', description: 'Large violin-shaped leaves for a bright room.' }
];

export const formatPrice = value => new Intl.NumberFormat('es-CO', {
  style: 'currency', currency: 'COP', maximumFractionDigits: 0
}).format(value);
