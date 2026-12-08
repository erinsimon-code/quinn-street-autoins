import { siteConfig } from '@/lib/siteConfig';

// Renders all 5 sample messages word for word, labeled Account notifications 1-3
// and Promotional 4-5.
export default function SampleMessages() {
  return (
    <div className="space-y-6 my-4">
      <div>
        <h3 className="text-base font-bold mb-2">Account notifications</h3>
        <ol className="space-y-3 list-none p-0">
          {siteConfig.accountMessages.map((msg, i) => (
            <li key={msg} className="rounded-xl p-4 text-sm lh-body" style={{ background: '#fff', border: '1px solid #e2e8f0', color: '#0f172a' }}>
              <span className="font-bold" style={{ color: '#1e3a5f' }}>{i + 1}. </span>
              {msg}
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h3 className="text-base font-bold mb-2">Promotional</h3>
        <ol className="space-y-3 list-none p-0">
          {siteConfig.promotionalMessages.map((msg, i) => (
            <li key={msg} className="rounded-xl p-4 text-sm lh-body" style={{ background: '#fff', border: '1px solid #e2e8f0', color: '#0f172a' }}>
              <span className="font-bold" style={{ color: '#1e3a5f' }}>{i + 4}. </span>
              {msg}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
