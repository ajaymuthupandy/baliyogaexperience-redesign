"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { M, NAV, STAY, REVIEWS, EMAIL, COURSES } from "./data";
import { Icon } from "./icons";

gsap.registerPlugin(ScrollTrigger);
const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* ---------------- Header ---------------- */
export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <header className="header">
      <a href="#top" className="logo" aria-label="Bali Yoga Experience home" onClick={() => setOpen(false)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={M("cropped-Bali-Yoga-Experience-Logo.png")} alt="Bali Yoga Experience" width={101} height={62} />
      </a>
      <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} className={active === n.id ? "active" : ""} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
      </nav>
      <a href="#contact" className="btn btn-primary">Book now</a>
      <button className={`burger${open ? " open" : ""}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
    </header>
  );
}

/* ---------------- Hero ---------------- */
const SLIDES = ["hero-photo-23.webp", "hero-100-hour-yoga-teacher-training.webp", "hero-bali-yoga-teacher-training-opening-ceremony-1.webp", "hero-yoga-retreats-in-bali.webp"];

export function HeroSlides() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 5500);
    return () => clearInterval(t);
  }, [i]);
  return (
    <>
      <div className="hero-slides" aria-hidden="true">
        {SLIDES.map((s, k) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={s} src={M(s)} alt="" className={k === i ? "on" : ""} fetchPriority={k === 0 ? "high" : "low"} />
        ))}
      </div>
    </>
  );
}
/* ---------------- Stay & food tabs ---------------- */
export function StayTabs() {
  const [tab, setTab] = useState<"rooms" | "food">("rooms");
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState({ x: 5, w: 0 });
  useEffect(() => {
    const place = () => {
      const b = btns.current[tab === "rooms" ? 0 : 1];
      if (b) setPill({ x: b.offsetLeft, w: b.offsetWidth });
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [tab]);
  const d = STAY[tab];
  return (
    <div className="stay">
      <div className="mosaic" data-r>
        {[0, 1, 2].map((k) => (
          <div className="m" key={k}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={tab + k} src={M(d.imgs[k])} alt={tab === "rooms" ? "Accommodation at Bali Yoga Experience" : "Sattvic meal at Bali Yoga Experience"} loading="lazy" />
          </div>
        ))}
      </div>
      <div className="stay-copy" data-r>
        <h2 className="title">Comfortable stay &amp; sattvic meals</h2>
        <div className="tabs" role="tablist">
          <span className="pill" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} />
          <button ref={(el) => { btns.current[0] = el; }} role="tab" aria-selected={tab === "rooms"} className={tab === "rooms" ? "on" : ""} onClick={() => setTab("rooms")}>Accommodation</button>
          <button ref={(el) => { btns.current[1] = el; }} role="tab" aria-selected={tab === "food"} className={tab === "food" ? "on" : ""} onClick={() => setTab("food")}>Sattvic meals</button>
        </div>
        <div key={tab} className="fade-swap" style={{ display: "grid", gap: 14 }}>
          <p className="lead"><b style={{ color: "var(--brown)", fontWeight: 500 }}>{d.h}.</b> {d.p}</p>
          <ul className="checks">{d.list.map((l) => <li key={l}>{l}</li>)}</ul>
        </div>
        <div><a href="#contact" className="btn btn-dark">Reserve your place <Icon name="arrow" className="i18" /></a></div>
      </div>
    </div>
  );
}

/* ---------------- Reviews ---------------- */
export function Reviews() {
  const [idx, setIdx] = useState(0);
  const [per, setPer] = useState(3);
  const track = useRef<HTMLDivElement>(null);
  const hover = useRef(false);
  useEffect(() => {
    const f = () => setPer(window.innerWidth < 641 ? 1 : 2);
    f(); window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  const max = REVIEWS.length - per;
  const go = (n: number) => setIdx(n < 0 ? max : n > max ? 0 : n);
  useEffect(() => {
    const t = setInterval(() => { if (!hover.current) setIdx((v) => (v >= max ? 0 : v + 1)); }, 6000);
    return () => clearInterval(t);
  }, [max]);
  const [shift, setShift] = useState(0);
  useEffect(() => {
    const el = track.current?.children[0] as HTMLElement | undefined;
    if (!el || !track.current) return;
    const gap = parseFloat(getComputedStyle(track.current).columnGap) || 0;
    setShift(idx * (el.offsetWidth + gap));
  }, [idx, per]);
  return (
    <div className="rev">
      <div className="r-photo" data-r>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={M("yoga-teacher-training-bali.jpg")} alt="Graduates of Bali Yoga Experience" loading="lazy" />
      </div>
      <div className="rev-main">
      <div className="sec-head" data-r>
        <div style={{ display: "grid", gap: 12 }}>
          <h2 className="title">What our students say</h2>
          <div className="g-badge" style={{ width: "max-content" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://cdn.trustindex.io/assets/platform/Google/icon.svg" alt="Google" width={28} height={28} />
            <b>5.0</b><span className="stars">★★★★★</span><span style={{ color: "var(--muted)", fontSize: 14 }}>500+ graduates from 180 countries</span>
          </div>
        </div>
        <div className="arrows">
          <button aria-label="Previous review" onClick={() => go(idx - 1)}><Icon name="left" className="i20" /></button>
          <button aria-label="Next review" onClick={() => go(idx + 1)}><Icon name="right" className="i20" /></button>
        </div>
      </div>
      <div className="track-wrap" onPointerEnter={() => (hover.current = true)} onPointerLeave={() => (hover.current = false)}>
        <div className="track" ref={track} style={{ transform: `translateX(${-shift}px)` }}>
          {REVIEWS.map((r) => (
            <article className="quote" key={r.n}>
              <div className="top"><span className="mark">&ldquo;</span><span className="stars">★★★★★</span></div>
              <p>{r.q}</p>
              <div className="who">
                <span className="av">{r.n[0].toUpperCase()}</span>
                <div><b>{r.n}</b><span>Google review</span></div>
              </div>
            </article>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}

/* ---------------- Contact form ---------------- */
export function EnrolForm() {
  return (
    <form
      className="form"
      data-r
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const body = `Name: ${f.get("name")}\nEmail: ${f.get("email")}\nPhone: ${f.get("phone")}\nCourse: ${f.get("course")}\n\n${f.get("msg")}`;
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Student enrolment – " + f.get("course"))}&body=${encodeURIComponent(body)}`;
      }}
    >
      <h3>Student enrolment form</h3>
      <input name="name" placeholder="Full name" required aria-label="Full name" />
      <input name="email" type="email" placeholder="Email" required aria-label="Email" />
      <input name="phone" placeholder="Phone / WhatsApp" aria-label="Phone" />
      <select name="course" aria-label="Course" defaultValue={COURSES[1].title}>
        {COURSES.map((c) => <option key={c.title}>{c.title}</option>)}
      </select>
      <textarea name="msg" className="full" placeholder="Preferred month and any questions" aria-label="Message" />
      <button className="btn btn-primary full" type="submit">Send enquiry</button>
    </form>
  );
}

