import React from 'react';

const StatusBadge = ({ status }) => {
  const className = `badge badge-${status.toLowerCase().replace(' ', '-')}`;
  return <span className={className}>{status}</span>;
};

const PriorityBadge = ({ priority }) => {
  const className = `badge badge-${priority.toLowerCase()}`;
  return <span className={className}>{priority}</span>;
};

export { StatusBadge, PriorityBadge };
