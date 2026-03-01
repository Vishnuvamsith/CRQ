import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-grid">
                <div className="footer-col">
                    <h4>Application Links</h4>
                    <ul>
                        <li>Executive Dashboard</li>
                        <li>Global Audit Logs</li>
                        <li>API Access Tokens</li>
                        <li>System Reliability</li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4>Support</h4>
                    <ul>
                        <li>IT Helpdesk</li>
                        <li>Security Operations</li>
                        <li>Knowledge Base</li>
                        <li>Report a Bug</li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4>Legal & Compliance</h4>
                    <ul>
                        <li>Internal Privacy Policy</li>
                        <li>Usage Governance</li>
                        <li>Data Retention Rules</li>
                        <li>Audit Charter</li>
                    </ul>
                </div>
            </div>

            <div className="footer-social">
                <div className="social-links">
                    <Facebook size={24} />
                    <Twitter size={24} />
                    <Linkedin size={24} />
                    <Instagram size={24} />
                    <Youtube size={24} />
                </div>
                <div className="copyright">
                    INTERNAL USE ONLY - PROPRIETARY ARCHITECTURE. © 2024 Bank of America Corporation.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
