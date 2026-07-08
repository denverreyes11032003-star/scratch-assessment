const API_URL = 'https://jsonplaceholder.typicode.com/users'

export async function fetchContacts() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Unable to load contacts right now.')
  }

  return response.json()
}

export async function createContact(contact) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(contact),
  })

  if (!response.ok) {
    throw new Error('Unable to create the contact.')
  }

  return response.json()
}

export async function updateContact(id, contact) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(contact),
  })

  if (!response.ok) {
    throw new Error('Unable to update the contact.')
  }

  return response.json()
}

export async function deleteContact(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    throw new Error('Unable to delete the contact.')
  }

  return true
}
