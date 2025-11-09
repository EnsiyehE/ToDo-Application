import {FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface PaginationProps {
 currentPage: number;
 onPageChange?: (page: number) => void;
 previous?: string | null | undefined;
 next?: string | null | undefined;
}


export const  Pagination = ({currentPage, onPageChange, next, previous} : PaginationProps )  => {

  if(!onPageChange){
    return null;
  }
  return (
    <div className="flex justify-center gap-2 mt-5">
      <button
        className={`pagination-button ${previous === null ? "opacity-50 cursor-not-allowed" : ""}`}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={previous === null}
      >
        <FaChevronLeft />
      </button>

      <span className="w-8 h-8 flex items-center justify-center">{currentPage}</span>
 
      <button
        className={`pagination-button ${next === null ? "opacity-50 cursor-not-allowed" : ""}`}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={next === null}
        >
        <FaChevronRight />
      </button>
    </div>
  );
};


export default Pagination;