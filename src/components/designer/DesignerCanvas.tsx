import React, { useCallback, useRef } from 'react';
import { ReactFlow, Background, Controls, MiniMap } from '@xyflow/react';
import type { NodeTypes } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { v4 as uuidv4 } from 'uuid';
import { useWorkflow } from '../../context/WorkflowContext';

import { StartNode } from '../nodes/StartNode';
import { TaskNode } from '../nodes/TaskNode';
import { ApprovalNode } from '../nodes/ApprovalNode';
import { AutomatedStepNode } from '../nodes/AutomatedStepNode';
import { EndNode } from '../nodes/EndNode';

const nodeTypes: NodeTypes = {
  startNode: StartNode,
  taskNode: TaskNode,
  approvalNode: ApprovalNode,
  automatedStepNode: AutomatedStepNode,
  endNode: EndNode,
};

export const DesignerCanvas = () => {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, setSelectedNodeId, setNodes } = useWorkflow();
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      
      if (!type || !reactFlowWrapper.current) {
        return;
      }
      
      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = {
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      };

      let label = 'New Node';
      if (type === 'startNode') label = 'Start';
      if (type === 'taskNode') label = 'Manual Task';
      if (type === 'approvalNode') label = 'Approval';
      if (type === 'automatedStepNode') label = 'System Action';
      if (type === 'endNode') label = 'End';

      const newNode = {
        id: uuidv4(),
        type,
        position,
        data: { label },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [setNodes]
  );

  return (
    <div style={{ flexGrow: 1, height: '100%', background: 'var(--bg-app)' }} ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onNodeClick={(_, node) => setSelectedNodeId(node.id)}
        onPaneClick={() => setSelectedNodeId(null)}
        fitView
      >
        <Background color="#ccc" gap={20} />
        <Controls />
        <MiniMap zoomable pannable nodeColor={(node) => {
            if (node.type === 'startNode') return '#34d399';
            if (node.type === 'taskNode') return '#38bdf8';
            if (node.type === 'approvalNode') return '#fbbf24';
            if (node.type === 'automatedStepNode') return '#818cf8';
            if (node.type === 'endNode') return '#f87171';
            return '#eee';
          }} />
      </ReactFlow>
    </div>
  );
};
