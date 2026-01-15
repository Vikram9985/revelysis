import { useNavigate } from 'react-router-dom';

function Sidebar({ isOpen, onToggle }) {
  const navigate = useNavigate();
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="d-md-none position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          style={{ zIndex: 999 }}
          onClick={onToggle}
        ></div>
      )}

      <aside
        className={`d-flex flex-column p-3 text-white bg-primary 
        ${isOpen ? 'd-flex position-fixed top-0 start-0' : 'd-none'} d-md-flex`}
        style={{ width: "240px", minHeight: "100vh", zIndex: 1000 }}
      >
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="fw-semibold mb-0">RevalERP</h5>
          <i
            className="bi bi-border-width fs-5 d-md-none"
            style={{ cursor: "pointer" }}
            onClick={onToggle}
          ></i>
        </div>

        {/* Menu */}
        <ul className="nav nav-pills flex-column gap-1">
          <li className="nav-item">
            <a className="nav-link active text-white" href="#">
              <i className="bi bi-columns-gap me-2"></i>
              Dashboard
            </a>
          </li>

          <li className="nav-item">
            <button className="nav-link text-white text-start border-0 bg-transparent" onClick={() => navigate('/')}>
              <i className="bi bi-cpu me-2"></i>
              My Tickets
            </button>
          </li>

          <li className="nav-item">
            <a className="nav-link text-white" href="#">
              <i className="bi bi-bookmarks me-2"></i>
              Masters
            </a>
          </li>

          <li className="nav-item">
            <a className="nav-link text-white" href="#">
              <i className="bi bi-graph-up me-2"></i>
              Reports
            </a>
          </li>
        </ul>
      </aside>
    </>
  );
}

export default Sidebar;
