import { useState } from 'react';
import { SidebarPalette } from '../designer/SidebarPalette';
import { DesignerCanvas } from '../designer/DesignerCanvas';
import { PropertiesPanel } from '../designer/PropertiesPanel';
import { Topbar } from './Topbar';
import { SandboxPanel } from '../simulation/SandboxPanel';

export const AppLayout = () => {
  const [showSandbox, setShowSandbox] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      <Topbar onToggleSandbox={() => setShowSandbox(!showSandbox)} />
      <div style={{ display: 'flex', flexGrow: 1, overflow: 'hidden' }}>
        <SidebarPalette />
        <div style={{ flexGrow: 1, position: 'relative' }}>
          <DesignerCanvas />
          {showSandbox && (
             <SandboxPanel onClose={() => setShowSandbox(false)} />
          )}
        </div>
        <PropertiesPanel />
      </div>
    </div>
  );
};
