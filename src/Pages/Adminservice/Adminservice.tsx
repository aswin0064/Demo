import { Pencil, Plus, Trash2 } from "lucide-react"
import { Button } from "../../Components/Button"
import "../../Components/Styles/Adminservice/Adminservice.scss"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"

interface Servicetype {
    id: number;
    title: string;
    category: string;
    description: string;
    image: string;
    date: string;
    status: string;
}
const Adminservice = () => {
    const [services, setServices] = useState<Servicetype[]>([]);
    const [deleteModal, setDeleteModal] = useState(false);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const navigate = useNavigate();
    
    useEffect(() => {
    try {
      const storedservices = JSON.parse(
        localStorage.getItem("services") || "[]"
      );
      setServices(storedservices);
    } catch (error) {
      console.error("Invalid localStorage data");
      setServices([]);
    }
    }, []);

    const openDeleteModal = (id: number) => {
        setDeleteId(id);
        setDeleteModal(true);
    };

    const handledelete = () => {
        if(deleteId === null) return;

        const updatedservices = services.filter(
            (item) => item.id !== deleteId
        );

        setServices(updatedservices);

        localStorage.setItem(
            "services",
            JSON.stringify(updatedservices)
        );
        
        setDeleteModal(false);
        setDeleteId(null);
    };

    return (
        <>
        <section>
            <div className="adminservice">
                <h2>Manage Services</h2>
                <Button
                className="adminservice-btn"
                variant="secondary"
                startIcon={<Plus />}
                onClick={() => navigate("/adminpanel/addservice")}
                >
                    Add Service
                </Button>
            </div>
            <div className="adminservice-table">
                <table>
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Service Title</th>
                            <th>Category</th>
                            <th>Timestamp</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {services.map((item) => (
                            <tr key={item.id}>
                                <td>
                                    <img src={item.image} 
                                    alt=""
                                    width={80}
                                    />
                                </td>
                                <td>{item.title}</td>
                                <td>{item.category}</td>
                                <td>{item.date}</td>
                                <td>
                                    <span
                                        className={
                                            item.status === "Active"
                                            ? "active"
                                            : "inactive"
                                        }
                                    >
                                        {item.status}
                                    </span>
                                </td>
                                <td className="action-btn">
                                    <button 
                                    className="edit"
                                    onClick={() => navigate(
                                        `/adminpanel/addservice/${item.id}`
                                        )
                                    }
                                    >
                                        <Pencil />
                                    </button>
                                    <button 
                                    onClick={() => openDeleteModal(item.id)}
                                    className="delete"
                                    >
                                        <Trash2 />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {deleteModal && (
                <div className="delete-modal-overlay">
                    <div className="delete-modal">

                        <h3>Delete Service?</h3>
                        <p>
                            Are you sure you want to delete this
                            service?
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

export default Adminservice;