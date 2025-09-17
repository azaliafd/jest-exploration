import { act } from 'react'; // Penting untuk Zustand/React Testing Library
import { useCounterStore } from './counterStore';

// Reset state setelah setiap tes untuk memastikan isolasi
afterEach(() => {
  useCounterStore.setState({ count: 0 });
});

describe('counterStore', () => {
  it('should increment the count', () => {
    act(() => {
      useCounterStore.getState().increment();
    });
    expect(useCounterStore.getState().count).toBe(1);
  });

  it('should decrement the count', () => {
    act(() => {
      useCounterStore.getState().increment(); // Start with 1
      useCounterStore.getState().decrement();
    });
    expect(useCounterStore.getState().count).toBe(0);
  });

  it('should reset the count', () => {
    act(() => {
      useCounterStore.getState().increment();
      useCounterStore.getState().increment(); // Count is 2
      useCounterStore.getState().reset();
    });
    expect(useCounterStore.getState().count).toBe(0);
  });
});