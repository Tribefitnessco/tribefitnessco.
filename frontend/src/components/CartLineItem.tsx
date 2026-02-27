import { Minus, Plus, Trash2 } from "lucide-react";
import { CartLine } from "@/types/shopify";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";

interface CartLineItemProps {
  line: CartLine;
}

function formatPrice(amount: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}

export default function CartLineItem({ line }: CartLineItemProps) {
  const { updateLineQuantity, removeLine } = useCart();
  const [isUpdating, setIsUpdating] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);

  const { merchandise, quantity, cost } = line;
  const imageUrl =
    merchandise.product?.images?.edges?.[0]?.node?.url ?? "";
  const imageAlt =
    merchandise.product?.images?.edges?.[0]?.node?.altText ??
    merchandise.product?.title ??
    "";
  const unitPrice = parseFloat(merchandise.price.amount);
  const lineTotal = parseFloat(
    cost?.totalAmount?.amount ?? String(unitPrice * quantity)
  );
  const currencyCode = merchandise.price.currencyCode;

  const handleQuantityChange = async (newQty: number) => {
    if (newQty < 1) return;
    setIsUpdating(true);
    try {
      await updateLineQuantity(line.id, newQty);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRemove = async () => {
    setIsRemoving(true);
    try {
      await removeLine(line.id);
    } finally {
      setIsRemoving(false);
    }
  };

  return (
    <div
      className={`flex gap-4 py-4 border-b border-tribe-light-gray last:border-0 ${
        isRemoving ? "opacity-40 pointer-events-none" : ""
      } transition-opacity duration-200`}
    >
      {/* Product Image */}
      <div className="w-20 h-20 flex-shrink-0 bg-tribe-off-white border border-tribe-light-gray overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={imageAlt}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-condensed text-[10px] text-tribe-mid-gray uppercase tracking-wide text-center px-1">
              No Image
            </span>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <h4 className="font-condensed font-semibold text-sm text-tribe-black leading-tight mb-0.5 line-clamp-2">
          {merchandise.product?.title}
        </h4>
        {merchandise.title !== "Default Title" && (
          <p className="font-body text-xs text-tribe-mid-gray mb-2">
            {merchandise.title}
          </p>
        )}

        {/* Price (mobile) */}
        <div className="font-condensed font-bold text-base text-tribe-black mb-2">
          {formatPrice(lineTotal, currencyCode)}
          {quantity > 1 && (
            <span className="ml-2 font-body text-xs text-tribe-mid-gray font-normal">
              ({formatPrice(unitPrice, currencyCode)} ea.)
            </span>
          )}
        </div>

        {/* Quantity Controls + Remove */}
        <div className="flex items-center gap-3">
          <div className="flex items-center border border-tribe-light-gray bg-white">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={isUpdating || quantity <= 1}
              className="w-8 h-8 flex items-center justify-center text-tribe-mid-gray hover:text-tribe-orange hover:bg-tribe-off-white disabled:opacity-40 transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-9 text-center font-condensed text-sm font-bold text-tribe-black select-none">
              {isUpdating ? (
                <span className="inline-block w-3 h-3 border border-tribe-mid-gray border-t-tribe-orange rounded-full animate-spin" />
              ) : (
                quantity
              )}
            </span>
            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={isUpdating}
              className="w-8 h-8 flex items-center justify-center text-tribe-mid-gray hover:text-tribe-orange hover:bg-tribe-off-white disabled:opacity-40 transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          <button
            onClick={handleRemove}
            disabled={isRemoving}
            className="text-tribe-mid-gray hover:text-destructive transition-colors disabled:opacity-40 p-1"
            aria-label="Remove item"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
