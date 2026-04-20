import { WorkflowProvider } from './context/WorkflowContext';
import { AppLayout } from './components/layout/AppLayout';
import { ReactFlowProvider } from '@xyflow/react';

function App() {
  return (
    <ReactFlowProvider>
      <WorkflowProvider>
        <AppLayout />
      </WorkflowProvider>
    </ReactFlowProvider>
  );
}

export default App;
