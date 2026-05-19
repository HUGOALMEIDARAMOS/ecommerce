export const listProduct = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'Noise cancelling wireless headphones',
    price: 299.9,
    imageUrl: 'https://picsum.photos/seed/headphones/600/600',
    rating: 4.5,
    reviewCount: 120,
    inStock: true,
    category: 'electronics',
    reviews: [
      { id: 'r1', productId: '1', userName: 'João', userImageUrl: 'https://randomuser.me/api/portraits/men/1.jpg', rating: 5, title: 'Top', comment: 'Muito bom', reviewDate: new Date() },
      { id: 'r2', productId: '1', userName: 'Maria', userImageUrl: 'https://randomuser.me/api/portraits/women/2.jpg', rating: 4, title: 'Bom', comment: 'Gostei', reviewDate: new Date() }
    ]
  },
  {
    id: '2',
    name: 'Smartphone X',
    description: '6.5 inch display with 128GB storage',
    price: 1999.9,
    imageUrl: 'https://picsum.photos/seed/smartphone/600/600',
    rating: 4.7,
    reviewCount: 340,
    inStock: true,
    category: 'electronics',
    reviews: [
      { id: 'r3', productId: '2', userName: 'Carlos', userImageUrl: 'https://randomuser.me/api/portraits/men/3.jpg', rating: 5, title: 'Excelente', comment: 'Muito rápido', reviewDate: new Date() },
      { id: 'r4', productId: '2', userName: 'Carlos', userImageUrl: 'https://randomuser.me/api/portraits/men/4.jpg', rating: 5, title: 'Excelente', comment: 'Muito rápido', reviewDate: new Date() },
      { id: 'r5', productId: '2', userName: 'Carlos', userImageUrl: 'https://randomuser.me/api/portraits/men/5.jpg', rating: 3, title: 'Excelente', comment: 'Muito rápido', reviewDate: new Date() }
    ]
  },
  {
    id: '3',
    name: 'Bluetooth Speaker',
    description: 'Portable waterproof speaker',
    price: 249.9,
    imageUrl: 'https://picsum.photos/seed/speaker/600/600',
    rating: 4.4,
    reviewCount: 98,
    inStock: true,
    category: 'electronics',
    reviews: [
        { id: 'r3', productId: '2', userName: 'Carlos', userImageUrl: 'https://randomuser.me/api/portraits/men/6.jpg', rating: 1, title: 'Excelente', comment: 'Muito rápido', reviewDate: new Date() }
    ]
  },
  {
    id: '4',
    name: 'Smartwatch',
    description: 'Fitness tracking smartwatch',
    price: 799.9,
    imageUrl: 'https://picsum.photos/seed/smartwatch/600/600',
    rating: 4.3,
    reviewCount: 210,
    inStock: true,
    category: 'electronics',
    reviews: [
      { id: 'r4', productId: '4', userName: 'Ana', userImageUrl: 'https://randomuser.me/api/portraits/women/7.jpg', rating: 3, title: 'Bom', comment: 'Funciona bem', reviewDate: new Date() },
      { id: 'r5', productId: '4', userName: 'Lucas', userImageUrl: 'https://randomuser.me/api/portraits/men/8.jpg', rating: 3, title: 'Ok', comment: 'Poderia melhorar', reviewDate: new Date() },
      { id: 'r6', productId: '4', userName: 'Pedro', userImageUrl: 'https://randomuser.me/api/portraits/men/9.jpg', rating: 5, title: 'Perfeito', comment: 'Excelente', reviewDate: new Date() },
      { id: 'r4', productId: '4', userName: 'Ana', userImageUrl: 'https://randomuser.me/api/portraits/women/10.jpg', rating: 5, title: 'Bom', comment: 'Funciona bem', reviewDate: new Date() },
      { id: 'r5', productId: '4', userName: 'Lucas', userImageUrl: 'https://randomuser.me/api/portraits/men/11.jpg', rating: 5, title: 'Ok', comment: 'Poderia melhorar', reviewDate: new Date() },
      { id: 'r6', productId: '4', userName: 'Pedro', userImageUrl: 'https://randomuser.me/api/portraits/men/12.jpg', rating: 1, title: 'Perfeito', comment: 'Excelente', reviewDate: new Date() }
    ]
  },

  {
    id: '5',
    name: 'Basic T-Shirt',
    description: 'Cotton comfortable t-shirt',
    price: 59.9,
    imageUrl: 'https://picsum.photos/seed/tshirt/600/600',
    rating: 4.2,
    reviewCount: 65,
    inStock: false,
    category: 'clothing',
    reviews: []
  },
  {
    id: '6',
    name: 'Blue Jeans',
    description: 'Slim fit denim jeans',
    price: 149.9,
    imageUrl: 'https://picsum.photos/seed/jeans/600/600',
    rating: 4.4,
    reviewCount: 84,
    inStock: true,
    category: 'clothing',
    reviews: [
      { id: 'r7', productId: '6', userName: 'Bruno', userImageUrl: 'https://randomuser.me/api/portraits/men/13.jpg', rating: 5, title: 'Ótima', comment: 'Muito confortável', reviewDate: new Date() }
    ]
  },
  {
    id: '7',
    name: 'Winter Jacket',
    description: 'Warm waterproof jacket',
    price: 399.9,
    imageUrl: 'https://picsum.photos/seed/jacket/600/600',
    rating: 4.6,
    reviewCount: 102,
    inStock: true,
    category: 'clothing',
    reviews: [
      { id: 'r8', productId: '7', userName: 'Rafael', userImageUrl: 'https://randomuser.me/api/portraits/men/14.jpg', rating: 4, title: 'Boa', comment: 'Esquenta bem', reviewDate: new Date() },
      { id: 'r9', productId: '7', userName: 'Clara', userImageUrl: 'https://randomuser.me/api/portraits/women/15.jpg', rating: 5, title: 'Perfeita', comment: 'Muito quente', reviewDate: new Date() }
    ]
  },
  {
    id: '8',
    name: 'Sneakers',
    description: 'Comfortable everyday sneakers',
    price: 299.9,
    imageUrl: 'https://picsum.photos/seed/sneakers/600/600',
    rating: 4.5,
    reviewCount: 140,
    inStock: true,
    category: 'clothing',
    reviews: [
      { id: 'r10', productId: '8', userName: 'Leo', userImageUrl: 'https://randomuser.me/api/portraits/men/16.jpg', rating: 3, title: 'Normal', comment: 'Ok', reviewDate: new Date() }
    ]
  },

  {
    id: '9',
    name: 'Coffee Maker',
    description: 'Automatic drip coffee maker',
    price: 189.9,
    imageUrl: 'https://picsum.photos/seed/coffeemaker/600/600',
    rating: 4.3,
    reviewCount: 76,
    inStock: false,
    category: 'home',
    reviews: []
  },
  {
    id: '10',
    name: 'Blender',
    description: 'High power kitchen blender',
    price: 149.9,
    imageUrl: 'https://picsum.photos/seed/blender/600/600',
    rating: 4.2,
    reviewCount: 59,
    inStock: true,
    category: 'home',
    reviews: [
      { id: 'r11', productId: '10', userName: 'Paula', userImageUrl: 'https://randomuser.me/api/portraits/women/17.jpg', rating: 5, title: 'Ótimo', comment: 'Muito potente', reviewDate: new Date() }
    ]
  },
  {
    id: '11',
    name: 'Desk Lamp',
    description: 'LED adjustable desk lamp',
    price: 79.9,
    imageUrl: 'https://picsum.photos/seed/desklamp/600/600',
    rating: 4.4,
    reviewCount: 44,
    inStock: true,
    category: 'home',
    reviews: []
  },
  {
    id: '12',
    name: 'Office Chair',
    description: 'Ergonomic office chair',
    price: 899.9,
    imageUrl: 'https://picsum.photos/seed/chair/600/600',
    rating: 4.6,
    reviewCount: 132,
    inStock: true,
    category: 'home',
    reviews: [
      { id: 'r12', productId: '12', userName: 'Marcos', userImageUrl: 'https://randomuser.me/api/portraits/men/18.jpg', rating: 5, title: 'Conforto', comment: 'Muito confortável', reviewDate: new Date() },
      { id: 'r13', productId: '12', userName: 'Julia', userImageUrl: 'https://randomuser.me/api/portraits/women/19.jpg', rating: 4, title: 'Boa', comment: 'Gostei bastante', reviewDate: new Date() }
    ]
  },

  {
    id: '13',
    name: 'Football Ball',
    description: 'Professional size football',
    price: 89.9,
    imageUrl: 'https://picsum.photos/seed/football/600/600',
    rating: 4.5,
    reviewCount: 70,
    inStock: true,
    category: 'sports',
    reviews: [
      { id: 'r14', productId: '13', userName: 'Tiago', userImageUrl: 'https://randomuser.me/api/portraits/men/20.jpg', rating: 5, title: 'Top', comment: 'Excelente bola', reviewDate: new Date() }
    ]
  },
  {
    id: '14',
    name: 'Yoga Mat',
    description: 'Non-slip yoga mat',
    price: 79.9,
    imageUrl: 'https://picsum.photos/seed/yogamat/600/600',
    rating: 4.6,
    reviewCount: 110,
    inStock: true,
    category: 'sports',
    reviews: []
  },
  {
    id: '15',
    name: 'Dumbbell Set',
    description: 'Adjustable dumbbell set',
    price: 349.9,
    imageUrl: 'https://picsum.photos/seed/dumbbells/600/600',
    rating: 4.7,
    reviewCount: 89,
    inStock: true,
    category: 'sports',
    reviews: [
      { id: 'r15', productId: '15', userName: 'Edu', userImageUrl: 'https://randomuser.me/api/portraits/men/21.jpg', rating: 4, title: 'Bom', comment: 'Funciona bem', reviewDate: new Date() }
    ]
  },
  {
    id: '16',
    name: 'Running Shoes',
    description: 'Lightweight running shoes',
    price: 399.9,
    imageUrl: 'https://picsum.photos/seed/runningshoes/600/600',
    rating: 4.5,
    reviewCount: 150,
    inStock: true,
    category: 'sports',
    reviews: [
      { id: 'r16', productId: '16', userName: 'Gabi', userImageUrl: 'https://randomuser.me/api/portraits/women/22.jpg', rating: 5, title: 'Leve', comment: 'Muito confortável', reviewDate: new Date() }
    ]
  },

  {
    id: '17',
    name: 'Clean Code',
    description: 'Book about writing clean and maintainable code',
    price: 120.9,
    imageUrl: 'https://picsum.photos/seed/book1/600/600',
    rating: 4.9,
    reviewCount: 2100,
    inStock: true,
    category: 'books',
    reviews: [
      { id: 'r17', productId: '17', userName: 'Dev1', userImageUrl: 'https://randomuser.me/api/portraits/men/23.jpg', rating: 5, title: 'Essencial', comment: 'Obrigatório', reviewDate: new Date() }
    ]
  },
  {
    id: '18',
    name: 'Design Patterns',
    description: 'Classic book on software design patterns',
    price: 150.5,
    imageUrl: 'https://picsum.photos/seed/book2/600/600',
    rating: 4.8,
    reviewCount: 1800,
    inStock: true,
    category: 'books',
    reviews: []
  },
  {
    id: '19',
    name: 'The Pragmatic Programmer',
    description: 'Best practices for software developers',
    price: 130.0,
    imageUrl: 'https://picsum.photos/seed/book3/600/600',
    rating: 4.9,
    reviewCount: 1600,
    inStock: true,
    category: 'books',
    reviews: [
      { id: 'r18', productId: '19', userName: 'Dev2', userImageUrl: 'https://randomuser.me/api/portraits/men/24.jpg', rating: 5, title: 'Muito bom', comment: 'Aprendi muito', reviewDate: new Date() }
    ]
  },
  {
    id: '20',
    name: 'Refactoring',
    description: 'Improving the design of existing code',
    price: 140.3,
    imageUrl: 'https://picsum.photos/seed/book4/600/600',
    rating: 4.8,
    reviewCount: 1400,
    inStock: true,
    category: 'books',
    reviews: [
      { id: 'r19', productId: '20', userName: 'Dev3', userImageUrl: 'https://randomuser.me/api/portraits/men/25.jpg', rating: 4, title: 'Bom', comment: 'Conteúdo denso', reviewDate: new Date() }
    ]
  }
];