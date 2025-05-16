
       
       
       
       import React, { useState } from 'react';

        function SCADWorkshopDashboard() {
  const [workshops, setWorkshops] = useState([]);
  const [form, setForm] = useState({
    name: '',
    date: '',
    time: '',
    description: '',
    speaker: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddWorkshop = () => {
    setWorkshops([...workshops, form]);
    setForm({ name: '', date: '', time: '', description: '', speaker: '' });
    alert('✅ Workshop created and students notified!');
  };

  const handleDelete = (index) => {
    const updated = [...workshops];
    updated.splice(index, 1);
    setWorkshops(updated);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>SCAD Workshop Manager</h2>

      <h3>Create a New Online Workshop</h3>
      <input name="name" placeholder="Workshop Title" value={form.name} onChange={handleChange} /><br />
      <input name="date" type="date" value={form.date} onChange={handleChange} /><br />
      <input name="time" type="time" value={form.time} onChange={handleChange} /><br />
      <input name="speaker" placeholder="Speaker Name" value={form.speaker} onChange={handleChange} /><br />
      <textarea name="description" placeholder="Short description" value={form.description} onChange={handleChange} /><br />
      <button onClick={handleAddWorkshop}>Create Workshop</button>

      <hr />
      <h3>Upcoming Workshops</h3>
      {workshops.length === 0 ? <p>No workshops added yet.</p> : (
        <ul>
          {workshops.map((w, i) => (
            <li key={i} style={{ marginBottom: '10px' }}>
              <strong>{w.name}</strong><br />
              📅 {w.date} 🕒 {w.time}<br />
              👤 Speaker: {w.speaker}<br />
              📄 {w.description}<br />
              <button onClick={() => handleDelete(i)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SCADWorkshopDashboard;
