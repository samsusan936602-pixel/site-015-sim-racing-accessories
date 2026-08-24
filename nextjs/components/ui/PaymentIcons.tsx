import { SiAmericanexpress, SiApplepay, SiDiscover, SiMastercard, SiPaypal, SiVisa } from 'react-icons/si';

const paymentMarks = [
  { label: 'Visa', Icon: SiVisa, color: '#1434CB' },
  { label: 'Mastercard', Icon: SiMastercard, color: '#F79E1B' },
  { label: 'American Express', Icon: SiAmericanexpress, color: '#1F72CD' },
  { label: 'Discover', Icon: SiDiscover, color: '#FF6000' },
  { label: 'PayPal', Icon: SiPaypal, color: '#009CDE' },
  { label: 'Apple Pay', Icon: SiApplepay, color: '#F0F4F8' },
] as const;

export function PaymentIcons() {
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Accepted payment methods" role="list">
      {paymentMarks.map(({ label, Icon, color }) => (
        <span
          key={label}
          aria-label={label}
          className="flex h-[36px] w-[52px] items-center justify-center border border-[var(--border-light)] bg-[var(--surface-elevated)] px-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          role="listitem"
        >
          <Icon aria-hidden="true" className="h-5 w-auto" style={{ color }} />
        </span>
      ))}
    </div>
  );
}
