/**
 * Mock address data for prototype address autocomplete.
 *
 * These suggestions simulate what a real Google Maps autocomplete
 * would return. The list is filtered client-side based on user input.
 */

import type {TAddress} from './types'

export interface MockAddressSuggestion {
  /** The display label shown in the dropdown */
  label: string
  /** The full parsed address */
  address: TAddress
  /** A unique identifier (simulates Google Place ID) */
  placeId: string
}

export const MOCK_ADDRESS_SUGGESTIONS: MockAddressSuggestion[] = [
  {
    label: '123 Main Street, San Francisco, CA 94105',
    address: {
      address1: '123 Main Street',
      address2: '',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94105',
      country: 'US',
    },
    placeId: 'mock-place-1',
  },
  {
    label: '123 Broadway, New York, NY 10006',
    address: {
      address1: '123 Broadway',
      address2: '',
      city: 'New York',
      state: 'NY',
      postalCode: '10006',
      country: 'US',
    },
    placeId: 'mock-place-2',
  },
  {
    label: '456 Market Street, San Francisco, CA 94105',
    address: {
      address1: '456 Market Street',
      address2: '',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94105',
      country: 'US',
    },
    placeId: 'mock-place-3',
  },
  {
    label: '789 Mission Street, Suite 200, San Francisco, CA 94103',
    address: {
      address1: '789 Mission Street',
      address2: 'Suite 200',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94103',
      country: 'US',
    },
    placeId: 'mock-place-4',
  },
  {
    label: '1 Infinite Loop, Cupertino, CA 95014',
    address: {
      address1: '1 Infinite Loop',
      address2: '',
      city: 'Cupertino',
      state: 'CA',
      postalCode: '95014',
      country: 'US',
    },
    placeId: 'mock-place-5',
  },
  {
    label: '1600 Amphitheatre Parkway, Mountain View, CA 94043',
    address: {
      address1: '1600 Amphitheatre Parkway',
      address2: '',
      city: 'Mountain View',
      state: 'CA',
      postalCode: '94043',
      country: 'US',
    },
    placeId: 'mock-place-6',
  },
  {
    label: '350 5th Avenue, New York, NY 10118',
    address: {
      address1: '350 5th Avenue',
      address2: '',
      city: 'New York',
      state: 'NY',
      postalCode: '10118',
      country: 'US',
    },
    placeId: 'mock-place-7',
  },
  {
    label: '1234 Elm Street, Austin, TX 78701',
    address: {
      address1: '1234 Elm Street',
      address2: '',
      city: 'Austin',
      state: 'TX',
      postalCode: '78701',
      country: 'US',
    },
    placeId: 'mock-place-8',
  },
  {
    label: '500 Terry Francine Street, San Francisco, CA 94158',
    address: {
      address1: '500 Terry Francine Street',
      address2: '',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94158',
      country: 'US',
    },
    placeId: 'mock-place-9',
  },
  {
    label: '221B Baker Street, London, UK',
    address: {
      address1: '221B Baker Street',
      address2: '',
      city: 'London',
      state: '',
      postalCode: 'NW1 6XE',
      country: 'GB',
    },
    placeId: 'mock-place-10',
  },
]

/**
 * Filter mock suggestions based on user input text.
 * Simulates the behavior of Google Maps autocomplete filtering.
 */
export function filterMockSuggestions(inputText: string): MockAddressSuggestion[] {
  if (!inputText.trim()) {
    return []
  }

  const query = inputText.toLowerCase()
  return MOCK_ADDRESS_SUGGESTIONS.filter(suggestion =>
    suggestion.label.toLowerCase().includes(query),
  )
}
