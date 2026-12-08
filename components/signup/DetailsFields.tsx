import { MONTHS } from '@/lib/siteConfig';

type Props = {
  values: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    renewalMonth: string;
    idCardMonth: string;
    registrationMonth: string;
  };
  phoneError: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
};

function MonthSelect({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: Props['onChange'];
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">{label} (optional)</label>
      <select id={id} name={id} value={value} onChange={onChange} className="field-input">
        <option value="">Select a month</option>
        {MONTHS.map((m) => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>
    </div>
  );
}

// Field order after Subscriber Login: first name, last name, email, mobile,
// renewal month, ID card month, registration month.
export default function DetailsFields({ values, phoneError, onChange }: Props) {
  return (
    <>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="firstName" className="field-label">First name</label>
          <input id="firstName" name="firstName" type="text" required autoComplete="given-name"
            value={values.firstName} onChange={onChange} className="field-input" />
        </div>
        <div>
          <label htmlFor="lastName" className="field-label">Last name</label>
          <input id="lastName" name="lastName" type="text" required autoComplete="family-name"
            value={values.lastName} onChange={onChange} className="field-input" />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="field-label">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email"
          value={values.email} onChange={onChange} className="field-input" />
      </div>

      <div>
        <label htmlFor="phone" className="field-label">Mobile number (optional)</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel"
          value={values.phone} onChange={onChange} placeholder="10-digit mobile number"
          aria-invalid={phoneError ? true : undefined}
          aria-describedby={phoneError ? 'phoneError' : 'phoneHelp'}
          className={`field-input ${phoneError ? 'has-error' : ''}`} />
        {phoneError && (
          <p id="phoneError" role="alert" className="field-error">{phoneError}</p>
        )}
        <p id="phoneHelp" className="field-help">Required only if you choose to receive texts.</p>
      </div>

      <MonthSelect id="renewalMonth" label="Policy renewal month" value={values.renewalMonth} onChange={onChange} />
      <MonthSelect id="idCardMonth" label="Insurance ID card expiration month" value={values.idCardMonth} onChange={onChange} />
      <MonthSelect id="registrationMonth" label="Vehicle registration month" value={values.registrationMonth} onChange={onChange} />
    </>
  );
}
