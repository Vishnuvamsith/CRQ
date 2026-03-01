import React from 'react';
import AuditPortal from './AuditPortal';

const InternalAudits = () => {
    return (
        <>
            <section className="internal-audits-section" id="internal-audits">
                <div className="internal-audits-inner">
                    <div className="internal-audits-header">
                        <span className="section-eyebrow">CRQ Audit Tool</span>
                        <h2>Change Request Auditing Portal</h2>
                        <p>
                            Upload and analyze your Change Requests (CRQs) securely through our
                            AI-driven audit infrastructure. All processing — from Knowledge Base retrieval
                            to LLM synthesis — occurs inside the Bank's high-security perimeter.
                        </p>
                    </div>
                    <div className="internal-audits-portal">
                        <AuditPortal />
                    </div>
                </div>
            </section>
        </>
    );
};

export default InternalAudits;
