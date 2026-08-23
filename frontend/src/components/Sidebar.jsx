import { useState, useEffect } from 'react';
import { PlusCircle, Trash2, Code, Download } from 'lucide-react';

export default function Sidebar({ selectedNode, setNodes, onGenerate, generatedCode }) {
  const [tableName, setTableName] = useState('');
  const [columns, setColumns] = useState([]);
  const [compositeUnique, setCompositeUnique] = useState([]);
  const [exportFramework, setExportFramework] = useState('sqlalchemy');

  useEffect(() => {
    if (selectedNode) {
      setTableName(selectedNode.data.tableName || '');
      setColumns(selectedNode.data.columns || []);
      setCompositeUnique(selectedNode.data.compositeUnique || []);
    }
  }, [selectedNode]);

  const updateNodeData = (newTableName, newColumns, newCompositeUnique) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === selectedNode.id) {
          return {
            ...node,
            data: {
              ...node.data,
              tableName: newTableName,
              columns: newColumns,
              compositeUnique: newCompositeUnique
            }
          };
        }
        return node;
      })
    );
  };

  const handleNameChange = (e) => {
    setTableName(e.target.value);
    updateNodeData(e.target.value, columns, compositeUnique);
  };

  const addColumn = () => {
    const newCols = [...columns, { name: 'new_col', type: 'String', isPrimary: false, isUnique: false, isNullable: true, defaultValue: '', foreignKey: '' }];
    setColumns(newCols);
    updateNodeData(tableName, newCols, compositeUnique);
  };

  const updateColumn = (index, field, value) => {
    const newCols = [...columns];
    newCols[index][field] = value;
    setColumns(newCols);
    updateNodeData(tableName, newCols, compositeUnique);
  };

  const deleteColumn = (index) => {
    const newCols = columns.filter((_, i) => i !== index);
    setColumns(newCols);
    updateNodeData(tableName, newCols, compositeUnique);
  };

  const addCompositeUnique = () => {
    const newComps = [...compositeUnique, 'col1, col2'];
    setCompositeUnique(newComps);
    updateNodeData(tableName, columns, newComps);
  };

  const updateCompositeUnique = (index, value) => {
    const newComps = [...compositeUnique];
    newComps[index] = value;
    setCompositeUnique(newComps);
    updateNodeData(tableName, columns, newComps);
  };

  const deleteCompositeUnique = (index) => {
    const newComps = compositeUnique.filter((_, i) => i !== index);
    setCompositeUnique(newComps);
    updateNodeData(tableName, columns, newComps);
  };

  return (
    <div style={{ width: '380px', borderLeft: '1px solid var(--panel-border)', background: 'var(--panel-bg)', padding: '20px', overflowY: 'auto' }}>
      <h2 style={{ fontSize: '20px', marginBottom: '16px', background: 'linear-gradient(90deg, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SchemaForge</h2>
      
      {selectedNode ? (
        <div>
          <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Edit Table</h3>
          <div style={{ marginBottom: '16px', display: 'flex', gap: '8px', alignItems: 'flex-end' }}>
            <div style={{ flexGrow: 1 }}>
              <label style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Table Name</label>
              <input type="text" className="input-field" value={tableName} onChange={handleNameChange} />
            </div>
            <button 
              onClick={() => {
                setNodes(nds => nds.filter(n => n.id !== selectedNode.id));
              }}
              className="btn-danger" 
              style={{ padding: '10px' }}
              title="Delete Table"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <h4 style={{ fontSize: '14px', margin: 0 }}>Columns</h4>
            <button onClick={addColumn} className="btn-icon" style={{ color: 'var(--accent-color)' }}><PlusCircle size={16} /></button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
            {columns.map((col, idx) => (
              <div key={idx} style={{ background: 'rgba(0,0,0,0.3)', padding: '10px', borderRadius: '8px', border: '1px solid var(--panel-border)' }}>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <input 
                    type="text" 
                    className="input-field" 
                    style={{ padding: '6px', fontSize: '12px' }} 
                    value={col.name} 
                    onChange={e => updateColumn(idx, 'name', e.target.value)} 
                    placeholder="name"
                  />
                  <select 
                    className="input-field" 
                    style={{ padding: '6px', fontSize: '12px' }} 
                    value={col.type} 
                    onChange={e => updateColumn(idx, 'type', e.target.value)}
                  >
                    <option value="Integer">Integer</option>
                    <option value="String">String</option>
                    <option value="Boolean">Boolean</option>
                    <option value="Float">Float</option>
                    <option value="DateTime">DateTime</option>
                  </select>
                </div>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
                  <label style={{ fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={col.isPrimary || false} onChange={e => updateColumn(idx, 'isPrimary', e.target.checked)} />
                    PK
                  </label>
                  <label style={{ fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={col.isUnique || false} onChange={e => updateColumn(idx, 'isUnique', e.target.checked)} />
                    Unique
                  </label>
                  <label style={{ fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={col.isNullable === false} onChange={e => updateColumn(idx, 'isNullable', !e.target.checked)} />
                    Not Null
                  </label>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <label style={{ fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Def: <input type="text" style={{ width: '50px', background: 'transparent', border: '1px solid var(--panel-border)', color: 'white', padding: '2px 4px', borderRadius: '4px' }} value={col.defaultValue || ''} onChange={e => updateColumn(idx, 'defaultValue', e.target.value)} placeholder="0" />
                    </label>
                    <label style={{ fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      FK: <input type="text" style={{ width: '60px', background: 'transparent', border: '1px solid var(--panel-border)', color: 'white', padding: '2px 4px', borderRadius: '4px' }} value={col.foreignKey || ''} onChange={e => updateColumn(idx, 'foreignKey', e.target.value)} placeholder="users.id" />
                    </label>
                  </div>
                  <button onClick={() => deleteColumn(idx)} className="btn-icon" style={{ color: 'var(--danger)', padding: '2px' }}><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <h4 style={{ fontSize: '14px', margin: 0 }}>Composite Unique</h4>
            <button onClick={addCompositeUnique} className="btn-icon" style={{ color: 'var(--accent-color)' }}><PlusCircle size={16} /></button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
            {compositeUnique.map((comp, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input 
                  type="text" 
                  className="input-field" 
                  style={{ padding: '6px', fontSize: '12px' }} 
                  value={comp} 
                  onChange={e => updateCompositeUnique(idx, e.target.value)} 
                  placeholder="e.g. first_name, last_name"
                />
                <button onClick={() => deleteCompositeUnique(idx)} className="btn-icon" style={{ color: 'var(--danger)', padding: '4px' }}><Trash2 size={16} /></button>
              </div>
            ))}
            {compositeUnique.length === 0 && (
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>No composite constraints.</div>
            )}
          </div>
        </div>
      ) : (
        <div style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px', fontStyle: 'italic' }}>
          Right-click on the canvas to add a new table, or click on a table to edit it.
        </div>
      )}

      <hr style={{ borderColor: 'var(--panel-border)', margin: '20px 0' }} />
      
      <div style={{ marginBottom: '16px' }}>
        <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>Export Format</label>
        <select 
          className="input-field" 
          value={exportFramework} 
          onChange={e => setExportFramework(e.target.value)}
        >
          <option value="sqlalchemy">Python (SQLAlchemy)</option>
          <option value="prisma">Node.js (Prisma)</option>
          <option value="sql">Raw PostgreSQL</option>
        </select>
      </div>

      <button onClick={() => onGenerate(exportFramework)} className="btn-primary w-full" style={{ justifyContent: 'center' }}>
        <Code size={18} /> Generate Code
      </button>

      {generatedCode && (
        <div style={{ marginTop: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 'bold' }}>
              {exportFramework === 'prisma' ? 'schema.prisma' : exportFramework === 'sql' ? 'schema.sql' : 'models.py'}
            </span>
            <button onClick={() => {
              const blob = new Blob([generatedCode], { type: 'text/plain' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = exportFramework === 'prisma' ? 'schema.prisma' : exportFramework === 'sql' ? 'schema.sql' : 'models.py';
              a.click();
            }} className="btn-icon" title="Download"><Download size={14} /></button>
          </div>
          <pre style={{ 
            background: '#000000', 
            padding: '16px', 
            borderRadius: '8px', 
            fontSize: '12px', 
            overflowX: 'auto', 
            border: '1px solid var(--panel-border)',
            color: '#10b981',
            fontFamily: '"Fira Code", monospace',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5)'
          }}>
            {generatedCode}
          </pre>
        </div>
      )}
    </div>
  );
}
