import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { tasksAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import TaskModal from '../components/TaskModal';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fetchStats = async () => {
    try {
      const { data } = await tasksAPI.getStats();
      setStats(data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load stats');
    }
  };

  useEffect(() => {
    const load = async () => {
      await fetchStats();
      setLoading(false);
    };
    load();
  }, []);

  const handleCreate = async (payload) => {
    setSubmitting(true);
    try {
      await tasksAPI.create(payload);
      setModalOpen(false);
      await fetchStats();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard</h1>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {stats && (
        <div className="stats-grid">
          <div className="stat-card total">
            <div className="stat-label">Total Tasks</div>
            <div className="stat-value">{stats.total}</div>
          </div>
          <div className="stat-card done">
            <div className="stat-label">Completed</div>
            <div className="stat-value">{stats.done}</div>
          </div>
          <div className="stat-card pending">
            <div className="stat-label">Pending</div>
            <div className="stat-value">{stats.pending}</div>
          </div>
          <div className="stat-card overdue">
            <div className="stat-label">Overdue</div>
            <div className="stat-value">{stats.overdue}</div>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Link to="/tasks" className="btn btn-primary">
          View All Tasks
        </Link>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setModalOpen(true)}
        >
          Create New Task
        </button>
      </div>

      <TaskModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreate}
        loading={submitting}
      />
    </div>
  );
};

export default Dashboard;
