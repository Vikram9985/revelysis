import { useNavigate } from "react-router-dom";
import TicketFilters from "./TicketFilters";
import TicketTable from "./TicketTable";

function TicketList() {
  const navigate = useNavigate();

  return (
    <>
      <TicketFilters />

      <div className="text-end mb-2 ml-25">
        <button
          className="btn btn-success"
          onClick={() => navigate("/add-ticket")}
        >
          + Raise Ticket
        </button>
      </div>

      <TicketTable />
    </>
  );
}

export default TicketList;
