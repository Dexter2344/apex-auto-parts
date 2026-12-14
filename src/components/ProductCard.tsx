import { Eye, Heart, ShoppingBag, Star, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import type { Product } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const saved = isWishlisted(product.id);
  const lowStock = product.stockCount <= 5;

  return (
    <article className="group flex flex-col bg-[#17191E] border border-[#262933] rounded-lg overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#3A3F4E] apex-shadow">
      <div className="relative">
        <Link to={`/product/${product.id}`} className="block focus-visible:outline-none">
          <ProductVisual product={product} />
        </Link>

        <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="w-10 h-10 rounded-md bg-[#0B0C0E]/85 border border-[#2E323D] text-[#F4F5F7] hover:border-[#DC2626] hover:text-white flex items-center justify-center transition-colors"
          >
            <Eye className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(product.id, product.name)}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={saved}
            className={`w-10 h-10 rounded-md bg-[#0B0C0E]/85 border flex items-center justify-center transition-colors ${
              saved
                ? 'border-[#DC2626] text-[#EF4444]'
                : 'border-[#2E323D] text-[#A1A7B4] hover:border-[#DC2626] hover:text-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-[#EF4444]' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Clean unboxed metadata row */}
        <div className="flex items-center justify-between gap-2 text-sm text-[#A1A7B4]">
          <span className="font-medium text-[#F4F5F7] truncate">{product.brand}</span>
          <span aria-hidden="true">·</span>
          <span className="font-sku text-sm truncate">{product.sku}</span>
        </div>

        <Link to={`/product/${product.id}`} className="hover:text-[#EF4444] transition-colors">
          <h3 className="text-base font-semibold text-[#F4F5F7] leading-snug line-clamp-2 min-h-[2.75rem]">
            {product.name}
          </h3>
        </Link>

        {/* Rating + review count */}
        <div className="flex items-center gap-2 text-sm text-[#A1A7B4]">
          <Star className="w-4 h-4 fill-[#EF4444] text-[#EF4444] shrink-0" aria-hidden="true" />
          <span className="font-medium text-[#F4F5F7] tabular-slashed">{product.rating.toFixed(1)}</span>
          <span className="tabular-slashed">({product.reviewsCount} reviews)</span>
        </div>

        {/* Stock & urgency line — text paired with icon, no pill box */}
        <div className="flex items-center gap-2 text-sm">
          <Truck
            className={`w-4 h-4 shrink-0 ${lowStock ? 'text-[#F59E0B]' : 'text-[#22C55E]'}`}
            aria-hidden="true"
          />
          <span className={lowStock ? 'text-[#FBBF24] font-medium' : 'text-[#4ADE80]'}>
            {product.stockLabel}
          </span>
        </div>

        {/* Price + Action aligned at bottom */}
        <div className="mt-auto pt-3 border-t border-[#262933] flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="text-xl font-bold text-[#F4F5F7] font-sku tabular-slashed">
              £{product.price.toFixed(2)}
            </span>
            {product.wasPrice && (
              <span className="text-sm text-[#858B99] line-through font-sku tabular-slashed">
                £{product.wasPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="venom-cta px-4 py-2.5 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </article>
  );
}
