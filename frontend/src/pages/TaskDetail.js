import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { tasksAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import TaskModal from '../components/TaskModal';
import { StatusBadge, PriorityBadge } from '../components/Badges';

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const { data } = await tasksAPI.getOne(id);
        setTask(data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Task not found');
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [id]);

  const handleUpdate = async (payload) => {
    setSubmitting(true);
    try {
      const { data } = await tasksAPI.update(id, payload);
      setTask(data.data);
      setModalOpen(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    setDeleting(true);
    try {
      await tasksAPI.delete(id);
      navigate('/tasks');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete task');
      setDeleting(false);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'No due date';
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const isOverdue = () => {
    if (!task?.dueDate || task.status === 'Done') return false;
    return new Date(task.dueDate) < new Date();
  };

  if (loading) return <LoadingSpinner />;

  if (error && !task) {
    return (
      <div className="empty-state">
        <h3>{error}</h3>
        <Link to="/tasks" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Back to Tasks
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/tasks" style={{ fontSize: '0.875rem', marginBottom: '1rem', display: 'inline-block' }}>
        ← Back to Tasks
      </Link>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="task-detail-card">
        <div className="task-detail-header">
          <div>
            <h1>{task.title}</h1>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
              <StatusBadge status={task.status} />
              <PriorityBadge priority={task.priority} />
              {isOverdue() && <span className="badge badge-overdue">Overdue</span>}
            </div>
          </div>
          <div className="task-detail-actions">
            <button className="btn btn-secondary btn-sm" onClick={() => setModalOpen(true)}>
              Edit
            </button>
            <button
              className="btn btn-danger btn-sm"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>

        <div className="task-detail-section">
          <h3>Description</h3>
          <p>{task.description || 'No description provided.'}</p>
        </div>

        <div className="detail-grid">
          <div className="task-detail-section">
            <h3>Due Date</h3>
            <p>{formatDate(task.dueDate)}</p>
          </div>
          <div className="task-detail-section">
            <h3>Created</h3>
            <p>
              {new Date(task.createdAt).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
          </div>
          <div className="task-detail-section">
            <h3>Last Updated</h3>
            <p>
              {new Date(task.updatedAt).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
          </div>
        </div>
      </div>

      <TaskModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleUpdate}
        task={task}
        loading={submitting}
      />
    </div>
  );
};

export default TaskDetail;
