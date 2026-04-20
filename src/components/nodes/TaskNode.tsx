import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { UserCheck } from 'lucide-react';
import clsx from 'clsx';

export const TaskNode = ({ data, selected }: NodeProps) => {
  return (
    <div className={clsx('hr-node', selected && 'selected')}>
      <Handle type="target" position={Position.Left} className="react-flow__handle react-flow__handle-left" />
      <div className="hr-node-header">
        <div className="hr-node-icon action" style={{ backgroundColor: '#e0f2fe', color: '#0284c7' }}>
          <UserCheck size={16} />
        </div>
        <div className="hr-node-header-text">
          <div className="hr-node-title">{data.label as string || 'Task Node'}</div>
          <div className="hr-node-subtitle">Human Task</div>
        </div>
      </div>
      {Boolean(data.assignee || data.dueDate) && (
        <div className="hr-node-body">
           {Boolean(data.assignee) && <div><strong>Assignee:</strong> {data.assignee as string}</div>}
           {Boolean(data.dueDate) && <div><strong>Due:</strong> {data.dueDate as string}</div>}
        </div>
      )}
      <Handle type="source" position={Position.Right} className="react-flow__handle react-flow__handle-right" />
    </div>
  );
};
