import React from 'react';

export default function QueueDisplay({ queue, currentServing }) {
  return (
    <div>
      <h2>Currently Serving: {currentServing ? currentServing.name : 'None'}</h2>
      <h3>Waiting List:</h3>
      <ul>
        {queue.map(c => (
          <li key={c.id}>{c.name}</li>
        ))}
      </ul>
    </div>
  );
}