import React from 'react';
import { ShieldCheck, FileText } from 'lucide-react';

const Infrastructure = () => {
    return (
        <section className="info-section no-image">
            <div className="info-content wide">
                <h2>Secure Audit Infrastructure</h2>
                <p>
                    All file uploads are processed locally within the high-security VPC.
                    No data is stored in plain text. Every audit run generates an
                    encrypted payload signature for traceability.
                </p>
                <div className="security-badges" style={{ display: 'flex', gap: '40px', marginTop: '30px' }}>
                    <div style={{ textAlign: 'center' }}>
                        <ShieldCheck size={48} color="#012169" />
                        <p style={{ fontSize: '14px', marginTop: '10px', fontWeight: 'bold' }}>AES-256 Encryption</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <FileText size={48} color="#012169" />
                        <p style={{ fontSize: '14px', marginTop: '10px', fontWeight: 'bold' }}>SOC2 Compliant</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Infrastructure;
