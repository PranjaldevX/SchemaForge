import { useState } from 'react';
import { Copy, Check, Trash2, Key } from 'lucide-react';

export default function KeyManager({ keys, onDelete }) {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (id, value) => {
    navigator.clipboard.writeText(value);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="glass-panel w-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="flex items-center gap-2" style={{fontSize: '18px', margin: 0}}>
          <Key size={20} className="text-accent" style={{color: 'var(--accent-color)'}}/>
          Your API Keys
        </h2>
        <span className="badge">{keys.length} stored</span>
      </div>

      {keys.length === 0 ? (
        <div style={{textAlign: 'center', padding: '30px 0', color: 'var(--text-secondary)'}}>
          No API keys stored yet. Add one below!
        </div>
      ) : (
        <div className="flex-col gap-2">
          {keys.map((k) => (
            <div key={k.id} className="flex justify-between items-center" style={{
              background: 'rgba(0,0,0,0.2)', padding: '12px 16px', borderRadius: '8px',
              border: '1px solid var(--panel-border)'
            }}>
              <div>
                <div style={{fontWeight: 600, fontSize: '14px', marginBottom: '4px'}}>{k.service_name}</div>
                <div style={{fontFamily: 'monospace', color: 'var(--text-secondary)', fontSize: '13px'}}>
                  {k.key_value.substring(0, 4)}••••••••••••••••••••••••••••
                </div>
              </div>
              <div className="flex gap-2">
                <button className="btn-icon" onClick={() => handleCopy(k.id, k.key_value)} title="Copy">
                  {copiedId === k.id ? <Check size={18} color="var(--success)"/> : <Copy size={18} />}
                </button>
                <button className="btn-icon" onClick={() => onDelete(k.id)} title="Delete" style={{color: 'var(--danger)'}}>
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
