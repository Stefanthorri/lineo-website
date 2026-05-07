import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { ArrowRight, Shield, Zap, Leaf } from "lucide-react";
import heroImg from "@/assets/hero.jpg";

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero opacity-95" />
        <img
          src={heroImg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40"
          width={1920}
          height={1080}
        />
        <div className="container mx-auto relative py-24 md:py-36 text-primary-foreground">
          <p className="uppercase text-xs tracking-[0.3em] text-aqua mb-4">Hygiene, reimagined</p>
          <h1 className="font-heading text-4xl md:text-6xl font-semibold max-w-3xl leading-tight">
            Clean living,<br />free living.
          </h1>
          <p className="mt-6 max-w-xl text-primary-foreground/80 text-lg">
            Medical-grade UVC cleaning and on-the-go wipes designed for prosthetic liner users — at home and anywhere life takes you.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild size="lg" className="bg-aqua text-navy-deep hover:bg-aqua/90">
              <Link to="/product/uvc-cleaner">Shop UVC Cleaner <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/about">About us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="container mx-auto py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { Icon: Shield, t: "Medical-grade", d: "Hospital-level disinfection without chemicals." },
          { Icon: Zap, t: "Fast & dry", d: "Clean and fully dry in under 10 minutes." },
          { Icon: Leaf, t: "Skin-safe", d: "Plant-based formulas, free from harsh additives." },
        ].map(({ Icon, t, d }) => (
          <div key={t} className="bg-card rounded-2xl p-6 shadow-soft border border-border">
            <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4">
              <Icon className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-lg font-semibold">{t}</h3>
            <p className="text-sm text-muted-foreground mt-1">{d}</p>
          </div>
        ))}
      </section>

      {/* Products */}
      <section className="container mx-auto pb-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="uppercase text-xs tracking-[0.3em] text-accent">Our products</p>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold mt-2">Built to keep you fresh</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((p) => (
            <Link
              key={p.id}
              to={`/product/${p.id}`}
              className="group bg-card rounded-2xl overflow-hidden shadow-soft border border-border hover:shadow-card transition-smooth"
            >
              <div className="aspect-[4/3] overflow-hidden bg-secondary">
                <img
                  src={p.images[0]}
                  alt={p.name}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth duration-700"
                />
              </div>
              <div className="p-6 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-heading text-xl font-semibold">{p.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{p.tagline}</p>
                </div>
                <div className="text-right">
                  <div className="font-heading text-lg font-semibold">${p.price}</div>
                  <span className="text-xs text-accent inline-flex items-center mt-1 group-hover:translate-x-1 transition-smooth">
                    View <ArrowRight className="w-3 h-3 ml-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Index;
