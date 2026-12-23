import { usePage } from '@inertiajs/react';
import AppLayout from '../Components/AppLayout';
import { PageIntro, PageMotion } from '../Components/PageMotion';

function ImprintPage() {
    const { business } = usePage().props;
    return (
        <PageMotion>
            <PageIntro eyebrow="Rechtliches" title="Impressum" text="Angaben zum Unternehmen auf Grundlage der bereitgestellten Geschäftsdaten." />
            <section className="legal-content page-width">
                <div className="legal-block"><p className="eyebrow">Medieninhaber & Diensteanbieter</p><h2>{business.name}</h2><p>{business.owner}<br />{business.address}</p></div>
                <div className="legal-block"><p className="eyebrow">Direktkontakt</p>{business.phone && <p>Telefon: <a href={`tel:${business.phone.replace(/[^+\d]/g, '')}`}>{business.phoneDisplay}</a></p>}{business.email && <p>E-Mail: <a href={`mailto:${business.email}`}>{business.email}</a></p>}{!business.phone && !business.email && <p>Kontaktieren Sie den Betrieb über das <a href="/kontakt">Anfrageformular</a>.</p>}</div>
                <div className="legal-block"><p className="eyebrow">Unternehmensangaben</p><p>Unternehmensgegenstand: Abschleppdienst, Pannenhilfe und Fahrzeugtransport.</p><p>Steuernummer: {business.taxNumber}<br />GISA-Zahl: {business.gisaNumber}</p></div>
                <p className="legal-note">Bitte prüfen und ergänzen Sie vor Veröffentlichung alle weiteren gesetzlich erforderlichen Angaben für den Betrieb.</p>
            </section>
        </PageMotion>
    );
}

ImprintPage.layout = (page) => <AppLayout>{page}</AppLayout>;
export default ImprintPage;
