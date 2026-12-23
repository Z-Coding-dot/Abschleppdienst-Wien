import { useEffect, useRef, useState } from 'react';
import { Link, useForm, usePage } from '@inertiajs/react';
import { AlertTriangle, ArrowLeft, ArrowRight, CarFront, Check, Clock3, MapPin, Truck, Wrench } from 'lucide-react';

const steps = ['Einsatz', 'Zeitpunkt', 'Fahrzeug', 'Kontaktdaten'];
const serviceOptions = [
    { value: 'towing', label: 'Abschleppdienst', icon: Truck },
    { value: 'breakdown', label: 'Pannenhilfe', icon: Wrench },
    { value: 'transport', label: 'Fahrzeugtransport', icon: CarFront },
];
const timingOptions = [
    { value: 'asap', label: 'So bald wie möglich', icon: AlertTriangle },
    { value: 'hours', label: 'In den nächsten Stunden', icon: Clock3 },
    { value: 'today', label: 'Heute', icon: Clock3 },
    { value: 'scheduled', label: 'Nach Terminvereinbarung', icon: Clock3 },
];

function ChoiceGrid({ options, value, onChange, columns = 2, label, required = false }) {
    return (
        <div className={`choice-grid choice-grid-${columns}`} role="group" aria-label={label} aria-required={required}>
            {options.map(({ value: optionValue, label, icon: Icon }) => (
                <button key={optionValue} type="button" className={`choice-option${value === optionValue ? ' is-selected' : ''}`} aria-pressed={value === optionValue} onClick={() => onChange(optionValue)}>
                    <Icon size={19} aria-hidden="true" />
                    <span>{label}</span>
                    <Check size={16} className="choice-check" aria-hidden="true" />
                </button>
            ))}
        </div>
    );
}

function Field({ id, label, error, ...props }) {
    return (
        <div className="field-wrap">
            <label htmlFor={id}>{label}{props.required && <span aria-hidden="true"> *</span>}</label>
            <input id={id} className={`form-field${error ? ' has-error' : ''}`} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />
            {error && <p className="field-error" id={`${id}-error`}>{error}</p>}
        </div>
    );
}

