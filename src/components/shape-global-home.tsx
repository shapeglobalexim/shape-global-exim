import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Car,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  Factory,
  FileText,
  Globe,
  HeartPulse,
  Laptop,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  PackageCheck,
  Plane,
  Route,
  ShoppingBag,
  Ship,
  Truck,
  Users,
  Warehouse,
  Wheat,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import heroImage from "@/assets/logistics-hero.webp";
import portImage from "@/assets/supply-chain-port.webp";
import companyLogo from "@/assets/shape-global-exim-logo.jpeg.asset.json";
import { siteContent } from "@/data/shapeGlobalContent";

const iconMap: Record<string, LucideIcon> = {
  Car,
  ClipboardCheck,
  Cpu,
  Factory,
  FileText,
  Globe,
  HeartPulse,
  Laptop,
  MessageCircle,
  PackageCheck,
  Plane,
  Route,
  ShoppingBag,
  Ship,
  Truck,
  Users,
  Warehouse,
  Wheat,
  Workflow,
};

function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  id: string;
}) {
  return (
    <div className="section-heading" data-reveal>
      <p className="section-heading__eyebrow">{eyebrow}</p>
      <h2 className="section-heading__title" id={`section-title-${id}`}>
        {title}
      </h2>
      {description ? <p className="section-heading__description">{description}</p> : null}
    </div>
  );
}

function BrandLockup({ footer = false }: { footer?: boolean }) {
  return (
    <a
      className={`brand-lockup${footer ? " brand-lockup--footer" : ""}`}
      href="#home"
      aria-label={`${siteContent.brand.name} — Home`}
    >
      <img src={companyLogo.url} alt="" />
      <span className="brand-lockup__name">{siteContent.brand.name}</span>
    </a>
  );
}

