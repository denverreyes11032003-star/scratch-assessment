function ContactCard({ contact, onDelete, onEdit, onContactClick }) {
  return (
    <article className="contact-card">
      <div className="card-content">
        <h3 className="clickable-name" onClick={() => onContactClick && onContactClick(contact)}>
          {contact.name}
        </h3>
        <p className="card-email">{contact.email}</p>
        <p className="card-phone">{contact.phone}</p>
      </div>

      <div className="card-actions">
        <button
          type="button"
          className="action-btn edit-btn"
          onClick={(e) => {
            e.stopPropagation()
            onEdit && onEdit(contact)
          }}
          title="Edit"
        >
          EDIT
        </button>
        <button
          type="button"
          className="action-btn delete-btn"
          onClick={(e) => {
            e.stopPropagation()
            onDelete(contact.id)
          }}
          title="Delete"
        >
          DEL
        </button>
      </div>
    </article>
  )
}

export default ContactCard
