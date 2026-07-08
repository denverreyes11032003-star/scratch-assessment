import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ContactList from '../components/ContactList'
import ContactTable from '../components/ContactTable'
import Modal from '../components/Modal'
import ModalContactForm from '../components/ModalContactForm'
import Toast from '../components/Toast'

function HomePage({ contacts, loading, error, onDelete, onCreate, onUpdate }) {
  const [viewMode, setViewMode] = useState('grid')
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [editingContact, setEditingContact] = useState(null)
  const [toast, setToast] = useState(null)
  const navigate = useNavigate()

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
  }

  const handleAddClick = () => {
    setEditingContact(null)
    setShowAddModal(true)
  }

  const handleEditClick = (contact) => {
    setEditingContact(contact)
    setShowEditModal(true)
  }

  const handleAddSubmit = async (formData) => {
    await onCreate(formData)
    setShowAddModal(false)
    showToast('Contact successfully added!')
  }

  const handleEditSubmit = async (formData) => {
    await onUpdate(editingContact.id, formData)
    setShowEditModal(false)
    setEditingContact(null)
    showToast('Contact successfully updated!')
  }

  const handleDeleteContact = async (id) => {
    await onDelete(id)
    showToast('Contact successfully deleted!')
  }

  const handleContactClick = (contact) => {
    navigate(`/contacts/${contact.id}`)
  }

  return (
    <>
      <section className="page-card">
        <div className="page-header">
          <div>
            <p className="eyebrow">Contacts</p>
            <h2>Contacts Information</h2>
          </div>
          <div className="header-actions">
            <div className="view-toggle">
              <button
                type="button"
                className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="Grid view"
              >
                [#]
              </button>
              <button
                type="button"
                className={`toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
                onClick={() => setViewMode('table')}
                title="Table view"
              >
                [=]
              </button>
            </div>
            <button className="primary-btn" onClick={handleAddClick}>
              Add New Contact
            </button>
          </div>
        </div>

        {error ? <p className="error-state">{error}</p> : null}
        {loading ? (
          <p className="loading-state">Loading contacts...</p>
        ) : viewMode === 'grid' ? (
          <ContactList
            contacts={contacts}
            onDelete={handleDeleteContact}
            onEdit={handleEditClick}
            onContactClick={handleContactClick}
          />
        ) : (
          <ContactTable
            contacts={contacts}
            onDelete={handleDeleteContact}
            onEdit={handleEditClick}
            onContactClick={handleContactClick}
          />
        )}

        <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)}>
          <h3>Add New Contact</h3>
          <ModalContactForm
            initialValues={{
              name: '',
              email: '',
              phone: '',
            }}
            onSubmit={handleAddSubmit}
            onClose={() => setShowAddModal(false)}
            submitLabel="Add Contact"
          />
        </Modal>

        <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)}>
          <h3>Edit Contact</h3>
          {editingContact && (
            <ModalContactForm
              initialValues={editingContact}
              onSubmit={handleEditSubmit}
              onClose={() => setShowEditModal(false)}
              submitLabel="Update Contact"
            />
          )}
        </Modal>
      </section>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </>
  )
}

export default HomePage
