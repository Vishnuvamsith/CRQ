import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import AuditProcess from './components/AuditProcess';
import InternalAudits from './components/InternalAudits';
import Infrastructure from './components/Infrastructure';
import Footer from './components/Footer';
import AdminTools from './components/AdminTools';

function App() {
    const [activePage, setActivePage] = useState('dashboard');

    // Listen for navigate events from child components (e.g. AuditProcess CTA)
    useEffect(() => {
        const handler = (e) => setActivePage(e.detail);
        window.addEventListener('navigate', handler);
        return () => window.removeEventListener('navigate', handler);
    }, []);

    return (
        <div className="app-container">
            <Header activePage={activePage} onNavigate={setActivePage} />
            <main>
                {activePage === 'dashboard' && (
                    <>
                        <Hero />
                        <AuditProcess />
                        <Infrastructure />
                    </>
                )}
                {activePage === 'internal-audits' && (
                    <div id="internal-audits-page">
                        <InternalAudits />
                    </div>
                )}
                {activePage === 'financial-reports' && (
                    <div className="placeholder-page">
                        <h2>Financial Reports</h2>
                        <p>This section is under construction.</p>
                    </div>
                )}
                {activePage === 'compliance-registry' && (
                    <div className="placeholder-page">
                        <h2>Compliance Registry</h2>
                        <p>This section is under construction.</p>
                    </div>
                )}
                {activePage === 'admin-tools' && (
                    <AdminTools />
                )}
            </main>
            <Footer />
        </div>
    );
}

export default App;
