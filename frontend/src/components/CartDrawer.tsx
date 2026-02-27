import { SheetTrigger, Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ShoppingBag, ArrowRight, Package } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import CartLineItem from "./CartLineItem";
import { Link } from "@tanstack/react-router";

interface CartDrawerProps {
  children: React.ReactNode;
}

export default function CartDrawer({ children }: CartDrawerProps) {
  const { cart, itemCount, getCheckoutUrl } = useCart();
  const checkoutUrl = getCheckoutUrl();

  const subtotal = cart?.cost?.totalAmount
    ? parseFloat(cart.cost.totalAmount.amount)
    : 0;
  const currencyCode = cart?.cost?.totalAmount?.currencyCode ?? "USD";

  const formatPrice = (amount: number, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).format(amount);
  };

  const hasItems = cart && cart.lines.edges.length > 0;

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md bg-white border-l border-tribe-light-gray p-0 flex flex-col"
      >
        {/* Header */}
        <SheetHeader className="px-6 py-5 border-b border-tribe-light-gray bg-tribe-black">
          <SheetTitle className="flex items-center gap-3 font-display text-2xl tracking-widest text-white">
            <ShoppingBag className="w-5 h-5 text-tribe-orange" />
            YOUR CART
            {itemCount > 0 && (
              <span className="ml-auto font-condensed text-sm font-semibold text-white/60 tracking-normal normal-case">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {/* Cart Lines */}
        <div className="flex-1 overflow-y-auto">
          {!hasItems ? (
            <div className="flex flex-col items-center justify-center h-full gap-5 py-16 px-6">
              <div className="w-20 h-20 rounded-full bg-tribe-off-white flex items-center justify-center">
                <Package className="w-10 h-10 text-tribe-light-gray" />
              </div>
              <div className="text-center">
                <p className="font-display text-2xl tracking-widest text-tribe-black mb-2">
                  YOUR CART IS EMPTY
                </p>
                <p className="font-body text-sm text-tribe-mid-gray">
                  Looks like you haven't added anything yet. Let's fix that!
                </p>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-8 py-3 bg-tribe-orange hover:bg-tribe-orange-dark text-white font-condensed text-sm font-semibold tracking-tribe uppercase transition-colors duration-200 shadow-orange"
              >
                Start Shopping
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="px-6 py-4 space-y-1">
              {cart.lines.edges.map(({ node }) => (
                <CartLineItem key={node.id} line={node} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {hasItems && (
          <div className="border-t border-tribe-light-gray bg-tribe-off-white px-6 py-5 space-y-4">
            {/* Order Summary */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-condensed text-sm tracking-tribe uppercase text-tribe-mid-gray">
                  Subtotal
                </span>
                <span className="font-condensed font-bold text-2xl text-tribe-black">
                  {formatPrice(subtotal, currencyCode)}
                </span>
              </div>
              <p className="font-body text-xs text-tribe-mid-gray">
                Shipping and taxes calculated at checkout.
              </p>
            </div>

            {/* Checkout Button */}
            {checkoutUrl ? (
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-4 bg-tribe-orange hover:bg-tribe-orange-dark text-white font-condensed font-bold text-base tracking-tribe uppercase transition-all duration-200 shadow-orange hover:-translate-y-0.5"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </a>
            ) : (
              <button
                disabled
                className="flex items-center justify-center gap-2 w-full py-4 bg-tribe-light-gray text-tribe-mid-gray font-condensed font-semibold text-sm tracking-tribe uppercase cursor-not-allowed"
              >
                Checkout Unavailable
              </button>
            )}

            {/* Continue Shopping */}
            <Link
              to="/products"
              className="block text-center font-condensed text-xs text-tribe-mid-gray hover:text-tribe-orange tracking-tribe uppercase transition-colors"
            >
              ← Continue Shopping
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
