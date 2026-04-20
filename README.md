# HR Workflow Designer Prototype

This repository contains a functional prototype of an HR Workflow Designer Module built with React, Vite, and React Flow. 

## 🏎️ Running Locally
1. `npm install`
2. `npm run dev`
3. Navigate to the local server (usually `http://localhost:5173`).

## 🏗️ Architecture & Component Structure

The frontend architecture adheres to standard modular React practices. Core responsibilities are physically isolated into separate directories.
- **`Layout`**: App scaffolding, topbar, and sidebars.
- **`Designer`**: Centralized logic for the custom React Flow implementation, node drops, and editing properties.
- **`Nodes`**: Pure presentational custom React Flow nodes (Trigger, Action, Condition) incorporating rich styling and handles.
- **`Context`**: `WorkflowContext.tsx` handles app-side state (the active node vs canvas).
- **`Services`**: A Mock REST API for serialization (saving graphs via localStorage) and simulation/validation routing.

## 🎨 Design Choices
- **Vanilla CSS vs Frameworks**: To guarantee a deeply premium standard, I heavily integrated custom CSS variables (found in `index.css`) rather than relying on a framework. This supports dynamic token-driven colors out-of-the-box avoiding utility bloat, and delivers high polish.
- **Icons & Graphics**: `lucide-react` is used to match current modern SaaS UI design trends.
- **Context API vs Redux**: Because the complex state tree is primarily managed by `@xyflow/react` internally, Redux was deemed overkill. The built-in Application React Context (`WorkflowContext`) is structurally suitable to manage peripheral canvas state efficiently (like selected node tracking and global property updates).

## 🤔 Assumptions
- **Storage Strategy**: As this is a prototype, I assumed saving/loading graphs via `localStorage` accurately simulated REST execution without the complexity of a backend database schema.
- **Graph Evaluation (Simulation)**: The sandbox simulation implements a mock-run by utilizing a basic path traversal (DFS) evaluating connection arrays. It fulfills the core requirement of testing workflow viability.
- **Module Concept**: I treated this task as building a fully encapsulated feature module. In a larger production app, this designer would act as a specific dynamic route (e.g., `/admin/workflows/designer/[id]`) instead of an overarching boundary.
