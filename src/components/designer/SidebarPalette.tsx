import { Play, UserCheck, ShieldCheck, Cpu, Octagon } from 'lucide-react';

export const SidebarPalette = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const menuItems = [
    { type: 'startNode', label: 'Start', desc: 'Workflow entry point', icon: <Play size={16} color="var(--success)" /> },
    { type: 'taskNode', label: 'Task Node', desc: 'Human assigned task', icon: <UserCheck size={16} color="#0284c7" /> },
    { type: 'approvalNode', label: 'Approval Rule', desc: 'Manager/HR step', icon: <ShieldCheck size={16} color="var(--warning)" /> },
    { type: 'automatedStepNode', label: 'Automation', desc: 'System actions', icon: <Cpu size={16} color="#4f46e5" /> },
    { type: 'endNode', label: 'End Point', desc: 'Workflow completion', icon: <Octagon size={16} color="var(--danger)" /> },
  ];

  return (
    <aside style={{
      width: '240px',
      background: 'var(--bg-surface)',
      borderRight: '1px solid var(--border-color)',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }}>
      <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)' }}>Workflow Steps</h3>
      
      {menuItems.map(item => (
        <div key={item.type} className="card-panel" style={{ padding: '12px', cursor: 'grab' }} 
             draggable onDragStart={(e) => onDragStart(e, item.type)}>
          <div className="flex-between">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {item.icon}
              <div>
                <div style={{ fontSize: '14px', fontWeight: 500 }}>{item.label}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{item.desc}</div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </aside>
  );
};
