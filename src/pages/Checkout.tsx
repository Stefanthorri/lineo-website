import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/context/CartContext";
import { ArrowLeft, Lock, CheckCircle2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { FormEvent, useState } from "react";

const Checkout = () => {
  const { items, total, clear } = useCart();
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
    clear();
    setTimeout(() => navigate("/"), 3500);
  };

  if (done) {
    return (
      <Layout>
        <div className="container mx-auto py-24 text-center max-w-md">
          <CheckCircle2 className="w-16 h-16 text-accent mx-auto mb-6" />
          <h1 className="font-heading text-3xl font-semibold">Order confirmed</h1>
          <p className="text-muted-foreground mt-3">
            (Simulation) Thank you for your order. A receipt has been "sent" to your email.
          </p>
        </div>
      </Layout>
    );
  }

  const shipping = total > 100 ? 0 : 8;

  return (
    <Layout>
      <div className="container mx-auto py-10">
        <Link to="/cart" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-smooth mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to cart
        </Link>
        <h1 className="font-heading text-3xl md:text-4xl font-semibold mb-2">Checkout</h1>
        <p className="text-sm text-muted-foreground mb-10 inline-flex items-center gap-2">
          <Lock className="w-3 h-3" /> Simulated secure checkout — no real payment is processed.
        </p>

        <form onSubmit={submit} className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-card border border-border rounded-2xl p-6 shadow-soft">
              <h2 className="font-heading text-lg font-semibold mb-4">Contact & shipping</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Full name</Label><Input required /></div>
                <div className="space-y-2"><Label>Email</Label><Input type="email" required /></div>
                <div className="space-y-2 md:col-span-2"><Label>Address</Label><Input required /></div>
                <div className="space-y-2"><Label>City</Label><Input required /></div>
                <div className="space-y-2"><Label>Postal code</Label><Input required /></div>
              </div>
            </section>

            <section className="bg-card border border-border rounded-2xl p-6 shadow-soft">
              <h2 className="font-heading text-lg font-semibold mb-4">Payment</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2"><Label>Card number</Label><Input placeholder="4242 4242 4242 4242" required /></div>
                <div className="space-y-2"><Label>Expiry</Label><Input placeholder="MM / YY" required /></div>
                <div className="space-y-2"><Label>CVC</Label><Input placeholder="123" required /></div>
                <div className="space-y-2 md:col-span-2"><Label>Name on card</Label><Input required /></div>
              </div>
            </section>
          </div>

          <aside className="bg-card border border-border rounded-2xl p-6 shadow-card h-fit">
            <h2 className="font-heading text-lg font-semibold mb-4">Summary</h2>
            <div className="space-y-3 text-sm">
              {items.map((i) => (
                <div key={i.product.id} className="flex justify-between">
                  <span className="text-muted-foreground">{i.product.name} × {i.qty}</span>
                  <span>${i.product.price * i.qty}</span>
                </div>
              ))}
              <div className="flex justify-between pt-3 border-t border-border">
                <span className="text-muted-foreground">Shipping</span><span>{shipping ? `$${shipping}` : "Free"}</span>
              </div>
              <div className="flex justify-between font-heading font-semibold text-base pt-3 border-t border-border">
                <span>Total</span><span>${total + shipping}</span>
              </div>
            </div>
            <Button type="submit" size="lg" className="w-full mt-6" disabled={items.length === 0}>
              Place order
            </Button>
          </aside>
        </form>
      </div>
    </Layout>
  );
};

export default Checkout;
