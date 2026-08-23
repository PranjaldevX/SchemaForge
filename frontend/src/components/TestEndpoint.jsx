import { useState } from 'react';
import { Play, Activity } from 'lucide-react';

export default function TestEndpoint({ keys, onTest }) {
  const [selectedKeyId, setSelectedKeyId] = useState('');
  const [endpoint, setEndpoint] = useState('https://api.example.com/v1/models');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleTest = async (e) => {
    e.preventDefault();
    if (!selectedKeyId || !endpoint) return;

    setLoading(true);
    const res = await onTest({ key_id: selectedKeyId, endpoint });
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="glass-panel w-full" style={{marginTop: '24px'}}>
      <h2 className="flex items-center gap-2" style={{fontSize: '18px', marginBottom: '16px'}}>
        <Activity size={20} color="var(--success)"/>
        Test API Connection
      </h2>
      
      <form onSubmit={handleTest} className="flex-col gap-4">
        <div>
          <label style={{display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-secondary)'}}>
            Select Key to Use
          </label>
          <select 
            className="input-field" 
            value={selectedKeyId} 
            onChange={e => setSelectedKeyId(e.target.value)}
            required
            style={{appearance: 'none', background: 'rgba(0,0,0,0.4)'}}
          >
            <option value="" disabled>-- Select a stored key --</option>
            {keys.map(k => (
              <option key={k.id} value={k.id}>{k.service_name}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label style={{display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-secondary)'}}>
            Endpoint URL
          </label>
          <input 
            type="text" 
            className="input-field" 
            value={endpoint}
            onChange={e => setEndpoint(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn-primary" disabled={loading || keys.length === 0} style={{marginTop: '8px', justifyContent: 'center', background: 'var(--success)'}}>
          <Play size={18} />
          {loading ? 'Running Test...' : 'Run Simulation Request'}
        </button>
      </form>

      {result && (
        <div style={{
          marginTop: '16px', 
          background: 'rgba(0,0,0,0.3)', 
          padding: '16px', 
          borderRadius: '8px',
          border: '1px solid var(--panel-border)'
        }}>
          <div style={{color: result.status === 'success' ? 'var(--success)' : 'var(--danger)', fontWeight: 600, marginBottom: '8px'}}>
            {result.status === 'success' ? 'Success (200 OK)' : 'Error'}
          </div>
          <div style={{fontSize: '14px'}}>{result.message}</div>
          {result.data && (
            <pre style={{
              background: 'rgba(0,0,0,0.5)', 
              padding: '12px', 
              borderRadius: '4px', 
              marginTop: '12px',
              fontSize: '12px',
              overflowX: 'auto'
            }}>
              {JSON.stringify(result.data, null, 2)}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}
