import { Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, Phone } from 'lucide-react';

export default function ContactActions({ compact = false }) {
    const { business } = usePage().props;
    return (
        <div className={`contact-actions${compact ? ' contact-actions-compact' : ''}`}>
            <Link className="button button-primary" href="/kontakt#anfrage">Anfrage senden <ArrowUpRight size={17} aria-hidden="true" /></Link>
            {business.phone ? (
                <a className="button button-secondary" href={`tel:${business.phone.replace(/[^+\d]/g, '')}`}><Phone size={16} aria-hidden="true" /> {business.phoneDisplay}</a>
            ) : (
                <span className="action-note">Telefonische Erreichbarkeit wird ergänzt.</span>
            )}
        </div>
    );
}
