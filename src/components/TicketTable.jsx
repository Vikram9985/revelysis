import { useState } from 'react';
import { useTickets } from '../context/TicketsContext';

function TicketTable() {
  const { tickets } = useTickets();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const totalPages = Math.ceil(tickets.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentTickets = tickets.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    < >
    <div className="card p-3">
      <div className="table-responsive" style={{ height: '400px' }}>
        <table className="table table-striped align-middle min-w-full">
          <thead className="table-light">
            <tr>
              <th>Ticket ID</th>
              <th>Ticket Title</th>
              <th>Issue Type</th>
              <th>Status</th>
              <th>Department</th>
              <th>Sub Department</th>
              <th>Created Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {currentTickets.map((t, i) => (
              <tr key={i}>
                <td>{t.id}</td>
                <td>{t.title}</td>
                <td>{t.type}</td>
                <td>
                  <span className={`badge ${t.status === "New" ? "bg-success" : "bg-warning text-dark"}`}>
                    {t.status}
                  </span>
                </td>
                <td>{t.department}</td>
                <td>{t.subDept}</td>
                <td>{t.date}</td>
                <td>⋮</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <nav aria-label="Ticket table pagination" className=" w-screen overflow-x-hidden lg:w-[100%]">
        <ul className="pagination justify-content-center flex-wrap">
          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => handlePageChange(currentPage - 1)}>Previous</button>
          </li>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <li key={page} className={`page-item ${page === currentPage ? 'active' : ''}`}>
              <button className="page-link" onClick={() => handlePageChange(page)}>{page}</button>
            </li>
          ))}
          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => handlePageChange(currentPage + 1)}>Next</button>
          </li>
        </ul>
      </nav>
    </div>
    </>
  );
}

export default TicketTable;