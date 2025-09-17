import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom'; // Untuk matcher seperti .toBeInTheDocument
import App from './App';
import { useCounterStore } from './stores/counterStore';

describe('App', () => {
  // Reset Zustand state sebelum setiap tes
  beforeEach(() => {
    useCounterStore.setState({ count: 0 });
  });

  it('renders the counter app with initial count', () => {
    render(<App />);
    expect(screen.getByText('Counter App')).toBeInTheDocument();
    expect(screen.getByTestId('count-value')).toHaveTextContent('0');
  });

  it('increments the counter when increment button is clicked', () => {
    render(<App />);
    const incrementButton = screen.getByTestId('increment-button');
    fireEvent.click(incrementButton);
    expect(screen.getByTestId('count-value')).toHaveTextContent('1');
  });

  it('decrements the counter when decrement button is clicked', () => {
    render(<App />);
    const incrementButton = screen.getByTestId('increment-button');
    fireEvent.click(incrementButton); // Set count to 1 first
    const decrementButton = screen.getByTestId('decrement-button');
    fireEvent.click(decrementButton);
    expect(screen.getByTestId('count-value')).toHaveTextContent('0');
  });

  it('resets the counter when reset button is clicked', () => {
    render(<App />);
    const incrementButton = screen.getByTestId('increment-button');
    fireEvent.click(incrementButton);
    fireEvent.click(incrementButton); // Count is 2
    const resetButton = screen.getByTestId('reset-button');
    fireEvent.click(resetButton);
    expect(screen.getByTestId('count-value')).toHaveTextContent('0');
  });
});