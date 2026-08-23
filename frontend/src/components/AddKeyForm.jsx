import { useState } from 'react';
import { PlusCircle } from 'lucide-react';

export default function AddKeyForm({ onAdd }) {
  const [service, setService] = useState('');
  const [key, setKey] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!service || !key) return;
    
    setLoading(true);
    await onAdd({ service_name: service, key_value: key });
    setService('');
    setKey('');
    setLoading(false);
  };

  return (
    <div className="glass-panel w-full">
      <h2 style={{fontSize: '18px', marginBottom: '16px'}}>Add New Key</h2>
      <form onSubmit={handleSubmit} className="flex-col gap-4">
        <div>
          <label style={{display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-secondary)'}}>
            Service Name (e.g. Firecrawl, Gemini)
          </label>
          <input 
            type="text" 
            className="input-field" 
            value={service}
            onChange={e => setService(e.target.value)}
            placeholder="OpenAI"
            required
          />
        </div>
        <div>
          <label style={{display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-secondary)'}}>
            API Key
          </label>
          <input 
            type="password" 
            className="input-field" 
            value={key}
            onChange={e => setKey(e.target.value)}
            placeholder="sk-..."
            required
          />
        </div>
        <button type="submit" className="btn-primary" disabled={loading} style={{marginTop: '8px', justifyContent: 'center'}}>
          <PlusCircle size={18} />
          {loading ? 'Adding...' : 'Store Securely'}
        </button>
      </form>
    </div>
  );
}
