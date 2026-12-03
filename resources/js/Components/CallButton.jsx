import { usePage } from '@inertiajs/react';
import { Phone } from 'lucide-react';

export default function CallButton({ className = 'button button-call', label = 'Anrufen' }) {
    const { business } = usePage().props;
    if (!business.phone) return null;

    return (
        <a className={className} href={`tel:${business.phone.replace(/[^+\d]/g, '')}`} aria-label={`${label}: ${business.phone}`}>
            <Phone size={17} aria-hidden="true" /> {label}
        </a>
    );
}
