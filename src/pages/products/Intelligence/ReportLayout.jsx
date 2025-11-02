// src/pages/products/intelligence/ReportLayout.jsx
import { Link } from "react-router-dom";

function ReportLayout({ title, description, children }) {
  return (
    <div className="p-8 max-w-[90rem] mx-auto">
      {/* Heading */}
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
          {title}
        </h1>

        {/* 🔹 Render Quill HTML properly */}
        <div
          className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed prose prose-blue"
          dangerouslySetInnerHTML={{ __html: description || "" }}
        />
      </header>

      {/* Main content */}
      <section className="space-y-16">{children}</section>


    </div>
  );
}

export default ReportLayout;