/* ---------------- Motion (GSAP) ---------------- */
export function Motion() {
  useIso(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const ctx = gsap.context(() => {
      // hero intro: words rise inside their line
      gsap.from(".hero h1 .w", { yPercent: 110, opacity: 0, rotateX: -60, duration: 0.9, stagger: 0.08, ease: "power3.out" });
      gsap.from(".hero-copy p, .hero-copy .row, .hero-card", { y: 24, opacity: 0, duration: 0.7, delay: 0.45, stagger: 0.1, ease: "power2.out" });
      // hero depth on scroll (stays in its section)
      gsap.to(".hero-copy", { yPercent: -14, rotateX: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

      // generic reveals
      gsap.utils.toArray<HTMLElement>("[data-r]").forEach((el) => {
        gsap.from(el, { y: 32, opacity: 0, duration: 0.6, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });

      // about: 3D photo stack unfolds with scroll
      const st = { trigger: "#about", start: "top bottom", end: "center center", scrub: 0.6 };
      gsap.fromTo(".stack .p1", { rotateY: 28, rotateX: 8, z: -120 }, { rotateY: -6, rotateX: 2, z: 0, ease: "none", scrollTrigger: st });
      gsap.fromTo(".stack .p2", { rotateY: -30, x: -80, z: -200 }, { rotateY: -10, x: 0, z: 0, ease: "none", scrollTrigger: st });
      gsap.fromTo(".stack .p3", { rotateY: 34, y: 80, z: -160 }, { rotateY: 4, y: 0, z: 40, ease: "none", scrollTrigger: st });

      // course cards flip up in 3D
      gsap.from(".card", { rotateX: 28, y: 70, opacity: 0, transformOrigin: "50% 100%", duration: 0.75, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".cards", start: "top 85%", once: true } });
      // why tiles turn in
      gsap.from(".why .tile", { rotateY: -35, opacity: 0, x: 30, duration: 0.6, stagger: 0.06, ease: "power2.out", scrollTrigger: { trigger: ".why", start: "top 80%", once: true } });

      // gallery ring spins with scroll
      gsap.fromTo(".ring", { rotateY: 0 }, { rotateY: -360, ease: "none", scrollTrigger: { trigger: "#gallery", start: "top bottom", end: "bottom top", scrub: 0.8 } });
    });

    // pointer tilt (3D) — transform only, written by GSAP, no re-render
    const tilts = gsap.utils.toArray<HTMLElement>("[data-tilt]");
    const off: (() => void)[] = [];
    if (window.matchMedia("(hover: hover)").matches) {
      tilts.forEach((el) => {
        const amt = Number(el.dataset.tilt) || 8;
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(el, { rotateY: px * amt, rotateX: -py * amt, duration: 0.5, ease: "power2.out", overwrite: "auto" });
        };
        const leave = () => gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.7, ease: "power3.out", overwrite: "auto" });
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        off.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      });
    }

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => { ctx.revert(); off.forEach((f) => f()); window.removeEventListener("load", refresh); };
  }, []);
  return null;
}
