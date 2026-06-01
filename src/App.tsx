import { observer } from 'mobx-react-lite';
import { useEffect, useMemo } from 'react';
import { MetersTable } from './components/MetersTable/MetersTable';
import { createRootStore } from './stores/RootStore';
import { StoreContext } from './stores/StoreContext';

const AppInner = observer(function AppInner() {
  const store = useMemo(() => createRootStore(), []);

  useEffect(() => {
    void store.meters.loadPage(1);
  }, [store]);

  return (
    <StoreContext.Provider value={store}>
      <MetersTable />
    </StoreContext.Provider>
  );
});

export default function App() {
  return <AppInner />;
}
