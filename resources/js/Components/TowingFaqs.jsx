import { CircleHelp } from 'lucide-react';
import CallButton from './CallButton';

const questions = [
    {
        question: 'Wie lange muss ich auf einen Abschleppdienst warten?',
        answer: 'In Wien sind wir meist in 30–45 Minuten vor Ort. Die tatsächliche Ankunftszeit hängt von Standort, Verkehr und Auslastung ab. Für Autobahn oder Umland rufen Sie bitte kurz an, damit wir eine aktuelle Einschätzung geben können.',
    },
    {
        question: 'Kann ich mit dem Abschleppdienst mitfahren?',
        answer: 'Ja. Wir bringen Sie gemeinsam mit Ihrem Fahrzeug sicher zum vereinbarten Zielort.',
    },
    {
        question: 'Muss ich persönlich dabei sein?',
        answer: 'Nein. Nach vorheriger Abstimmung können Sie den Schlüssel hinterlegen und die Adresse mitteilen. Fotos und Rechnung erhalten Sie digital.',
    },
    {
        question: 'Mein Auto wurde abgeschleppt – was kann ich tun?',
        answer: <>Wir führen keine beauftragten Abschleppungen fremder Fahrzeuge von öffentlichen Straßen durch. Wenn Sie Ihr Fahrzeug nicht finden, erkundigen Sie sich bei der <a href="https://www.wien.gv.at/kontakt/ma48-abschleppgruppe" target="_blank" rel="noreferrer">Abschleppgruppe der Stadt Wien</a> oder der nächsten Polizeidienststelle.</>,
    },
    {
        question: 'Jemand steht auf meinem privaten Garagenplatz – können Sie helfen?',
        answer: <>Nein. Wir schleppen keine Fahrzeuge von privaten Garagenplätzen ab. Bitte melden Sie die Behinderung bei der <a href="https://www.wien.gv.at/verkehr/parkstrafen" target="_blank" rel="noreferrer">Stadt Wien</a>; je nach Situation ist die Polizei zuständig.</>,
    },
    {
        question: 'Die Ladezone ist verparkt – können Sie abschleppen?',
        answer: <>Nein. Wir übernehmen keine Aufträge zum Entfernen von Fahrzeugen aus Ladezonen. Bitte wenden Sie sich an die <a href="https://www.wien.gv.at/kontakt/ma48-abschleppgruppe" target="_blank" rel="noreferrer">zuständige Stelle der Stadt Wien</a> oder die Polizei.</>,
    },
    {
        question: 'Kann ich in Wien rund um die Uhr Hilfe anfragen?',
        answer: 'Das Onlineformular steht Ihnen 24 Stunden am Tag zur Verfügung. Wenn Sie bei einer Autopanne Soforthilfe brauchen, rufen Sie bitte an, um die aktuelle Verfügbarkeit zu klären.',
    },
    {
        question: 'Wie kann ich mein Auto in Wien möglichst günstig abschleppen lassen?',
        answer: 'Fragen Sie vor dem Auftrag nach einer Kostenschätzung. Nennen Sie uns Abholort, Ziel und Fahrzeugtyp. Sagen Sie auch, ob sich das Auto noch lenken und rollen lässt oder eine Fahrzeugbergung nötig ist.',
    },
];

export default function TowingFaqs() {
    return (
        <>
            <div className="faq-list">
                {questions.map(({ question, answer }) => (
                    <details key={question}>
                        <summary>{question}<CircleHelp size={18} aria-hidden="true" /></summary>
                        <p>{answer}</p>
                    </details>
                ))}
            </div>
            <div className="faq-contact-cta">
                <p>Jetzt anrufen – Soforthilfe in Wien &amp; Umgebung</p>
                <CallButton label="Jetzt anrufen" />
            </div>
        </>
    );
}
