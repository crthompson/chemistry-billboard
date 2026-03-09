import React, { useEffect, useMemo, useState } from 'react';
import {
  adminLogin,
  fetchMe,
  fetchBillboards,
  createBillboard,
  deleteBillboard,
  fetchQuizzes,
  createQuiz,
  deleteQuiz,
} from '../api/admin';
import './AdminPage.css';

type QItem = { question: string; options: string[]; correctAnswer: string };

const monthOptions = [
  'January','February','March','April','May','June','July','August','September','October','November','December',
];

const toDataUrl = (file: File) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(String(reader.result || ''));
  reader.onerror = reject;
  reader.readAsDataURL(file);
});

const AdminPage: React.FC = () => {
  const now = useMemo(() => new Date(), []);
  const [tab, setTab] = useState<'billboard'|'quiz'>('billboard');
  const [token, setToken] = useState<string | null>(localStorage.getItem('adminToken'));
  const [isAdmin, setIsAdmin] = useState(false);
  const [message, setMessage] = useState('');

  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin');

  const [billboards, setBillboards] = useState<any[]>([]);
  const [title, setTitle] = useState('Chemistry Billboard');
  const [content, setContent] = useState('Monthly chemistry spotlight');
  const [month, setMonth] = useState(monthOptions[now.getMonth()]);
  const [year, setYear] = useState(now.getFullYear());
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [quizTitle, setQuizTitle] = useState('Monthly Chemistry Quiz');
  const [quizMonth, setQuizMonth] = useState(monthOptions[now.getMonth()]);
  const [quizYear, setQuizYear] = useState(now.getFullYear());
  const [questions, setQuestions] = useState<QItem[]>([
    { question: '', options: ['', '', '', ''], correctAnswer: '' },
  ]);

  const loadData = async () => {
    const [b, q] = await Promise.all([fetchBillboards(), fetchQuizzes()]);
    setBillboards(Array.isArray(b) ? b : []);
    setQuizzes(Array.isArray(q) ? q : []);
  };

  useEffect(() => {
    const validate = async () => {
      if (!token) return;
      try {
        const me = await fetchMe();
        setIsAdmin(Boolean(me?.isAdmin));
        if (me?.isAdmin) await loadData();
      } catch {
        localStorage.removeItem('adminToken');
        setToken(null);
      }
    };
    validate();
  }, [token]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    try {
      const result = await adminLogin(username, password);
      localStorage.setItem('adminToken', result.token);
      setToken(result.token);
      setIsAdmin(Boolean(result.user?.isAdmin));
      setMessage('Logged in as admin.');
    } catch {
      setMessage('Login failed.');
    }
  };

  const handleCreateBillboard = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    try {
      const imageUrl = imageFile ? await toDataUrl(imageFile) : '';
      await createBillboard({ title, content, month, year, imageUrl });
      await loadData();
      setMessage('Billboard saved.');
    } catch {
      setMessage('Failed to save billboard.');
    }
  };

  const handleDeleteBillboard = async (id: string) => {
    await deleteBillboard(id);
    await loadData();
  };

  const addQuestion = () => {
    setQuestions((prev) => [...prev, { question: '', options: ['', '', '', ''], correctAnswer: '' }]);
  };

  const updateQuestion = (idx: number, value: Partial<QItem>) => {
    setQuestions((prev) => prev.map((q, i) => (i === idx ? { ...q, ...value } : q)));
  };

  const updateOption = (qIdx: number, oIdx: number, value: string) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === qIdx ? { ...q, options: q.options.map((o, j) => (j === oIdx ? value : o)) } : q
      )
    );
  };

  const handleCreateQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    try {
      const cleanQuestions = questions.filter((q) => q.question.trim()).map((q) => ({
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
      }));
      await createQuiz({ title: quizTitle, month: quizMonth, year: quizYear, questions: cleanQuestions });
      await loadData();
      setMessage('Quiz saved.');
    } catch {
      setMessage('Failed to save quiz.');
    }
  };

  const handleDeleteQuiz = async (id: string) => {
    await deleteQuiz(id);
    await loadData();
  };

  if (!token || !isAdmin) {
    return (
      <main className="page-shell container">
        <section className="panel admin-auth">
          <h2>Admin Login</h2>
          <p>Use default credentials for setup: admin / admin</p>
          <form onSubmit={handleLogin} className="admin-form">
            <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="username" />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" />
            <button className="button" type="submit">Log In</button>
          </form>
          {message && <p>{message}</p>}
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell container">
      <section className="panel">
        <h2>Admin Dashboard</h2>
        <div className="admin-tabs">
          <button className={`button ${tab === 'billboard' ? '' : 'button-secondary'}`} onClick={() => setTab('billboard')}>Monthly Billboard</button>
          <button className={`button ${tab === 'quiz' ? '' : 'button-secondary'}`} onClick={() => setTab('quiz')}>Monthly Quiz</button>
        </div>

        {tab === 'billboard' && (
          <div className="admin-grid">
            <form onSubmit={handleCreateBillboard} className="admin-form">
              <h3>Upload / Assign Billboard</h3>
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
              <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Description" required />
              <div className="inline-fields">
                <select value={month} onChange={(e) => setMonth(e.target.value)}>{monthOptions.map((m) => <option key={m}>{m}</option>)}</select>
                <input type="number" value={year} onChange={(e) => setYear(Number(e.target.value))} />
              </div>
              <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} required />
              <button className="button" type="submit">Save Billboard</button>
            </form>

            <div>
              <h3>Saved Billboards</h3>
              <ul className="admin-list">
                {billboards.map((b: any) => (
                  <li key={b._id || b.id}>
                    <span>{b.month} {b.year} — {b.title}</span>
                    <button className="button button-secondary" onClick={() => handleDeleteBillboard(b._id || b.id)}>Delete</button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {tab === 'quiz' && (
          <div className="admin-grid">
            <form onSubmit={handleCreateQuiz} className="admin-form">
              <h3>Create Monthly Quiz</h3>
              <input value={quizTitle} onChange={(e) => setQuizTitle(e.target.value)} placeholder="Quiz title" required />
              <div className="inline-fields">
                <select value={quizMonth} onChange={(e) => setQuizMonth(e.target.value)}>{monthOptions.map((m) => <option key={m}>{m}</option>)}</select>
                <input type="number" value={quizYear} onChange={(e) => setQuizYear(Number(e.target.value))} />
              </div>
              {questions.map((q, i) => (
                <div key={i} className="question-block">
                  <input value={q.question} onChange={(e) => updateQuestion(i, { question: e.target.value })} placeholder={`Question ${i + 1}`} required />
                  {q.options.map((opt, j) => (
                    <input key={j} value={opt} onChange={(e) => updateOption(i, j, e.target.value)} placeholder={`Option ${j + 1}`} required />
                  ))}
                  <input value={q.correctAnswer} onChange={(e) => updateQuestion(i, { correctAnswer: e.target.value })} placeholder="Correct answer (exact option text)" required />
                </div>
              ))}
              <button className="button button-secondary" type="button" onClick={addQuestion}>Add Question</button>
              <button className="button" type="submit">Save Quiz</button>
            </form>

            <div>
              <h3>Saved Quizzes</h3>
              <ul className="admin-list">
                {quizzes.map((q: any) => (
                  <li key={q._id || q.id}>
                    <span>{q.month} {q.year} — {q.title}</span>
                    <button className="button button-secondary" onClick={() => handleDeleteQuiz(q._id || q.id)}>Delete</button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {message && <p>{message}</p>}
      </section>
    </main>
  );
};

export default AdminPage;
