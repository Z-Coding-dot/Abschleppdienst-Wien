import { Link } from '@inertiajs/react';
import { ArrowRight, CarFront, CircleHelp, MapPin, Truck, Wrench } from 'lucide-react';
import AppLayout from '../Components/AppLayout';
import CallButton from '../Components/CallButton';
import ContactActions from '../Components/ContactActions';
import InquiryForm from '../Components/InquiryForm';
import TowingFaqs from '../Components/TowingFaqs';
import { PageIntro, PageMotion, SectionHeading } from '../Components/PageMotion';

function ServicesPage() {
    return (
        <PageMotion>
            <PageIntro eyebrow="Abschleppservice Wien" title={<>Abschleppdienst<br /><em>und Pannenhilfe.</em></>} text="Autopanne in Wien? Sagen Sie uns, wo Sie stehen und was passiert ist. Bei einer Unfallbergung hilft uns auch die Angabe, ob das Fahrzeug auf der Fahrbahn oder abseits der Straße steht." />
            <div className="service-hero-band page-width">
                <div className="service-hero-stamp"><Truck size={28} strokeWidth={1.5} aria-hidden="true" /><span>SHERZAD<br />WIEN</span></div>
                <div><p className="eyebrow">Fahrzeughilfe</p><h2>Was ist passiert?</h2><p>Ob Fahrzeugdefekt oder erforderlicher Transport – wählen Sie die passende Anfrageart und beschreiben Sie kurz den Einsatz.</p></div>
                <Link className="button button-dark" href="/kontakt#anfrage">Anfrage starten <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
            <section className="service-detail-section section-pad page-width">
                <SectionHeading eyebrow="So geht es weiter" title="Die Situation zuerst." />
                <div className="detail-columns">
                    <article><span className="detail-icon"><Wrench size={21} aria-hidden="true" /></span><h3>Pannenhilfe</h3><p>Geben Sie an, wo das Fahrzeug steht und was Sie bereits über den Defekt wissen. Die weiteren Schritte werden individuell geklärt.</p><CallButton className="detail-call-button" /></article>
                    <article><span className="detail-icon"><Truck size={21} aria-hidden="true" /></span><h3>Abschleppdienst</h3><p>Teilen Sie den Abholort, das Fahrzeug und – falls bereits festgelegt – den gewünschten Zielort mit.</p><CallButton className="detail-call-button" /></article>
                    <article><span className="detail-icon"><CarFront size={21} aria-hidden="true" /></span><h3>Fahrzeugzustand</h3><p>Ob das Fahrzeug noch rollfähig ist, ist eine wichtige Angabe für die erste Einschätzung.</p></article>
                </div>
            </section>
            <InquiryForm />
            <section className="faq-section section-pad"><div className="page-width faq-inner"><SectionHeading eyebrow="Häufige Fragen" title="Alles, was Sie über den Abschleppdienst Wien wissen müssen." /><TowingFaqs /></div></section>
            <section className="simple-cta page-width"><div><p className="eyebrow">Nächster Schritt</p><h2>Standort und Situation mitteilen.</h2></div><ContactActions compact /></section>
        </PageMotion>
    );
}

ServicesPage.layout = (page) => <AppLayout>{page}</AppLayout>;
export default ServicesPage;
