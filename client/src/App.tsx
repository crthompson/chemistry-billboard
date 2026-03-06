import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Navbar from './components/Layout/Navbar';
import HomePage from './pages/HomePage';
import ArchivePage from './pages/ArchivePage';
import QuizPage from './pages/QuizPage';
import DrawingPage from './pages/DrawingPage';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';

const App: React.FC = () => {
    return (
        <Router>
            <Header />
            <Navbar />
            <Switch>
                <Route path="/" exact component={HomePage} />
                <Route path="/archive" component={ArchivePage} />
                <Route path="/quiz" component={QuizPage} />
                <Route path="/drawing" component={DrawingPage} />
                <Route path="/login" component={LoginPage} />
                <Route path="/admin" component={AdminPage} />
            </Switch>
            <Footer />
        </Router>
    );
};

export default App;