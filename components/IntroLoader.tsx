import { Logo } from "@/components/Logo";
import { personalInfo } from "@/data/portfolio";

/**
 * IntroLoader — first-visit brand reveal for the homepage.
 *
 * Purely presentational; the inline script in app/layout.tsx decides whether
 * it plays, so there is no flash for repeat visits and no client bundle for
 * the animation itself. It is hidden after ~2.4s and skipped entirely for
 * reduced-motion users.
 */
export function IntroLoader() {
  const nameParts = personalInfo.name.trim().split(/\s+/);
  const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : "";
  const firstName = nameParts.slice(0, -1).join(" ");

  return (
    <div id="site-intro" className="site-intro" aria-hidden="true">
      <div className="site-intro__backdrop">
        <div className="site-intro__grid" />
        <div className="site-intro__glow site-intro__glow--violet" />
        <div className="site-intro__glow site-intro__glow--cyan" />
        <div className="site-intro__vignette" />
      </div>

      <div className="site-intro__stage">
        <div className="site-intro__mark">
          <span className="site-intro__halo" />
          <span className="site-intro__orbit" />
          <span className="site-intro__orbit site-intro__orbit--inner" />
          <span className="site-intro__logo">
            <Logo size={76} idPrefix="intro-logo" />
          </span>
        </div>

        <p className="site-intro__eyebrow">
          <span className="site-intro__prompt">{"//"}</span> Welcome to my portfolio
        </p>

        <p className="site-intro__name">
          {firstName}{" "}
          <span className="site-intro__name-accent">{lastName}</span>
        </p>

        <p className="site-intro__role">{personalInfo.designation}</p>
        <p className="site-intro__tagline">{personalInfo.tagline}</p>

        <div className="site-intro__status">
          <span className="site-intro__status-dot" />
          {personalInfo.status}
        </div>
      </div>

      <div className="site-intro__meter">
        <div className="site-intro__meter-row">
          <span>Initializing experience</span>
          <span className="site-intro__ready">Ready</span>
        </div>
        <div className="site-intro__track">
          <span className="site-intro__fill" />
        </div>
      </div>
    </div>
  );
}
