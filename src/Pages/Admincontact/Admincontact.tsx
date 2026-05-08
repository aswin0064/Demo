import { Trash2, Eye } from "lucide-react";
import "../../Components/Styles/Admincontact/Admincontact.scss";
import { useState } from "react";
import { Button } from "../../Components/Button";

const initialContacts = [
  {
    name: "John Doe",
    email: "john@example.com",
    message: "I would like consultation regarding maritime law.",
    status: "unread",
  },
  {
    name: "Sarah Smith",
    email: "sarah@example.com",
    message: "Need legal advice for corporate compliance.",
    status: "read",
  },
];

const Admincontact = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [contactList, setContactList] = useState(initialContacts);
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  
  const openDeleteModal = (id: number) => {
    setDeleteId(id);
    setDeleteModal(true);
  };

  const handleDelete = (index: number) => {
  const updated = contactList.filter((_, i) => i !== index);
    setContactList(updated);
    setDeleteModal(false);
    setDeleteId(null);
  };

  return (
    <section className="admincontact">
      <h2>Manage Contact Messages</h2>

      <div className="admincontact-table">
        <div className="table-head">
          <span>Name</span>
          <span>Email</span>
          <span>Message</span>
          <span>Status</span>
          <span>Actions</span>
        </div>

        {contactList.map((item, index) => (
          <div className="table-row" key={index}>
            <span className="message">{item.name}</span>
            <span className="message">{item.email}</span>
            <span className="message">{item.message}</span>
            <span className={item.status === "read" ? "read" : "unread"}>
              {item.status}
            </span>

            <div className="actions">
              <button 
              className="view"
              onClick={() => {
                setShowModal(true)
                setSelectedContact(item);
              }}
              >
                <Eye size={16} />
              </button>
              <button 
              className="delete"
              onClick={() => openDeleteModal(index)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
      {showModal && selectedContact && (
        <div className="contact-modal-overlay">
          <div className="contact-modal">
            <h3>Contact Details</h3>

            <p><strong>Name:</strong> {selectedContact.name}</p>
            <p><strong>Email:</strong> {selectedContact.email}</p>
            <p><strong>Message:</strong> {selectedContact.message}</p>
            
            <div className="contact-modal-btn">
              <Button 
              variant="destructive"
              onClick={() => setShowModal(false)}>
                Close
              </Button>

              <Button
              variant="secondary"
              >
                Sent Reply
              </Button>

            </div>
          </div>
        </div>
      )}
      {deleteModal && (
        <div className="delete-modal-overlay">
          <div className="delete-modal">

            <h3>Delete Message?</h3>
            <p>
              Are you sure you want to delete this
              message?
            </p>

            <div className="modal-btns">

              <Button
                variant="destructive"
                onClick={() => setDeleteModal(false)}
              >
                Cancel
              </Button>

              <Button
                variant="secondary"
                onClick={() => {
                  if (deleteId !== null) {
                  handleDelete(deleteId);
                  }
                }}
              >
                Delete
              </Button>

            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Admincontact;