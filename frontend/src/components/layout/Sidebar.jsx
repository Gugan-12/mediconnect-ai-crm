import "./Sidebar.css";

import {

LayoutDashboard,

ClipboardList,

Users,

History

} from "lucide-react";

function Sidebar(){

    return(

        <aside className="sidebar">

            <h2>MediConnect AI</h2>

            <nav>

                <a href="/">

                    <LayoutDashboard size={20}/>

                    Dashboard

                </a>

                <a href="/interaction">

                    <ClipboardList size={20}/>

                    Log Interaction

                </a>

                <a href="/hcp">

                    <Users size={20}/>

                    HCP Directory

                </a>

                <a href="/history">

                    <History size={20}/>

                    History

                </a>

            </nav>

        </aside>

    )

}

export default Sidebar;