function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header className={`site-header${isScrolled ? " site-header--scrolled" : ""}`}>
      <div className="site-header__inner content-wrap">
        <BrandLockup />
        <nav className="desktop-navigation" aria-label="Main navigation">
          {siteContent.navigation.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <Button asChild className="header-contact button-gold">
          <a href="#contact">Contact Us</a>
        </Button>
        <Button
          className="mobile-menu-toggle"
          variant="ghost"
          size="icon"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>
      <nav
        className={`mobile-navigation${menuOpen ? " mobile-navigation--open" : ""}`}
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {siteContent.navigation.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
            {link.label}
            <ArrowUpRight aria-hidden="true" />
          </a>
        ))}
        <Button asChild className="mobile-navigation__contact button-gold">
          <a href="#contact" onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
            Contact Us
          </a>
        </Button>
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <img className="hero-section__image" src={heroImage} alt="" aria-hidden="true" fetchPriority="high" />
      <div className="hero-section__veil" aria-hidden="true" />
      <div className="hero-route-mark" aria-hidden="true">
        <span>CHENNAI</span>
        <i />
        <span>GLOBAL TRADE</span>
      </div>
      <div className="hero-section__inner content-wrap">
        <div className="hero-section__copy" data-reveal>
          <div className="hero-section__logo">
            <img src={companyLogo.url} alt={`${siteContent.brand.name} logo`} />
          </div>
          <p className="hero-section__eyebrow">{siteContent.hero.eyebrow}</p>
          <h1 className="hero-section__title" id="hero-title">
            {siteContent.hero.titleLines.map((line, index) => (
              <span className={index === 1 ? "hero-section__title-accent" : undefined} key={line}>
                {line}
              </span>
            ))}
          </h1>
          <p className="hero-section__description">{siteContent.hero.description}</p>
          <div className="hero-section__actions">
            <Button asChild className="button-gold hero-section__button">
              <a href="#services">
                {siteContent.hero.primaryAction}
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild className="hero-section__button hero-section__button--outline" variant="outline">
              <a href="#contact">{siteContent.hero.secondaryAction}</a>
            </Button>
          </div>
          <div className="hero-section__modes" aria-label="Freight modes">
            {siteContent.hero.modes.map((mode) => (
              <span key={mode}>{mode}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function OverviewSection() {
  return (
    <section className="section overview-section" id="about" aria-labelledby="section-title-about">
      <div className="content-wrap overview-grid">
        <div className="overview-copy" data-reveal>
          <SectionHeading
            id="about"
            eyebrow={siteContent.overview.eyebrow}
            title={siteContent.overview.title}
          />
          {siteContent.overview.paragraphs.map((paragraph) => (
            <p className="overview-copy__paragraph" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <ul className="overview-focus-list">
            {siteContent.overview.focusPoints.map((point) => (
              <li key={point}>
                <CheckCircle2 aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <figure className="overview-image" data-reveal>
          <img src={portImage} alt={siteContent.overview.imageAlt} loading="lazy" />
          <figcaption className="overview-image__caption">
            <span>SHAPE GLOBAL EXIM</span>
            <span>Chennai, India</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function HighlightsSection() {
  return (
    <section className="highlights-section" aria-labelledby="section-title-highlights">
      <div className="content-wrap">
        <div className="highlights-heading" data-reveal>
          <p className="section-heading__eyebrow">{siteContent.highlights.eyebrow}</p>
          <h2 className="highlights-heading__title" id="section-title-highlights">
            {siteContent.highlights.title}
          </h2>
        </div>
        <div className="highlights-grid">
          {siteContent.highlights.metrics.map((metric) => (
            <div className="highlight-item" key={metric.label} data-reveal>
              <span className="highlight-item__value">{metric.value}</span>
              <span className="highlight-item__label">{metric.label}</span>
            </div>
          ))}
        </div>
        <p className="highlights-note">{siteContent.highlights.note}</p>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="section services-section" id="services" aria-labelledby="section-title-services">
      <div className="content-wrap">
        <SectionHeading
          id="services"
          eyebrow={siteContent.services.eyebrow}
          title={siteContent.services.title}
          description={siteContent.services.description}
        />
        <div className="services-grid">
          {siteContent.services.items.map((service, index) => {
            const Icon = iconMap[service.icon];

            return (
              <article className="service-card" key={service.title} data-reveal>
                <div className="service-card__topline">
                  <span className="service-card__number">{String(index + 1).padStart(2, "0")}</span>
                  <Icon className="service-card__icon" aria-hidden="true" />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a className="service-card__link" href="#contact" aria-label={`Enquire about ${service.title}`}>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function IndustriesSection() {
  return (
    <section className="section industries-section" id="industries" aria-labelledby="section-title-industries">
      <div className="content-wrap">
        <SectionHeading
          id="industries"
          eyebrow={siteContent.industries.eyebrow}
          title={siteContent.industries.title}
          description={siteContent.industries.description}
        />
        <div className="industries-grid">
          {siteContent.industries.items.map((industry, index) => {
            const Icon = iconMap[industry.icon];

            return (
              <article className="industry-item" key={industry.title} data-reveal>
                <span className="industry-item__index">0{index + 1}</span>
                <Icon className="industry-item__icon" aria-hidden="true" />
                <h3>{industry.title}</h3>
                <ArrowUpRight className="industry-item__arrow" aria-hidden="true" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  return (
    <section className="section why-section" id="why-us" aria-labelledby="section-title-why-us">
      <div className="content-wrap">
        <SectionHeading
          id="why-us"
          eyebrow={siteContent.whyChooseUs.eyebrow}
          title={siteContent.whyChooseUs.title}
          description={siteContent.whyChooseUs.description}
        />
        <div className="why-grid">
          {siteContent.whyChooseUs.items.map((item, index) => {
            const Icon = iconMap[item.icon];

            return (
              <article className="why-item" key={item.title} data-reveal>
                <div className="why-item__icon-wrap">
                  <Icon aria-hidden="true" />
                </div>
                <div>
                  <span className="why-item__index">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CallToActionSection() {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="content-wrap cta-section__inner" data-reveal>
        <div>
          <p className="section-heading__eyebrow">{siteContent.callToAction.eyebrow}</p>
          <h2 id="cta-title">{siteContent.callToAction.title}</h2>
          <p className="cta-section__description">{siteContent.callToAction.description}</p>
        </div>
        <div className="cta-section__actions">
          <Button asChild className="button-gold">
            <a href="#contact">
              {siteContent.callToAction.contactAction}
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <a className="cta-section__email" href={`mailto:${siteContent.contact.email}`}>
            <Mail aria-hidden="true" />
            {siteContent.callToAction.emailAction}
          </a>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="contact-card">
      <span className="contact-card__icon">
        <Icon aria-hidden="true" />
      </span>
      <div>
        <p className="contact-card__label">{label}</p>
        {children}
      </div>
    </div>
  );
}

function ContactSection() {
  const [emailDraft, setEmailDraft] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = `${String(formData.get("subject"))} — ${String(formData.get("name"))}`;
    const body = [
      `Name: ${String(formData.get("name"))}`,
      `Email: ${String(formData.get("email"))}`,
      `Phone: ${String(formData.get("phone"))}`,
      "",
      String(formData.get("message")),
    ].join("\n");

    setEmailDraft(
      `mailto:${siteContent.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    );
  };

  return (
    <section className="section contact-section" id="contact" aria-labelledby="section-title-contact">
      <div className="content-wrap">
        <SectionHeading
          id="contact"
          eyebrow={siteContent.contact.eyebrow}
          title={siteContent.contact.title}
          description={siteContent.contact.description}
        />
        <div className="contact-grid">
          <div className="contact-details" data-reveal>
            <ContactCard icon={MapPin} label="Visit us">
              <span className="contact-card__value">{siteContent.contact.company}</span>
              <address>
                {siteContent.contact.addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <a className="contact-card__link" href={siteContent.contact.mapUrl} target="_blank" rel="noreferrer">
                Get directions <ArrowUpRight aria-hidden="true" />
              </a>
            </ContactCard>
            <ContactCard icon={Mail} label="Email">
              <a className="contact-card__value" href={`mailto:${siteContent.contact.email}`}>
                {siteContent.contact.email}
              </a>
            </ContactCard>
            <ContactCard icon={MessageCircle} label="Phone">
              <a className="contact-card__value" href={`tel:${siteContent.contact.telephoneLink}`}>
                {siteContent.contact.phone}
              </a>
            </ContactCard>
          </div>
          <form className="contact-form" onSubmit={handleSubmit} data-reveal>
            <div className="contact-form__heading">
              <p className="section-heading__eyebrow">{siteContent.contact.company}</p>
              <h3>{siteContent.contact.formTitle}</h3>
            </div>
            <p className="contact-form__note">{siteContent.contact.formNote}</p>
            <div className="contact-form__fields">
              {siteContent.contact.fields.map((field) => (
                <label
                  className={`contact-field${field.type === "textarea" ? " contact-field--wide" : ""}`}
                  key={field.name}
                  htmlFor={`contact-${field.name}`}
                >
                  <span>{field.label}</span>
                  {field.type === "textarea" ? (
                    <Textarea
                      id={`contact-${field.name}`}
                      name={field.name}
                      placeholder={field.placeholder}
                      required
                      rows={4}
                    />
                  ) : (
                    <Input
                      id={`contact-${field.name}`}
                      name={field.name}
                      type={field.type}
                      placeholder={field.placeholder}
                      required
                      autoComplete={field.name === "name" ? "name" : field.name === "email" ? "email" : undefined}
                    />
                  )}
                </label>
              ))}
            </div>
            <Button className="contact-form__submit button-gold" type="submit">
              {siteContent.contact.submitAction}
              <ArrowRight aria-hidden="true" />
            </Button>
            {emailDraft ? (
              <p className="contact-form__status" role="status" aria-live="polite">
                <span>{siteContent.contact.draftReady}</span>
                <a href={emailDraft}>{siteContent.contact.emailDraftAction}</a>
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-wrap">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <BrandLockup footer />
            <p>{siteContent.brand.footerIntroduction}</p>
          </div>
          <div className="site-footer__column">
            <h2>{siteContent.footer.quickLinksTitle}</h2>
            {siteContent.footer.quickLinks.map((link) => (
              <a href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <div className="site-footer__column">
            <h2>{siteContent.footer.servicesTitle}</h2>
            {siteContent.footer.services.map((service) => (
              <a href="#services" key={service}>
                {service}
              </a>
            ))}
          </div>
          <div className="site-footer__column site-footer__column--contact">
            <h2>{siteContent.footer.contactTitle}</h2>
            <a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email}</a>
            <a href={`tel:${siteContent.contact.telephoneLink}`}>{siteContent.contact.phone}</a>
            <p>{siteContent.contact.addressLines.join(" ")}</p>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>{siteContent.brand.copyright}</span>
          <a href="#home" aria-label="Back to top">
            Back to top <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export function ShapeGlobalHome() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".shape-site");
    const revealElements = document.querySelectorAll<HTMLElement>("[data-reveal]");

    if (!page || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    page.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
    );

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="shape-site">
      <SiteHeader />
      <main>
        <HeroSection />
        <OverviewSection />
        <HighlightsSection />
        <ServicesSection />
        <IndustriesSection />
        <WhyChooseUsSection />
        <CallToActionSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}