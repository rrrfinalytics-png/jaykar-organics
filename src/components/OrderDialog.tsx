import { useEffect, useId, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { formatPrice } from '../utils/format';

interface OrderDialogProps {
    productName: string;
    size: string;
    quantity: number;
    total: number;
    onConfirm: (details: { customerName: string; address: string }) => void;
    onClose: () => void;
}

interface FormErrors {
    name?: string;
    address?: string;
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
    const [address, setAddress] = useState('');
    const [errors, setErrors] = useState<FormErrors>({});

    const titleId = useId();
    const nameId = useId();
    const addressId = useId();
    const nameInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        nameInputRef.current?.focus();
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

        const nextErrors: FormErrors = {};
        if (!customerName.trim()) nextErrors.name = 'Please enter your name.';
        if (!address.trim()) nextErrors.address = 'Please enter your delivery address.';

        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        onConfirm({ customerName: customerName.trim(), address: address.trim() });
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
                    <label htmlFor={nameId}>Your name</label>
                    <input
                        id={nameId}
                        ref={nameInputRef}
                        type="text"
                        autoComplete="name"
                        value={customerName}
                        onChange={(event) => setCustomerName(event.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? `${nameId}-error` : undefined}
                    />
                    {errors.name && (
                        <p id={`${nameId}-error`} className="field-error">{errors.name}</p>
                    )}

                    <label htmlFor={addressId}>Delivery address</label>
                    <textarea
                        id={addressId}
                        rows={3}
                        autoComplete="street-address"
                        value={address}
                        onChange={(event) => setAddress(event.target.value)}
                        aria-invalid={Boolean(errors.address)}
                        aria-describedby={errors.address ? `${addressId}-error` : undefined}
                    />
                    {errors.address && (
                        <p id={`${addressId}-error`} className="field-error">{errors.address}</p>
                    )}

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