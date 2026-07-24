"use client";
/* eslint-disable @next/next/no-img-element */

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { clients, services, type Client } from "@/data/clients";

const ease = [0.22, 1, 0.36, 1] as const;
const whatsapp = "https://wa.me/5521984216151?text=Ol%C3%A1!%20Conheci%20a%20Vers%C3%A1%20pelo%20site%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.";

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a className={`wordmark ${light ? "wordmark-light" : ""}`} href="#top" aria-label="Versá Comunicações — início">
      <img src="/images/logo-versa-transparent.png" alt="Versá" />
    </a>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 34 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.85, delay, ease }}>{children}</motion.div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["Quem somos", "#sobre"], ["Cases", "#cases"], ["Serviços", "#servicos"], ["Contato", "#contato"]];
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  return (
    <header className="header">
      <Logo />
      <nav className="desktop-nav" aria-label="Navegação principal">
        {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <a className="budget-link" href={whatsapp} target="_blank" rel="noreferrer">Orçamento <ArrowRight size={15} /></a>
      <button className="menu-button" onClick={() => setOpen(true)} aria-label="Abrir menu"><Menu size={22} /></button>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ y: "-100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.55, ease }}>
            <div className="mobile-menu-top"><Logo light /><button onClick={() => setOpen(false)} aria-label="Fechar menu"><X /></button></div>
            <nav>{links.map(([label, href], index) => (
              <motion.a key={href} href={href} onClick={() => setOpen(false)} initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + index * 0.07 }}><span>0{index + 1}</span>{label}</motion.a>
            ))}</nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-copy">
        <motion.h1 initial={{ opacity: 0, y: 55 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }}>
          Estratégia, <em>conteúdo</em><br />e tecnologia<span>.</span>
        </motion.h1>
        <motion.p className="hero-description" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28, duration: 0.8, ease }}>
          Estratégias personalizadas de marketing, produção audiovisual, desenvolvimento web e automações para marcas que buscam presença e resultados reais.
        </motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42, duration: 0.8, ease }}>
          <a className="button button-dark" href="#cases">Conheça nossos projetos <ArrowRight size={17} /></a>
          <a className="button button-line" href={whatsapp} target="_blank" rel="noreferrer">Solicitar orçamento</a>
        </motion.div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = ["Conteúdo", "Tecnologia", "Direção criativa", "Audiovisual", "Estratégia"];
  return (
    <div className="marquee" aria-hidden="true">
      <div>
        {Array.from({ length: 3 }, (_, group) =>
          words.map((word, index) => (
            <span key={`${group}-${word}`}>
              {word} <b>•</b>{index === words.length - 1 ? " " : " "}
            </span>
          )),
        )}
      </div>
    </div>
  );
}

function About() {
  return (
    <>
      <section id="sobre" className="about-editorial">
        <div className="about-main-photo"><img src="/images/socias/natalia-thays.jpg" alt="Natália Medeiros Affonso e Thays Jennyffer, sócias da Versá Comunicações" loading="lazy" /></div>
        <Reveal className="about-copy">
          <h2>Quem está <em>por trás</em><br />da Versá<span>.</span></h2>
          <div className="about-text"><p>A Versá nasceu da união entre estratégia, criatividade e comunicação.</p><p>Somos duas jornalistas apaixonadas por construir marcas fortes através de conteúdo, tecnologia e direção criativa.</p></div>
          <p className="location">Goiânia / Rio de Janeiro</p>
        </Reveal>
      </section>
      <section className="founders" aria-label="Sócias">
        <Reveal className="founder">
          <div className="founder-photo"><img src="/images/socias/natalia-retocada.png" alt="Natália Medeiros Affonso sorrindo" loading="lazy" /></div>
          <div className="founder-meta"><h3>Natália Medeiros Affonso</h3></div>
          <p>Jornalista e estrategista digital. Atua com marketing desde 2018 e soma mais de seis anos de experiência em marketing digital e audiovisual.</p>
        </Reveal>
        <Reveal className="founder" delay={0.12}>
          <div className="founder-photo"><img src="/images/socias/thays.jpg" alt="Thays Jennyffer" loading="lazy" /></div>
          <div className="founder-meta"><h3>Thays Jennyffer</h3></div>
          <p>Jornalista pela PUC-GO, pós-graduada em Mídias Digitais pela ESPM-RJ. Atua há seis anos na comunicação, atendendo empresas e profissionais.</p>
        </Reveal>
      </section>
    </>
  );
}

