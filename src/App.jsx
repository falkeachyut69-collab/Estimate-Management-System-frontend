import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/estimates';

function App() {
  const [view, setView] = useState('list'); // 'list', 'create', 'update'
  const [estimates, setEstimates] = useState([]);
  const [currentEstimate, setCurrentEstimate] = useState(null);

  // Fetch estimates on load
  useEffect(() => {
    fetchEstimates();
  }, []);

  const fetchEstimates = async () => {
    try {
      const response = await axios.get(API_URL);
      setEstimates(response.data);
    } catch (error) {
      console.error('Error fetching estimates:', error);
    }
  };

  const handleEdit = (estimate) => {
    setCurrentEstimate(estimate);
    setView('update');
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchEstimates(); // refresh data
    } catch (error) {
      console.error('Error deleting estimate:', error);
    }
  };

  const handleCreateView = () => {
    setCurrentEstimate(null);
    setView('create');
  };

  const FormComponent = ({ isUpdate, data }) => {
    const [formData, setFormData] = useState({
      groupName: data?.groupName || "",
      totalUnits: data?.totalUnits || "",
      chainId: data?.chainId || "",
      pricePerUnit: data?.pricePerUnit || "",
      brand: data?.brand || "",
      totalAmount: data?.totalAmount || "",
      zone: data?.zone || "",
      expectedDeliveryDate: data?.expectedDeliveryDate || "",
      serviceDetails: data?.serviceDetails || "",
      otherDeliveryDetails: data?.otherDeliveryDetails || ""
    });

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        if (isUpdate) {
          await axios.put(`${API_URL}/${data.id}`, formData);
        } else {
          await axios.post(API_URL, formData);
        }
        fetchEstimates();
        setView('list');
      } catch (error) {
        console.error('Error saving estimate:', error);
      }
    };

    return (
      <div className="form-container">
        <h2 className="form-title">{isUpdate ? 'Update Estimate' : 'Create Estimate'}</h2>
        <p className="form-description">
          {isUpdate 
            ? 'This functionality helps the User to update the Estimate details for a given Client ID or company.' 
            : 'This functionality helps the sales user to create the Estimate and link it with the proper chain ID for future Invoice Generation.'}
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Select Group:</label>
              <select name="groupName" value={formData.groupName} onChange={handleChange}>
                <option value="">Select</option>
                <option value="Persian Darbar">Persian Darbar</option>
                <option value="Mumbai Darbar">Mumbai Darbar</option>
                <option value="Delhi Darbar">Delhi Darbar</option>
              </select>
            </div>
            <div className="form-group">
              <label>Total Quantity (Units):</label>
              <input type="number" name="totalUnits" placeholder="Enter Total Qty" value={formData.totalUnits} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Select Chain ID or Company Name:</label>
              <select name="chainId" value={formData.chainId} onChange={handleChange}>
                <option value="">Select</option>
                <option value="2">2 (Delta Tech / Panaya)</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
              </select>
            </div>
            <div className="form-group">
              <label>Cost Per Quantity:</label>
              <input type="number" step="0.01" name="pricePerUnit" placeholder="Enter Cost Per Qty" value={formData.pricePerUnit} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Select Brand:</label>
              <select name="brand" value={formData.brand} onChange={handleChange}>
                <option value="">Select</option>
                <option value="EdgeVerge System">EdgeVerge System</option>
                <option value="Panaya">Panaya</option>
                <option value="Delta Equinox">Delta Equinox</option>
                <option value="Skava">Skava</option>
              </select>
            </div>
            <div className="form-group">
              <label>Estimated Amount in Rs (Auto-calculated if blank):</label>
              <input type="number" step="0.01" name="totalAmount" placeholder="Enter Amount" value={formData.totalAmount} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Select Zone:</label>
              <select name="zone" value={formData.zone} onChange={handleChange}>
                <option value="">Select</option>
                <option value="Marol">Marol</option>
                <option value="Kurla">Kurla</option>
                <option value="Thane">Thane</option>
                <option value="Vashi">Vashi</option>
                <option value="Borivali">Borivali</option>
                <option value="Neelinfo">Neelinfo</option>
              </select>
            </div>
            <div className="form-group">
              <label>Expected Delivery Date:</label>
              <input type="date" name="expectedDeliveryDate" value={formData.expectedDeliveryDate} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Service Provided:</label>
              <input type="text" name="serviceDetails" placeholder="Enter Service" value={formData.serviceDetails} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Other Delivery Details:</label>
              <textarea name="otherDeliveryDetails" placeholder="Enter details..." rows="4" value={formData.otherDeliveryDetails} onChange={handleChange}></textarea>
            </div>
          </div>

          <div style={{display: 'flex', gap: '12px'}}>
            <button type="submit" className="btn-primary">
              {isUpdate ? 'Update and Save Estimate' : 'Create and Save Estimate'}
            </button>
            <button type="button" className="btn-danger" onClick={() => setView('list')} style={{backgroundColor: '#6c757d'}}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <ul className="sidebar-nav">
          <li><a onClick={() => setView('list')}>Dashboard</a></li>
          <li><a>Manage Groups</a></li>
          <li><a>Manage Chain</a></li>
          <li><a>Manage Brands</a></li>
          <li><a>Manage SubZones</a></li>
          <li><a className="active" onClick={() => setView('list')}>Manage Estimate</a></li>
          <li><a>Manage Invoices</a></li>
        </ul>

        <div className="filters">
          <h4>Filter by Brand</h4>
          <ul>
            <li><a>Panaya</a></li>
            <li><a>Skava</a></li>
            <li><a>Delta Equinox</a></li>
          </ul>
        </div>

        <div className="filters">
          <h4>Filter by Group</h4>
          <ul>
            <li><a>Persian Darbar</a></li>
            <li><a>Mumbai Darbar</a></li>
            <li><a>Chennai Darbar</a></li>
          </ul>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="top-header">
          <div className="brand">
            Invoice <span>| Manage Estimate Section</span>
          </div>
          <div className="user-info">
            Hi User | <span style={{cursor: 'pointer', color: 'var(--primary)'}}>Logout</span>
          </div>
        </header>

        <section className="content-body">
          {view === 'list' && (
            <>
              <div className="dashboard-header">
                <div className="total-card">
                  <h3>Total Estimate</h3>
                  <p>{estimates.length}</p>
                </div>
                
                <div className="action-buttons">
                  <button className="btn-success" onClick={handleCreateView}>
                    Create Estimate
                  </button>
                </div>
              </div>

              <table>
                <thead>
                  <tr>
                    <th>Sr.No</th>
                    <th>Group</th>
                    <th>Chain ID</th>
                    <th>Brand</th>
                    <th>Zone</th>
                    <th>Service Details</th>
                    <th>Total Units</th>
                    <th>Price Per Unit</th>
                    <th>Total</th>
                    <th>Edit</th>
                    <th>Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {estimates.map((est, index) => (
                    <tr key={est.id}>
                      <td>{index + 1}</td>
                      <td>{est.groupName}</td>
                      <td>{est.chainId}</td>
                      <td>{est.brand}</td>
                      <td>{est.zone}</td>
                      <td>{est.serviceDetails}</td>
                      <td>{est.totalUnits}</td>
                      <td>{est.pricePerUnit}</td>
                      <td>{est.totalAmount}</td>
                      <td>
                        <button className="btn-warning" onClick={() => handleEdit(est)}>Edit</button>
                      </td>
                      <td>
                        <button className="btn-danger" onClick={() => handleDelete(est.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                  {estimates.length === 0 && (
                    <tr>
                      <td colSpan="11" style={{textAlign: 'center', padding: '24px'}}>No estimates found.</td>
                    </tr>
                  )}
                </tbody>
              </table>


            </>
          )}

          {view === 'create' && <FormComponent isUpdate={false} data={null} />}
          
          {view === 'update' && <FormComponent isUpdate={true} data={currentEstimate} />}
        </section>
      </main>
    </div>
  )
}

export default App
