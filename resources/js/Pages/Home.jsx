import { Link, usePage } from '@inertiajs/react';
import { ArrowDown, ArrowRight, CarFront, CircleHelp, ExternalLink, MapPin, ShieldCheck, Truck, Wrench } from 'lucide-react';
import AppLayout from '../Components/AppLayout';
import CallButton from '../Components/CallButton';
import ContactActions from '../Components/ContactActions';
import InquiryForm from '../Components/InquiryForm';
import TowingFaqs from '../Components/TowingFaqs';
import { PageMotion, SectionHeading } from '../Components/PageMotion';

const districts = [
    'Innere Stadt', 'Leopoldstadt', 'Landstraße', 'Wieden', 'Margareten', 'Mariahilf',
    'Neubau', 'Josefstadt', 'Alsergrund', 'Favoriten', 'Simmering', 'Meidling',
    'Hietzing', 'Penzing', 'Rudolfsheim-Fünfhaus', 'Ottakring', 'Hernals', 'Währing',
    'Döbling', 'Brigittenau', 'Floridsdorf', 'Donaustadt', 'Liesing',
];

const offerings = [
    { no: '01', title: 'Abschleppdienst', text: 'Transportanfrage fuer ein nicht fahrbereites oder liegengebliebenes Fahrzeug.', icon: Truck, href: '/abschleppdienst', image: '/images/card-towing.jpeg', alt: 'Sherzad-Abschleppfahrzeug mit geladenem Auto' },
    { no: '02', title: 'Pannenhilfe', text: 'Schildern Sie die Panne und den aktuellen Standort des Fahrzeugs.', icon: Wrench, href: '/abschleppdienst', image: '/images/card-roadside.jpeg', alt: 'Pannenhilfsfahrzeug am Einsatzort' },
    { no: '03', title: 'Unfallbergung', text: 'Nennen Sie Unfallort und Fahrzeug, damit der Einsatz abgestimmt werden kann.', icon: ShieldCheck, href: '/abschleppdienst', image: '/images/card-recovery.jpeg', alt: 'Abschleppfahrzeug fuer Bergungsarbeiten' },
    { no: '04', title: 'Fahrzeugtransport', text: 'Geben Sie Abhol- und Zielort fuer Ihre Transportanfrage an.', icon: CarFront, href: '/autotransport', image: '/images/card-transport.jpeg', alt: 'Fahrzeug auf einem Transporter' },
];

const reviewSlots = [
    { no: '01', topic: 'PKW-Abschleppdienst' },
    { no: '02', topic: 'Pannenhilfe' },
    { no: '03', topic: 'Unfallbergung' },
    { no: '04', topic: 'Fahrzeugtransport' },
];

