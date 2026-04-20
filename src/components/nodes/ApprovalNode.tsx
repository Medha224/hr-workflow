import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { ShieldCheck } from 'lucide-react';
import clsx from 'clsx';

export const ApprovalNode = ({ data, selected }: NodeProps) => {
  return (
    <div className={clsx('hr-node', selected && 'selected')} style={{ borderColor: 'var(--warning)' }}>
      <Handle type="target" position={Position.Left} className="react-flow__handle react-flow__handle-left" />
      <div className="hr-node-header">
        <div className="hr-node-icon condition">
          <ShieldCheck size={16} />
        </div>
        <div className="hr-node-header-text">
          <div className="hr-node-title">{data.label as string || 'Approval Node'}</div>
          <div className="hr-node-subtitle">Approval Required</div>
        </div>
      </div>
      {Boolean(data.approverRole) && (
        <div className="hr-node-body">
           <div><strong>Role:</strong> {data.approverRole as string}</div>
        </div>
      )}
      <Handle type="source" position={Position.Right} id="approved" style={{ top: '30%' }} className="react-flow__handle react-flow__handle-right" />
      <Handle type="source" position={Position.Right} id="rejected" style={{ top: '70%' }} className="react-flow__handle react-flow__handle-right" />
    </div>
  );
};
