import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ProductImageGallery } from "@/components/ProductImageGallery";
import {
  dosingSystemsProduct,
  dosingSystemsSubProducts,
} from "@/data/productsData.tsx";

const DosingSystems = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-24 sm:pt-40">
        <div className="mx-auto max-w-7xl px-6">
          <Button
            onClick={() => navigate("/products/swimming-pool")}
            variant="ghost"
            className="mb-12 rounded-full font-medium"
          >
            Back to Swimming Pool
          </Button>

          {/* Hero: gallery + summary (same template as ProductDetail) */}
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div className="flex min-w-0 w-full justify-center rounded-[2.5rem] bg-secondary p-8 lg:sticky lg:top-24 lg:self-start">
              <h2 className="sr-only">Product images</h2>
              <ProductImageGallery
                images={[
                  dosingSystemsProduct.image,
                  ...(dosingSystemsProduct.productImages ?? []),
                ]}
                productTitle={dosingSystemsProduct.title}
              />
            </div>

            <div className="space-y-10">
              <div className="flex items-start gap-4">
                <div className="mt-2 shrink-0 text-primary" aria-hidden>
                  {dosingSystemsProduct.icon}
                </div>
                <h1 className="text-4xl font-black uppercase leading-[0.95] tracking-tighter text-engineering-navy sm:text-5xl lg:text-6xl">
                  {dosingSystemsProduct.title}
                </h1>
              </div>

              <div>
                <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-primary">
                  {dosingSystemsProduct.overviewTitle ?? "Overview"}
                </h2>
                <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
                  {(
                    dosingSystemsProduct.introduction ||
                    dosingSystemsProduct.description
                  )
                    .split(/\n\n+/)
                    .map((paragraph, index) => (
                      <p key={index}>{paragraph.trim()}</p>
                    ))}
                </div>
              </div>
            </div>
          </div>

          {/* Products (replaces specifications & manuals sections) */}
          <section className="mt-32" aria-labelledby="dosing-products-heading">
            <h2
              id="dosing-products-heading"
              className="mb-12 text-3xl font-black uppercase tracking-tighter text-engineering-navy md:text-5xl"
            >
              Products
            </h2>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {dosingSystemsSubProducts.map((subProduct) => (
                <article
                  key={subProduct.id}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[2.5rem] border border-border bg-white p-8 shadow-sm transition-all duration-500 hover:shadow-2xl"
                >
                  <div className="relative mb-8 h-56 w-full overflow-hidden rounded-2xl bg-secondary/40">
                    <img
                      src={subProduct.image}
                      alt={subProduct.title}
                      className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute bottom-3 left-3 rounded-full bg-white/90 p-3 text-primary backdrop-blur-sm"
                      aria-hidden
                    >
                      {subProduct.icon}
                    </div>
                  </div>

                  <h3 className="mb-4 text-2xl font-bold text-engineering-navy md:text-3xl">
                    {subProduct.title}
                  </h3>
                  <p className="mb-8 leading-relaxed text-muted-foreground">
                    {subProduct.description}
                  </p>

                  <Button
                    asChild
                    className="mt-auto w-full rounded-full bg-engineering-navy py-6 font-bold text-white transition-all hover:scale-[1.02] hover:bg-primary active:scale-95"
                  >
                    <Link to={`/products/${subProduct.id}`}>
                      Learn More
                      <span className="sr-only"> about {subProduct.title}</span>
                    </Link>
                  </Button>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DosingSystems;
