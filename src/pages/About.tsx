import { Layout } from "@/components/Layout";

const About = () => (
  <Layout>
    <section className="bg-hero text-primary-foreground">
      <div className="container mx-auto py-20">
        <p className="uppercase text-xs tracking-[0.3em] text-aqua mb-3">About us</p>
        <h1 className="font-heading text-4xl md:text-5xl font-semibold max-w-2xl">
          Hygiene shouldn't get in the way of your day.
        </h1>
      </div>
    </section>
    <section className="container mx-auto py-16 max-w-3xl space-y-6 text-foreground/80 leading-relaxed">
      <p>
        Lineo started with a simple observation: people who use prosthetic liners deserve cleaning solutions that are
        as advanced and as comfortable as the prosthetics themselves. Most existing options are slow, harsh, or
        impractical when life takes you outside your bathroom.
      </p>
      <p>
        We design two products that work together — the <strong>Lineo UVC Cleaner</strong> for deep, daily disinfection
        at home, and the <strong>Lineo Travel Wipes</strong> for fast freshening up anywhere. Both built on the same
        principle: clean living, free living.
      </p>
      <p>
        We're a small team based in Reykjavík, working with prosthetists, dermatologists, and end users to make hygiene
        effortless. 
      </p>
      <div className="bg-secondary rounded-2xl p-6 mt-10">
        <h3 className="font-heading font-semibold mb-2">Get in touch</h3>
        <p className="text-sm text-muted-foreground">
          Questions, feedback, or partnership ideas? Email us at{" "}
          <a className="text-accent" href="mailto:hello@lineo.example">hello@lineo.example</a>.
        </p>
      </div>
    </section>
  </Layout>
);

export default About;
