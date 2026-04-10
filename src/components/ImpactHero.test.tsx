import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ImpactHero from './ImpactHero';

describe('ImpactHero Component', () => {
  it('renders correctly with given props', () => {
    render(<ImpactHero total={0.5} period="This Week" />);
    
    // Check if period is rendered
    expect(screen.getByText('This Week')).toBeInTheDocument();
    
    // Check if carbon value is rendered (assuming formatCarbon adds 'kg')
    // Let's check for the numeric value at least
    expect(screen.getByText(/0\.5/)).toBeInTheDocument();
  });

  it('calculates equivalents correctly', () => {
    // 0.5 kg * 5 km/kg = 2.5 km
    // 0.5 kg * 120 phones/kg = 60 phones
    render(<ImpactHero total={0.5} period="Today" />);
    
    expect(screen.getByText(/2\.5 km/)).toBeInTheDocument();
    expect(screen.getByText(/60 phones/)).toBeInTheDocument();
  });
});