export default function InquiryForm({ compact = false, variant = 'general' }) {
    const { business } = usePage().props;
    const transportOnly = variant === 'transport';
    const stepLabels = transportOnly ? ['Zeitpunkt', 'Fahrzeug', 'Kontaktdaten'] : steps;
    const lastStep = stepLabels.length - 1;
    const [step, setStep] = useState(0);
    const [stepError, setStepError] = useState('');
    const headingRef = useRef(null);
    const focusStepHeading = useRef(false);
    const form = useForm({
        service_type: transportOnly ? 'transport' : '',
        requested_time: '',
        vehicle_rollable: '',
        pickup_location: '',
        destination: '',
        vehicle_description: '',
        phone: '',
        email: '',
        privacy_notice_acknowledged: false,
        website: '',
    });

    useEffect(() => {
        if (focusStepHeading.current) {
            headingRef.current?.focus();
            focusStepHeading.current = false;
        }
    }, [step]);

    const next = () => {
        const selected = transportOnly
            ? [form.data.requested_time, form.data.vehicle_rollable][step]
            : [form.data.service_type, form.data.requested_time, form.data.vehicle_rollable][step];
        if (!selected && step < lastStep) {
            setStepError('Bitte wählen Sie eine Option aus, bevor Sie fortfahren.');
            return;
        }
        setStepError('');
        focusStepHeading.current = true;
        setStep((current) => Math.min(current + 1, lastStep));
    };

    const submit = (event) => {
        event.preventDefault();
        const whatsappNumber = (business.whatsapp || '').replace(/\D/g, '');
        const whatsappWindow = whatsappNumber ? window.open('', '_blank') : null;
        form.post('/anfrage', {
            preserveScroll: true,
            onSuccess: () => {
                if (!whatsappWindow) return;

                const serviceLabels = { towing: 'Towing', breakdown: 'Roadside assistance', transport: 'Vehicle transport' };
                const timeLabels = { asap: 'As soon as possible', hours: 'Within the next few hours', today: 'Today', scheduled: 'By appointment' };
                const message = [
                    'Hello, I would like to make an inquiry:',
                    `Service: ${serviceLabels[form.data.service_type] || form.data.service_type}`,
                    `Requested time: ${timeLabels[form.data.requested_time] || form.data.requested_time}`,
                    `Vehicle rollable: ${form.data.vehicle_rollable === '1' ? 'Yes' : 'No'}`,
                    `Pickup: ${form.data.pickup_location}`,
                    `Destination: ${form.data.destination || 'Not specified'}`,
                    `Vehicle: ${form.data.vehicle_description}`,
                    `Phone: ${form.data.phone}`,
                    `Email: ${form.data.email || 'Not provided'}`,
                ].join('\n');

                whatsappWindow.location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
            },
            onError: () => {
                whatsappWindow?.close();
                setStep(lastStep);
            },
        });
    };

    return (
        <section id="anfrage" className={`inquiry-section${compact ? ' inquiry-section-compact' : ''}`} aria-labelledby="inquiry-title">
            <div className="inquiry-wrap">
                <div className="inquiry-intro">
                    <p className="eyebrow">Ihre Anfrage</p>
                    <h2 id="inquiry-title">Was können wir für Sie tun?</h2>
                    <p>Ein paar Angaben helfen, den Einsatz besser einzuordnen. Pflichtfelder sind mit * gekennzeichnet.</p>
                    <div className="inquiry-aside"><span className="inquiry-aside-mark" aria-hidden="true">01</span><span>Je genauer die Angaben, desto gezielter kann die Anfrage bearbeitet werden.</span></div>
                </div>

                <form className="inquiry-form" onSubmit={submit}>
                    <h3 ref={headingRef} className="sr-only" tabIndex="-1">Schritt {step + 1}: {stepLabels[step]}</h3>
                    <div className="form-progress" role="progressbar" aria-label="Anfragefortschritt" aria-valuemin={1} aria-valuemax={stepLabels.length} aria-valuenow={step + 1} aria-valuetext={`Schritt ${step + 1} von ${stepLabels.length}: ${stepLabels[step]}`}>
                        <div className="progress-topline"><span>ANFRAGE</span><span>{String(step + 1).padStart(2, '0')} / {String(stepLabels.length).padStart(2, '0')}</span></div>
                        <div className="progress-rail" aria-hidden="true">
                            {stepLabels.map((label, index) => <span key={label} className={index <= step ? 'progress-segment is-active' : 'progress-segment'} />)}
                        </div>
                        <div className="progress-labels"><span>{stepLabels[step]}</span><span>{step === lastStep ? 'Fast fertig' : 'Weiter zum nächsten Schritt'}</span></div>
                    </div>

                    {!transportOnly && step === 0 && <fieldset className="form-step">
                        <legend>Worum geht es?</legend>
                        <p className="step-hint">Wählen Sie die passende Leistung.</p>
                        <ChoiceGrid label="Leistung" required options={serviceOptions} value={form.data.service_type} onChange={(value) => { form.setData('service_type', value); setStepError(''); }} />
                    </fieldset>}

                    {((transportOnly && step === 0) || (!transportOnly && step === 1)) && <fieldset className="form-step">
                        <legend>Wann wird der Einsatz benötigt?</legend>
                        <p className="step-hint">Bitte wählen Sie den gewünschten Zeitpunkt.</p>
                        <ChoiceGrid label="Gewünschter Zeitpunkt" required options={timingOptions} value={form.data.requested_time} onChange={(value) => { form.setData('requested_time', value); setStepError(''); }} />
                    </fieldset>}

                    {((transportOnly && step === 1) || (!transportOnly && step === 2)) && <fieldset className="form-step">
                        <legend>Ist das Fahrzeug noch rollfähig?</legend>
                        <p className="step-hint">Das hilft bei der ersten Einschätzung des Einsatzes.</p>
                        <ChoiceGrid label="Fahrzeug rollfähig" required columns={2} options={[{ value: '1', label: 'Ja, es rollt', icon: CarFront }, { value: '0', label: 'Nein', icon: AlertTriangle }]} value={form.data.vehicle_rollable} onChange={(value) => { form.setData('vehicle_rollable', value); setStepError(''); }} />
                    </fieldset>}

                    {step === lastStep && <fieldset className="form-step">
                        <legend>Die wichtigsten Details</legend>
                        <p className="step-hint">Wir verwenden Ihre Angaben, um die Anfrage zu bearbeiten.</p>
                        <div className="field-grid">
                            <Field id="pickup_location" label="Abholort" placeholder="Adresse oder Ort" required value={form.data.pickup_location} onChange={(event) => form.setData('pickup_location', event.target.value)} error={form.errors.pickup_location} autoComplete="street-address" />
                            <Field id="destination" label="Zielort" placeholder="Falls bereits bekannt" value={form.data.destination} onChange={(event) => form.setData('destination', event.target.value)} error={form.errors.destination} />
                            <Field id="vehicle_description" label="Fahrzeug" placeholder="Marke, Modell oder Fahrzeugart" required value={form.data.vehicle_description} onChange={(event) => form.setData('vehicle_description', event.target.value)} error={form.errors.vehicle_description} />
                            <Field id="phone" label="Telefonnummer" type="tel" placeholder="Ihre Rückrufnummer" required value={form.data.phone} onChange={(event) => form.setData('phone', event.target.value)} error={form.errors.phone} autoComplete="tel" />
                            <Field id="email" label="E-Mail (optional)" type="email" placeholder="name@beispiel.at" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} error={form.errors.email} autoComplete="email" />
                        </div>
                        <div className="honeypot-field" aria-hidden="true">
                            <label htmlFor="website">Website</label>
                            <input id="website" name="website" tabIndex="-1" autoComplete="off" value={form.data.website} onChange={(event) => form.setData('website', event.target.value)} />
                        </div>
                        <label className="privacy-check">
                            <input type="checkbox" checked={form.data.privacy_notice_acknowledged} onChange={(event) => form.setData('privacy_notice_acknowledged', event.target.checked)} />
                            <span>Ich habe die <Link href="/datenschutz" target="_blank" rel="noreferrer">Datenschutzhinweise</Link> gelesen.</span>
                        </label>
                        {form.errors.privacy_notice_acknowledged && <p className="field-error">{form.errors.privacy_notice_acknowledged}</p>}
                    </fieldset>}

                    {stepError && <p className="step-error" role="alert">{stepError}</p>}
                    <div className="form-actions">
                        {step > 0 ? <button type="button" className="button button-back" onClick={() => { focusStepHeading.current = true; setStep((current) => current - 1); setStepError(''); }}><ArrowLeft size={16} aria-hidden="true" /> Zurück</button> : <span />}
                        {step < lastStep ? (
                            <button type="button" className="button button-primary" onClick={next}>Weiter <ArrowRight size={17} aria-hidden="true" /></button>
                        ) : (
                            <button type="submit" className="button button-primary" disabled={form.processing}>{form.processing ? 'Wird gesendet …' : 'Anfrage senden'} <ArrowRight size={17} aria-hidden="true" /></button>
                        )}
                    </div>
                    {form.errors.service_type && <p className="field-error">{form.errors.service_type}</p>}
                    {form.errors.requested_time && <p className="field-error">{form.errors.requested_time}</p>}
                    {form.errors.vehicle_rollable && <p className="field-error">{form.errors.vehicle_rollable}</p>}
                    <p className="form-privacy-note">Ihre Angaben werden ausschließlich zur Bearbeitung der Anfrage verwendet.</p>
                </form>
            </div>
        </section>
    );
}
