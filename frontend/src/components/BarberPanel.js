import React from 'react';

export default function BarberPanel({ onNext }) {
  const handleNext = async () => {
    await fetch('http://localhost:4000/next', { method: 'POST' });
    onNext();
  };
  return (
    <div>
      <button onClick={handleNext}>Serve Next Customer</button>
    </div>
  );
}