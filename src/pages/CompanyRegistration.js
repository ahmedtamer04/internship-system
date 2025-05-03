import React, { useState } from 'react';

function CompanyRegistration() {
  const [form, setForm] = useState({
    name: '',
    industry: '',
    size: '',
    email: '',
    logo: null,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    alert(`✅ Company "${form.name}" registered successfully!`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>🏢 Company Registration</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Company Name"
          value={form.name}
          onChange={handleChange}
          required
        /><br />

        <input
          type="text"
          name="industry"
          placeholder="Industry"
          value={form.industry}
          onChange={handleChange}
          required
        /><br />

        <select name="size" value={form.size} onChange={handleChange} required>
          <option value="">Select Company Size</option>
          <option value="Small (≤ 50)">Small (≤ 50)</option>
          <option value="Medium (51 - 100)">Medium (51 - 100)</option>
          <option value="Large (101 - 500)">Large (101 - 500)</option>
          <option value="Corporate (> 500)">Corporate (> 500)</option>
        </select><br />

        <input
          type="email"
          name="email"
          placeholder="Official Company Email"
          value={form.email}
          onChange={handleChange}
          required
        /><br />

        <input
          type="file"
          name="logo"
          accept="image/*"
          onChange={handleChange}
          required
        /><br />

        <button type="submit">Register</button>
      </form>

      {submitted && (
        <div style={{ marginTop: '20px', color: 'green' }}>
          ✅ Company registered: <strong>{form.name}</strong>
        </div>
      )}
    </div>
  );
}

export default CompanyRegistration;
