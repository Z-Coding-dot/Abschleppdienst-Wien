import { Link } from '@inertiajs/react';
import { ArrowRight, CarFront, CircleHelp, MapPinned, Route, Truck } from 'lucide-react';
import AppLayout from '../Components/AppLayout';
import CallButton from '../Components/CallButton';
import InquiryForm from '../Components/InquiryForm';
import { PageIntro, PageMotion, SectionHeading } from '../Components/PageMotion';

function TransportPage() {
    return (
        <PageMotion>
            <PageIntro eyebrow="Leistung / Fahrzeugtransport" title={<>Fahrzeugtransport.<br /><em>Von Ort zu Ort.</em></>} text="Für eine Transportanfrage nennen Sie bitte Abholort, Zielort und Fahrzeug. So lässt sich der gewünschte Ablauf genauer besprechen." />
            <section className="transport-route page-width" aria-label="Angaben zum Fahrzeugtransport">
                <div className="route-point"><MapPinned size={21} aria-hidden="true" /><span>ABHOLORT</span><strong>Wo steht das Fahrzeug?</strong></div>
                <span className="route-connector" aria-hidden="true"><i /></span>
                <div className="route-point"><CarFront size={21} aria-hidden="true" /><span>FAHRZEUG</span><strong>Was soll transportiert werden?</strong></div>
                <span className="route-connector" aria-hidden="true"><i /></span>
                <div className="route-point"><Route size={21} aria-hidden="true" /><span>ZIELORT</span><strong>Wohin soll es gehen?</strong></div>
            </section>
            <div className="transport-note page-width"><Truck size={18} aria-hidden="true" /><p>Transportart, Termin und Konditionen werden für jede Anfrage individuell abgestimmt.</p></div>
            <InquiryForm variant="transport" />
            <section className="process-section section-pad page-width"><SectionHeading eyebrow="Fahrzeugtransport / Ablauf" title="Von der Anfrage zur Abstimmung." /><div className="process-steps"><article className="process-step"><span className="process-index">01 <MapPinned size={17} aria-hidden="true" /></span><h3>Abhol- und Zielort</h3><p>Tragen Sie beide Orte ein, wenn sie bereits feststehen.</p></article><article className="process-step"><span className="process-index">02 <CarFront size={17} aria-hidden="true" /></span><h3>Fahrzeug beschreiben</h3><p>Marke, Modell oder Fahrzeugart helfen, die Anfrage einzuordnen.</p></article><article className="process-step"><span className="process-index">03 <Route size={17} aria-hidden="true" /></span><h3>Details klären</h3><p>Der gewünschte Zeitpunkt und der Fahrzeugzustand gehören ebenfalls zur Anfrage.</p></article></div></section>
            <section className="faq-section section-pad"><div className="page-width faq-inner"><SectionHeading eyebrow="Häufige Fragen" title="Zum Transport." /><div className="faq-list"><details><summary>Welche Angaben werden benötigt?<CircleHelp size={18} aria-hidden="true" /></summary><p>Abholort, Zielort und Fahrzeugbeschreibung. Falls der Zielort noch offen ist, können Sie das Feld leer lassen.</p></details><details><summary>Was kostet ein Fahrzeugtransport?<CircleHelp size={18} aria-hidden="true" /></summary><p>Im bereitgestellten Material sind keine Preise angegeben. Die Kosten müssen vor Beauftragung individuell abgestimmt werden.</p></details></div></div></section>
            <section className="simple-cta page-width"><div><p className="eyebrow">Anfrage</p><h2>Transportdetails mitteilen.</h2></div><div className="simple-cta-actions"><CallButton /><Link className="button button-primary" href="/kontakt#anfrage">Transport anfragen <ArrowRight size={17} aria-hidden="true" /></Link></div></section>
        </PageMotion>
    );
}

TransportPage.layout = (page) => <AppLayout>{page}</AppLayout>;
export default TransportPage;
