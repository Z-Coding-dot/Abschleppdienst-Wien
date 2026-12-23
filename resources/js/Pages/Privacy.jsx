import { usePage } from '@inertiajs/react';
import AppLayout from '../Components/AppLayout';
import { PageIntro, PageMotion } from '../Components/PageMotion';

function PrivacyPage() {
    const { business } = usePage().props;
    return (
        <PageMotion>
            <PageIntro eyebrow="Rechtliches" title="Datenschutzhinweise" text="Informationen zur Verarbeitung der Angaben, die Sie über das Anfrageformular übermitteln." />
            <section className="legal-content page-width privacy-content">
                <div className="legal-block"><p className="eyebrow">Verantwortlicher</p><h2>{business.name}</h2><p>{business.owner}<br />{business.address}</p>{business.email && <p><a href={`mailto:${business.email}`}>{business.email}</a></p>}{business.phone && <p><a href={`tel:${business.phone.replace(/[^+\d]/g, '')}`}>{business.phoneDisplay}</a></p>}</div>
                <div className="legal-block"><p className="eyebrow">Anfrageformular</p><h2>Angaben zur Bearbeitung</h2><p>Wenn Sie eine Anfrage senden, werden die gewählte Leistung, der gewünschte Zeitpunkt, Angaben zum Fahrzeug und Einsatzort, Ihre Telefonnummer sowie eine optional angegebene E-Mail-Adresse gespeichert. Die Angaben werden verwendet, um die Anfrage zu prüfen und eine Kontaktaufnahme zu ermöglichen.</p><p>Die Übermittlung erfolgt über eine verschlüsselte Verbindung, sofern die Website über HTTPS aufgerufen wird. Zugriff auf gespeicherte Anfragen erhalten nur Personen, die sie zur Bearbeitung benötigen.</p></div>
                <div className="legal-block"><p className="eyebrow">Technisch erforderliche Daten</p><h2>Betrieb der Website</h2><p>Für Formularschutz und Sitzungsverwaltung können technisch notwendige Cookies verwendet werden. Es sind in dieser Anwendung keine Werbe- oder Analysewerkzeuge eingebunden.</p><p>Beim Hosting können technische Verbindungsdaten durch den Hostinganbieter verarbeitet werden. Der Anbieter und die konkreten Aufbewahrungsfristen sind vor Veröffentlichung zu ergänzen.</p></div>
                <div className="legal-block"><p className="eyebrow">Ihre Rechte</p><h2>Auskunft & Anliegen</h2><p>Sie können sich mit Anliegen zur Verarbeitung Ihrer Daten schriftlich an die oben angeführte Geschäftsadresse wenden. Die konkrete Rechtsgrundlage, Aufbewahrungsdauer, Hostingangaben und weitere Pflichtinformationen sind vor Veröffentlichung rechtlich zu prüfen und zu ergänzen.</p></div>
                <p className="legal-note">Entwurf auf Grundlage der aktuellen technischen Umsetzung. Vor Veröffentlichung durch den Verantwortlichen prüfen und vervollständigen lassen.</p>
            </section>
        </PageMotion>
    );
}

PrivacyPage.layout = (page) => <AppLayout>{page}</AppLayout>;
export default PrivacyPage;
