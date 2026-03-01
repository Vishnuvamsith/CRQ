import React, { useState } from 'react';
import {
    Database, FileJson, Cpu, Layers, FileBarChart2,
    CheckCircle2
} from 'lucide-react';

const stages = [
    {
        id: 1,
        icon: Database,
        phase: 'Phase 1',
        title: 'Knowledge Base Setup',
        color: '#012169',
        accent: '#e8edf7',
        description:
            'Establishing a constant, robust knowledge base by fetching all relevant auditing rules and GT metrics. This core repository remains constant for every audit of the CRQs.',
        steps: [
            'Fetching all internal and external auditing rules',
            'Consolidating Global Technology (GT) metrics',
            'Establishing standard knowledge base constancy',
            'Setting up persistent vector store for quick retrieval',
        ],
        badge: 'KB Setup',
    },
    {
        id: 2,
        icon: FileJson,
        phase: 'Phase 2',
        title: 'CRQ Data Ingestion',
        color: '#1a4fa0',
        accent: '#edf2fb',
        description:
            'Whenever a user submits a Change Request (CRQ), the system automatically parses and cleans data from both Excel spreadsheets and Jira summaries.',
        steps: [
            'Automated extraction from CRQ Excel attachments',
            'Parsing data from Jira summary and description fields',
            'Data normalization across different input sources',
            'Automated metadata tagging for context awareness',
        ],
        badge: 'Data Parsing',
    },
    {
        id: 3,
        icon: Cpu,
        phase: 'Phase 3',
        title: 'LLM-Driven Validation',
        color: '#c41219',
        accent: '#fdf0f0',
        description:
            'Leveraging curated prompt templates to automate the validation and auditing part through our LLM engine, extracting data from the Knowledge Base and CRQ evidence.',
        steps: [
            'Triggering curated LLM prompt templates',
            'Context injection from the established Knowledge Base',
            'Automated cross-validation of CRQ evidence',
            'Rule-based compliance checking via AI reasoning',
        ],
        badge: 'AI Auditing',
    },
    {
        id: 4,
        icon: Layers,
        phase: 'Phase 4',
        title: 'Similarity Search Analysis',
        color: '#1e7e34',
        accent: '#f0faf2',
        description:
            'Performing the auditioning process through advanced similarity search executed by the LLM Copilot to identify patterns and historical compliance trends.',
        steps: [
            'Executing high-speed similarity search across records',
            'Pattern recognition for historical audit trends',
            'LLM Copilot intervention for nuanced analysis',
            'Identification of outliers and compliance deviations',
        ],
        badge: 'Similarity Search',
    },
    {
        id: 5,
        icon: FileBarChart2,
        phase: 'Phase 5',
        title: 'Curated Report Synthesis',
        color: '#5a2d82',
        accent: '#f5f0fb',
        description:
            'The LLM synthesizes all findings into a curated audit report based specifically on the CRQ data, ready for stakeholder review and executive sign-off.',
        steps: [
            'Automated drafting of executive audit summary',
            'Consolidation of LLM-detected findings and flags',
            'Formatting of evidence-backed audit reporting',
            'Final report generation and distribution',
        ],
        badge: 'Final Reporting',
    },
];

const AuditProcess = () => {
    const [activeStage, setActiveStage] = useState(null);

    return (
        <section className="audit-process-section" id="audit-process">
            <div className="audit-process-inner">
                <div className="audit-process-header">
                    <span className="section-eyebrow">How We Audit</span>
                    <h2>Stage-by-Stage Audit Methodology</h2>
                    <p>
                        Every Change Request (CRQ) audit at Bank of America follows a standardized,
                        five-stage AI-driven lifecycle — from Knowledge Base setup to synthesized reporting —
                        ensuring complete traceability via LLM integration and executive accountability.
                    </p>
                </div>

                <div className="audit-timeline">
                    {stages.map((stage, idx) => {
                        const Icon = stage.icon;
                        const isActive = activeStage === stage.id;
                        return (
                            <div
                                key={stage.id}
                                className={`audit-stage-card ${isActive ? 'expanded' : ''}`}
                                onClick={() => setActiveStage(isActive ? null : stage.id)}
                                style={{ '--stage-color': stage.color, '--stage-accent': stage.accent }}
                            >
                                <div className="stage-left">
                                    <div className="stage-number-badge">
                                        <span>{String(stage.id).padStart(2, '0')}</span>
                                    </div>
                                    <div className="stage-connector" />
                                </div>

                                <div className="stage-content">
                                    <div className="stage-top-row">
                                        <div className="stage-icon-wrap">
                                            <Icon size={22} color={stage.color} />
                                        </div>
                                        <div className="stage-meta">
                                            <span className="stage-phase">{stage.phase}</span>
                                            <h3 className="stage-title">{stage.title}</h3>
                                        </div>
                                        <span
                                            className="stage-badge"
                                            style={{ background: stage.accent, color: stage.color }}
                                        >
                                            {stage.badge}
                                        </span>
                                        <div className={`stage-chevron ${isActive ? 'open' : ''}`}>
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <path d="M4 6L8 10L12 6" stroke={stage.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    </div>

                                    <div className={`stage-body ${isActive ? 'visible' : ''}`}>
                                        <p className="stage-description">{stage.description}</p>
                                        <ul className="stage-steps">
                                            {stage.steps.map((step, i) => (
                                                <li key={i}>
                                                    <CheckCircle2 size={15} color={stage.color} />
                                                    <span>{step}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="audit-cta-strip">
                    <div className="cta-strip-text">
                        <h3>Ready to run an audit?</h3>
                        <p>Navigate to the Internal Audits section to submit your CRQ and initiate the parsing process.</p>
                    </div>
                    <button className="cta-strip-btn" onClick={() => {
                        document.getElementById('internal-audits-page')?.scrollIntoView({ behavior: 'smooth' });
                        // Dispatch custom event for page nav
                        window.dispatchEvent(new CustomEvent('navigate', { detail: 'internal-audits' }));
                    }}>
                        Go to Audit Portal →
                    </button>
                </div>
            </div>
        </section>
    );
};

export default AuditProcess;
