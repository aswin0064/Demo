import { Pencil, Plus, Trash2, X } from "lucide-react";
import { Button } from "../../Components/Button";
import "../../Components/Styles/Adminblog/Adminblog.scss"
import { useEffect, useState } from "react";
import { Input } from "../../Components/Input";
import { useNavigate } from "react-router-dom";

interface Blog {
    id: number;
    image: string;
    title: string;
    description: string;
    status: string;
}
const Adminblog = () => {
    const [blog, setBlog] = useState<Blog[]>([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    status: "Active",
    });
    const [editingId, setEditingId] = useState<number | null>(null);
    const navigate = useNavigate();
    
    useEffect (() => {
        const storedblog = JSON.parse(
            localStorage.getItem("blog") || "[]"
        );
        setBlog(storedblog);

    }, []);

    const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      const imageUrl = URL.createObjectURL(file);

      setFormData({
        ...formData,
        image: imageUrl,
      });
    }
  };

    const openDeleteModal = (id: number) => {
        setDeleteId(id);
        setDeleteModal(true);
    };
    
    const handleEdit = (item: Blog) => {
        setFormData(item);
        setEditingId(item.id);
        setModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const oldblog = JSON.parse(localStorage.getItem("blog") || "[]")

    if(!editingId !== null) {
      const updatedblog = oldblog.map((item: any) => 
      item.id === editingId
    ? {
        ...item,
        ...formData,
      }
    : item 
    );
      localStorage.setItem(
      "blog",
      JSON.stringify(updatedblog)
    )

    alert("Blog Updated successfully");
    navigate("/adminpanel/adminblog");

    } else {

    const newblog = {
      id: Date.now(),
      title: formData.title,
      description: formData.description,
      image: formData.image,
      status: formData.status,
      date: new Date().toLocaleDateString(),
    }

    const updatedblog = [...oldblog, newblog];

    localStorage.setItem(
      "blog",
      JSON.stringify(updatedblog)
    );

    alert("Blog Added Successfully")

    navigate("/adminpanel/adminblog");

    setFormData ({
      title: "",
      description: "",
      image: "",
      status: "Active",
    })

  };
}
    const handledelete = () => {
        if(deleteId === null) return;

        const updatedblog = blog.filter(
            (item) => item.id !== deleteId
        );

        setBlog(updatedblog);

        localStorage.setItem(
            "blog",
            JSON.stringify(updatedblog)
        );
        
        setDeleteModal(false);
        setDeleteId(null);
    };

    return (
        <>
        <section>
            <div className="adminblog">
                <h2>
                    Manage Blogs
                </h2>
                <Button
                className="adminblog-btn"
                variant="secondary"
                startIcon={<Plus /> }
                onClick={() => setModalOpen(true)}
                >
                    Add New Blog
                </Button>
            </div>
            <div className="adminblog-grid">
                {blog.map((item,index) => (
                    <div key={index} className="adminblog-card">
                        <img src={item.image} />
                        <div className="adminblog-card-content">
                            <div>
                                <h4>{item.title}</h4>
                                <p>{item.description}</p>
                            </div>
                            <div>
                                <span>{item.status}</span>
                            </div>
                        </div>
                        <div className="adminblog-card-btn">
                            <button 
                            className="edit"
                            onClick={() => handleEdit(item)}
                            >
                                <Pencil />
                            </button>
                            <button 
                            className="delete"
                            onClick={() => openDeleteModal(item.id)}
                            >
                                <Trash2 />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            {modalOpen && (
                <div className="adminblog-modaloverlay">
                    <div className="adminblog-modal">
                        <div className="adminblog-modal-header">
                            <h3>{ editingId !== null ? "Edit Blog" : "Add New Blog" }</h3>
                            <button onClick={() => setModalOpen(false)}><X /></button>
                        </div>

                        <form className="adminblog-modal-form" onSubmit={handleSubmit}>
                            <div className="form-section">
                                <label>Blog Title</label>
                                <Input 
                                variant="primary"
                                type="text"
                                name="title"
                                placeholder="Enter blog title"
                                value={formData.title}
                                onChange={handleChange}
                                />
                            </div>
                            <div className="form-section">
                                <label>Status</label>
                                <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                required
                                >
                                    <option value="">Select Status</option>
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>
                            <div className="form-section">
                                <label>Description</label>
                                <textarea 
                                name="description"
                                rows={4}
                                placeholder="Enter description"
                                value={formData.description}
                                onChange={handleChange}
                                />
                            </div>
                            <div className="form-section">
                                <label>Upload Image</label>
                                <Input 
                                variant="primary"
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                />
                            </div>
                            <div className="adminblog-modal-btn">
                                <Button
                                type="button"
                                variant="destructive"
                                onClick={() => setModalOpen(false)}
                                >
                                    Cancel
                                </Button>
                                <Button
                                variant="primary"
                                type="submit"
                                >
                                    {editingId !== null ? "Update Blog" : "Save Blog"}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {deleteModal && (
                <div className="delete-modal-overlay">
                    <div className="delete-modal">

                        <h3>Delete Blog?</h3>
                        <p>
                            Are you sure you want to delete this
                            blog?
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
                        onClick={handledelete}
                        >
                            Delete
                        </Button>

                    </div>
                </div>
            </div>
        )}
        </section>
        </>
    )
}

export default Adminblog;