import { Link, useNavigate, useParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { getProduct } from "@/data/products";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowLeft,
  ShoppingBag,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import { toast } from "sonner";

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProduct(id || "");
  const { add } = useCart();

  const [added, setAdded] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto py-24 text-center">
          <h1 className="font-heading text-2xl">Product not found</h1>
          <Button asChild className="mt-6">
            <Link to="/">Back to store</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const handleAdd = () => {
    add(product.id);
    setAdded(true);
    toast.success(`${product.name} added to cart`);
    setTimeout(() => setAdded(false), 1500);
  };

  const nextImage = () => {
    setCurrentImage((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImage((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  return (
    <Layout>
      <div className="container mx-auto py-10">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-smooth mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="relative bg-secondary rounded-3xl overflow-hidden aspect-square shadow-card">
            <img
              src={product.images[currentImage]}
              alt={product.name}
              width={1024}
              height={1024}
              className="w-full h-full object-cover"
            />

            {product.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          <div>
            <p className="uppercase text-xs tracking-[0.3em] text-accent">
              Lineo
            </p>

            <h1 className="font-heading text-3xl md:text-4xl font-semibold mt-2">
              {product.name}
            </h1>

            <p className="text-muted-foreground mt-2">
              {product.tagline}
            </p>

            <div className="font-heading text-3xl font-semibold mt-6">
              ${product.price}
            </div>

            <p className="mt-6 text-foreground/80 leading-relaxed">
              {product.description}
            </p>

            <Accordion type="single" collapsible className="mt-8">
              <AccordionItem value="ingredients">
                <AccordionTrigger className="font-heading">
                  Ingredients & materials
                </AccordionTrigger>

                <AccordionContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {product.ingredients.map((i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2"
                      >
                        <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        {i}
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="shipping">
                <AccordionTrigger className="font-heading">
                  Shipping & returns
                </AccordionTrigger>

                <AccordionContent className="text-sm text-muted-foreground">
                  Free shipping over $100. 30-day returns on unopened products.
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Button
              size="lg"
              className="mt-8 w-full md:w-auto"
              onClick={handleAdd}
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              {added ? "Added!" : "Add to cart"}
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductPage;