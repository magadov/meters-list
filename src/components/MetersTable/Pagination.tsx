import { PageButton, Pagination as PaginationWrap } from './styles';

interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

function buildPageItems(page: number, pageCount: number): (number | 'ellipsis')[] {
  if (pageCount <= 7) {
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }

  const items: (number | 'ellipsis')[] = [1];

  if (page > 3) {
    items.push('ellipsis');
  }

  const start = Math.max(2, page - 1);
  const end = Math.min(pageCount - 1, page + 1);

  for (let p = start; p <= end; p += 1) {
    items.push(p);
  }

  if (page < pageCount - 2) {
    items.push('ellipsis');
  }

  items.push(pageCount);
  return items;
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  disabled,
}: PaginationProps) {
  const items = buildPageItems(page, pageCount);

  return (
    <PaginationWrap>
      <PageButton
        type="button"
        disabled={disabled || page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Предыдущая страница"
      >
        ‹
      </PageButton>
      {items.map((item, index) =>
        item === 'ellipsis' ? (
          <PageButton key={`e-${index}`} type="button" disabled>
            …
          </PageButton>
        ) : (
          <PageButton
            key={item}
            type="button"
            $active={item === page}
            disabled={disabled}
            onClick={() => onPageChange(item)}
          >
            {item}
          </PageButton>
        )
      )}
      <PageButton
        type="button"
        disabled={disabled || page >= pageCount}
        onClick={() => onPageChange(page + 1)}
        aria-label="Следующая страница"
      >
        ›
      </PageButton>
    </PaginationWrap>
  );
}
