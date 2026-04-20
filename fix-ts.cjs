const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = dir + '/' + file;
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.tsx') || file.endsWith('.ts')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk('./src');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;

  // fix unused React import
  if (content.includes("import React from 'react';")) {
    content = content.replace("import React from 'react';\n", "");
    content = content.replace("import React from 'react';", "");
    changed = true;
  }
  
  // fix unused React import 2
  if (content.includes("import React, {") && !content.includes("React.")) {
    content = content.replace("import React, {", "import {");
    changed = true;
  }

  // extract type NodeProps
  if (content.match(/import\s+{([^}]*)NodeProps([^}]*)}\s+from\s+'@xyflow\/react'/)) {
    const match = content.match(/import\s+{([^}]*)NodeProps([^}]*)}\s+from\s+'@xyflow\/react';/);
    if (match) {
        let inner = match[1] + match[2];
        inner = inner.split(',').map(s => s.trim()).filter(s => s).join(', ');
        
        let repl = "";
        if (inner) {
            repl += `import { ${inner} } from '@xyflow/react';\n`;
        }
        repl += `import type { NodeProps } from '@xyflow/react';`;
        content = content.replace(match[0], repl);
        changed = true;
    }
  }

  // ReactNode from react without verbatimModuleSyntax
  if (file.includes('WorkflowContext.tsx')) {
    if (content.includes("import { createContext, useContext, useState, ReactNode } from 'react';")) {
      content = content.replace("import { createContext, useContext, useState, ReactNode } from 'react';", "import { createContext, useContext, useState } from 'react';\nimport type { ReactNode } from 'react';");
      changed = true;
    }
  }

  // Type assertion ReactNode errors
  if (content.includes("as React.ReactNode") || content.includes("as ReactNode")) {
    content = content.replace(/as React\.ReactNode/g, "as string");
    content = content.replace(/as ReactNode/g, "as string");
    changed = true;
  }
  
  if (content.includes("data.assignee &&") && content.includes("data.assignee as ReactNode")) {
      content = content.replace(/data\.assignee as ReactNode/g, "data.assignee as string");
      changed = true;
  }

  if (content.includes("data.dueDate &&") && content.includes("data.dueDate as ReactNode")) {
      content = content.replace(/data\.dueDate as ReactNode/g, "data.dueDate as string");
      changed = true;
  }

  if (changed) {
    fs.writeFileSync(file, content);
    console.log("Fixed " + file);
  }
});
