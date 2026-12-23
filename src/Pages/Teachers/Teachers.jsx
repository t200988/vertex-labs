import { useState } from "react";

import Header from "../../Components/Teachers/Header";
import Navbar from "../../Components/Layout/Navbar";
import TeacherCards from "../../Components/Common/TeacherCards";
import Pagination from "../../Components/Common/Pagination";
import Footer from "../../Components/Layout/Footer";

const Teachers = () => {
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");

  const [rowsPerPage, setRowsPerPage] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalTeachers, setTotalTeachers] = useState(0);

  const totalPages = Math.ceil(totalTeachers / (rowsPerPage || 16));

  return (
    <div
      dir="rtl"
      className="min-h-screen overflow-x-hidden bg-[#F7F9F9] text-[#202B2A] transition-colors duration-300 dark:bg-[#151c2b] dark:text-gray-100"
    >
      <Navbar />

      <main className="mx-auto w-full max-w-[1600px] px-3 pb-10 sm:px-5 sm:pb-14 md:px-8 lg:px-12">
        <section className="pt-3 sm:pt-5 lg:pt-7">
          <Header
            search={search}
            setSearch={setSearch}
            setSubmittedSearch={setSubmittedSearch}
            rowsPerPage={rowsPerPage}
            setRowsPerPage={(value) => {
              setRowsPerPage(value);
              setCurrentPage(1);
            }}
          />
        </section>

        <section className="mt-5 min-w-0 sm:mt-7 lg:mt-9">
          <TeacherCards
            submittedSearch={submittedSearch}
            rowsPerPage={rowsPerPage}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            setTotalTeachers={setTotalTeachers}
          />
        </section>

        {totalPages > 1 && (
          <div className="mt-7 flex justify-center overflow-x-auto pb-2 sm:mt-10">
            <Pagination
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              totalPages={totalPages}
            />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Teachers;
