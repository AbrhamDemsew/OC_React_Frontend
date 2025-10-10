import React from "react";
import "../globals.css";
import { TeacherSidebar } from "@/components/teacher/teacher-sidebar";

export const metadata = {
  title: "Teacher - Oromia College",
};

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <TeacherSidebar />
      <main className="lg:ml-[260px]">
        {children}
      </main>
    </div>
  );
}
