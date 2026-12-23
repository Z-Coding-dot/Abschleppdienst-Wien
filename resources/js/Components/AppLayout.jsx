import { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { Menu, Phone, X } from 'lucide-react';
import WhatsAppMark from './WhatsAppMark';

const links = [
    { href: '/', label: 'Startseite', route: 'home' },
    { href: '/abschleppdienst', label: 'Abschleppdienst', route: 'towing' },
    { href: '/autotransport', label: 'Autotransport', route: 'transport' },
    { href: '/kontakt', label: 'Direktkontakt', route: 'contact' },
];

function Brand({ business }) {
    return (
        <Link href="/" className="brand" aria-label={`${business.name} – Startseite`}>
            {business.logo ? <img className="brand-logo" src={business.logo} alt={business.name} /> : (
                <span className="brand-wordmark">
                    <span className="brand-name">Sherzad<span className="brand-period">.</span></span>
                    <span className="brand-caption">Abschleppdienst Wien</span>
                </span>
            )}
        </Link>
    );
}

export default function AppLayout({ children }) {
    const { business, flash, pageTitle, description, canonical } = usePage().props;
    const [menuOpen, setMenuOpen] = useState(false);
    const currentPath = typeof window === 'undefined' ? '/' : window.location.pathname;

    return (
        <div className={`site-shell${business.phone || business.whatsapp ? ' has-contact-dock' : ''}`}>
            <Head title={pageTitle}>
                <meta head-key="description" name="description" content={description} />
                <link head-key="canonical" rel="canonical" href={canonical} />
                <meta property="og:title" content={`${pageTitle} · ${business.name}`} />
                <meta property="og:description" content={description} />
                <meta property="og:type" content="website" />
            </Head>
            <a className="skip-link" href="#main-content">Zum Inhalt springen</a>
            <header className="site-header">
                <div className="header-inner">
                    <Brand business={business} />
                    <button className="mobile-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'} onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                    <nav id="primary-navigation" className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Hauptnavigation">
                        {links.map((link) => (
                            <Link key={link.route} href={link.href} className={currentPath === link.href ? 'nav-link is-active' : 'nav-link'} aria-current={currentPath === link.href ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
                                {link.label}
                            </Link>
                        ))}
                        <Link href="/impressum" className="nav-link nav-legal-mobile" onClick={() => setMenuOpen(false)}>Impressum</Link>
                        {business.phone && <a className="header-call" href={`tel:${business.phone.replace(/[^+\d]/g, '')}`}><Phone size={16} aria-hidden="true" /> Anrufen</a>}
                    </nav>
                    <Link href="/kontakt#anfrage" className="header-action">Anfrage starten <span aria-hidden="true">↗</span></Link>
                </div>
            </header>

            {flash?.success && <div className="flash-message" role="status">{flash.success}</div>}
            {flash?.error && <div className="flash-message flash-error" role="alert">{flash.error}</div>}

            <main id="main-content">{children}</main>

            <footer className="site-footer">
                <div className="footer-main page-width">
                    <div className="footer-brand-block">
                        <Brand business={business} />
                        <p>Abschleppdienst, Pannenhilfe und Fahrzeugtransport.</p>
                    </div>
                    <div className="footer-nav-block">
                        <h2>Seiten</h2>
                        <Link href="/abschleppdienst">Abschleppdienst</Link>
                        <Link href="/autotransport">Autotransport</Link>
                        <Link href="/kontakt">Direktkontakt & Anfrage</Link>
                    </div>
                    <div className="footer-contact-block">
                        <h2>Direktkontakt</h2>
                        <p>{business.name}</p>
                        <p>{business.address}</p>
                        {business.phone && <a href={`tel:${business.phone.replace(/[^+\d]/g, '')}`}>Bei Beschwerden bitte direkt den Chef anrufen:<br />{business.phoneDisplay}</a>}
                        {business.email && <a href={`mailto:${business.email}`}>{business.email}</a>}
                    </div>
                </div>
                <div className="footer-bottom page-width">
                    <span>© {new Date().getFullYear()} {business.name}</span>
                    <Link href="/impressum">Impressum</Link>
                    <Link href="/datenschutz">Datenschutz</Link>
                    <span className="footer-location">Wien, Österreich</span>
                </div>
            </footer>
            {(business.phone || business.whatsapp) && <nav className="contact-dock" aria-label="Direktkontakt">
                {business.phone && <a className="contact-dock-link contact-dock-phone" href={`tel:${business.phone.replace(/[^+\d]/g, '')}`} aria-label="Sherzad telefonisch anrufen" title="Anrufen"><Phone size={22} aria-hidden="true" /><span>Anrufen</span></a>}
                {business.whatsapp && <a className="contact-dock-link contact-dock-whatsapp" href={`https://wa.me/${business.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent('Guten Tag, ich benötige Hilfe mit meinem Fahrzeug. Können Sie mir bitte weiterhelfen?')}`} target="_blank" rel="noreferrer" aria-label="Sherzad über WhatsApp kontaktieren" title="WhatsApp"><WhatsAppMark /><span>WhatsApp</span></a>}
            </nav>}
        </div>
    );
}
