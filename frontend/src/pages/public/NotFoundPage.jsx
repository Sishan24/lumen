import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowLeft } from 'lucide-react';
import Button from '../../components/common/Button';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-[#FCFBF7] bg-dreamy-mesh flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-3xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 shadow-sm">
        <Sparkles className="w-8 h-8 text-amber-500" />
      </div>
      <h1 className="text-5xl font-serif font-bold text-slate-800 tracking-tight">404</h1>
      <h2 className="text-xl font-serif font-semibold text-slate-700 mt-2">Page Not Found</h2>
      <p className="text-xs text-slate-500 max-w-sm mt-2 mb-8 leading-relaxed">
        The academic record or page you requested does not exist or may have been relocated.
      </p>
      <Link to="/">
        <Button variant="primary">
          <ArrowLeft className="w-4 h-4 mr-2" /> Return to Platform
        </Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