function ClientModal({ client, onClose }: { client: Client; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const close = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", close);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", close); };
  }, [onClose]);
  return (
    <motion.div className="case-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
      <motion.article className="case-modal" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
        transition={{ duration: 0.65, ease }} onMouseDown={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label={`Case ${client.name}`}>
        <button className="modal-close" onClick={onClose} aria-label="Fechar case"><X /></button>
        <div className="modal-visual" style={{ backgroundColor: client.accent }}><img className={client.logoClass} src={client.logo} alt={`Logo ${client.name}`} /></div>
        <div className="modal-content">
          <h2>{client.name}<span>.</span></h2>
          <a className="modal-instagram" href={client.instagramUrl} target="_blank" rel="noreferrer"><ArrowUpRight size={17} /> {client.instagram}</a>
          <p className="modal-description">{client.description}</p>
          <div><p className="tag-label">Serviços prestados</p><div className="tags">{client.services.map((service) => <span key={service}>{service}</span>)}</div></div>
        </div>
      </motion.article>
    </motion.div>
  );
}

function Cases() {
  const [selected, setSelected] = useState<Client | null>(null);
  return (
    <section id="cases" className="cases">
      <div className="cases-heading"><div><h2>Cases<span>.</span></h2></div><p>Uma seleção de marcas que confiaram à Versá sua estratégia, direção e presença digital.</p></div>
      <div className="case-list">{clients.map((client, index) => (
        <motion.button className="case-row" key={client.slug} onClick={() => setSelected(client)} whileHover="hover"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.6, ease }}>
          <span className="case-number">0{index + 1}</span><span className="case-logo"><img className={client.logoClass} src={client.logo} alt="" loading="lazy" /></span>
          <span className="case-name"><strong>{client.name}</strong><small>{client.instagram}</small></span><span className="case-segment">{client.segment}</span>
          <motion.span className="case-arrow" variants={{ hover: { x: 7 } }}><ArrowRight /></motion.span>
        </motion.button>
      ))}</div>
      <AnimatePresence>{selected && <ClientModal client={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  );
}

function Services() {
  return (
    <section id="servicos" className="services">
      <div className="services-heading"><div><h2>O que <em>fazemos</em><span>.</span></h2></div><p>Da estratégia à execução, reunimos tudo o que uma marca precisa para comunicar melhor.</p></div>
      <div className="service-list">{services.map(([title, description], index) => (
        <motion.div className="service-row" key={title} initial="rest" whileHover="hover" whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <span>0{index + 1}</span><h3>{title}</h3><motion.p variants={{ rest: { x: 0 }, hover: { x: 8 } }}>{description}</motion.p>
        </motion.div>
      ))}</div>
    </section>
  );
}

function VideoInterlude() {
  return (
    <section className="video-interlude" aria-label="Versá em movimento">
      <Reveal className="video-frame">
        <video autoPlay muted loop playsInline preload="metadata">
          <source src="/videos/versa-servicos.mp4" type="video/mp4" />
        </video>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <section id="contato" className="contact">
      <Reveal><h2>Vamos fortalecer<br /><em>a sua marca</em>?</h2></Reveal>
      <a className="contact-cta" href={whatsapp} target="_blank" rel="noreferrer">Falar com a Versá <ArrowRight /></a>
      <div className="contact-links">
        <a href={whatsapp} target="_blank" rel="noreferrer"><span>WhatsApp</span><strong>(21) 98421-6151</strong><span className="contact-icon"><ArrowUpRight /></span></a>
        <a href="https://www.instagram.com/versacomunicacoes/" target="_blank" rel="noreferrer"><span>Instagram</span><strong>@versacomunicacoes</strong><span className="contact-icon"><ArrowUpRight /></span></a>
        <a href="mailto:comunicacoesversa@gmail.com"><span>E-mail</span><strong>comunicacoesversa@gmail.com</strong><span className="contact-icon"><ArrowUpRight /></span></a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <Logo light /><p>Agência de comunicação,<br />direção criativa e tecnologia.</p>
      <div><span>Contato</span><a href="mailto:comunicacoesversa@gmail.com"><Mail size={15} /> E-mail</a><a href="https://www.instagram.com/versacomunicacoes/" target="_blank" rel="noreferrer"><ArrowUpRight size={15} /> Instagram</a></div>
      <div className="footer-bottom"><span>© 2026 Versá Comunicações</span><span>Estratégia · Conteúdo · Tecnologia</span></div>
    </footer>
  );
}

export default function VersaSite() {
  return <main><Header /><Hero /><Marquee /><About /><Cases /><VideoInterlude /><Services /><Contact /><Footer /></main>;
}
