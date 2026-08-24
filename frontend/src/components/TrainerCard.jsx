import React from 'react';

const TrainerCard = ({ name, specialization, available }) => {
  // Object map keeping conditional logic clean as per exam specification
  const statusMap = {
    true: 'Available',
    false: 'Fully Booked'
  };

  const statusClassMap = {
    true: 'available',
    false: 'fully-booked'
  };

  const isAvailable = Boolean(available);

  return (
    <div className="trainer-card">
      <div>
        <h3 className="trainer-name">{name}</h3>
        <p className="trainer-spec">Specialization: {specialization}</p>
      </div>
      <div>
        <span className={`status-badge ${statusClassMap[isAvailable]}`}>
          {statusMap[isAvailable]}
        </span>
      </div>
    </div>
  );
};

export default TrainerCard;
