import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { Split } from 'lucide-react';
import clsx from 'clsx';

export const ConditionNode = ({ data, selected }: NodeProps) => {
  return (
    <div className={clsx('hr-node', selected && 'selected')}>
      <Handle type="target" position={Position.Left} className="react-flow__handle react-flow__handle-left" />
      <div className="hr-node-header">
        <div className="hr-node-icon condition">
          <Split size={16} />
        </div>
        <div className="hr-node-header-text">
          <div className="hr-node-title">{data.label as string || 'Condition'}</div>
          <div className="hr-node-subtitle">BRANCH</div>
        </div>
      </div>
      <div className="hr-node-body">
        {data.description as string || 'Evaluates a rule to branch logic.'}
      </div>
      <Handle type="source" position={Position.Right} id="true" style={{ top: '30%' }} className="react-flow__handle react-flow__handle-right" />
      <Handle type="source" position={Position.Right} id="false" style={{ top: '70%' }} className="react-flow__handle react-flow__handle-right" />
    </div>
  );
};
