function ContactTable({ contacts, onDelete, onEdit, onContactClick }) {
  if (!contacts.length) {
    return <p className="empty-state">No contacts available yet.</p>
  }

  return (
    <div className="table-wrapper">
      <table className="contact-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Contact Number</th>
            <th>Email Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr key={contact.id}>
              <td className="name-cell clickable-name" onClick={() => onContactClick && onContactClick(contact)}>
                {contact.name}
              </td>
              <td>{contact.phone}</td>
              <td>{contact.email}</td>
              <td className="actions-cell">
                <button
                  type="button"
                  className="action-icon edit-icon"
                  onClick={(e) => {
                    e.stopPropagation()
                    onEdit && onEdit(contact)
                  }}
                  title="Edit"
                >
                  E
                </button>
                <button
                  type="button"
                  className="action-icon delete-icon"
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete(contact.id)
                  }}
                  title="Delete"
                >
                  X
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ContactTable
