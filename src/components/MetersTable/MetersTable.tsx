import { observer } from 'mobx-react-lite';
import { useEffect } from 'react';
import { useStore } from '../../stores/StoreContext';
import { formatAreaAddress } from '../../utils/address';
import {
  formatAutomatic,
  formatInitialValues,
  formatInstallationDate,
  getMeterTypeLabel,
} from '../../utils/format';
import { MeterTypeIcon } from '../icons/MeterTypeIcon';
import type { MeterType } from '../../stores/MetersStore';
import { Pagination } from './Pagination';
import {
  DeleteButton,
  ErrorMessage,
  Footer,
  Page,
  Row,
  RowActions,
  StatusMessage,
  Table,
  TableCard,
  TableScroll,
  Td,
  Th,
  Thead,
  Title,
  TypeCell,
} from './styles';

export const MetersTable = observer(function MetersTable() {
  const { meters: metersStore, areaCache } = useStore();
  const { meters, page, pageCount, status, errorMessage, deletingId, offset } =
    metersStore;

  const isLoading = status === 'loading';

  // Load addresses for the meters currently on screen. This runs separately from
  // the meters request, so meters can be (and are) fetched without apartments.
  const areaIdsKey = metersStore.areaIds.join(',');
  useEffect(() => {
    if (metersStore.areaIds.length > 0) {
      void areaCache.loadAreasForIds(metersStore.areaIds);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [areaIdsKey]);

  return (
    <Page>
      <Title>Список счётчиков</Title>
      <TableCard>
        <TableScroll>
          <Table>
            <Thead>
              <tr>
                <Th>№</Th>
                <Th>Тип</Th>
                <Th>Дата установки</Th>
                <Th>Автоматический</Th>
                <Th>Текущие показания</Th>
                <Th>Адрес</Th>
                <Th>Примечание</Th>
                <Th aria-label="Действия" />
              </tr>
            </Thead>
            <tbody>
              {status === 'error' && (
                <tr>
                  <td colSpan={8}>
                    <ErrorMessage>{errorMessage}</ErrorMessage>
                  </td>
                </tr>
              )}
              {status !== 'error' && isLoading && meters.length === 0 && (
                <tr>
                  <td colSpan={8}>
                    <StatusMessage>Загрузка…</StatusMessage>
                  </td>
                </tr>
              )}
              {meters.map((meter: MeterType, index: number) => (
                <Row key={meter.id}>
                  <Td>{offset + index + 1}</Td>
                  <Td>
                    <TypeCell>
                      <MeterTypeIcon meterType={meter.meter_type} />
                      {getMeterTypeLabel(meter.meter_type)}
                    </TypeCell>
                  </Td>
                  <Td>{formatInstallationDate(meter.installation_date)}</Td>
                  <Td>{formatAutomatic(meter.is_automatic)}</Td>
                  <Td>{formatInitialValues(meter.initial_values)}</Td>
                  <Td>
                    {formatAreaAddress(areaCache.getArea(meter.area))}
                  </Td>
                  <Td>{meter.description || '—'}</Td>
                  <RowActions>
                    <DeleteButton
                      type="button"
                      title="Удалить"
                      disabled={deletingId === meter.id}
                      onClick={() => metersStore.deleteMeterById(meter.id)}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden
                      >
                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                      </svg>
                    </DeleteButton>
                  </RowActions>
                </Row>
              ))}
            </tbody>
          </Table>
        </TableScroll>
        <Footer>
          <Pagination
            page={page}
            pageCount={pageCount}
            disabled={isLoading}
            onPageChange={(nextPage) => metersStore.loadPage(nextPage)}
          />
        </Footer>
      </TableCard>
    </Page>
  );
});
