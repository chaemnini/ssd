import { Product, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'fried-soboro',
    nameCn: '튀김소보로',
    nameEn: 'Fried Soboro',
    price: 1800,
    description: 'The iconic crispy, sweet red bean pastry that started it all in 1980.',
    longDescription: 'Sungsimdang’s signature bread, created on May 20, 1980, is a legendary masterpiece combining fried donut, sweet red bean paste, and crispy soboro (streusel) crumb. It is celebrated across South Korea for its contrasting textures of rich, warm red bean filling encased in a deeply crunchy, golden-fried shell.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALb1swGjusZZXH-p_LETgqUdB7mPxKCduvNOZT-JkVe0hTtDkB7T8Tl--G7iSgiWLhLGBo7azGqlGfs_wZ2tefTsWk0KS9qhrncSjVDTD1QKJTHQlXZtr49baMG1DEzuRnPX4On5PbfTQNn18BdxjYXy7Z7eKDPDcVR5c4u8Syni53dpR_EFdN-nt_MCsm-3qTNs4f1rdcrazEcCLvAK303Iylqb44I-gg84cNigeNq0rqLWEKDZKIMUrddGhyCu0KgHMjw_1Y0lii',
    category: 'soboro',
    isBest: true,
    history: 'Registered as Intellectual Property (Patent No. 10-2015-001) in Korea to preserve its authentic local heritage.',
    ingredients: ['Sweet Red Bean Paste', 'Unbleached Flour', 'Butter', 'Yeast', 'Crunchy Streusel Cover'],
    allergens: ['Wheat', 'Milk', 'Soybean'],
    calories: 345
  },
  {
    id: 'pantaloons-leek',
    nameCn: '판타롱부추빵',
    nameEn: 'Pantaloons Leek Bread',
    price: 2000,
    description: 'A nostalgic steamed-and-baked savory bun bursting with fresh leeks and ham.',
    longDescription: 'Created in 1986, this nostalgic savory bun is packed with fresh chives (leek), scrambled eggs, and seasoned lean ham. It carries a subtle, clean freshness that evokes pleasant childhood memories of traditional Korean savory snacks, cooked to a delicate soft chew.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTHVU1d9nEfYp1ddFfA0n5OgbeyNfA5uFG3L1SaCaPdpXe1ar-6BXHXuDb19xJGcUrpvVAuLPUC7AK3B3kbWD56ZOvSsKPs-YHhCnI3DdSa3Sx0f4u-F8TB5B9UPaOnJtwAKSUDorC1--JsJjzhMeI7-wO0bxOP-Jdzfp0B9-gowJ5qN-6AZxo4mlbE9N2Dy4yHhZSKH61wqxCXqnl-uI0kiH01WoAWg2tVEzco24IcyNXV-WBxR7bQS2xHb9xLc1rY3tPue1uh9p6',
    category: 'bread',
    isBest: true,
    history: 'Designed to represent the traditional taste of neighborhood bakeries in 1980s Korea.',
    ingredients: ['Fresh Chives / Leek', 'Scrambled Eggs', 'Minced Ham', 'Traditional Dough'],
    allergens: ['Wheat', 'Egg', 'Pork', 'Soybean'],
    calories: 220
  },
  {
    id: 'bomunsan-echo',
    nameCn: '보문산메아리',
    nameEn: 'Bomunsan Echo',
    price: 6000,
    description: 'Golden, flaky layered premium pastry drizzled with sweet rum syrup.',
    longDescription: 'Named after Daejeon’s sacred Mt. Bomun, this premium pastry is rolled into an elegant spiral structure that resembles mountain echoes. Each delicate layer is caramelized with sweet rum-scented syrup, offering a soft melt-in-your-mouth interior with a shiny, crispy crust.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDC4jNua1GiDIGsL2lNcwOJBdPHZjhxC6BqTX2c7DqWk-DrJnlKBab6z0WAI7aYeyVDTjq6VB1zz_Fet5Ay9rq6wcJPkndKhPrbbwqDomoCGJKknPFYD55NAhiwSg4eT-ozSXTt5_bJbV_qPnWmTa6kcj197791pR_PIcmL7LvUP5w1JCwQ0kH7gGRHisPpbUAxSNWUFzvcVs9QZNsieWAsdW5FexV6uKnos3MGWCKTDIRWp6VG5xHZtbPDXef889GAMW53JmKe-PBr',
    category: 'pastry',
    isBest: true,
    history: 'Released to honor Mount Bomun’s pristine scenic paths, becoming and remaining a prime Daejeon travel souvenir.',
    ingredients: ['French Cultured Butter', 'Rich Syrup', 'Hint of Rum', 'Hand-rolled Danish Dough'],
    allergens: ['Wheat', 'Milk'],
    calories: 410
  },
  {
    id: 'myeongran-baguette',
    nameCn: '명란바게트',
    nameEn: 'Myeongran Baguette',
    price: 3800,
    description: 'Crisp, toasted artisanal baguette layered with savory salted pollack roe.',
    longDescription: 'A modern masterpiece that blends European baking traditions with authentic Korean coastal flavors. This extremely crispy sourdough baguette is generously filled with salty, umami-rich salted pollack roe (myeongran) and toasted to golden perfection with a brush of fragrant seaweed oil.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALb1swGjusZZXH-p_LETgqUdB7mPxKCduvNOZT-JkVe0hTtDkB7T8Tl--G7iSgiWLhLGBo7azGqlGfs_wZ2tefTsWk0KS9qhrncSjVDTD1QKJTHQlXZtr49baMG1DEzuRnPX4On5PbfTQNn18BdxjYXy7Z7eKDPDcVR5c4u8Syni53dpR_EFdN-nt_MCsm-3qTNs4f1rdcrazEcCLvAK303Iylqb44I-gg84cNigeNq0rqLWEKDZKIMUrddGhyCu0KgHMjw_1Y0lii',
    category: 'bread',
    isBest: false,
    history: 'Voted the most unique savory baguette by bread enthusiasts visiting from overseas.',
    ingredients: ['Pollack Roe (Myeongran)', 'Artisanal Sourdough Baguette', 'Fragrant Dry Seaweed', 'Garlic Butter'],
    allergens: ['Wheat', 'Fish', 'Milk'],
    calories: 290
  },
  {
    id: 'cocoa-soonjung',
    nameCn: '카카오순정',
    nameEn: 'Kakao Soonjung',
    price: 3000,
    description: 'Rich chocolate pastry stuffed with dark chocolate custard and coated in nuts.',
    longDescription: 'An absolute dream for chocolate aficionados. This deep cocoa-infused bun is filled to the brim with rich, silky 56% dark chocolate custard, then fully enrobed in solid dark chocolate ganache and roasted walnuts for an exquisite textural contrast.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTHVU1d9nEfYp1ddFfA0n5OgbeyNfA5uFG3L1SaCaPdpXe1ar-6BXHXuDb19xJGcUrpvVAuLPUC7AK3B3kbWD56ZOvSsKPs-YHhCnI3DdSa3Sx0f4u-F8TB5B9UPaOnJtwAKSUDorC1--JsJjzhMeI7-wO0bxOP-Jdzfp0B9-gowJ5qN-6AZxo4mlbE9N2Dy4yHhZSKH61wqxCXqnl-uI0kiH01WoAWg2tVEzco24IcyNXV-WBxR7bQS2xHb9xLc1rY3tPue1uh9p6',
    category: 'cake',
    isBest: false,
    history: 'Crafted as part of our premium dessert line focusing on deep, bitter-sweet single-origin cacao notes.',
    ingredients: ['56% Dark Cacao', 'Belgian Chocolate Custard', 'California Walnuts', 'Soft Cocoa Yeast Dough'],
    allergens: ['Wheat', 'Milk', 'Walnut'],
    calories: 380
  },
  {
    id: 'tengyu-bread',
    nameCn: '토요빵',
    nameEn: 'Tengyu Sweet Potato Bun',
    price: 3600,
    description: 'Chewy tapioca bread crowned with sugary sweet potato crumble and almonds.',
    longDescription: 'Named after the traditional Korean Saturday ("Toyo") street markets, this warm, comforting bread is packed with chewy tapioca rice cake and high-quality sweet potato cubes. The top is covered with a crispy butter almond streusel, making every single bite uniquely satisfyingly stretchy and sweet.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALb1swGjusZZXH-p_LETgqUdB7mPxKCduvNOZT-JkVe0hTtDkB7T8Tl--G7iSgiWLhLGBo7azGqlGfs_wZ2tefTsWk0KS9qhrncSjVDTD1QKJTHQlXZtr49baMG1DEzuRnPX4On5PbfTQNn18BdxjYXy7Z7eKDPDcVR5c4u8Syni53dpR_EFdN-nt_MCsm-3qTNs4f1rdcrazEcCLvAK303Iylqb44I-gg84cNigeNq0rqLWEKDZKIMUrddGhyCu0KgHMjw_1Y0lii',
    category: 'bread',
    isBest: false,
    history: 'Born as a cozy weekend special and kept in the permanent main list due to massive organic popularity.',
    ingredients: ['Sweet Potato Cubes', 'Tapioca Rice Paste', 'Almond Flakes', 'Honey Butter Streusel'],
    allergens: ['Wheat', 'Milk', 'Nut'],
    calories: 310
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Kim Ji-won',
    content: 'An absolute must-visit in Daejeon. The Fried Soboro is a revelation of texture and flavor, warm and crisp even after hours!',
    rating: 5,
    date: '2026-05-18',
    source: 'Seoul Magazine'
  },
  {
    id: 'rev-2',
    author: 'Pierre Laurent',
    content: 'Preserving baking tradition while maintaining incredible craft quality. The lines are extremely long but they clear quickly, and the bread is worth every second.',
    rating: 5,
    date: '2026-05-14',
    source: 'Culinary Daily'
  },
  {
    id: 'rev-3',
    author: 'Park Min-ah',
    content: 'Not just a local bakery, but a majestic cultural landmark. The bread here truly feels full of life, love, and community warmth.',
    rating: 5,
    date: '2026-05-10',
    source: 'Local Guide'
  }
];
