import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight } from 'lucide-react';
import Avatar from '../common/Avatar';
import ProgressBar from '../common/ProgressBar';
import { useAuth } from '../../context/AuthContext';

const ProfileCard = ({ progressPercentage = 0 }) => {
  const { user } = useAuth();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="card relative overflow-hidden p-5"
    >
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-gradient opacity-10 blur-2xl" />
      <div className="flex items-center gap-3">
        <Avatar name={user?.name} src={user?.avatar} size="lg" />
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold font-display">{user?.name}</h3>
          <p className="flex items-center gap-1 truncate text-xs text-muted dark:text-muted-dark">
            <Mail size={12} /> {user?.email}
          </p>
        </div>
      </div>

      {user?.bio && <p className="mt-3 text-sm text-muted dark:text-muted-dark line-clamp-2">{user.bio}</p>}

      <div className="mt-4">
        <div className="mb-1 flex items-center justify-between text-xs font-medium text-muted dark:text-muted-dark">
          <span>Overall Progress</span>
          <span>{progressPercentage}%</span>
        </div>
        <ProgressBar value={progressPercentage} />
      </div>

      <Link
        to="/profile"
        className="mt-4 flex items-center justify-center gap-1.5 rounded-xl border border-border dark:border-border-dark px-3 py-2 text-sm font-medium transition-all duration-200 hover:border-brand-300 hover:-translate-y-0.5 active:scale-95"
      >
        View Profile <ArrowRight size={14} />
      </Link>
    </motion.div>
  );
};

export default ProfileCard;
