import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import api from '../services/endpoints';
import useStudentStore from '../Store/studentstore';

const SUPPORT_EMAIL = 'rootsclasses1313@gmail.com';

const DELETED = [
  'Your name, email, phone number, date of birth, gender, address, class and profile photo',
  'Your login and password',
  'Your test attempts, answers and results',
  'Your course progress, free enrolments and class attendance',
  'Your scholarship application',
];

const Section = ({ title, children }) => (
  <section className="bg-white border border-slate-200 rounded-md p-5 sm:p-6 space-y-3 text-sm text-slate-600 leading-relaxed">
    <h2 className="text-base font-semibold text-slate-900">{title}</h2>
    {children}
  </section>
);

const DeleteAccount = () => {
  const { student, token, logout } = useStudentStore();
  const [confirmText, setConfirmText] = useState('');
  const [status, setStatus] = useState('idle'); // idle | deleting | done
  const [error, setError] = useState('');

  const handleDelete = async (e) => {
    e.preventDefault();
    setStatus('deleting');
    setError('');
    try {
      await axios.delete(api.student.deleteAccount);
      localStorage.removeItem('user');
      logout();
      setStatus('done');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete the account. Please try again.');
      setStatus('idle');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 sm:py-12 px-4 font-sans">
      <div className="max-w-3xl mx-auto space-y-5">
        <header className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">Delete your Roots Classes account</h1>
          <p className="text-sm text-slate-600">
            This page is for students who use the Roots Classes app or website and want their account and data deleted.
          </p>
        </header>

        {status === 'done' ? (
          <Section title="Your account has been deleted">
            <p role="status">Your account and the data listed on this page have been removed. You have been signed out.</p>
          </Section>
        ) : student && token ? (
          <Section title="Delete this account now">
            <p>
              You are signed in as <strong className="text-slate-900">{student.email}</strong>. Deleting is permanent. You
              will also lose access to any course or test you have bought.
            </p>
            <form onSubmit={handleDelete} className="space-y-3">
              <label htmlFor="confirm-delete" className="block">
                Type <strong>DELETE</strong> to confirm
              </label>
              <input
                id="confirm-delete"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                autoComplete="off"
                className="w-full sm:w-64 border border-slate-300 rounded-md px-3 py-2 text-slate-900"
              />
              {error && <p role="alert" className="text-red-700">{error}</p>}
              <button
                type="submit"
                disabled={confirmText.trim() !== 'DELETE' || status === 'deleting'}
                className="flex items-center gap-2 px-4 py-2 rounded-md bg-red-600 hover:bg-red-700 text-white font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Trash2 size={16} />
                {status === 'deleting' ? 'Deleting...' : 'Delete my account'}
              </button>
            </form>
          </Section>
        ) : (
          <Section title="How to delete your account">
            <ol className="list-decimal pl-5 space-y-1">
              <li>
                <Link to="/login" className="text-blue-700 underline">Sign in</Link> with your Roots Classes account.
              </li>
              <li>Come back to this page.</li>
              <li>Type DELETE and press &quot;Delete my account&quot;. Your account is deleted straight away.</li>
            </ol>
          </Section>
        )}

        <Section title="Cannot sign in?">
          <p>
            Email{' '}
            <a href={`mailto:${SUPPORT_EMAIL}?subject=Delete%20my%20account`} className="text-blue-700 underline">
              {SUPPORT_EMAIL}
            </a>{' '}
            from the email address of your account, with the subject &quot;Delete my account&quot;. We will confirm that the
            account is yours and then delete it.
          </p>
        </Section>

        <Section title="What is deleted">
          <ul className="list-disc pl-5 space-y-1">
            {DELETED.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Section>

        <Section title="What is kept">
          <p>
            If you paid for a course or test, we keep the payment record (order number, payment number, amount and date) for
            as long as tax and accounting law requires. It does not contain your name, email or phone number.
          </p>
          <p>
            Admission and enquiry forms for our Ludhiana centre are separate from your account. To have those removed too,
            email us at the address above.
          </p>
        </Section>
      </div>
    </div>
  );
};

export default DeleteAccount;
