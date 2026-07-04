import React, { useState } from 'react';
import Table from '../common/Table';
import Pagination from '../common/Pagination';
import SearchBar from '../common/SearchBar';
import Dropdown from '../common/Dropdown';
import StatusChip from '../common/StatusChip';
import Badge from '../common/Badge';

const FleetTable = ({ 
  buses = [], 
  selectedBusId, 
  onSelectBus 
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [routeFilter, setRouteFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter options
  const statusOptions = [
    { value: 'HEALTHY', label: 'Healthy' },
    { value: 'DELAYED', label: 'Delayed' },
    { value: 'CRITICAL', label: 'Critical' },
    { value: 'OFFLINE', label: 'Offline' }
  ];

  const routeOptions = [
    { value: 'R-12', label: 'Route R-12' },
    { value: 'R-5', label: 'Route R-5' },
    { value: 'R-10', label: 'Route R-10' },
    { value: 'R-42', label: 'Route R-42' },
    { value: 'R-18', label: 'Route R-18' },
    { value: 'R-104', label: 'Route R-104' }
  ];

  // Filtering logic
  const filteredBuses = buses.filter(bus => {
    const matchesSearch = bus.busNumber.toLowerCase().includes(search.toLowerCase()) ||
                          bus.driver.toLowerCase().includes(search.toLowerCase()) ||
                          bus.currentStop.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter ? bus.status === statusFilter : true;
    const matchesRoute = routeFilter ? bus.route === routeFilter : true;
    return matchesSearch && matchesStatus && matchesRoute;
  });

  // Pagination logic
  const paginatedBuses = filteredBuses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const columns = [
    {
      key: 'busNumber',
      header: 'Bus #',
      className: 'font-semibold w-14',
      render: (row) => <span>#{row.busNumber}</span>
    },
    {
      key: 'route',
      header: 'Route',
      className: 'w-16',
      render: (row) => <Badge variant="default">{row.route}</Badge>
    },
    {
      key: 'driver',
      header: 'Driver',
      className: 'w-24 truncate'
    },
    {
      key: 'currentStop',
      header: 'Location',
      className: 'w-32 truncate'
    },
    {
      key: 'speed',
      header: 'Speed',
      className: 'w-18 font-mono whitespace-nowrap'
    },
    {
      key: 'delay',
      header: 'Delay',
      className: 'w-18 font-mono whitespace-nowrap',
      render: (row) => (
        <span className={row.status === 'CRITICAL' ? 'text-critical font-bold' : row.status === 'DELAYED' ? 'text-warning font-bold' : 'text-neutral-600'}>
          {row.delay}
        </span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      className: 'w-28',
      render: (row) => <StatusChip status={row.status} />
    }
  ];

  return (
    <div className="flex flex-col gap-4 bg-white border border-border-custom p-6 rounded-medium shadow-xs select-none h-full">
      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <SearchBar 
          placeholder="Search bus, driver, or location..." 
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="md:max-w-xs"
        />

        <div className="flex items-center gap-3">
          <Dropdown
            placeholder="All Statuses"
            options={statusOptions}
            selectedValue={statusFilter}
            onChange={(val) => {
              setStatusFilter(val);
              setCurrentPage(1);
            }}
            className="w-40"
          />
          <Dropdown
            placeholder="All Routes"
            options={routeOptions}
            selectedValue={routeFilter}
            onChange={(val) => {
              setRouteFilter(val);
              setCurrentPage(1);
            }}
            className="w-40"
          />
        </div>
      </div>

      {/* Reusable Data Table */}
      <div className="flex-1 overflow-hidden">
        <Table
          columns={columns}
          data={paginatedBuses}
          onRowClick={(row) => onSelectBus && onSelectBus(row)}
          selectedRowId={selectedBusId}
          idKey="id"
          minWidth="min-w-[800px]"
        />
      </div>

      {/* Pagination Controls */}
      <Pagination
        currentPage={currentPage}
        totalItems={filteredBuses.length}
        itemsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default FleetTable;
