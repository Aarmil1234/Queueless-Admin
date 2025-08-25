import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  // Sample data for table
  const clientData = [
    { id: 'C101', recommended: 'Amit Jha' },
    { id: 'C102', recommended: 'Jhanvi SHarma' },
    { id: 'C103', recommended: 'Neha Kapoor' },
  ];

  // Sample data for city graph
  const cityData = [
    { city: 'Gandhinagar', clients: 18 },
    { city: 'Junagadh', clients: 7 },
    { city: 'Rajkot', clients: 5 },
    { city: 'Ahmedabad', clients: 8 },
  ];

  // Sample data for disease graph
  const diseaseData = [
    { name: 'Diabetes', value: 12 },
    { name: 'Hypertension', value: 9 },
    { name: 'Asthma', value: 6 },
    { name: 'Cancer', value: 4 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Dashboard</h2>

      {/* Client Table */}
      <div style={{ marginBottom: '40px' }}>
        <h3>Client List</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={tableHeaderStyle}>Client ID</th>
              <th style={tableHeaderStyle}>Recommended</th>
            </tr>
          </thead>
          <tbody>
            {clientData.map((client) => (
              <tr key={client.id}>
                <td style={tableCellStyle}>{client.id}</td>
                <td style={tableCellStyle}>{client.recommended}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Charts */}
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        
        {/* City Bar Chart */}
        <div style={{ flex: 1, minWidth: '300px', height: '300px' }}>
          <h3>Clients by City</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cityData}>
              <XAxis dataKey="city" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="clients" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Disease Pie Chart */}
        <div style={{ flex: 1, minWidth: '300px', height: '300px' }}>
          <h3>Diseases Distribution</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={diseaseData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {diseaseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
};

const tableHeaderStyle = {
  border: '1px solid #ddd',
  padding: '8px',
  textAlign: 'left',
};

const tableCellStyle = {
  border: '1px solid #ddd',
  padding: '8px',
};

export default Dashboard;
