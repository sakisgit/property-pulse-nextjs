import Link from 'next/link';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// Page numbers to show, e.g. [1, '...', 4, 5, 6, '...', 10]
const getPageNumbers = (page, totalPages) => {
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }
  return pages;
};

const Pagination = ({ page, pageSize, totalItems }) => {
  const totalPages = Math.ceil(totalItems / pageSize);

  if (totalPages <= 1) return null;

  const href = (p) => `/properties?page=${p}`;
  const base =
    'flex items-center justify-center min-w-10 h-10 px-3 rounded-lg border text-sm font-medium';
  const idle = 'border-gray-300 bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600';
  const disabled = 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed';

  return (
    <nav
      aria-label='Pagination'
      className='flex flex-col items-center gap-3 my-10'
    >
      <div className='flex items-center gap-2'>
        {page > 1 ? (
          <Link href={href(page - 1)} className={`${base} ${idle}`} aria-label='Previous page'>
            <FaChevronLeft />
          </Link>
        ) : (
          <span className={`${base} ${disabled}`} aria-disabled='true'>
            <FaChevronLeft />
          </span>
        )}

        {getPageNumbers(page, totalPages).map((p, i) =>
          p === '...' ? (
            <span key={`dots-${i}`} className='px-2 text-gray-400'>
              …
            </span>
          ) : p === page ? (
            <span
              key={p}
              aria-current='page'
              className={`${base} border-blue-500 bg-blue-500 text-white`}
            >
              {p}
            </span>
          ) : (
            <Link key={p} href={href(p)} className={`${base} ${idle}`}>
              {p}
            </Link>
          )
        )}

        {page < totalPages ? (
          <Link href={href(page + 1)} className={`${base} ${idle}`} aria-label='Next page'>
            <FaChevronRight />
          </Link>
        ) : (
          <span className={`${base} ${disabled}`} aria-disabled='true'>
            <FaChevronRight />
          </span>
        )}
      </div>

      <p className='text-sm text-gray-500'>
        Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, totalItems)} of{' '}
        {totalItems} properties
      </p>
    </nav>
  );
};

export default Pagination;
