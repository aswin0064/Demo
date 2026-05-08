import { Search } from "lucide-react"
import { Button } from "../../Components/Button"
import { Input } from "../../Components/Input"

const Sidebar = () => {
  return (
    <div className="blog-sidebar">
      <Input 
      variant="icon" 
      endIcon={<Search />}
      type="text" 
      placeholder="Search the Archive..." />

      <div className="subscribe-box">
        <h4>Monday Dispatch</h4>
        <p>The week's essential legal intelligence.</p>
        <Input 
        variant="primary" 
        type="email" 
        placeholder="Professional Email" />
        <Button
        variant="secondary"
        className="btn"
        >
          Subscribe
        </Button>
      </div>
    </div>
  )
}

export default Sidebar;