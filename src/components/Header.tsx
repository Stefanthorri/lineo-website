import { Link, NavLink } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";

export const Header = () => {
  const { count } = useCart();

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    cn(
      "text-sm font-medium transition-smooth hover:text-accent",
      isActive ? "text-accent" : "text-foreground/80"
    );

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 group">

          <div className="w-9 h-9 rounded-full overflow-hidden shadow-soft group-hover:shadow-glow transition-smooth">
            <img
              src={logo}
              alt="Lineo logo"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="leading-tight">
            <div className="font-heading font-semibold text-lg">Lineo</div>

            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
              Clean living, free living
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" end className={linkCls}>Home</NavLink>
          <NavLink to="/about" className={linkCls}>About us</NavLink>
          <NavLink to="/cart" className={linkCls}>Cart</NavLink>
        </nav>

        <Link
          to="/cart"
          className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-secondary hover:bg-accent hover:text-accent-foreground transition-smooth"
          aria-label="Go to cart"
        >
          <ShoppingCart className="w-4 h-4" />

          {count > 0 && (
            <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-[10px] font-semibold rounded-full w-5 h-5 flex items-center justify-center">
              {count}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
};