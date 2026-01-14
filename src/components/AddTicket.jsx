import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { useTickets } from '../context/TicketsContext';

function AddTicket() {
  const navigate = useNavigate();
  const { addTicket } = useTickets();

  const [formData, setFormData] = useState({
    project: '',
    module: '',
    instance: '',
    title: '',
    department: '',
    subDept: '',
    type: '',
    priority: '',
    emailCC: '',
    description: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTicket = {
      id: `revalsys-${Date.now()}`,
      title: formData.title,
      type: formData.type,
      status: "New",
      department: formData.department,
      subDept: formData.subDept,
      date: new Date().toLocaleDateString('en-GB')
    };
    addTicket(newTicket);
    navigate('/');
  };

  return (
    <div className="container-fluid py-4">
      <div className="row justify-content-center">
        <div className="">
          <div className="mb-3">
            <button 
              className="btn btn-outline-secondary" 
              onClick={() => navigate('/')}
              title="Back to Tickets"
            >
              <i className="bi bi-arrow-left me-2"></i>Back
            </button>
          </div>
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Create New Ticket</h5>
            </div>
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-folder me-1"></i>Project *
                    </label>
                    <select className="form-select" name="project" value={formData.project} onChange={handleChange} required>
                      <option value="">Select Project</option>
                      <option value="Project A">Project A</option>
                      <option value="Project B">Project B</option>
                      <option value="Project C">Project C</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-gear me-1"></i>Module *
                    </label>
                    <select className="form-select" name="module" value={formData.module} onChange={handleChange} required>
                      <option value="">Select Module</option>
                      <option value="User Management">User Management</option>
                      <option value="Billing">Billing</option>
                      <option value="Reports">Reports</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-server me-1"></i>Instance *
                    </label>
                    <select className="form-select" name="instance" value={formData.instance} onChange={handleChange} required>
                      <option value="">Select Instance</option>
                      <option value="Production">Production</option>
                      <option value="Staging">Staging</option>
                      <option value="Development">Development</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-tag me-1"></i>Ticket Title *
                    </label>
                    <input className="form-control" name="title" value={formData.title} onChange={handleChange} placeholder="Enter Ticket Title" required />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-building me-1"></i>Ticket Department *
                    </label>
                    <select className="form-select" name="department" value={formData.department} onChange={handleChange} required>
                      <option value="">Select Department</option>
                      <option value="Revalsys System Admin">Revalsys System Admin</option>
                      <option value="IT Support">IT Support</option>
                      <option value="Quality Assurance">Quality Assurance</option>
                      <option value="Product Management">Product Management</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-diagram-3 me-1"></i>Sub Ticket Department *
                    </label>
                    <select className="form-select" name="subDept" value={formData.subDept} onChange={handleChange} required>
                      <option value="">Select Sub Department</option>
                      <option value="Deployment">Deployment</option>
                      <option value="Release">Release</option>
                      <option value="Development">Development</option>
                      <option value="Testing">Testing</option>
                      <option value="Features">Features</option>
                      <option value="Maintenance">Maintenance</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-exclamation-triangle me-1"></i>Issue Type *
                    </label>
                    <select className="form-select" name="type" value={formData.type} onChange={handleChange} required>
                      <option value="">Select Issue Type</option>
                      <option value="Production">Production</option>
                      <option value="Development">Development</option>
                      <option value="Bug">Bug</option>
                      <option value="Feature">Feature</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-flag me-1"></i>Priority *
                    </label>
                    <select className="form-select" name="priority" value={formData.priority} onChange={handleChange} required>
                      <option value="">Select Priority</option>
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Critical">Critical</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-envelope me-1"></i>Email CC
                    </label>
                    <input className="form-control" name="emailCC" value={formData.emailCC} onChange={handleChange} placeholder="Enter CC Email" />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-chat-text me-1"></i>Description
                    </label>
                    <textarea className="form-control" name="description" value={formData.description} onChange={handleChange} rows="4" placeholder="Describe the issue..."></textarea>
                  </div>

                  <div className="col-12 text-end mt-4 p-3">
                    <button type="button" className="btn btn-secondary me-2 mb-3" onClick={() => navigate('/')}>Cancel</button>
                    <button type="submit" className="btn btn-primary px-4 mb-3">
                      <i className="bi bi-plus-circle me-1 mb-3"></i>Submit Ticket
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddTicket;
