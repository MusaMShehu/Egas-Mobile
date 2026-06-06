import { useState, useCallback } from 'react';

export function usePagination(initialLimit = 10) {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(initialLimit);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const handlePageChange = useCallback((newPage) => {
    setPage(newPage);
  }, []);

  const handleLimitChange = useCallback((newLimit) => {
    setLimit(newLimit);
    setPage(1);
  }, []);

  const updatePagination = useCallback((paginationData) => {
    if (paginationData) {
      setTotalPages(paginationData.pages || 1);
      setTotal(paginationData.total || 0);
      setPage(paginationData.current || 1);
    }
  }, []);

  const resetPagination = useCallback(() => {
    setPage(1);
    setLimit(initialLimit);
    setTotalPages(1);
    setTotal(0);
  }, [initialLimit]);

  return {
    page,
    limit,
    totalPages,
    total,
    handlePageChange,
    handleLimitChange,
    updatePagination,
    resetPagination,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
    isFirstPage: page === 1,
    isLastPage: page >= totalPages,
  };
}