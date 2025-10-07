import React, { useState } from 'react';

export default function CheckInForm({ onCheckIn }) {
  const [name, setName] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('http://localhost:4000/checkin', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ name }),
    });
    setName('');
    onCheckIn();
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Your Name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />
      <button type="submit">Check In</button>
    </form>
  );
}