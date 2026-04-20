import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { Octagon } from 'lucide-react';
import clsx from 'clsx';

export const EndNode = ({ data, selected }: NodeProps) => {
  return (
    <div className={clsx('hr-node', selected && 'selected')} style={{ borderColor: 'var(--danger)' }}>
      <Handle type="target" position={Position.Left} className="react-flow__handle react-flow__handle-left" />
      <div className="hr-node-header">
        <div className="hr-node-icon" style={{ backgroundColor: '#fee2e2', color: 'var(--danger)' }}>
          <Octagon size={16} />
        </div>
        <div className="hr-node-header-text">
          <div className="hr-node-title">{data.label as string || 'End Node'}</div>
          <div className="hr-node-subtitle">Completion</div>
        </div>
      </div>
    </div>
  );
};
