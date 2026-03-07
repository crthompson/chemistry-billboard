import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="site-header">
      <div className="site-header__inner container">
        <p className="site-kicker">Weber State University</p>
        <h1 className="site-title">Department of Chemistry &amp; Biochemistry</h1>
        <p className="site-subtitle">Chemistry Billboard • Learning • Quizzes • Student Engagement</p>
      </div>
    </header>
  );
};

export default Header;
