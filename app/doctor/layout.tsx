

import DoctorLayout from "@/components/DoctorComponents/DoctorLayout/DoctorLayout";



export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <div>
      <DoctorLayout>{children}</DoctorLayout>
    </div>
  );
}