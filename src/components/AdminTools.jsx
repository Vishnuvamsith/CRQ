import React, { useState } from 'react';
import {
    ShieldAlert, Lock, Upload, FileCheck,
    Database, CheckCircle2, ArrowRight, Loader2,
    Table as TableIcon, AlertCircle
} from 'lucide-react';

const AdminTools = () => {
    const [step, setStep] = useState('login'); // login, upload, preview, updating, success
    const [password, setPassword] = useState('');
    const [file, setFile] = useState(null);
    const [isError, setIsError] = useState(false);

    // Simulated Metrics for Preview
    const mockMetrics = [
        { metric: 'GT-001', rule: 'Change Management Compliance', threshold: '> 95%', status: 'Active' },
        { metric: 'GT-004', rule: 'Data Integrity Validation', threshold: '100%', status: 'Critical' },
        { metric: 'GT-012', rule: 'Similarity Search Confidence', threshold: '> 85%', status: 'Active' },
        { metric: 'GT-025', rule: 'LLM Synthesis Accuracy', threshold: '> 90%', status: 'Active' },
    ];

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === 'admin123') { // Simple simulation
            setStep('upload');
            setIsError(false);
        } else {
            setIsError(true);
        }
    };

    const handleFileUpload = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setStep('preview');
        }
    };

    const handleUpdateKB = () => {
        setStep('updating');
        setTimeout(() => {
            setStep('success');
        }, 3000);
    };

    return (
        <section className="admin-tools-section">
            <div className="admin-container">
                <div className="admin-header">
                    <span className="section-eyebrow">Internal Administration</span>
                    <h2>GT Knowledge Base Management</h2>
                </div>

                <div className="admin-card">
                    {step === 'login' && (
                        <div className="admin-login-flow">
                            <div className="icon-badge warning">
                                <Lock size={32} />
                            </div>
                            <h3>Administrative Access Required</h3>
                            <p>Please authenticate to access GT Metrics and Knowledge Base controls.</p>

                            <form onSubmit={handleLogin} className="admin-form">
                                <div className="input-group">
                                    <label>Employee ID / Admin Key</label>
                                    <input
                                        type="password"
                                        placeholder="Enter administrator password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className={isError ? 'error' : ''}
                                    />
                                    {isError && <span className="error-text"><AlertCircle size={14} /> Invalid credentials</span>}
                                </div>
                                <button type="submit" className="admin-btn">
                                    Authenticate <ArrowRight size={18} />
                                </button>
                            </form>
                        </div>
                    )}

                    {step === 'upload' && (
                        <div className="admin-upload-flow">
                            <div className="icon-badge info">
                                <Database size={32} />
                            </div>
                            <h3>Update Knowledge Base</h3>
                            <p>Upload the latest GT Metrics Excel sheet to refresh the LLM auditing rules.</p>

                            <div
                                className="admin-dropzone"
                                onClick={() => document.getElementById('gt-upload').click()}
                            >
                                <Upload size={48} color="#012169" />
                                <p>Select GPT Metrics Source (.xlsx)</p>
                                <input
                                    id="gt-upload"
                                    type="file"
                                    hidden
                                    accept=".xlsx,.xls"
                                    onChange={handleFileUpload}
                                />
                            </div>
                            <div className="security-notice">
                                <ShieldAlert size={16} />
                                <span>Updates will affect all ongoing and future CRQ audits.</span>
                            </div>
                        </div>
                    )}

                    {step === 'preview' && (
                        <div className="admin-preview-flow">
                            <div className="preview-top">
                                <div className="file-info">
                                    <FileCheck size={24} color="#1e7e34" />
                                    <span>{file?.name}</span>
                                </div>
                                <span className="preview-badge">Validation Preview</span>
                            </div>

                            <div className="metrics-preview-table">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Metric ID</th>
                                            <th>Rule Definition</th>
                                            <th>Threshold</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {mockMetrics.map((m, i) => (
                                            <tr key={i}>
                                                <td><strong>{m.metric}</strong></td>
                                                <td>{m.rule}</td>
                                                <td>{m.threshold}</td>
                                                <td><span className={`status-dot ${m.status.toLowerCase()}`}></span>{m.status}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="admin-actions">
                                <button className="cancel-btn" onClick={() => setStep('upload')}>Cancel</button>
                                <button className="confirm-btn" onClick={handleUpdateKB}>Confirm & Update Knowledge Base</button>
                            </div>
                        </div>
                    )}

                    {step === 'updating' && (
                        <div className="admin-loading-flow">
                            <Loader2 size={64} className="spinner" />
                            <h3>Synchronizing Knowledge Base</h3>
                            <p>Encoding GT Metrics and updating vector index for LLM Similarity Search...</p>
                        </div>
                    )}

                    {step === 'success' && (
                        <div className="admin-success-flow">
                            <div className="icon-badge success">
                                <CheckCircle2 size={48} />
                            </div>
                            <h3>Knowledge Base Updated</h3>
                            <p>The Global Technology metrics have been successfully integrated. All CRQ audits will now use the revised rule set.</p>
                            <button className="admin-btn secondary" onClick={() => setStep('upload')}>
                                Update Another Source
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default AdminTools;
