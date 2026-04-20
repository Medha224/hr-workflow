import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { Play, Clock, Inbox } from 'lucide-react';
import clsx from 'clsx';

const iconMap: Record<string, React.ReactNode> = {
  schedule: <Clock size={16} />,
  event: <Play size={16} />,
  webhook: <Inbox size={16} />
};

export const TriggerNode = ({ data, selected }: NodeProps) => {
  const triggerType = data.triggerType as string || 'event';
  
  return (
    <div className={clsx('hr-node', selected && 'selected')}>
      <div className="hr-node-header">
        <div className="hr-node-icon trigger">
          {iconMap[triggerType] || <Play size={16} />}
        </div>
        <div className="hr-node-header-text">
          <div className="hr-node-title">{data.label as string || 'Trigger'}</div>
          <div className="hr-node-subtitle">{triggerType.toUpperCase()}</div>
        </div>
      </div>
      <div className="hr-node-body">
        {data.description as string || 'Fires when an event occurs.'}
      </div>
      <Handle type="source" position={Position.Right} id="a" className="react-flow__handle react-flow__handle-right" />
    </div>
  );
};
