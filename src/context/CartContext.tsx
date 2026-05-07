import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { products, Product } from "@/data/products";

type CartItem = { product: Product; qty: number };
type CartCtx = {
  items: CartItem[];
  add: (id: string) => void;
  inc: (id: string) => void;
  dec: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  count: number;
  total: number;
};

const Ctx = createContext<CartCtx | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem("lineo-cart");
      if (!raw) return [];
      const ids = JSON.parse(raw) as { id: string; qty: number }[];
      return ids
        .map(({ id, qty }) => {
          const p = products.find((x) => x.id === id);
          return p ? { product: p, qty } : null;
        })
        .filter(Boolean) as CartItem[];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "lineo-cart",
      JSON.stringify(items.map((i) => ({ id: i.product.id, qty: i.qty })))
    );
  }, [items]);

  const add = (id: string) => {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    setItems((prev) => {
      const ex = prev.find((i) => i.product.id === id);
      if (ex) return prev.map((i) => (i.product.id === id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { product: p, qty: 1 }];
    });
  };
  const inc = (id: string) => add(id);
  const dec = (id: string) =>
    setItems((prev) =>
      prev
        .map((i) => (i.product.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );
  const remove = (id: string) =>
    setItems((prev) => prev.filter((i) => i.product.id !== id));
  const clear = () => setItems([]);

  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.qty * i.product.price, 0);

  return (
    <Ctx.Provider value={{ items, add, inc, dec, remove, clear, count, total }}>
      {children}
    </Ctx.Provider>
  );
};

export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
};
