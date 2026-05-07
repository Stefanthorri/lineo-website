import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";

const Cart = () => {
  const { items, inc, dec, remove, total } = useCart();

  return (
    <Layout>
      <div className="container mx-auto py-10">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-smooth mb-8">
          <ArrowLeft className="w-4 h-4" /> Continue shopping
        </Link>
        <h1 className="font-heading text-3xl md:text-4xl font-semibold mb-10">Your cart</h1>

        {items.length === 0 ? (
          <div className="bg-card border border-border rounded-2xl p-16 text-center shadow-soft">
            <ShoppingBag className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">Your cart is empty.</p>
            <Button asChild className="mt-6"><Link to="/">Browse products</Link></Button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map(({ product, qty }) => (
                <div key={product.id} className="bg-card border border-border rounded-2xl p-4 shadow-soft flex gap-4 items-center">
                  <img src={product.image} alt={product.name} className="w-24 h-24 rounded-xl object-cover bg-secondary" />
                  <div className="flex-1">
                    <Link to={`/product/${product.id}`} className="font-heading font-semibold hover:text-accent transition-smooth">
                      {product.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">${product.price} each</p>
                  </div>
                  <div className="flex items-center gap-2 bg-secondary rounded-full p-1">
                    <button onClick={() => dec(product.id)} className="w-8 h-8 rounded-full bg-card hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-smooth">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-sm font-medium">{qty}</span>
                    <button onClick={() => inc(product.id)} className="w-8 h-8 rounded-full bg-card hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-smooth">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="font-heading font-semibold w-20 text-right">${product.price * qty}</div>
                  <button onClick={() => remove(product.id)} aria-label="Remove" className="text-muted-foreground hover:text-destructive transition-smooth">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <aside className="bg-card border border-border rounded-2xl p-6 shadow-card h-fit">
              <h2 className="font-heading text-lg font-semibold mb-4">Order summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${total}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{total > 100 ? "Free" : "$8"}</span></div>
                <div className="flex justify-between font-heading font-semibold text-base pt-3 border-t border-border mt-3">
                  <span>Total</span><span>${total + (total > 100 ? 0 : 8)}</span>
                </div>
              </div>
              <Button asChild size="lg" className="w-full mt-6">
                <Link to="/checkout">Continue to checkout</Link>
              </Button>
            </aside>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Cart;
