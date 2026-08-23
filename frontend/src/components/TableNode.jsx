import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';

function TableNode({ data }) {
  return (
    <div style={{
      background: 'rgba(24, 24, 27, 0.85)',
      backdropFilter: 'blur(8px)',
      border: '1px solid rgba(99, 102, 241, 0.5)',
      borderRadius: '12px',
      minWidth: '220px',
      color: 'white',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 15px rgba(99, 102, 241, 0.15)',
      overflow: 'hidden'
    }}>
      <div style={{
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        padding: '10px 16px',
        fontWeight: '600',
        fontSize: '15px',
        letterSpacing: '0.5px',
        textAlign: 'center',
        color: '#e0e7ff'
      }}>
        {data.tableName || 'New Table'}
      </div>
      
      <div style={{ padding: '12px' }}>
        {data.columns && data.columns.length > 0 ? (
          data.columns.map((col, idx) => (
            <div key={idx} style={{
              display: 'flex', 
              justifyContent: 'space-between', 
              fontSize: '13px',
              padding: '6px 0',
              borderBottom: idx === data.columns.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.06)'
            }}>
              <span style={{ fontWeight: col.isPrimary ? '600' : '400', color: col.isPrimary ? '#fbbf24' : '#f4f4f5', display: 'flex', alignItems: 'center', gap: '6px' }}>
                {col.isPrimary && <span style={{fontSize: '10px'}} title="Primary Key">🔑</span>} 
                {col.name}
                {col.isUnique && <span style={{fontSize: '9px', color: '#60a5fa', background: 'rgba(96,165,250,0.1)', padding: '2px 4px', borderRadius: '4px'}} title="Unique">U</span>}
                {col.isNullable === false && <span style={{fontSize: '9px', color: '#f87171', background: 'rgba(248,113,113,0.1)', padding: '2px 4px', borderRadius: '4px'}} title="Not Null">NN</span>}
              </span>
              <span style={{ color: '#a1a1aa', fontFamily: 'monospace', fontSize: '12px' }}>{col.type}</span>
            </div>
          ))
        ) : (
          <div style={{ fontSize: '13px', color: '#71717a', textAlign: 'center', padding: '8px 0' }}>
            No columns defined
          </div>
        )}
      </div>

      <Handle type="target" position={Position.Left} style={{ background: '#555' }} />
      <Handle type="source" position={Position.Right} style={{ background: 'var(--accent-color)' }} />
    </div>
  );
}

export default memo(TableNode);
