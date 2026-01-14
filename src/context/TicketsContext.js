import { createContext, useContext, useState } from 'react';

const TicketsContext = createContext();

export const useTickets = () => useContext(TicketsContext);

export const TicketsProvider = ({ children }) => {
  const [tickets, setTickets] = useState([
    {
      id: "revalsys-9716",
      title: "Request to Update Configuration",
      type: "Production",
      status: "New",
      department: "Revalsys System Admin",
      subDept: "Deployment",
      date: "22 Jul 2025"
    },
    {
      id: "revalsys-9714",
      title: "Service Installation",
      type: "Production",
      status: "Pending",
      department: "Revalsys System Admin",
      subDept: "Release",
      date: "22 Jul 2025"
    },
    {
      id: "revalsys-9717",
      title: "Another Request",
      type: "Development",
      status: "New",
      department: "IT Support",
      subDept: "Development",
      date: "23 Jul 2025"
    },
    {
      id: "revalsys-9718",
      title: "Bug Fix",
      type: "Production",
      status: "Pending",
      department: "Quality Assurance",
      subDept: "Testing",
      date: "24 Jul 2025"
    },
    {
      id: "revalsys-9719",
      title: "Feature Request",
      type: "Development",
      status: "New",
      department: "Product Management",
      subDept: "Features",
      date: "25 Jul 2025"
    },
    {
      id: "revalsys-9720",
      title: "System Update",
      type: "Production",
      status: "Pending",
      department: "Revalsys System Admin",
      subDept: "Maintenance",
      date: "26 Jul 2025"
    }
  ]);

  const [filters, setFilters] = useState({
    id: '',
    department: '',
    subDept: '',
    type: ''
  });

  const filteredTickets = tickets.filter(ticket => {
    return (
      (filters.id === '' || ticket.id.toLowerCase().includes(filters.id.toLowerCase())) &&
      (filters.department === '' || ticket.department === filters.department) &&
      (filters.subDept === '' || ticket.subDept === filters.subDept) &&
      (filters.type === '' || ticket.type === filters.type)
    );
  });

  const addTicket = (newTicket) => {
    setTickets(prev => [...prev, newTicket]);
  };

  return (
    <TicketsContext.Provider value={{ tickets: filteredTickets, addTicket, filters, setFilters }}>
      {children}
    </TicketsContext.Provider>
  );
};