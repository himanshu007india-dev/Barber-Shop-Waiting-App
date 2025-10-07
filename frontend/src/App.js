import React, { useEffect, useState } from 'react';
import QueueDisplay from './components/QueueDisplay';
import CheckInForm from './components/CheckInForm';
import BarberPanel from './components/BarberPanel';

function App() {
  const [queue, setQueue] = useState([]);
  const [currentServing, setCurrentServing] = useState(null);

  const fetchQueue = async () => {
    const res = await fetch('http://localhost:4000/queue');
    const data = await res.json();
    setQueue(data.queue);
    setCurrentServing(data.currentServing);
  };

  useEffect(() => {
    const interval = setInterval(fetchQueue, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h1>Barber Shop Waiting App</h1>
      <CheckInForm onCheckIn={fetchQueue} />
      <QueueDisplay queue={queue} currentServing={currentServing} />
      <BarberPanel onNext={fetchQueue} />
    </div>
  );
}

export default App;