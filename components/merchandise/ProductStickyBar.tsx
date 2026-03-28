'use client';
import { WishlistButton } from '@/components/atoms/WishlistButton';
import { LoginButton } from '@/components/atoms/LoginButton';

/**
 * Mobile-only fixed bottom action bar with wishlist and exchange buttons.
 * Sticks to the bottom of the viewport on small screens (md:hidden).
 */

interface ProductStickyBarProps {
  onExchangeClick: () => void;
  wishlisted?: boolean;
  wishlistLoading?: boolean;
  wishlistDisabled?: boolean;
  onWishlistToggle?: () => void;
}

export function ProductStickyBar({
  onExchangeClick,
  wishlisted = false,
  wishlistLoading = false,
  wishlistDisabled = false,
  onWishlistToggle,
}: ProductStickyBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-20 md:hidden bg-white border-t border-gray-100 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] flex items-center gap-3 after:content-[''] after:absolute after:bottom-[-60px] after:left-0 after:right-0 after:h-[60px] after:bg-white">
      {/* Wishlist button — connected to real wishlist state */}
      <WishlistButton
        size={44}
        wishlisted={wishlisted}
        loading={wishlistLoading}
        disabled={wishlistDisabled}
        onToggle={onWishlistToggle}
      />

      {/* Exchange button */}
      <LoginButton
        onClick={onExchangeClick}
        label="Exchange"
        className="flex-1 h-10"
      />
    </div>
  );
}
