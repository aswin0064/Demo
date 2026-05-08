import { Briefcase, Ellipsis, Eye, FileText, Mail } from "lucide-react";
import "../../Components/Styles/Adminpanel/Adminhome.scss";

const Adminhome = () => {
    const stats = [
        {icon: Briefcase, title: "Total Services", count: "12", color: "rgb(238, 51, 51)"},
        {icon: FileText, title: "Total Blog", count: "08", color: "rgb(83, 136, 15)"},
        {icon: Mail, title: "New Inquiries", count: "05", color: "rgb(28, 146, 182)"},
        {icon: Eye, title: "Total Visitors", count: "1,200", color: "rgb(216, 205, 54)"},
    ]
    const activities = [
    {
        title: "New contact inquiry received",
        time: "2 mins ago",
        status: "pending",
    },
    {
       title: "Blog post updated successfully",
       time: "1 hour ago",
       status: "updated",
    },
    {
       title: "New service added",
       time: "Yesterday",
       status: "success",
    },
   ];
    return (
        <>
        <section className="adminhome">
            <div className="adminhome-header">
                <h2>Welcome back Admin</h2>
                <p>
                    Here is what is happening with your VG Nair community today.
                </p>
            </div>
            <div className="adminhome-grid">
                {stats.map((item, index) => {
                    const Icon = item.icon;
                    return (
                    <div key={index} className="adminhome-grid-card">
                        <div>
                            <p>{item.title}</p>
                            <h3>{item.count}</h3>
                        </div>
                        <div>
                            <Icon color={item.color}/>
                        </div>
                    </div>
                    );
                })}
            </div>
            <div className="adminhome-activity">
                <h3>Recent Activity</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Activity</th>
                            <th>Status</th>
                            <th>Timestamp</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {activities.map((item, index) => (
                            <tr key={index}>
                                <td>{item.title}</td>
                                <td>
                                    <span className={`status-badge status-${item.status}`}>
                                        {item.status}
                                    </span>
                                </td>
                                <td>{item.time}</td>
                                <td><Ellipsis /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
        </>
    )
}

export default Adminhome;