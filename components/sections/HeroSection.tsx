import Image from "next/image";
import { mailto, siteConfig } from "@/config/site";
import { ArrowIcon } from "@/components/ui";

function HeroArt() {
  return (
    <div className="hero-art enter enter-3" role="img" aria-label="Portrait of Chanthea Suk">
      <div className="art-glow" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />
      <div className="portrait-card">
        <div className="portrait-topline">
          <span></span>
          <span></span>
        </div>
        <Image
          className="portrait-photo"
          src="/chanthea.jpg"
          alt="Portrait of Chanthea Suk"
          fill
          sizes="292px"
          preload
        />
        <div className="portrait-bottomline">
          <span>CHANTHEA SUK</span>
        </div>
      </div>
      <div className="floating-tag tag-csharp">
        <span className="csharp-icon" />
        <span>C#</span>
      </div>
      <div className="floating-tag tag-python">
        <span className="python-icon" />
        <span>Python</span>
      </div>
      <div className="floating-tag tag-typescript">
        <span className="typescript-icon" />
        <span>TypeScript</span>
      </div>
      <div className="floating-tag tag-rust">
        <span className="rust-icon" />
        <span>Rust</span>
      </div>
      <div className="floating-tag tag-aws">
        <span className="aws-icon" />
        <span>AWS</span>
      </div>
      <div className="floating-tag tag-docker">
        <span className="docker-icon" />
        <span>Docker</span>
      </div>
      <div className="floating-tag tag-bash">
        <span className="bash-icon" />
        <span>Bash</span>
      </div>
      <div className="floating-tag tag-git">
        <span className="git-icon" />
        <span>Git</span>
      </div>
      <span className="art-star star-one">✳</span>
      <span className="art-star star-two">✳</span>
      <span className="art-caption">CURIOSITY<br />IN MOTION</span>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <p className="hero-kicker enter enter-2">FULL-STACK DEVELOPER · PHNOM PENH</p>
        <h1 className="hero-title enter enter-3">
          Hello, I&apos;m
          <br />
          <span>{siteConfig.firstName}</span>
          {/* <span className="title-period">.</span> */}
        </h1>
        <p className="hero-description enter enter-4">
          I build useful things for the web — from reliable backend systems
          to polished, easy-to-use experiences.
        </p>
        <div className="hero-actions enter enter-5">
          <a className="button button-primary" href="#work">
            Explore my work <ArrowIcon />
          </a>
          <a className="button button-quiet" href={siteConfig.resumeUrl} download>
            Download résumé <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-socials enter enter-5">
          <a href={mailto}>{siteConfig.email}</a>
          <span className="social-divider" />
          <a href={siteConfig.phone.href}>{siteConfig.phone.display}</a>
        </div>
      </div>

      <HeroArt />

      <a className="scroll-cue" href="#about">
        <span className="scroll-line" />
        Scroll to explore
      </a>
    </section>
  );
}
