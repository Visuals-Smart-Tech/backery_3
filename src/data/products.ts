import { Product } from '@/types/product';
import macaronImage from '@/assets/macaron.jpg';
import croissantImage from '@/assets/croissant.jpg';
import croissantImage2 from '@/assets/croissant2.jpg';
import croissantImage3 from '@/assets/croissant3.jpg';
import croissantImage4 from '@/assets/croissant4.jpg';
import chocolateCakeImage from '@/assets/chocolate-cake.jpg';
import chocolateCakeImage2 from '@/assets/chocolate-cake2.jpg';
import sourdoughImage from '@/assets/sourdough.jpg';
import sourdoughImage2 from '@/assets/sourdough2.jpg';
import lavenderLatteImage from '@/assets/lavenderLatteImage.jpg';
import icedCaramelMochaImage from '@/assets/icedCaramelMochaImage.jpg';

export const products: Product[] = [
  {
    id: '1',
    name: 'French Macarons',
    description: 'Delicate almond meringue cookies with silky ganache filling',
    price: 24.99,
    image: macaronImage,
    category: 'pastries',
    isFeatured: true,
    isBestSeller: true,
    rating: 4.9,
  },
  {
    id: '2',
    name: 'Butter Croissant',
    description: 'Flaky, buttery layers baked to golden perfection',
    price: 4.50,
    image: croissantImage2,
    category: 'pastries',
    isFeatured: true,
    rating: 4.8,
  },
  {
    id: '3',
    name: 'Chocolate Dream Cake',
    description: 'Rich chocolate layers with velvety ganache and fresh berries',
    price: 48.00,
    image: chocolateCakeImage2,
    category: 'cakes',
    isFeatured: true,
    isBestSeller: true,
    rating: 5.0,
  },
  {
    id: '4',
    name: 'Artisan Sourdough',
    description: 'Traditional sourdough with crispy crust and chewy interior',
    price: 8.00,
    image: sourdoughImage,
    category: 'bread',
    isFeatured: true,
    rating: 4.7,
  },
  {
    id: '5',
    name: 'Vanilla Bean Cupcake',
    description: 'Light vanilla cake with Madagascar vanilla buttercream',
    price: 5.50,
    image: macaronImage,
    category: 'cakes',
    rating: 4.6,
  },
  {
    id: '6',
    name: 'Cinnamon Roll',
    description: 'Soft swirled pastry with cinnamon sugar and cream cheese frosting',
    price: 6.00,
    image: croissantImage3,
    category: 'pastries',
    isSeasonal: true,
    rating: 4.8,
  },
  {
    id: '7',
    name: 'Triple Chocolate Cookies',
    description: 'Chewy cookies loaded with dark, milk, and white chocolate',
    price: 12.00,
    image: chocolateCakeImage,
    category: 'cookies',
    isBestSeller: true,
    rating: 4.9,
  },
  {
    id: '8',
    name: 'Multigrain Loaf',
    description: 'Hearty blend of whole grains, seeds, and honey',
    price: 7.50,
    image: sourdoughImage2,
    category: 'bread',
    dietary: ['vegan'],
    rating: 4.5,
  },
    {
      id: '9',
      name: 'Salted Caramel Matcha Croissant',
      description: 'Flaky croissant filled with matcha cream, drizzled with salted caramel, and topped with sliced almonds',
      price: 5.0,
      image: croissantImage4,
      category: 'signature',
      isBestSeller: true,
      rating: 4.8,
    },
    {
  id: '10',
  name: 'Lavender Honey Latte',
  description: 'Creamy latte infused with natural lavender syrup and a touch of honey, topped with dried lavender petals',
  price: 4.5,
  image: lavenderLatteImage,
  category: 'drinks',
  isBestSeller: false,
  rating: 4.6,
},
{
  id: '11',
  name: 'Iced Salted Caramel Mocha',
  description: 'Chilled espresso blended with chocolate, caramel, and a pinch of sea salt, served over ice and topped with whipped cream',
  price: 5.0,
  image: icedCaramelMochaImage,
  category: 'drinks',
  isBestSeller: true,
  isSeasonal: true,
  rating: 4.7,
}

      
];
