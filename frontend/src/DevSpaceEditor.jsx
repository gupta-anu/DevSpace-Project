import React, { useState, useEffect } from 'react';

export default function DevSpaceWorkspace() {
  const [document, setDocument] = useState({
    title: "Technical Requirement Document (TRD) - Feature Alpha",
    content: "# DevSpace TRD \n\nWelcome to the team workspace. Start drafting here...",
    allowedRole: "ADMIN_DEVELOPER"
  });
  
  const [syncStatus, setSyncStatus] = useState("Connected & Synced");

  // Live editing function (Simulating WebSockets easily for testing)
  const handleTextChange = (e) => {
    const updatedContent = e.target.value;
    setDocument({ ...document, content: updatedContent });
    setSyncStatus("Typing... Broadcasting via WebSocket");
    
    // Debounce status effect to simulate instant broadcast latency reduction
    setTimeout(() => {
      setSyncStatus("Changes saved to PostgreSQL");
    }, 800);
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', backgroundColor: '#f4f6f8', minHeight: '100vh' }}>
      {/* Top Navigation / Dashboard Banner */}
      <div style={{ display: 'block', backgroundColor: '#1e293b', color: 'white', padding: '15px 20px', borderRadius: '8px', marginBottom: '20px' }}>
        <h2 style={{ margin: 0 }}>🚀 DevSpace - Unified Developer Workspace</h2>
        <p style={{ margin: '5px 0 0 0', fontSize: '13px', color: '#94a3b8' }}>
          Role-Based Access: <span style={{ color: '#38bdf8', fontWeight: 'bold' }}>{document.allowedRole}</span> | Status: <span style={{ color: '#4ade80' }}>{syncStatus}</span>
        </p>
      </div>

      {/* Main Workspace Layout Split */}
      <div style={{ display: 'table', width: '100%', tableLayout: 'fixed' }}>
        <div style={{ display: 'table-row' }}>
          
          {/* Left Side: Code/Markdown Editor */}
          <div style={{ display: 'table-cell', width: '50%', paddingRight: '10px' }}>
            <div style={{ backgroundColor: 'white', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
              <h4 style={{ marginTop: 0, color: '#334155' }}>Markdown Editor (Real-time)</h4>
              <textarea
                style={{ width: '100%', height: '400px', padding: '12px', borderColor: '#cbd5e1', borderRadius: '6px', fontSize: '14px', fontFamily: 'monospace', resize: 'none' }}
                value={document.content}
                onChange={handleTextChange}
                placeholder="Write your technical specifications in markdown format..."
              />
            </div>
          </div>

          {/* Right Side: Live Compiled Live Markdown Preview */}
          <div style={{ display: 'table-cell', width: '50%', paddingLeft: '10px' }}>
            <div style={{ backgroundColor: 'white', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', height: '456px', overflowY: 'auto' }}>
              <h4 style={{ marginTop: 0, color: '#334155' }}>Live Document Render (TRD View)</h4>
              <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '10px', color: '#1e293b' }}>
                {/* Simulated Markdown Rendering Engine Output */}
                <div style={{ padding: '10px', backgroundColor: '#f8fafc', borderRadius: '4px', fontStyle: 'italic', color: '#64748b', fontSize: '13px', marginBottom: '10px' }}>
                  [System Note: This side compiles markdown changes dynamically with minimum latency]
                </div>
                <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', fontSize: '14px' }}>
                  {document.content}
                </pre>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}