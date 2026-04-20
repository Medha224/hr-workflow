import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { Play } from 'lucide-react';
import clsx from 'clsx';

export const StartNode = ({ data, selected }: NodeProps) => {
  return (
    <div className={clsx('hr-node', selected && 'selected')} style={{ borderColor: 'var(--success)' }}>
      <div className="hr-node-header">
        <div className="hr-node-icon" style={{ backgroundColor: '#d1fae5', color: 'var(--success)' }}>
          <Play size={16} />
        </div>
        <div className="hr-node-header-text">
          <div className="hr-node-title">{data.label as string || 'Start Node'}</div>
          <div className="hr-node-subtitle">Entry Point</div>
        </div>
      </div>
      <Handle type="source" position={Position.Right} className="react-flow__handle react-flow__handle-right" />
    </div>
  );
};
