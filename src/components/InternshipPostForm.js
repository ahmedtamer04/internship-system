import React, { useState } from 'react';
import { FaBuilding, FaCalendarAlt, FaBriefcase, FaMoneyBillWave, FaGraduationCap, FaCode } from 'react-icons/fa';

function InternshipPostForm({ onSubmit, initialData = null }) {
  const [formData, setFormData] = useState(initialData || {
    title: '',
    company: '',
    description: '',
    requirements: '',
    duration: '',
    startDate: '',
    endDate: '',
    location: '',
    type: 'On-site',
    isPaid: true,
    salary: '',
    skills: [],
    education: '',
    department: '',
    supervisor: '',
    maxApplicants: '',
    applicationDeadline: '',
    status: 'Draft'
  });

  const [newSkill, setNewSkill] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="internship-form">
      <div className="form-section">
        <h3>Basic Information</h3>
        <div className="form-group">
          <label><FaBriefcase /> Position Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Software Development Intern"
            required
          />
        </div>

        <div className="form-group">
          <label><FaBuilding /> Department</label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="e.g., Software Engineering"
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Detailed description of the internship position"
            required
          />
        </div>
      </div>

      <div className="form-section">
        <h3>Duration & Location</h3>
        <div className="form-row">
          <div className="form-group">
            <label><FaCalendarAlt /> Duration</label>
            <input
              type="text"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="e.g., 3 months"
              required
            />
          </div>

          <div className="form-group">
            <label>Start Date</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>End Date</label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Cairo, Egypt"
              required
            />
          </div>

          <div className="form-group">
            <label>Type</label>
            <select name="type" value={formData.type} onChange={handleChange} required>
              <option value="On-site">On-site</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Compensation & Requirements</h3>
        <div className="form-row">
          <div className="form-group">
            <label><FaMoneyBillWave /> Compensation</label>
            <div className="checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="isPaid"
                  checked={formData.isPaid}
                  onChange={handleChange}
                />
                Paid Position
              </label>
            </div>
            {formData.isPaid && (
              <input
                type="text"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                placeholder="e.g., 3000 EGP/month"
              />
            )}
          </div>

          <div className="form-group">
            <label><FaGraduationCap /> Education</label>
            <input
              type="text"
              name="education"
              value={formData.education}
              onChange={handleChange}
              placeholder="e.g., Computer Science/Engineering"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label><FaCode /> Required Skills</label>
          <div className="skills-input">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add a skill"
            />
            <button type="button" onClick={handleAddSkill}>Add</button>
          </div>
          <div className="skills-list">
            {formData.skills.map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill}
                <button type="button" onClick={() => handleRemoveSkill(skill)}>&times;</button>
              </span>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Requirements</label>
          <textarea
            name="requirements"
            value={formData.requirements}
            onChange={handleChange}
            placeholder="Detailed requirements for the position"
            required
          />
        </div>
      </div>

      <div className="form-section">
        <h3>Additional Information</h3>
        <div className="form-group">
          <label>Supervisor</label>
          <input
            type="text"
            name="supervisor"
            value={formData.supervisor}
            onChange={handleChange}
            placeholder="e.g., Dr. Ahmed Hassan"
          />
        </div>

        <div className="form-group">
          <label>Maximum Applicants</label>
          <input
            type="number"
            name="maxApplicants"
            value={formData.maxApplicants}
            onChange={handleChange}
            placeholder="e.g., 5"
            min="1"
          />
        </div>

        <div className="form-group">
          <label>Application Deadline</label>
          <input
            type="date"
            name="applicationDeadline"
            value={formData.applicationDeadline}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select name="status" value={formData.status} onChange={handleChange} required>
            <option value="Draft">Draft</option>
            <option value="Active">Active</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="submit-btn">
          {initialData ? 'Update Internship' : 'Create Internship'}
        </button>
      </div>
    </form>
  );
}

export default InternshipPostForm; 