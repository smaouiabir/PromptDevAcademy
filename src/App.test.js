// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders PromptDevAcademy title', () => {
    render(<App />);
    const titleElement = screen.getByText(/PromptDevAcademy/i);
    expect(titleElement).toBeInTheDocument();
});
