import { useParams, useNavigate } from 'react-router-dom'

function CustomerDetailPage({ contacts }) {
  const navigate = useNavigate()
  const { id } = useParams()
  const contact = contacts.find((c) => String(c.id) === id)

  if (!contact) {
    return (
      <section className="page-card">
        <p className="empty-state">Contact not found.</p>
      </section>
    )
  }

  return (
    <section className="page-card detail-page">
      <button className="back-btn" onClick={() => navigate('/')}>
        Back to Contacts
      </button>

      <div className="detail-header">
        <div>
          <h3>{contact.name}</h3>
          <p>{contact.email}</p>
          <p>{contact.phone}</p>
        </div>
      </div>

      <div className="detail-section">
        <h4>Transaction History</h4>
        <div className="transaction-table">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Merchant</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>8/23/2023</td>
                <td>Bench</td>
                <td>PHP 2,000.00</td>
              </tr>
              <tr>
                <td>8/18/2023</td>
                <td>Penthouse</td>
                <td>PHP 5,000.00</td>
              </tr>
              <tr>
                <td>8/10/2023</td>
                <td>Mang Inasal Barbecuean</td>
                <td>PHP 1,000.00</td>
              </tr>
              <tr>
                <td>8/29/2023</td>
                <td>Starbucks</td>
                <td>PHP 3,000.00</td>
              </tr>
              <tr>
                <td>8/14/2023</td>
                <td>Oxygen</td>
                <td>PHP 1,000.00</td>
              </tr>
              <tr className="total-row">
                <td colSpan="2">TOTAL</td>
                <td>PHP 12,000.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default CustomerDetailPage
