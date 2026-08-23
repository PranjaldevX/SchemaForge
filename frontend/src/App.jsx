import { useState, useCallback, useRef } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import TableNode from './components/TableNode';
import Sidebar from './components/Sidebar';

const nodeTypes = {
  tableNode: TableNode,
};

const initialNodes = [
  {
    id: '1',
    type: 'tableNode',
    position: { x: 250, y: 150 },
    data: {
      tableName: 'users',
      columns: [
        { name: 'id', type: 'Integer', isPrimary: true },
        { name: 'email', type: 'String', isPrimary: false, isUnique: true }
      ]
    }
  }
];

export default function App() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [generatedCode, setGeneratedCode] = useState('');
  
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const onEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    []
  );

  const onNodeClick = (event, node) => {
    setSelectedNode(node);
  };

  const onPaneClick = () => {
    setSelectedNode(null);
  };

  const onContextMenu = useCallback(
    (event) => {
      event.preventDefault();
      
      if (reactFlowInstance) {
        const position = reactFlowInstance.screenToFlowPosition({
          x: event.clientX,
          y: event.clientY,
        });

        const newNode = {
          id: `node_${Date.now()}`,
          type: 'tableNode',
          position,
          data: {
            tableName: `table_${nodes.length + 1}`,
            columns: [{ name: 'id', type: 'Integer', isPrimary: true }]
          },
        };

        setNodes((nds) => nds.concat(newNode));
      }
    },
    [reactFlowInstance, nodes]
  );

  const generateCode = async (framework) => {
    try {
      const payload = {
        tables: nodes.map(n => n.data),
        framework: framework
      };
      
      const res = await fetch('http://localhost:8000/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      setGeneratedCode(data.code);
    } catch (err) {
      console.error(err);
      setGeneratedCode("# Failed to connect to code generator engine.");
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw' }}>
      <div style={{ flexGrow: 1, position: 'relative' }} ref={reactFlowWrapper} onContextMenu={onContextMenu}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          onInit={setReactFlowInstance}
          nodeTypes={nodeTypes}
          fitView
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#3f3f46" gap={20} size={1.5} />
          <Controls />
        </ReactFlow>
        
        <div style={{ position: 'absolute', top: 10, left: 10, zIndex: 4, background: 'rgba(0,0,0,0.7)', padding: '8px 12px', borderRadius: '8px', fontSize: '12px', pointerEvents: 'none', color: 'var(--text-secondary)' }}>
          Right-click on canvas to add a new Table
        </div>
      </div>
      
      <Sidebar 
        selectedNode={selectedNode} 
        setNodes={setNodes} 
        onGenerate={generateCode}
        generatedCode={generatedCode}
      />
    </div>
  );
}
