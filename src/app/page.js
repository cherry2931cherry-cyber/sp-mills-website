import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EnquiryForm } from "@/components/EnquiryForm";
import { factoryPhotos, products, processSteps } from "@/data/products";
import { getWhatsAppHref, siteConfig } from "@/lib/config";

export default async function HomePage({ searchParams }) {
  const params = await searchParams;
  const initialProduct =
    typeof params?.product === "string" ? params.product : "Raw tamarind seeds";

  return (
    <>
      <Header />

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">PUNGANUR, ANDHRA PRADESH · INDIA</p>
            <h1>
              From carefully sourced seeds to <em>quality supply.</em>
            </h1>
            <p className="hero-copy">
              Sri Satyanarayana Mill purchases raw tamarind seeds, roasts them
              in its factory and supplies raw and white roasted seeds to
              business customers.
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href="#products">
                Explore Products
              </a>
              <a className="text-link" href="#contact">
                Discuss a bulk order <span>↗</span>
              </a>
            </div>
            <div className="hero-note">
              <span className="gold-line"></span>
              RAW SEEDS&nbsp;&nbsp; · &nbsp;&nbsp;WHITE ROASTED SEEDS (WHITE PAPPU)&nbsp;&nbsp; · &nbsp;&nbsp;BULK SUPPLY
            </div>
          </div>

          <div className="hero-art" aria-label="Decorative product showcase">
            <div className="art-ring"></div>
            <div className="art-caption">
              SSM
              <br />
              <small>SRI SATYANARAYANA MILL</small>
            </div>
            <div className="seed seed-dark"></div>
            <div className="seed seed-light"></div>
            <div className="seed seed-light seed-two"></div>
            <p className="art-label">
              PROCESSING
              <br />
              <b>WITH PURPOSE</b>
            </p>
          </div>
        </section>

        <section className="trust-strip">
          <div>
            <strong>01</strong>
            <span>Raw seed sourcing</span>
          </div>
          <div>
            <strong>02</strong>
            <span>In-factory roasting</span>
          </div>
          <div>
            <strong>03</strong>
            <span>Bulk client supply</span>
          </div>
        </section>

        <section className="section intro" id="about">
          <div className="section-kicker">ABOUT SRI SATYANARAYANA MILL</div>
          <div className="intro-grid">
            <h2>
              A focused business.
              <br />
              <em>A dependable supply partner.</em>
            </h2>
            <p>
              Based in Punganur, Andhra Pradesh, Sri Satyanarayana Mill works
              with tamarind seeds from procurement through processing and sale.
              We offer raw tamarind seeds as well as white roasted tamarind
              seeds (White Pappu), with enquiries welcome for large-volume
              requirements.
            </p>
          </div>

          <div className="partners-block">
            <div className="section-kicker">PARTNERS</div>
            <div className="partners-grid">
              {siteConfig.partners.map((partner) => (
                <div key={partner.name} className="partner-card">
                  <span>{partner.role}</span>
                  <strong>{partner.name}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section products" id="products">
          <div className="section-heading">
            <div>
              <div className="section-kicker">OUR PRODUCTS</div>
              <h2>
                Two product lines.
                <br />
                <em>One supply partner.</em>
              </h2>
            </div>
            <p>
              Contact us with your required product and quantity to discuss
              availability and pricing.
            </p>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article
                key={product.slug}
                className={`product-card ${product.cardTheme}-card`}
              >
                <div className={`product-visual ${product.cardTheme}-visual`}>
                  <img src={product.image} alt={product.name} />
                  <span className="visual-tag">{product.tag}</span>
                </div>
                <div className="product-info">
                  <div>
                    <span className="product-type">{product.type}</span>
                    <h3>{product.name}</h3>
                  </div>
                  <p>{product.shortDescription}</p>
                  <div className="product-card-actions">
                    <Link
                      href={`/products/${product.slug}`}
                      className="arrow-link"
                    >
                      View details <span>↗</span>
                    </Link>
                    <Link
                      href={`/?product=${encodeURIComponent(product.enquiryOption)}#contact`}
                      className="arrow-link"
                    >
                      {product.enquiryCta} <span>↗</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="process-section" id="process">
          <div className="section section-inner">
            <div className="section-kicker">HOW WE WORK</div>
            <h2>
              A clear process from
              <br />
              <em>purchase to supply.</em>
            </h2>
            <div className="process-grid">
              {processSteps.map((step) => (
                <div key={step.number}>
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>

            <div className="factory-block" id="factory">
              <div className="section-kicker">OUR FACTORY</div>
              <h3>Inside our Punganur processing unit.</h3>
              <div className="factory-grid">
                {factoryPhotos.map((photo) => (
                  <figure key={photo.src} className="factory-card">
                    <div className="factory-visual">
                      <img src={photo.src} alt={photo.title} />
                    </div>
                    <figcaption className="factory-caption">
                      <strong>{photo.title}</strong>
                      <p>{photo.caption}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bulk-banner">
          <div>
            <div className="section-kicker">BULK BUSINESS ENQUIRIES</div>
            <h2>Planning a large-volume order?</h2>
            <p>Enquire about 1,000 kg, 2,000 kg or your required quantity.</p>
          </div>
          <a className="button button-dark" href="#contact">
            Request a quotation <span>↗</span>
          </a>
        </section>

        <section className="section contact" id="contact">
          <div className="contact-copy">
            <div className="section-kicker">CONTACT SRI SATYANARAYANA MILL</div>
            <h2>
              Let&apos;s discuss
              <br />
              <em>your requirement.</em>
            </h2>
            <p>
              Share the product and quantity you need. Our team can follow up
              with availability and pricing.
            </p>
            <div className="location-line">
              <span>LOCATION</span>
              <strong>{siteConfig.location}</strong>
            </div>
            <div className="location-line">
              <span>PARTNERS</span>
              <strong>
                {siteConfig.partners.map((partner) => partner.name).join(" · ")}
              </strong>
            </div>
            {siteConfig.contactNumbers.length > 0 && (
              <div className="location-line">
                <span>PHONE &amp; WHATSAPP</span>
                <div className="contact-numbers">
                  {siteConfig.contactNumbers.map((contact) => {
                    const waHref = getWhatsAppHref(undefined, contact.digits);
                    return (
                      <div key={contact.digits} className="contact-number-row">
                        <strong>
                          <a href={`tel:+${contact.digits}`}>{contact.display}</a>
                        </strong>
                        {waHref && (
                          <a
                            className="text-link"
                            href={waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Chat on WhatsApp ↗
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <EnquiryForm initialProduct={initialProduct} />
        </section>
      </main>

      <Footer />
    </>
  );
}
