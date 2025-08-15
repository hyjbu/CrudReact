import { Link } from "react-router-dom"
import "./index.css"

function Sidebar() {
    return (
            <div class="size">
                <ul>
                  <li><Link exact to = "/">HOME</Link></li>
                  <li><Link to = "/button">BUTTON</Link></li>
                  <li><Link to = "/select">SELECTION</Link></li>
                  <li><Link to = "/input" >INPUT</Link></li>
                </ul>
            </div>
          
    );
}

export default Sidebar;