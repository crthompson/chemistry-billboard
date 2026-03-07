import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <p>Department of Chemistry &amp; Biochemistry • Weber State University</p>
        <p>Office hours: Mon–Fri, 7:30 a.m. – 4:30 p.m. • TY25</p>
      </div>
    </footer>
  );
};

export default Footer;
