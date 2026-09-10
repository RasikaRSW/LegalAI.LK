import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Header from '../../components/Header';

// Next router mock shouldn't be strictly necessary since we use standard Links
// but often standard Link testing wants a wrapper or we just check the href attribute.

describe('Header Component', () => {
  const onToggleLangMock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with English language prop', () => {
    render(<Header lang="en" onToggleLang={onToggleLangMock} />);
    
    // Check main title
    expect(screen.getByAltText('LegalLK.AI')).toBeInTheDocument();
    
    // Check English navigation elements
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Documents')).toBeInTheDocument();

    // Check language toggle shows Sinhala prompt
    expect(screen.getByText('සිං')).toBeInTheDocument();
  });

  it('renders correctly with Sinhala language prop', () => {
    render(<Header lang="si" onToggleLang={onToggleLangMock} />);
    
    // Check main title (using Image Alt text since the text is split across spans)
    expect(screen.getByAltText('LegalLK.AI')).toBeInTheDocument();
    
    // Check Sinhala navigation elements
    expect(screen.getByText('මුල් පිටුව')).toBeInTheDocument();
    expect(screen.getByText('ලේඛන')).toBeInTheDocument();

    // Check language toggle shows English prompt
    expect(screen.getByText('EN')).toBeInTheDocument();
  });

  it('calls onToggleLang when language toggle button is clicked', () => {
    render(<Header lang="en" onToggleLang={onToggleLangMock} />);
    
    const toggleButton = screen.getByText('සිං').closest('button');
    expect(toggleButton).toBeInTheDocument();
    
    if(toggleButton) fireEvent.click(toggleButton);
    
    expect(onToggleLangMock).toHaveBeenCalledTimes(1);
  });
});
