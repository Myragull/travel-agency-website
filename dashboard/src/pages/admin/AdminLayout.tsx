import { Outlet } from "react-router-dom";
import { SidebarComponent } from "@syncfusion/ej2-react-navigations";
import { MobileSidebar, NavItems } from "../../components";

function AdminLayout() {
  return (
    <div className="admin-layout ">
      <MobileSidebar />
        <aside className="w-full max-w-[270px] hidden lg:block">
         <SidebarComponent className="w-full max-w-[270px] hidden lg:block">
            <NavItems/>
         </SidebarComponent>
        </aside>
        <aside className="children">
            <Outlet />
        </aside>
    </div>
  )
}

export default AdminLayout;