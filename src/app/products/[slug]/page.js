import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getProductBySlug, products } from "@/data/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found | Sri Satyanarayana Mill" };
  }
  return {
    title: `${product.name} | Sri Satyanarayana Mill`,
    description: product.shortDescription
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <Header />

      <section className="page-hero">
        <div className="section-kicker">{product.tag} · {product.type}</div>
        <h1>{product.name}</h1>
        <p>{product.fullDescription}</p>
      </section>

      <main className="portal-section">
        <div className="detail-grid">
          <div className="detail-image">
            <img src={product.image} alt={product.name} />
          </div>

          <div>
            <div className="section-kicker">SUPPLY HIGHLIGHTS</div>
            <h2 style={{ fontSize: "clamp(28px, 3vw, 40px)", margin: "12px 0" }}>
              Bulk Supply Specifications
            </h2>
            <p className="enquiry-meta">{product.fullDescription}</p>

            <ul className="highlight-list">
              {product.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="product-card-actions">
              <Link
                className="button button-gold"
                href={`/?product=${encodeURIComponent(product.enquiryOption)}#contact`}
              >
                {product.enquiryCta} <span>↗</span>
              </Link>
              <Link className="arrow-link" href="/#products">
                ← Back to all products
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
