import type { Node, Edge } from '@xyflow/react';

const STORAGE_KEY = 'hr_workflow_data';

export interface WorkflowData {
  nodes: Node[];
  edges: Edge[];
}

export const MockAPI = {
  delay: (ms: number) => new Promise((resolve) => setTimeout(resolve, ms)),

  getAutomations: async () => {
    await MockAPI.delay(300);
    return [
      { id: "send_email", label: "Send Email", params: ["to", "subject"] },
      { id: "generate_doc", label: "Generate Document", params: ["template", "recipient"] },
      { id: "slack_message", label: "Send Slack Message", params: ["channel", "message"] }
    ];
  },

  saveWorkflow: async (data: WorkflowData): Promise<{ success: boolean; message: string }> => {
    await MockAPI.delay(400);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return { success: true, message: 'Workflow saved successfully' };
  },

  loadWorkflow: async (): Promise<WorkflowData | null> => {
    await MockAPI.delay(400);
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  },

  simulateWorkflow: async (data: WorkflowData) => {
    await MockAPI.delay(800);
    const log: string[] = [];
    
    if (data.nodes.length === 0) {
      return { log: ['Error: No nodes in the workflow'], success: false };
    }

    const startNodes = data.nodes.filter(n => n.type === 'startNode');
    if (startNodes.length === 0) {
      return { log: ['Error: Missing Start Node. The workflow must have exactly one.'], success: false };
    }
    if (startNodes.length > 1) {
      return { log: ['Error: Multiple Start Nodes detected.'], success: false };
    }
    
    const endNodes = data.nodes.filter(n => n.type === 'endNode');
    if (endNodes.length === 0) {
      return { log: ['Warning: Missing End Node. Workflows should terminate cleanly.'], success: true };
    }

    // Create adjacency list
    const adj = new Map<string, string[]>();
    data.nodes.forEach(n => adj.set(n.id, []));
    data.edges.forEach(e => {
        if (adj.has(e.source)) {
           adj.get(e.source)!.push(e.target);
        }
    });

    // Check cycles
    const visited = new Set<string>();
    const recStack = new Set<string>();
    let hasCycle = false;

    const dfsCycle = (nodeId: string) => {
      visited.add(nodeId);
      recStack.add(nodeId);
      const neighbors = adj.get(nodeId) || [];
      for (let n of neighbors) {
        if (!visited.has(n)) {
          dfsCycle(n);
        } else if (recStack.has(n)) {
          hasCycle = true;
        }
      }
      recStack.delete(nodeId);
    };

    data.nodes.forEach(n => {
       if (!visited.has(n.id)) dfsCycle(n.id);
    });

    if (hasCycle) {
       return { log: ['Error: Cycle detected in workflow graph. Execution loops are not allowed in this configuration.'], success: false };
    }

    // Simulate path linearly (assuming single path for simplicity)
    let currentId: string | undefined = startNodes[0].id;
    let iterations = 0;
    
    log.push('Simulation Started...');
    while (currentId && iterations < 50) {
      iterations++;
      const node: Node | undefined = data.nodes.find(n => n.id === currentId);
      if (!node) break;

      log.push(`[${node.type?.toUpperCase()}] Executed: ${node.data.label || 'Unnamed'}`);
      
      const outgoing: string[] = adj.get(currentId) || [];
      if (outgoing.length === 0) {
         if (node.type !== 'endNode') {
            log.push(`Warning: Workflow ended prematurely at ${node.data.label}`);
         }
         break;
      }
      currentId = outgoing[0]; // evaluate first path if branch
    }

    log.push('Simulation Finished.');
    return { log, success: true };
  }
};