function HomePage() {
    const { business } = usePage().props;
    return (
        <PageMotion>
            <section className="hero-section">
                <div className="hero-grid page-width">
                    <div className="hero-copy">
                        <p className="eyebrow"><span className="eyebrow-line" /> Sherzad Abschleppdienst Wien</p>
                        <h1>Wenn Ihr Fahrzeug<br /><em>Hilfe braucht.</em></h1>
                        <p className="hero-description">Abschleppdienst, Pannenhilfe und Fahrzeugtransport. Teilen Sie uns mit, was passiert ist – wir kümmern uns um Ihre Anfrage.</p>
                        <ContactActions />
                        <a href="#leistungen" className="hero-scroll"><ArrowDown size={15} aria-hidden="true" /> Leistungen entdecken</a>
                    </div>
                    <div className="hero-art" aria-label="Leistungen im Überblick">
                        <div className="hero-art-top"><span>SHERZAD / WIEN</span><span>01—03</span></div>
                        <div className="road-marking" aria-hidden="true"><i /><i /><i /><i /><i /></div>
                        <div className="hero-art-title"><span>Unterwegs.</span><strong>Weiter.</strong></div>
                        <div className="hero-art-services">
                            <span><Truck size={16} aria-hidden="true" /> Abschleppen</span>
                            <span><Wrench size={16} aria-hidden="true" /> Pannenhilfe</span>
                            <span><CarFront size={16} aria-hidden="true" /> Transport</span>
                        </div>
                        <span className="hero-art-index">W</span>
                        <div className="hero-art-bottom"><span>NEILREICHGASSE 105</span><span>1100 WIEN</span></div>
                    </div>
                </div>
                <div className="hero-bottom-line page-width"><span>Mobilität & Fahrzeugtransport</span><span>01 / 05</span></div>
            </section>

            <section className="intro-band page-width">
                <div className="intro-label"><span>01</span><span>GUT ZU WISSEN</span></div>
                <p>Im Mittelpunkt steht eine klare Anfrage: <strong>Leistung, Einsatzort und Fahrzeug</strong> – damit der nächste Schritt gezielt abgestimmt werden kann.</p>
                <Link href="/kontakt#anfrage" className="text-link">Anfrage starten <ArrowRight size={16} aria-hidden="true" /></Link>
            </section>

            <InquiryForm />

            <section id="leistungen" className="services-section section-pad page-width">
                <SectionHeading eyebrow="Leistungen / 01—03" title={<>Wobei können wir<br />Sie unterstützen?</>}>
                    <p>Wählen Sie den passenden Bereich. Ihre Angaben im Anfrageformular helfen, den Einsatz einzuordnen.</p>
                </SectionHeading>
                <div className="service-list">
                    {offerings.map(({ no, title, text, icon: Icon, href, image, alt }) => (
                        <article className="service-card" key={no}>
                            <img className="service-card-image" src={image} alt={alt} loading="lazy" />
                            <div className="service-card-shade" aria-hidden="true" />
                            <div className="service-card-top"><span className="service-card-icon"><Icon size={19} aria-hidden="true" /></span><span>{no} / 04</span></div>
                            <div className="service-card-content">
                                <h3>{title}</h3>
                                <p>{text}</p>
                                <div className="service-card-actions">
                                    <CallButton className="service-card-call" />
                                    <Link className="service-card-more" href={href}>Mehr <ArrowRight size={17} aria-hidden="true" /></Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="process-section section-pad page-width">
                <div className="process-heading">
                    <SectionHeading eyebrow="Ablauf / 01—03" title={<>Klar von der<br />Anfrage bis zum Ziel.</>}>
                        <p>Die wichtigsten Informationen zuerst – weitere Details können anschließend abgestimmt werden.</p>
                    </SectionHeading>
                    <Link href="/kontakt#anfrage" className="text-link">Anfrage ausfüllen <ArrowRight size={16} aria-hidden="true" /></Link>
                </div>
                <div className="process-steps">
                    <article className="process-step"><span className="process-index">01 <MapPin size={17} aria-hidden="true" /></span><h3>Ort und Leistung</h3><p>Wählen Sie den Einsatzbereich und nennen Sie den Abholort.</p></article>
                    <article className="process-step"><span className="process-index">02 <CarFront size={17} aria-hidden="true" /></span><h3>Fahrzeug beschreiben</h3><p>Fahrzeugart und Rollfähigkeit helfen bei der ersten Einordnung.</p></article>
                    <article className="process-step"><span className="process-index">03 <ShieldCheck size={17} aria-hidden="true" /></span><h3>Kontakt aufnehmen</h3><p>Hinterlassen Sie Ihre Telefonnummer für die weitere Abstimmung.</p></article>
                </div>
            </section>

            <section className="page-width district-section">
                <SectionHeading eyebrow="Einsatzgebiet" title="Abschleppdienst in allen 23 Wiener Bezirken">
                    <p>Sie brauchen Autohilfe in Ihrer Nähe? Nennen Sie uns die Postleitzahl, die Straße und die nächste Hausnummer oder Kreuzung. So können wir die Anfahrtszeit besser einschätzen.</p>
                </SectionHeading>
                <ul className="district-list">
                    {districts.map((name, index) => (
                        <li key={name}><strong>{1010 + index * 10}</strong> {name}</li>
                    ))}
                </ul>
            </section>

            <section className="faq-section section-pad">
                <div className="page-width faq-inner">
                    <SectionHeading eyebrow="HÄUFIG GESTELLTE FRAGEN" title="Alles, was Sie über den Abschleppdienst Wien wissen müssen." />
                    <TowingFaqs />
                </div>
            </section>

            <section className="google-reviews-section" aria-labelledby="google-reviews-title">
                <div className="google-reviews-inner page-width">
                    <div><p className="eyebrow">Kundenfeedback</p><h2 id="google-reviews-title">Bewertungen auf Google.</h2><p>Rückmeldungen unserer Kundinnen und Kunden.</p></div>
                    {business.googleReviewsUrl && <a className="button button-primary" href={business.googleReviewsUrl} target="_blank" rel="noreferrer">Google-Bewertungen ansehen <ExternalLink size={17} aria-hidden="true" /></a>}
                </div>
                <div className="google-review-grid page-width">
                    {reviewSlots.map(({ no, topic }) => <article className="google-review-card" key={no}>
                        <div className="google-review-card-top"><span className="google-review-index">{no} / 04</span><span className="google-review-source">Google</span></div>
                        <h3>{topic}</h3>
                        <p className="google-review-placeholder">Eine echte Kundenbewertung wird hier ergänzt.</p>
                    </article>)}
                </div>
            </section>

            <section className="closing-cta page-width">
                <div><p className="eyebrow">Der nächste Schritt</p><h2>Beschreiben Sie<br /><em>den Einsatz.</em></h2></div>
                <div className="closing-cta-actions"><p>Mit den wichtigsten Angaben können wir Ihre Anfrage besser einordnen.</p><ContactActions compact /></div>
                <span className="closing-cta-index" aria-hidden="true">S</span>
            </section>
        </PageMotion>
    );
}

HomePage.layout = (page) => <AppLayout>{page}</AppLayout>;
export default HomePage;
