import { ReactNode } from "react";
import Sidebar from "./overview/Slidebar";
import ProtectedRoute from "@/components/ProtectedRoute/ProtectedRoute";


export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      

      <main className={`
        flex-1 
        transition-all duration-300
       
        w-full 
      `}>
   
        <div className="lg:hidden  h-12"></div>
        
        <div className="">
           <ProtectedRoute>
            {children}
          </ProtectedRoute>
          
        </div>
      </main>
    </div>
  )
}
