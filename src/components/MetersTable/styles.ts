import styled from 'styled-components';

export const Page = styled.div`
  min-height: 100vh;
  padding: 32px 40px 24px;
  background: #f5f7fa;
  font-family: 'Roboto', sans-serif;
  color: #1a1a1a;
  box-sizing: border-box;
`;

export const Title = styled.h1`
  margin: 0 0 16px;
  font-size: 20px;
  font-weight: 600;
`;

export const TableCard = styled.div`
  background: #fff;
  border: 1px solid #e3e8ef;
  border-radius: 4px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  max-height: calc(100vh - 140px);
`;

export const TableScroll = styled.div`
  overflow: auto;
  flex: 1;
`;

export const Table = styled.table`
  width: 100%;
  min-width: 1200px;
  border-collapse: collapse;
  table-layout: fixed;
`;

export const Thead = styled.thead`
  position: sticky;
  top: 0;
  z-index: 1;
  background: #fafbfc;
`;

export const Th = styled.th`
  padding: 12px 16px;
  text-align: left;
  font-size: 13px;
  font-weight: 500;
  color: #8a94a3;
  border-bottom: 1px solid #e9edf2;
  white-space: nowrap;

  &:nth-child(1) {
    width: 64px;
  }
  &:nth-child(2) {
    width: 100px;
  }
  &:nth-child(3) {
    width: 120px;
  }
  &:nth-child(4) {
    width: 120px;
  }
  &:nth-child(5) {
    width: 150px;
  }
  /* nth-child(6) is the address column — it absorbs the remaining width. */
  &:nth-child(7) {
    width: 220px;
  }
  &:nth-child(8) {
    width: 56px;
  }
`;

export const Td = styled.td`
  padding: 12px 16px;
  font-size: 14px;
  vertical-align: middle;
  border-bottom: 1px solid #f0f2f5;
  word-break: break-word;

  /* Keep the row number on a single line (e.g. 4-digit numbers like 1393). */
  &:first-child {
    white-space: nowrap;
    color: #8a94a3;
  }
`;

export const Row = styled.tr`
  background: #fff;
  transition: background 0.15s ease;

  &:hover {
    background: #f7f9fb;
  }
`;

export const TypeCell = styled.div`
  display: flex;
  align-items: center;
  font-weight: 500;
`;

export const RowActions = styled.td`
  width: 56px;
  padding: 0 8px;
  text-align: right;
  border-bottom: 1px solid #eef2f7;
`;

export const DeleteButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: #c62828;
  cursor: pointer;
  opacity: 0;
  transition:
    opacity 0.15s ease,
    background 0.15s ease,
    color 0.15s ease;

  ${Row}:hover & {
    opacity: 1;
  }

  /* show subtle red background on hover while keeping icon red */
  &:hover {
    background: rgba(198, 40, 40, 0.08);
    color: #b71c1c;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 16px 20px;
  border-top: 1px solid #e3e8ef;
  background: #fff;
`;

export const Pagination = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;

export const PageButton = styled.button<{ $active?: boolean }>`
  min-width: 36px;
  height: 36px;
  padding: 0 8px;
  border: 1px solid ${({ $active }) => ($active ? '#90caf9' : '#e3e8ef')};
  border-radius: 4px;
  background: ${({ $active }) => ($active ? '#e3f2fd' : '#fff')};
  color: #1a1a1a;
  font-size: 14px;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: #f5f5f5;
  }

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
`;

export const StatusMessage = styled.p`
  padding: 24px;
  text-align: center;
  color: #5c6b7a;
`;

export const ErrorMessage = styled(StatusMessage)`
  color: #c62828;
`;
