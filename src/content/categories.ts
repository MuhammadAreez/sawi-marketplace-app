import { ImageSourcePropType } from 'react-native';
import { images } from '../../assets/images';

export type Category = {
  id: string;
  name: string;
  image?: ImageSourcePropType;
};

export type Subcategory = {
  id: string;
  categoryId: string;
  name: string;
  image?: ImageSourcePropType;
};

export const CATEGORIES: Category[] = [
  { id: 'cars', name: 'Cars', image: images.categoryCars },
  { id: 'electronics', name: 'Electronics', image: images.categoryElectronics },
  { id: 'fashion', name: 'Fashion', image: images.categoryFashion },
  {
    id: 'home-living',
    name: 'Home & Living',
    image: images.categoryHomeLiving,
  },
  { id: 'gaming', name: 'Gaming', image: images.categoryGaming },
  { id: 'services', name: 'Services' },
];

export const SUBCATEGORIES: Subcategory[] = [
  { id: 'hatchbacks', categoryId: 'cars', name: 'Hatchbacks' },
  { id: 'sedans', categoryId: 'cars', name: 'Sedans' },
  { id: 'suvs', categoryId: 'cars', name: 'SUVs' },
  { id: 'car-parts', categoryId: 'cars', name: 'Parts & Accessories' },
  {
    id: 'phones',
    categoryId: 'electronics',
    name: 'Phones & Tablets',
    image: images.subcategoryPhones,
  },
  {
    id: 'laptops',
    categoryId: 'electronics',
    name: 'Laptops & Computers',
    image: images.subcategoryLaptops,
  },
  {
    id: 'tv-radio',
    categoryId: 'electronics',
    name: 'Television & Radio',
    image: images.subcategoryTv,
  },
  {
    id: 'cameras',
    categoryId: 'electronics',
    name: 'Cameras',
    image: images.subcategoryCameras,
  },
  { id: 'women', categoryId: 'fashion', name: 'Women' },
  { id: 'men', categoryId: 'fashion', name: 'Men' },
  { id: 'bags', categoryId: 'fashion', name: 'Bags' },
  { id: 'watches', categoryId: 'fashion', name: 'Watches & Jewellery' },
  { id: 'furniture', categoryId: 'home-living', name: 'Furniture' },
  { id: 'decor', categoryId: 'home-living', name: 'Decor' },
  { id: 'lighting', categoryId: 'home-living', name: 'Lighting' },
  { id: 'plants', categoryId: 'home-living', name: 'Plants' },
  { id: 'kitchen', categoryId: 'home-living', name: 'Kitchen' },
  { id: 'consoles', categoryId: 'gaming', name: 'Consoles' },
  { id: 'games', categoryId: 'gaming', name: 'Games' },
  { id: 'gaming-accessories', categoryId: 'gaming', name: 'Accessories' },
  { id: 'cleaning', categoryId: 'services', name: 'Cleaning' },
  { id: 'moving', categoryId: 'services', name: 'Moving' },
  { id: 'repairs', categoryId: 'services', name: 'Repairs' },
];

/** Categories shown as chips on the feed; the rest sit behind the "+N" chip. */
export const FEED_CHIP_COUNT = 2;

export const findCategory = (id: string | null) =>
  CATEGORIES.find(category => category.id === id);

export const findSubcategory = (id: string | null) =>
  SUBCATEGORIES.find(subcategory => subcategory.id === id);

export const subcategoriesOf = (categoryId: string) =>
  SUBCATEGORIES.filter(subcategory => subcategory.categoryId === categoryId);

/** "Cars · Sedans", or just the category when there is no subcategory. */
export const categoryPath = (
  categoryId: string | null,
  subcategoryId: string | null,
) =>
  [findCategory(categoryId)?.name, findSubcategory(subcategoryId)?.name]
    .filter(Boolean)
    .join(' · ');
