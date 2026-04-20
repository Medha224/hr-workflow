import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { Cpu } from 'lucide-react';
import clsx from 'clsx';

export const AutomatedStepNode = ({ data, selected }: NodeProps) => {
  return (
    <div className={clsx('hr-node', selected && 'selected')}>
      <Handle type="target" position={Position.Left} className="react-flow__handle react-flow__handle-left" />
      <div className="hr-node-header">
        <div className="hr-node-icon" style={{ backgroundColor: '#e0e7ff', color: '#4f46e5' }}>
          <Cpu size={16} />
        </div>
        <div className="hr-node-header-text">
          <div className="hr-node-title">{data.label as string || 'Automated Step'}</div>
          <div className="hr-node-subtitle">System Action</div>
        </div>
      </div>
      <div className="hr-node-body">
         {data.actionId ? <span>Action: {data.actionId as string}</span> : <span>No action selected</span>}
      </div>
      <Handle type="source" position={Position.Right} className="react-flow__handle react-flow__handle-right" />
    </div>
  );
};
