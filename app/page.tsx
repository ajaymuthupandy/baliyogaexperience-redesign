/* eslint-disable @next/next/no-img-element */
import { Header, HeroSlides, StayTabs, Reviews, EnrolForm, Motion } from "./client";
import { M, COURSES, WHY, GALLERY, WA, PHONE, EMAIL, ADDRESS } from "./data";
import { Icon, Social } from "./icons";

const words = (t: string) => t.split(" ").map((w, i) => <span className="w" key={i}>{w}&nbsp;</span>);

export default function Home() {
  const n = GALLERY.length;
  return (
    <>
      <Header />
      <main id="top">
        {/* HERO */}
        <section className="hero frame">
          <HeroSlides />
          <div className="hero-inner">
            <div className="hero-copy">
              <h1 style={{ perspective: 800 }}>{words("Yoga Teacher Training in Bali")}</h1>
              <p>Yoga Alliance USA certified courses that begin on the 1st of every month, in quiet Klungkung.</p>
              <div className="row">
                <a href="#courses" className="btn btn-primary">Explore courses</a>
                <a href={WA} target="_blank" rel="noopener" className="btn btn-ghost">Chat on WhatsApp</a>
              </div>
            </div>
            <div className="hero-card">
              <span className="stars">★★★★★</span>
              <b>Rated 5.0 on Google</b>
              <span style={{ fontSize: 14.5, opacity: 0.85 }}>500+ students from 180+ countries, taught by E-RYT 200/500 teachers.</span>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="frame bg-cream">
          <div className="about-grid">
            <div className="stack" aria-hidden="true">
              <div className="ph p1"><img src={M("bali-yoga-teacher-training-opening-ceremony.jpg")} alt="" loading="lazy" /></div>
              <div className="ph p2"><img src={M("hd-yoga-teacher-training-8.webp")} alt="" loading="lazy" /></div>
              <div className="ph p3"><img src={M("hd-yoga-teacher-training.webp")} alt="" loading="lazy" /></div>
            </div>
            <div className="about-copy">
              <h2 className="title" data-r>People don&apos;t just end up in Bali. They get pulled here.</h2>
              <p className="lead" data-r>
                Our school in Klungkung sits away from the tourist drag, quiet enough to really concentrate. Beginners and
                seasoned practitioners alike leave certified and ready to teach.
              </p>
              <div className="facts" data-r>
                <div className="fact"><b>5.0 on Google</b><span>Rated by verified graduates</span></div>
                <div className="fact"><b>500+ students</b><span>From 180+ countries</span></div>
                <div className="fact"><b>E-RYT 200/500</b><span>Certified teachers</span></div>
                <div className="fact"><b>5+ years</b><span>Of teaching experience</span></div>
              </div>
              <img className="cert" data-r src={M("certification-logo.png")} alt="Yoga Alliance USA registered school" loading="lazy" />
            </div>
          </div>
        </section>

        {/* COURSES */}
        <section id="courses" className="frame bg-sand">
          <div className="courses" style={{ height: "100%", minHeight: 0 }}>
            <div className="sec-head" data-r>
              <h2 className="title">Our yoga teacher training courses</h2>
            </div>
            <div className="cards">
              {COURSES.map((c) => (
                <article className="card" key={c.title} data-tilt="7">
                  <div className="img">
                    <img src={M(c.img)} alt={c.title} loading="lazy" />
                    <span className="tag">{c.tag}</span>
                  </div>
                  <div className="body">
                    <h3>{c.title}</h3>
                    <dl>{c.rows.map(([k, v]) => <div key={k} style={{ display: "contents" }}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                    <div className="price"><s>${c.was.toLocaleString()}</s><b>${c.now.toLocaleString()}</b><small>Save ${c.was - c.now}</small></div>
                    <div className="acts"><a href="#contact" className="btn btn-dark">Secure your booking</a></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHY */}
        <section id="why" className="frame bg-brown">
          <div className="why" style={{ position: "relative" }}>
            <div className="head" data-r>
              <h2 className="title">Why train with Bali Yoga Experience</h2>
              <p className="lead">More than a certificate: daily practice, real teachers, and a training that changes how you move through the world.</p>
            </div>
            <div className="pic" data-r><img src={M("bali-yoga-teacher-training-opening-ceremony3.jpg")} alt="Students at the opening ceremony" loading="lazy" /></div>
            {WHY.map((w) => (
              <div className="tile" key={w.t} data-tilt="10">
                <span className="ic"><Icon name={w.icon} /></span>
                <div><h3>{w.t}</h3><p>{w.d}</p></div>
              </div>
            ))}
          </div>
        </section>

        {/* STAY & FOOD */}
        <section id="stay" className="frame bg-cream">
          <StayTabs />
        </section>

        {/* GALLERY */}
        <section id="gallery" className="frame bg-sand">
          <div className="gal">
            <div className="gal-copy" data-r>
              <h2 className="title">Opening ceremony & student life</h2>
              <p className="lead">Mandalas, morning practice and the friendships made along the way. Scroll to turn the circle.</p>
              <div className="g-photo"><img src={M("bali-yoga-teacher-training-opening-ceremony2.jpg")} alt="Opening ceremony at Bali Yoga Experience" loading="lazy" /></div>
              <div><a href={WA} target="_blank" rel="noopener" className="btn btn-dark">Ask about the next batch</a></div>
            </div>
            <div className="ring-wrap">
              <div className="ring-tilt"><div className="ring">
                {GALLERY.map((g, i) => (
                  <figure key={g} style={{ transform: `rotateY(${(360 / n) * i}deg) translateZ(calc(var(--cw) * 2.5137))` }}>
                    <img src={M(g)} alt="Yoga teacher training in Bali" loading="lazy" />
                  </figure>
                ))}
              </div></div>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section id="reviews" className="frame bg-cream">
          <Reviews />
        </section>

        {/* CONTACT (last section, fits with footer) */}
        <section id="contact" className="frame bg-sand">
          <div className="contact">
            <div className="contact-copy" data-r>
              <h2 className="title">Feel free to reach us</h2>
              <p className="lead">Don&apos;t let obstacles stop your yoga journey. Send the form and we&apos;ll get back to you.</p>
              <div className="c-list">
                <a href={WA} target="_blank" rel="noopener"><span className="ic"><Icon name="phone" /></span>{PHONE}</a>
                <a href={`mailto:${EMAIL}`}><span className="ic"><Icon name="mail" /></span>{EMAIL}</a>
                <div><span className="ic"><Icon name="pin" /></span><span style={{ maxWidth: "40ch" }}>{ADDRESS}</span></div>
              </div>
              <div className="c-photo"><img src={M("hd-bali-yoga-teacher-training.webp")} alt="Graduates with their yoga teacher training certificates" loading="lazy" /></div>
            </div>
            <EnrolForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="f-top">
          <img className="f-logo" src={M("footer-logo.png")} alt="Bali Yoga Experience" loading="lazy" />
          <div>
            <h4>Courses</h4>
            <ul>{COURSES.map((c) => <li key={c.title}><a href="#courses">{c.title}</a></li>)}</ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={WA} target="_blank" rel="noopener">{PHONE}</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a href="#contact">Klungkung, Bali, Indonesia</a></li>
            </ul>
          </div>
          <div>
            <h4>Follow us</h4>
            <div className="socials">
              <a href="https://www.facebook.com/baliyogaexperience" target="_blank" rel="noopener" aria-label="Facebook">{Social.fb}</a>
              <a href="https://www.instagram.com/baliyogaexperience" target="_blank" rel="noopener" aria-label="Instagram">{Social.ig}</a>
              <a href={WA} target="_blank" rel="noopener" aria-label="WhatsApp">{Social.wa}</a>
            </div>
          </div>
        </div>
        <div className="f-bottom">
          <span>© 2026 Bali Yoga Experience</span>
          <span>Yoga Alliance USA registered school</span>
        </div>
      </footer>
      <a className="wa-float" href={WA} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">{Social.wa}</a>
      <Motion />
    </>
  );
}
