import { useEffect, useState } from "react";
import { Button } from "../../Components/Button";
import "../../Components/Styles/Adminservice/Addservice.scss";
import { ImagePlus } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

const Addservice = () => {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    image: "",
    status: "Active",
  });
  
  const { id } = useParams();
  const navigate = useNavigate();
  const [preview, setPreview] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onloadend = () => {
    setFormData((prev) => ({
      ...prev,
      image: reader.result as string,
    }));
  };

  reader.readAsDataURL(file);
};

  useEffect(() => {
    if(!id) return;

    const storedservices = JSON.parse(localStorage.getItem("services") || "[]" );

    const selectedservices = storedservices.find(
      (item:any) => item.id === Number(id)
    );

    if(selectedservices) {
      setFormData(selectedservices);
      setPreview(selectedservices.image);
      }
    }, [id]);

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const oldservices = JSON.parse(localStorage.getItem("services") || "[]")

    if(id) {
      const updatedservices = oldservices.map((item: any) => 
      item.id === Number(id)
    ? {
      ...formData,
      id: Number(id),
      date: new Date().toLocaleDateString(),
      }
    : item 
    );
      localStorage.setItem(
      "services",
      JSON.stringify(updatedservices)
    )

    alert("Service Updated");
    navigate("/adminpanel/adminservice");

    } else {

    const newservice = {
      id: Date.now(),
      title: formData.title,
      category: formData.category,
      description: formData.description,
      image: formData.image,
      status: formData.status,
      date: new Date().toLocaleDateString(),
    }

    const updatedservices = [...oldservices, newservice];

    localStorage.setItem(
      "services",
      JSON.stringify(updatedservices)
    );

    alert("Service Added")

    navigate("/adminpanel/adminservice");

    setFormData ({
      title: "",
      category: "",
      description: "",
      image: "",
      status: "Active",
    })

    setPreview(null);
  };
}

  return (
    <div className="addservice">
      <h2>{id ? "Edit Service" : "Add New Service"}</h2>

      <form onSubmit={handleSubmit}>

        <div className="image-upload">
          <label htmlFor="imageInput" className="upload-box">
            {preview ? (
              <img src={preview} alt="preview" className="preview-img" />
            ) : (
              <>
                <ImagePlus size={40} />
                <p>Click to upload</p>
              </>
            )}
          </label>

          <input
            type="file"
            id="imageInput"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>
        
        <div className="addservice-form">
        <div className="form-group">
          <label>Service Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Enter Service Title"
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Maritime Law">Maritime Law</option>
            <option value="Corporate Governance">Corporate Governance</option>
            <option value="Litigation">Litigation</option>
            <option value="Labour Law">Labour Law</option>
            <option value="IP & Tech">IP & Tech</option>
          </select>
        </div>

        <div className="form-group">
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

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            rows={5}
            value={formData.description}
            onChange={handleChange}
            required
            placeholder="Please do something..."
          />
        </div>
        </div>

        <div className="button-group">
          <Button 
          type="button" 
          variant="destructive"
          onClick={() => navigate("/adminpanel/adminservice")}
          >
            Cancel
          </Button>

          <Button type="submit" variant="secondary">
            {id ? "Update Service" : "Add Service"}
          </Button>
        </div>

      </form>
    </div>
  );
};

export default Addservice;