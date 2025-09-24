import React, { useState } from 'react';

const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    date: '',
    timeRange: '',
    patientName: '',
    gender: '',
    email: '',
    phone: '',
    doctor: '',
    appointmentPriority: '',
    liveConsultant: '',
    status: '',
    nurse: '',
    caseId: '',
    encounterId: '',
    paymentMode: '',
    paymentStatus: ''
  });

  const [showModal, setShowModal] = useState(false);
  const [errors, setErrors] = useState({});

  const doctors = [
    'George William',
    'Helen Jones',
    'Kofi Owusu Boahene',
    'Akwasi Owusu',
    'Samuel Mensah',
    'Kofi Boahene'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Required field validation
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.timeRange) newErrors.timeRange = 'Time Range is required';
    if (!formData.patientName) newErrors.patientName = 'Patient Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.phone) newErrors.phone = 'Phone is required';
    if (!formData.liveConsultant) newErrors.liveConsultant = 'Live Consultant is required';

    // Email validation
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    // Phone validation (basic)
    if (formData.phone && !/^\d{10,}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      setShowModal(true);
    }
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const resetForm = () => {
    setFormData({
      date: '',
      timeRange: '',
      patientName: '',
      gender: '',
      email: '',
      phone: '',
      doctor: '',
      appointmentPriority: '',
      liveConsultant: '',
      status: '',
      nurse: '',
      caseId: '',
      encounterId: '',
      paymentMode: '',
      paymentStatus: ''
    });
    setErrors({});
    setShowModal(false);
  };

  return (
    <div className="appointment-container">
      <div className="form-header">
        <h2>Add New Patient</h2>
        <button className="close-btn" type="button">×</button>
      </div>

      <div className="appointment-form">
        <div className="form-row">
          <div className="form-group">
            <label>Date *</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              className={errors.date ? 'error' : ''}
            />
            {errors.date && <span className="error-message">{errors.date}</span>}
          </div>
          <div className="form-group">
            <label>Time Range *</label>
            <input
              type="text"
              name="timeRange"
              value={formData.timeRange}
              onChange={handleInputChange}
              placeholder="09:00 AM - 10:00 AM"
              className={errors.timeRange ? 'error' : ''}
            />
            {errors.timeRange && <span className="error-message">{errors.timeRange}</span>}
          </div>
          <div className="form-group">
            <label>Patient Name *</label>
            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleInputChange}
              className={errors.patientName ? 'error' : ''}
            />
            {errors.patientName && <span className="error-message">{errors.patientName}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleInputChange}
            >
              <option value="">--Select--</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>
          <div className="form-group">
            <label>Phone *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="233 (0)..."
              className={errors.phone ? 'error' : ''}
            />
            {errors.phone && <span className="error-message">{errors.phone}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Doctor</label>
            <select
              name="doctor"
              value={formData.doctor}
              onChange={handleInputChange}
            >
              <option value="">--Select Doctor--</option>
              {doctors.map((doctor, index) => (
                <option key={index} value={doctor}>{doctor}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Appointment Priority</label>
            <select
              name="appointmentPriority"
              value={formData.appointmentPriority}
              onChange={handleInputChange}
            >
              <option value="">--Select--</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
              <option value="Urgent">Urgent</option>
            </select>
          </div>
          <div className="form-group">
            <label>Live Consultant (On Video Conference) *</label>
            <select
              name="liveConsultant"
              value={formData.liveConsultant}
              onChange={handleInputChange}
              className={errors.liveConsultant ? 'error' : ''}
            >
              <option value="">--Select--</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
            {errors.liveConsultant && <span className="error-message">{errors.liveConsultant}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
            >
              <option value="">--Select--</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Confirmed">Confirmed</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
          <div className="form-group full-width">
            <label>Nurse</label>
            <input
              type="text"
              name="nurse"
              value={formData.nurse}
              onChange={handleInputChange}
              placeholder="Enter nurse name"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Case Id</label>
            <input
              type="text"
              name="caseId"
              value={formData.caseId}
              onChange={handleInputChange}
              placeholder="CAS1779344205"
            />
          </div>
          <div className="form-group">
            <label>Encounter Id</label>
            <input
              type="text"
              name="encounterId"
              value={formData.encounterId}
              onChange={handleInputChange}
              placeholder="ENC1779344205"
            />
          </div>
          <div className="form-group">
            <label>Payment Mode</label>
            <select
              name="paymentMode"
              value={formData.paymentMode}
              onChange={handleInputChange}
            >
              <option value="">--Select--</option>
              <option value="Cash">Cash</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Insurance">Insurance</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>
          </div>
          <div className="form-group">
            <label>Payment Status</label>
            <select
              name="paymentStatus"
              value={formData.paymentStatus}
              onChange={handleInputChange}
            >
              <option value="">--Select--</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Partial">Partial</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="save-btn" onClick={handleSubmit}>Save</button>
        </div>
        </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Appointment Details</h3>
              <button className="modal-close" onClick={closeModal}>×</button>
            </div>
            <div className="modal-body">
              <div className="data-row">
                <span className="label">Date:</span>
                <span className="value">{formData.date || 'Not specified'}</span>
              </div>
              <div className="data-row">
                <span className="label">Time Range:</span>
                <span className="value">{formData.timeRange || 'Not specified'}</span>
              </div>
              <div className="data-row">
                <span className="label">Patient Name:</span>
                <span className="value">{formData.patientName || 'Not specified'}</span>
              </div>
              <div className="data-row">
                <span className="label">Gender:</span>
                <span className="value">{formData.gender || 'Not specified'}</span>
              </div>
              <div className="data-row">
                <span className="label">Email:</span>
                <span className="value">{formData.email || 'Not specified'}</span>
              </div>
              <div className="data-row">
                <span className="label">Phone:</span>
                <span className="value">{formData.phone || 'Not specified'}</span>
              </div>
              <div className="data-row">
                <span className="label">Doctor:</span>
                <span className="value">{formData.doctor || 'Not specified'}</span>
              </div>
              <div className="data-row">
                <span className="label">Appointment Priority:</span>
                <span className="value">{formData.appointmentPriority || 'Not specified'}</span>
              </div>
              <div className="data-row">
                <span className="label">Live Consultant:</span>
                <span className="value">{formData.liveConsultant || 'Not specified'}</span>
              </div>
              <div className="data-row">
                <span className="label">Status:</span>
                <span className="value">{formData.status || 'Not specified'}</span>
              </div>
              <div className="data-row">
                <span className="label">Nurse:</span>
                <span className="value">{formData.nurse || 'Not specified'}</span>
              </div>
              <div className="data-row">
                <span className="label">Case ID:</span>
                <span className="value">{formData.caseId || 'Not specified'}</span>
              </div>
              <div className="data-row">
                <span className="label">Encounter ID:</span>
                <span className="value">{formData.encounterId || 'Not specified'}</span>
              </div>
              <div className="data-row">
                <span className="label">Payment Mode:</span>
                <span className="value">{formData.paymentMode || 'Not specified'}</span>
              </div>
              <div className="data-row">
                <span className="label">Payment Status:</span>
                <span className="value">{formData.paymentStatus || 'Not specified'}</span>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={closeModal}>Close</button>
              <button className="btn-primary" onClick={resetForm}>Create New</button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .appointment-container {
          max-width: 1200px;
          margin: 20px auto;
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .form-header {
          background: #2196F3;
          color: white;
          padding: 15px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .form-header h2 {
          margin: 0;
          font-size: 18px;
          font-weight: 500;
        }

        .close-btn {
          background: none;
          border: none;
          color: white;
          font-size: 24px;
          cursor: pointer;
          padding: 0;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .close-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
        }

        .appointment-form {
          padding: 20px;
        }

        .form-row {
          display: flex;
          gap: 20px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .form-group {
          flex: 1;
          min-width: 200px;
          display: flex;
          flex-direction: column;
        }

        .form-group.full-width {
          flex: 2;
        }

        .form-group label {
          margin-bottom: 5px;
          font-weight: 500;
          color: #333;
          font-size: 14px;
        }

        .form-group input,
        .form-group select {
          padding: 10px 12px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 14px;
          background: white;
          transition: border-color 0.3s ease;
        }

        .form-group input:focus,
        .form-group select:focus {
          outline: none;
          border-color: #2196F3;
          box-shadow: 0 0 0 2px rgba(33, 150, 243, 0.1);
        }

        .form-group input.error,
        .form-group select.error {
          border-color: #f44336;
        }

        .error-message {
          color: #f44336;
          font-size: 12px;
          margin-top: 4px;
        }

        .form-actions {
          display: flex;
          justify-content: flex-end;
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #eee;
        }

        .save-btn {
          background: #2196F3;
          color: white;
          border: none;
          padding: 12px 30px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          transition: background-color 0.3s ease;
        }

        .save-btn:hover {
          background: #1976D2;
        }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .modal-content {
          background: white;
          border-radius: 8px;
          max-width: 600px;
          width: 90%;
          max-height: 80vh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .modal-header {
          background: #2196F3;
          color: white;
          padding: 15px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-header h3 {
          margin: 0;
          font-size: 18px;
          font-weight: 500;
        }

        .modal-close {
          background: none;
          border: none;
          color: white;
          font-size: 24px;
          cursor: pointer;
          padding: 0;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-close:hover {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
        }

        .modal-body {
          padding: 20px;
          overflow-y: auto;
          flex: 1;
        }

        .data-row {
          display: flex;
          margin-bottom: 12px;
          border-bottom: 1px solid #f0f0f0;
          padding-bottom: 8px;
        }

        .data-row:last-child {
          border-bottom: none;
          margin-bottom: 0;
        }

        .data-row .label {
          font-weight: 500;
          color: #555;
          width: 180px;
          flex-shrink: 0;
        }

        .data-row .value {
          color: #333;
          flex: 1;
        }

        .modal-footer {
          padding: 15px 20px;
          border-top: 1px solid #eee;
          display: flex;
          gap: 10px;
          justify-content: flex-end;
        }

        .btn-secondary {
          background: #f5f5f5;
          color: #666;
          border: 1px solid #ddd;
          padding: 10px 20px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
        }

        .btn-secondary:hover {
          background: #e0e0e0;
        }

        .btn-primary {
          background: #2196F3;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
        }

        .btn-primary:hover {
          background: #1976D2;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .appointment-container {
            margin: 10px;
            border-radius: 0;
          }

          .form-row {
            flex-direction: column;
            gap: 15px;
          }

          .form-group {
            min-width: unset;
          }

          .modal-content {
            margin: 20px;
            width: calc(100% - 40px);
          }

          .data-row {
            flex-direction: column;
            gap: 4px;
          }

          .data-row .label {
            width: auto;
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
        }
      `}</style>
    </div>
  );
};

export default AppointmentForm;