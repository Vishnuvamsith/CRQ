import React, { useState } from 'react';
import { FileUp, Eye, Download, CheckCircle2, Search, Loader2 } from 'lucide-react';
import logo from '../assets/logo.png';

const AuditPortal = ({ onAuditStart }) => {
    const [file, setFile] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSyncing, setIsSyncing] = useState(false);
    const [result, setResult] = useState(null);

    const handleUpload = () => {
        if (!file) return;
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            setResult({
                name: file.name,
                size: (file.size / 1024).toFixed(2) + ' KB',
                status: 'Audit Verified',
                results: '4,102 records analyzed. No major discrepancies found. 12 minor flags in Section C.',
                timestamp: new Date().toLocaleString()
            });
        }, 2500);
    };

    const handleSync = (e) => {
        e.preventDefault();
        setIsSyncing(true);
        setTimeout(() => {
            setIsSyncing(false);
        }, 3500);
    };

    const handleReset = () => {
        setResult(null);
        setFile(null);
    };

    return (
        <div className="login-overlay portal-main-container">
            {/* Syncing Overlay */}
            {isSyncing && (
                <div className="syncing-overlay">
                    <div className="syncing-content">
                        <div className="sync-logo-wrap">
                            <img src={logo} alt="BoA" className="sync-logo" />
                            <div className="sync-spinner" />
                        </div>
                        <h3>Synchronizing Knowledge Base</h3>
                        <p>Fetching latest GT Metrics and compliance rules from secure vault...</p>
                        <div className="sync-progress-bar">
                            <div className="sync-progress-fill" />
                        </div>
                    </div>
                </div>
            )}

            <div className="login-header">
                <h2>CRQ Validation Portal</h2>
            </div>
            <div className="login-body">
                {!result ? (
                    <div className="audit-interface">
                        <p className="interface-label">Requirement: Upload CRQ Evidence (.xlsx) or Jira Summary</p>
                        <div
                            className={`upload-area ${file ? 'has-file' : ''}`}
                            onClick={() => document.getElementById('file-upload').click()}
                        >
                            <FileUp size={48} color={file ? '#E01E26' : '#012169'} />
                            <p>{file ? file.name : 'Select or Drag & Drop CRQ File'}</p>
                            <input
                                id="file-upload"
                                type="file"
                                hidden
                                accept=".xlsx,.xls,.csv"
                                onChange={(e) => setFile(e.target.files[0])}
                            />
                        </div>

                        <button
                            className="signin-btn"
                            onClick={handleUpload}
                            disabled={!file || isProcessing}
                        >
                            {isProcessing ? (
                                <span className="loading-spinner">LLM Analyzing CRQ...</span>
                            ) : (
                                'Initiate CRQ Audit'
                            )}
                        </button>
                    </div>
                ) : (
                    <div className="result-area">
                        <div className="success-banner">
                            <CheckCircle2 size={24} /> CRQ Audit Synthesized
                        </div>
                        <div className="payload-details">
                            <h3>{result.name}</h3>
                            <div className="detail-grid">
                                <div className="detail-item">
                                    <span>Knowledge Match</span>
                                    <strong>98.7%</strong>
                                </div>
                                <div className="detail-item">
                                    <span>Compliance Score</span>
                                    <strong>High</strong>
                                </div>
                            </div>
                            <p className="result-text">
                                LLM Synthesis: CRQ matches Knowledge Base rule 7-A (GT Metrics).
                                No critical blockers detected. 3 minor configuration recommendations
                                based on similarity search with past CRQ-4921.
                            </p>
                        </div>

                        <div className="action-btns">
                            <button className="preview-btn">
                                <Eye size={16} /> View LLM Analysis
                            </button>
                            <button className="download-btn">
                                <Download size={16} /> Download Curated Report
                            </button>
                        </div>
                        <button className="reset-btn" onClick={handleReset}>New CRQ Session</button>
                    </div>
                )}
            </div>
            <div className="login-footer">
                <a href="#" onClick={handleSync}>Sync Knowledge Base (GT Metrics)</a>
                <a href="#">View Copilot Audit Logs</a>
            </div>
        </div>
    );
};

export default AuditPortal;
