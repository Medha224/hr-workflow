import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { Settings, Mail, UserPlus, FileText } from 'lucide-react';
import clsx from 'clsx';

const iconMap: Record<string, React.ReactNode> = {
  email: <Mail size={16} />,
  onboard: <UserPlus size={16} />,
  document: <FileText size={16} />,
  task: <Settings size={16} />
};

export const ActionNode = ({ data, selected }: NodeProps) => {
  const actionType = data.actionType as string || 'task';

  return (
    <div className={clsx('hr-node', selected && 'selected')}>
      <Handle type="target" position={Position.Left} className="react-flow__handle react-flow__handle-left" />
      <div className="hr-node-header">
        <div className="hr-node-icon action">
          {iconMap[actionType] || <Settings size={16} />}
        </div>
        <div className="hr-node-header-text">
          <div className="hr-node-title">{data.label as string || 'Action'}</div>
          <div className="hr-node-subtitle">{actionType.toUpperCase()}</div>
        </div>
      </div>
      <div className="hr-node-body">
        {data.description as string || 'Performs a specific task.'}
      </div>
      <Handle type="source" position={Position.Right} className="react-flow__handle react-flow__handle-right" />
    </div>
  );
};
