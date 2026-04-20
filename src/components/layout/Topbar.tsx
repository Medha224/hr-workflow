import { useState } from 'react';
import { Play, Save, DownloadCloud, Activity } from 'lucide-react';
import { useWorkflow } from '../../context/WorkflowContext';
import { MockAPI } from '../../services/api';

export const Topbar = ({ onToggleSandbox }: { onToggleSandbox: () => void }) => {
  const { nodes, edges, setNodes, setEdges } = useWorkflow();
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    const res = await MockAPI.saveWorkflow({ nodes, edges });
    setIsSaving(false);
    alert(res.message);
  };

  const handleLoad = async () => {
    const data = await MockAPI.loadWorkflow();
    if (data) {
      setNodes(data.nodes);
      setEdges(data.edges);
    } else {
      alert("No saved workflow found.");
    }
  };

  return (
    <header style={{
      height: '60px',
      background: 'var(--bg-surface)',
      borderBottom: '1px solid var(--border-color)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ background: 'var(--primary)', color: 'white', padding: '6px', borderRadius: '8px' }}>
          <Activity size={20} />
        </div>
        <h1 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>HR Flow Designer</h1>
      </div>

      <div style={{ display: 'flex', gap: '12px' }}>
        <button className="btn-base btn-secondary" onClick={handleLoad}>
          <DownloadCloud size={16} /> Load
        </button>
        <button className="btn-base btn-secondary" onClick={handleSave} disabled={isSaving}>
          <Save size={16} /> {isSaving ? 'Saving...' : 'Save Draft'}
        </button>
        <button className="btn-base btn-primary" onClick={onToggleSandbox}>
          <Play size={16} fill="currentColor" /> Test / Sandbox
        </button>
      </div>
    </header>
  );
};
