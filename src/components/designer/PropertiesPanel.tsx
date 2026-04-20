import { useState, useEffect } from 'react';
import { useWorkflow } from '../../context/WorkflowContext';
import { MockAPI } from '../../services/api';
import { Plus, X } from 'lucide-react';

export const PropertiesPanel = () => {
  const { selectedNode, updateNodeData } = useWorkflow();
  const [automations, setAutomations] = useState<any[]>([]);

  useEffect(() => {
    MockAPI.getAutomations().then(setAutomations);
  }, []);
  
  if (!selectedNode) {
     return <aside style={{ width: '320px', background: 'var(--bg-surface)', borderLeft: '1px solid var(--border-color)', padding: '16px' }}>
       <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
         <p style={{ textAlign: 'center', color: 'var(--text-tertiary)', fontSize: '14px'}}>Select a node to configure</p>
       </div>
     </aside>;
  }

  const updateField = (field: string, value: any) => {
    updateNodeData(selectedNode.id, { [field]: value });
  };

  const handleKVChange = (field: string, index: number, key: string, value: string) => {
     const currentPairs = Array.isArray(selectedNode.data[field]) ? [...selectedNode.data[field]] : [];
     currentPairs[index] = { key, value };
     updateField(field, currentPairs);
  };

  const addKVPair = (field: string) => {
     const currentPairs = Array.isArray(selectedNode.data[field]) ? [...selectedNode.data[field]] : [];
     currentPairs.push({ key: '', value: '' });
     updateField(field, currentPairs);
  };
  
  const removeKVPair = (field: string, index: number) => {
     const currentPairs = Array.isArray(selectedNode.data[field]) ? [...selectedNode.data[field]] : [];
     currentPairs.splice(index, 1);
     updateField(field, currentPairs);
  };

  const renderKVEditor = (fieldName: string, title: string) => {
     const pairs = Array.isArray(selectedNode.data[fieldName]) ? selectedNode.data[fieldName] : [];
     return (
       <div style={{ marginTop: '16px', background: 'var(--bg-secondary)', padding: '12px', borderRadius: 'var(--radius-md)' }}>
          <label className="label-base" style={{ marginBottom: '8px' }}>{title}</label>
          {pairs.map((p: any, i: number) => (
            <div key={i} style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
               <input className="input-base" style={{ flex: 1, padding: '4px 8px' }} placeholder="Key" value={p.key} onChange={e => handleKVChange(fieldName, i, e.target.value, p.value)} />
               <input className="input-base" style={{ flex: 1, padding: '4px 8px' }} placeholder="Value" value={p.value} onChange={e => handleKVChange(fieldName, i, p.key, e.target.value)} />
               <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)' }} onClick={() => removeKVPair(fieldName, i)}><X size={14}/></button>
            </div>
          ))}
          <button className="btn-base btn-secondary" style={{ padding: '4px 8px', fontSize: '12px', width: '100%' }} onClick={() => addKVPair(fieldName)}><Plus size={12}/> Add Parameter</button>
       </div>
     );
  };

  return (
    <aside style={{ width: '320px', background: 'var(--bg-surface)', borderLeft: '1px solid var(--border-color)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto' }}>
      <h3 style={{ fontSize: '16px', fontWeight: 600, borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>Node Configuration</h3>

      <div>
        <label className="label-base">Title *</label>
        <input type="text" className="input-base" value={(selectedNode.data.label as string) || ''} onChange={e => updateField('label', e.target.value)} />
      </div>

      {selectedNode.type === 'startNode' && (
        <>
           {renderKVEditor('metadata', 'Metadata (Key-Value)')}
        </>
      )}

      {selectedNode.type === 'taskNode' && (
        <>
          <div>
            <label className="label-base">Description</label>
            <textarea className="input-base" rows={2} value={(selectedNode.data.description as string) || ''} onChange={e => updateField('description', e.target.value)} />
          </div>
          <div>
            <label className="label-base">Assignee</label>
            <input type="text" className="input-base" placeholder="e.g. John Doe" value={(selectedNode.data.assignee as string) || ''} onChange={e => updateField('assignee', e.target.value)} />
          </div>
          <div>
            <label className="label-base">Due Date</label>
            <input type="date" className="input-base" value={(selectedNode.data.dueDate as string) || ''} onChange={e => updateField('dueDate', e.target.value)} />
          </div>
          {renderKVEditor('customFields', 'Custom Fields')}
        </>
      )}

      {selectedNode.type === 'approvalNode' && (
        <>
          <div>
            <label className="label-base">Approver Role</label>
            <select className="input-base" value={(selectedNode.data.approverRole as string) || ''} onChange={e => updateField('approverRole', e.target.value)}>
              <option value="">Select Role</option>
              <option value="Manager">Manager</option>
              <option value="Director">Director</option>
              <option value="HRBP">HRBP</option>
            </select>
          </div>
          <div>
            <label className="label-base">Auto-Approve Threshold (Days)</label>
            <input type="number" className="input-base" placeholder="e.g. 5" value={(selectedNode.data.autoApproveThreshold as string) || ''} onChange={e => updateField('autoApproveThreshold', e.target.value)} />
          </div>
        </>
      )}

      {selectedNode.type === 'automatedStepNode' && (
        <>
          <div>
            <label className="label-base">Automated Action</label>
            <select className="input-base" value={(selectedNode.data.actionId as string) || ''} onChange={e => {
              updateField('actionId', e.target.value);
              updateField('actionParams', {}); // Reset params on action change
            }}>
              <option value="">Select Action...</option>
              {automations.map(a => (
                <option key={a.id} value={a.id}>{a.label}</option>
              ))}
            </select>
          </div>
          {(selectedNode.data.actionId as string) && (() => {
             const actionDef = automations.find(a => a.id === selectedNode.data.actionId);
             if(!actionDef) return null;
             const params = selectedNode.data.actionParams as Record<string, string> || {};
             return (
               <div style={{ marginTop: '16px', padding: '12px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
                 <p style={{ fontSize: '12px', fontWeight: 600, marginBottom: '8px' }}>Action Parameters</p>
                 {actionDef.params.map((p: string) => (
                    <div key={p} style={{ marginBottom: '8px' }}>
                      <label style={{ fontSize: '11px', textTransform: 'capitalize', color: 'var(--text-secondary)' }}>{p}</label>
                      <input type="text" className="input-base" style={{ padding: '6px 8px' }} placeholder={`Enter ${p}...`} value={params[p] || ''} onChange={e => updateField('actionParams', { ...params, [p]: e.target.value })} />
                    </div>
                 ))}
               </div>
             );
          })()}
        </>
      )}

      {selectedNode.type === 'endNode' && (
        <>
          <div>
            <label className="label-base">End Message</label>
            <textarea className="input-base" rows={2} value={(selectedNode.data.endMessage as string) || ''} onChange={e => updateField('endMessage', e.target.value)} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
            <input type="checkbox" checked={!!selectedNode.data.summaryFlag} onChange={e => updateField('summaryFlag', e.target.checked)} id="summaryFlag" />
            <label htmlFor="summaryFlag" className="label-base" style={{ margin: 0 }}>Generate Summary</label>
          </div>
        </>
      )}

    </aside>
  );
};
