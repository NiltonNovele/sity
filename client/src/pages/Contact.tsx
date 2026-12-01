
import {
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { motion } from "framer-motion";

import {
  BookingForm,
  EMAIL,
  Footer,
  Header,
  INSTAGRAM,
  Reveal,
  ease,
  waLink,
} from "@/components/sity";

const galleryImages = [
  "/images/contact-project-01.jpg",
  "/images/contact-project-02.jpg",
  "/images/contact-project-03.jpg",
  "/images/contact-project-04.jpg",
  "/images/contact-project-05.jpg",
  "/images/contact-project-06.jpg",
];

export default function Contact() {
  const scrollToForm = () => {
    document
      .getElementById("formulario")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="sity contact-page-v2">
      <Header onBook={scrollToForm} />

      <main>
        <section className="contact-hero">
          <div className="wrap contact-hero-inner">
            <Reveal>
              <div className="contact-eyebrow">
                <span className="contact-eyebrow-dot" />
                LET'S MAKE SOMETHING MATTER
              </div>

              <h1 className="contact-display">
                Vamos construir
                <br />
                algo <span>relevante.</span>
              </h1>

              <div className="contact-hero-bottom">
                <p className="contact-hero-copy">
                  Grandes projectos começam com boas conversas.
                  Conte-nos a sua ideia e vamos descobrir o que
                  podemos construir juntos.
                </p>

                <button
                  type="button"
                  className="contact-scroll"
                  onClick={scrollToForm}
                >
                  Começar uma conversa
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="contact-main-section">
          <div className="wrap">
            <div className="contact-layout">
              <Reveal>
                <div id="formulario" className="contact-form-panel">
                  <div className="contact-form-heading">
                    <div>
                      <span className="contact-kicker">YOUR PROJECT</span>
                      <h3>Vamos conversar.</h3>
                    </div>
                    <span className="contact-form-mark">
  <img src="/sity/logos/SITY_Symbol_Principal@3x.png" alt="SITY" />
</span>
                  </div>

                  <BookingForm />
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <aside className="contact-direct-panel">
                  <div className="contact-direct-top">
                    <span className="contact-kicker">GET IN TOUCH</span>
                    <h3>
                      A conversa
                      <br />
                      começa <span>aqui.</span>
                    </h3>
                    <p>
                      Estamos disponíveis para novas ideias,
                      projectos e oportunidades de colaboração.
                    </p>
                  </div>

                  <div className="contact-details">
                    <div className="contact-detail">
                      <MapPin size={19} />
                      <span className="contact-detail-content">
                        <small>LOCALIZAÇÃO</small>
                        <strong>Maputo, Moçambique</strong>
                      </span>
                    </div>

                    <a className="contact-detail" href={waLink()} target="_blank" rel="noreferrer">
                      <Phone size={19} />
                      <span className="contact-detail-content">
                        <small>TELEFONE / WHATSAPP</small>
                        <strong>+258 84 87 83 203</strong>
                      </span>
                    </a>

                    <a className="contact-detail" href={`mailto:${EMAIL}`}>
                      <Mail size={19} />
                      <span className="contact-detail-content">
                        <small>EMAIL</small>
                        <strong>{EMAIL}</strong>
                      </span>
                    </a>

                    <a className="contact-detail" href={INSTAGRAM} target="_blank" rel="noreferrer">
                      <Instagram size={19} />
                      <span className="contact-detail-content">
                        <small>INSTAGRAM</small>
                        <strong>@sity_creative_agency</strong>
                      </span>
                    </a>
                  </div>

                  <a className="contact-whatsapp-button" href={waLink()} target="_blank" rel="noreferrer">
                    <span>
                      <MessageCircle size={18} />
                      Falar connosco no WhatsApp
                    </span>
                  </a>
                </aside>
              </Reveal>
            </div>
          </div>
        </section>

        {/* CONTINUOUS PROJECT IMAGE CAROUSEL */}
        <section className="contact-marquee">
          <div className="wrap contact-marquee-heading">
            <span className="contact-kicker">A GLIMPSE OF WHAT WE DO</span>
            <span>CREATIVITY IN MOTION — SITY</span>
          </div>

          <div className="contact-marquee-track">
            <div className="contact-marquee-group">
              {galleryImages.map((image, index) => (
                <div className="contact-marquee-image" key={`first-${index}`}>
                  <img src={image} alt={`SITY creative project ${index + 1}`} loading="lazy" />
                </div>
              ))}
            </div>

            <div className="contact-marquee-group" aria-hidden="true">
              {galleryImages.map((image, index) => (
                <div className="contact-marquee-image" key={`second-${index}`}>
                  <img src={image} alt="" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
