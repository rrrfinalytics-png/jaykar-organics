import { useEffect, useId, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { formatPrice } from '../utils/format';
import type { CustomerDetails } from '../utils/whatsapp';

const INDIAN_STATES = [
    'Andaman and Nicobar Islands',
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chandigarh',
    'Chhattisgarh',
    'Dadra and Nagar Haveli and Daman and Diu',
    'Delhi',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jammu and Kashmir',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Ladakh',
    'Lakshadweep',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Puducherry',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal',
];

const PINCODE_PATTERN = /^\d{6}$/;

interface OrderDialogProps {
    productName: string;
    size: string;
    quantity: number;
    total: number;
    onConfirm: (details: CustomerDetails) => void;
    onClose: () => void;
}

interface FormErrors {
    name?: string;
    addressLine1?: string;
    city?: string;
    state?: string;
    pincode?: string;
}

interface FieldProps {
    id: string;
    label: string;
    error?: string;
    optional?: boolean;
    children: ReactNode;
}

function Field({ id, label, error, optional, children }: FieldProps) {
    return (
        <div className="field">
            <label htmlFor={id}>
                {label}
                {optional && <span className="field__optional"> (optional)</span>}
            </label>
            {children}
            {error && (
                <p id={`${id}-error`} className="field-error">
                    {error}
                </p>
            )}
        </div>
    );
}

export function OrderDialog({
    productName,
    size,
    quantity,
    total,
    onConfirm,
    onClose,
}: OrderDialogProps) {
    const [customerName, setCustomerName] = useState('');
    const [addressLine1, setAddressLine1] = useState('');
    const [addressLine2, setAddressLine2] = useState('');
    const [city, setCity] = useState('');
    const [stateName, setStateName] = useState('');
    const [pincode, setPincode] = useState('');
    const [errors, setErrors] = useState<FormErrors>({});

    const formId = useId();
    const titleId = `${formId}-title`;
    const nameRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        nameRef.current?.focus();
    }, []);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const values: CustomerDetails = {
            customerName: customerName.trim(),
            addressLine1: addressLine1.trim(),
            addressLine2: addressLine2.trim(),
            city: city.trim(),
            state: stateName,
            pincode: pincode.trim(),
        };

        const nextErrors: FormErrors = {};
        if (!values.customerName) nextErrors.name = 'Please enter your name.';
        if (!values.addressLine1) nextErrors.addressLine1 = 'Please enter your address.';
        if (!values.city) nextErrors.city = 'Please enter your city.';
        if (!values.state) nextErrors.state = 'Please select your state.';
        if (!PINCODE_PATTERN.test(values.pincode)) {
            nextErrors.pincode = 'Please enter a 6-digit pincode.';
        }

        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        onConfirm(values);
    };

    return (
        <div
            className="dialog-backdrop"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div className="dialog" role="dialog" aria-modal="true" aria-labelledby={titleId}>
                <h3 id={titleId} className="dialog__title">Delivery details</h3>
                <p className="dialog__summary">
                    {quantity} × {productName} ({size}), total {formatPrice(total)}
                </p>

                <form onSubmit={handleSubmit} noValidate>
                    <Field id={`${formId}-name`} label="Your name" error={errors.name}>
                        <input
                            id={`${formId}-name`}
                            ref={nameRef}
                            type="text"
                            autoComplete="name"
                            value={customerName}
                            onChange={(event) => setCustomerName(event.target.value)}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? `${formId}-name-error` : undefined}
                        />
                    </Field>

                    <Field
                        id={`${formId}-line1`}
                        label="Address line 1"
                        error={errors.addressLine1}
                    >
                        <input
                            id={`${formId}-line1`}
                            type="text"
                            autoComplete="address-line1"
                            placeholder="House or flat number, street"
                            value={addressLine1}
                            onChange={(event) => setAddressLine1(event.target.value)}
                            aria-invalid={Boolean(errors.addressLine1)}
                            aria-describedby={errors.addressLine1 ? `${formId}-line1-error` : undefined}
                        />
                    </Field>

                    <Field id={`${formId}-line2`} label="Address line 2" optional>
                        <input
                            id={`${formId}-line2`}
                            type="text"
                            autoComplete="address-line2"
                            placeholder="Landmark, area"
                            value={addressLine2}
                            onChange={(event) => setAddressLine2(event.target.value)}
                        />
                    </Field>

                    <div className="field-row">
                        <Field id={`${formId}-city`} label="City" error={errors.city}>
                            <input
                                id={`${formId}-city`}
                                type="text"
                                autoComplete="address-level2"
                                value={city}
                                onChange={(event) => setCity(event.target.value)}
                                aria-invalid={Boolean(errors.city)}
                                aria-describedby={errors.city ? `${formId}-city-error` : undefined}
                            />
                        </Field>

                        <Field id={`${formId}-state`} label="State" error={errors.state}>
                            <select
                                id={`${formId}-state`}
                                autoComplete="address-level1"
                                value={stateName}
                                onChange={(event) => setStateName(event.target.value)}
                                aria-invalid={Boolean(errors.state)}
                                aria-describedby={errors.state ? `${formId}-state-error` : undefined}
                            >
                                <option value="">Select state</option>
                                {INDIAN_STATES.map((name) => (
                                    <option key={name} value={name}>
                                        {name}
                                    </option>
                                ))}
                            </select>
                        </Field>
                    </div>

                    <Field id={`${formId}-pincode`} label="Pincode" error={errors.pincode}>
                        <input
                            id={`${formId}-pincode`}
                            type="text"
                            inputMode="numeric"
                            autoComplete="postal-code"
                            maxLength={6}
                            value={pincode}
                            onChange={(event) => setPincode(event.target.value.replace(/\D/g, ''))}
                            aria-invalid={Boolean(errors.pincode)}
                            aria-describedby={errors.pincode ? `${formId}-pincode-error` : undefined}
                        />
                    </Field>

                    <p className="dialog__note">
                        These details are only included in the WhatsApp message you send. We don't store them.
                    </p>

                    <div className="dialog__actions">
                        <button type="button" className="button" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="button button--primary">
                            Continue to WhatsApp
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}