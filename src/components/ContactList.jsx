import ContactCard from './ContactCard'

function ContactList({ contacts, onDelete, onEdit, onContactClick }) {
  if (!contacts.length) {
    return <p className="empty-state">No contacts available yet.</p>
  }

  return (
    <div className="contact-list">
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onDelete={onDelete}
          onEdit={onEdit}
          onContactClick={onContactClick}
        />
      ))}
    </div>
  )
}

export default ContactList
