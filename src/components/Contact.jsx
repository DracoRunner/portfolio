import { contactContent as c, heroContent } from '../content/portfolioContent';

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-h">
      <div className="contact__pin wrap">
        <div className="words">
          <h2 id="contact-h">{c.heading}</h2>
          <p className="lead">{c.body}</p>
          <a className="btn email" href={`mailto:${c.email}`}>Email me</a>
        </div>
        <div className="stage" aria-hidden="true" />
        <footer className="foot">
          <dl>
            {[{ label: 'Email', val: c.email, link: `mailto:${c.email}` }, ...c.links].map(l => <div key={l.label}><dt>{l.label}</dt><dd><a href={l.link} {...(l.link.startsWith('http') && { target: '_blank', rel: 'noopener' })}>{l.val}</a></dd></div>)}
          </dl>
          <p><span>© {new Date().getFullYear()} {heroContent.name}</span><a href="#home">Back to top</a></p>
        </footer>
      </div>
    </section>
  );
}
