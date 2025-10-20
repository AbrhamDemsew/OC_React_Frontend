import React from "react";
import "@/styles/globals.css";
import { TeacherSidebar } from "@/components/teacher/teacher-sidebar";
import { TeacherHeaderActions } from "@/components/teacher/header-actions";
import { Outlet } from 'react-router-dom'

export const metadata = {
  title: "Teacher - Oromia College",
};

export default function TeacherLayout({ children }: { children?: React.ReactNode } = {}) {
  return (
    <div className="min-h-screen bg-background">
      <TeacherSidebar />

      {/* Top-right header actions - fixed so visible on all pages */}
      <div className="fixed top-3 right-4 z-50 hidden lg:flex">
        <TeacherHeaderActions />
      </div>

      <main className="lg:ml-[260px]">
        <div className="px-4 py-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
