import { useState } from 'react';
import { useTickets } from '../context/TicketsContext';

function TicketFilters() {
  const { setFilters } = useTickets();
  const [localFilters, setLocalFilters] = useState({
    id: '',
    department: '',
    subDept: '',
    type: ''
  });

  const handleChange = (e) => {
    setLocalFilters({ ...localFilters, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    setFilters(localFilters);
  };

  return (
    <div className="card p-3 mb-3 m-10 bg-white">
      <div className="row g-2 align-items-end">
        <div className="col-md-2">
          <label className="form-label">Ticket ID</label>
          <input className="form-control" name="id" value={localFilters.id} onChange={handleChange} placeholder="Enter ID" />
        </div>

        <div className="col-md-2">
          <label className="form-label">Ticket Department</label>
          <select className="form-select" name="department" value={localFilters.department} onChange={handleChange}>
            <option value="">Select Department</option>
            <option value="Revalsys System Admin">Revalsys System Admin</option>
            <option value="IT Support">IT Support</option>
            <option value="Quality Assurance">Quality Assurance</option>
            <option value="Product Management">Product Management</option>
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label">Sub Ticket Department</label>
          <select className="form-select" name="subDept" value={localFilters.subDept} onChange={handleChange}>
            <option value="">Select Sub Department</option>
            <option value="Deployment">Deployment</option>
            <option value="Release">Release</option>
            <option value="Development">Development</option>
            <option value="Testing">Testing</option>
            <option value="Features">Features</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label">Issue Type</label>
          <select className="form-select" name="type" value={localFilters.type} onChange={handleChange}>
            <option value="">Select Type</option>
            <option value="Production">Production</option>
            <option value="Development">Development</option>
            <option value="Bug">Bug</option>
            <option value="Feature">Feature</option>
          </select>
        </div>

        <div className="col-md-2">
          <button className="btn btn-primary w-100" onClick={handleSearch}>Search</button>
        </div>

       
      </div>
    </div>
  );
}

export default TicketFilters;
