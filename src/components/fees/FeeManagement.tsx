import React, { useState } from 'react';
import { CreditCard, Search, Filter, Download } from 'lucide-react';

const FeeManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const feeRecords = [
    {
      id: 1,
      studentName: 'John Doe',
      studentId: 'ST001',
      semester: 'Fall 2024',
      totalAmount: 5000,
      paidAmount: 5000,
      status: 'paid',
      dueDate: '2024-03-15'
    },
    {
      id: 2,
      studentName: 'Jane Smith',
      studentId: 'ST002',
      semester: 'Fall 2024',
      totalAmount: 5000,
      paidAmount: 2500,
      status: 'partial',
      dueDate: '2024-03-15'
    },
    {
      id: 3,
      studentName: 'Mike Johnson',
      studentId: 'ST003',
      semester: 'Fall 2024',
      totalAmount: 5000,
      paidAmount: 0,
      status: 'pending',
      dueDate: '2024-03-15'
    },
  ];

  return (
    <div className="fee-management">
      <div className="page-header">
        <div>
          <h2>Fee Management</h2>
          <p>Monitor and manage student fee payments</p>
        </div>
        <button className="btn btn-primary">
          <Download />
          Export Report
        </button>
      </div>

      <div className="fee-stats">
        <div className="stat-card green">
          <CreditCard className="stat-icon" />
          <div>
            <h3>$45,000</h3>
            <p>Total Collected</p>
          </div>
        </div>
        <div className="stat-card orange">
          <CreditCard className="stat-icon" />
          <div>
            <h3>$12,500</h3>
            <p>Pending Amount</p>
          </div>
        </div>
        <div className="stat-card blue">
          <CreditCard className="stat-icon" />
          <div>
            <h3>78%</h3>
            <p>Collection Rate</p>
          </div>
        </div>
      </div>

      <div className="filters-section">
        <div className="search-box">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-group">
          <Filter className="filter-icon" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="">All Status</option>
            <option value="paid">Paid</option>
            <option value="partial">Partial</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      <div className="fee-records">
        <div className="records-header">
          <h3>Fee Records</h3>
        </div>
        
        <div className="records-table">
          <div className="table-header">
            <div>Student</div>
            <div>Semester</div>
            <div>Total Amount</div>
            <div>Paid Amount</div>
            <div>Balance</div>
            <div>Status</div>
            <div>Due Date</div>
            <div>Actions</div>
          </div>
          
          {feeRecords.map(record => (
            <div key={record.id} className="table-row">
              <div className="student-cell">
                <div>{record.studentName}</div>
                <small>{record.studentId}</small>
              </div>
              <div>{record.semester}</div>
              <div>${record.totalAmount.toLocaleString()}</div>
              <div>${record.paidAmount.toLocaleString()}</div>
              <div>${(record.totalAmount - record.paidAmount).toLocaleString()}</div>
              <div>
                <span className={`status ${record.status}`}>
                  {record.status}
                </span>
              </div>
              <div>{record.dueDate}</div>
              <div className="actions">
                <button className="btn btn-sm btn-outline">View</button>
                <button className="btn btn-sm btn-primary">Payment</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeeManagement;