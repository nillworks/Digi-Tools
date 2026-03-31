import { ShoppingCart } from 'lucide-react';
import SimpleTransparentPricing from './../SimpleTransparentPricing/SimpleTransparentPricing';

const navItems = [
  {
    id: 2,
    name: 'Products',
    path: '/products',
    dropdown: true,
    subItems: [
      { id: 21, name: 'All Products', path: '/products' },
      { id: 22, name: 'Popular', path: '/products/popular' },
      { id: 23, name: 'New Arrivals', path: '/products/new' },
    ],
  },
  {
    id: 3,
    name: 'Features',
    path: '/features',
    dropdown: true,
    subItems: [
      { id: 31, name: 'AI Tools', path: '/features/ai' },
      { id: 32, name: 'Automation', path: '/features/automation' },
      { id: 33, name: 'Analytics', path: '/features/analytics' },
    ],
  },
  {
    id: 4,
    name: 'Pricing',
    path: '/pricing',
  },
  {
    id: 5,
    name: 'Testimonials',
    path: '/testimonials',
  },
  {
    id: 6,
    name: 'FAQ',
    path: '/faq',
  },
];

const Nav = ({ addToCardLengthCountData }) => {
  // Navigation Menu map Render
  const Navigation = navItems.map(item => (
    <li key={item.id} className="group">
      <a
        className="font-medium transition-colors duration-300 group-hover:bg-gradient-to-r group-hover:from-[#4F39F6] group-hover:to-[#9514FA] group-hover:bg-clip-text group-hover:text-transparent"
        href={item.path}
      >
        {item.name}
      </a>
    </li>
  ));

  return (
    <nav className="containers flex items-center justify-between py-5 px-3 border-b border-[#ddd]">
      {/* Logo image */}
      <div>
        <h2 className="textGradientColorApply text-3xl font-semibold">
          DigiTools
        </h2>
      </div>

      {/* Navigation Menu  */}
      <ul className="hidden  gap-4 lg:flex">{Navigation}</ul>

      {/* login Button */}
      <div className="flex gap-4">
        <button className="hidden sm:flex items-center font-semibold cursor-pointer gap-1">
          <span className="relative">
            {' '}
            <span className="absolute -top-5  bg-red-500 w-6 h-6 flex items-center justify-center rounded-full text-white text-sm">
              {addToCardLengthCountData.length}
            </span>
            <ShoppingCart />
          </span>{' '}
          Login
        </button>

        {/* Get Started Buttons */}
        <button className="primaryGradient py-2 px-4 rounded-full text-white text-lg capitalize cursor-pointer font-semibold">
          Get Started
        </button>
      </div>
    </nav>
  );
};

export default Nav;
