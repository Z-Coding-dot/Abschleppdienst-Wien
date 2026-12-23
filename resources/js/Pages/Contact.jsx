import { usePage } from '@inertiajs/react';
import { ArrowDown, Mail, MapPin, Phone } from 'lucide-react';
import AppLayout from '../Components/AppLayout';
import InquiryForm from '../Components/InquiryForm';
import { PageIntro, PageMotion } from '../Components/PageMotion';

function ContactPage() {
    const { business } = usePage().props;
    return (
        <PageMotion>
            <PageIntro eyebrow="Direktkontakt" title={<>Sprechen wir über<br /><em>den Einsatz.</em></>} text="Nutzen Sie das Anfrageformular, um Leistung, Ort und Fahrzeug zu beschreiben." />
            <section className="contact-summary page-width">
                <div className="contact-address"><span className="contact-summary-icon"><MapPin size={20} aria-hidden="true" /></span><p className="eyebrow">Geschäftsadresse</p><address>{business.name}<br />{business.owner}<br />{business.address}</address></div>
                {business.phone && <div className="contact-address"><span className="contact-summary-icon"><Phone size={20} aria-hidden="true" /></span><p className="eyebrow">Bei Beschwerden bitte direkt den Chef anrufen:</p><a href={`tel:${business.phone.replace(/[^+\d]/g, '')}`}>{business.phoneDisplay}</a></div>}
                {business.email && <div className="contact-address"><span className="contact-summary-icon"><Mail size={20} aria-hidden="true" /></span><p className="eyebrow">E-Mail</p><a href={`mailto:${business.email}`}>{business.email}</a></div>}
                <a href="#anfrage" className="contact-scroll">Zur Anfrage <ArrowDown size={16} aria-hidden="true" /></a>
            </section>
            <InquiryForm />
        </PageMotion>
    );
}

ContactPage.layout = (page) => <AppLayout>{page}</AppLayout>;
export default ContactPage;
