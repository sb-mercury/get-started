export type W9Status =
  | 'invalid_state'
  | 'missing_address'
  | 'missing'
  | 'requested'
  | 'received';

export type Form1099Status = 'no_payments' | 'unassigned';

export interface TaxRecipient {
  id: string;
  name: string;
  w9Status: W9Status;
  nec1099: number | null;
  misc1099: number | null;
  necStatus?: Form1099Status;
  miscStatus?: Form1099Status;
}

export const taxRecipients: TaxRecipient[] = [
  {
    id: '1',
    name: 'Sarah Invalid State',
    w9Status: 'invalid_state',
    nec1099: 6000,
    misc1099: 2208.94,
  },
  {
    id: '2',
    name: 'Tom Missing State',
    w9Status: 'missing_address',
    nec1099: 8765.43,
    misc1099: null,
  },
  {
    id: '3',
    name: 'Liam Carter',
    w9Status: 'missing',
    nec1099: 4500,
    misc1099: 1200,
  },
  {
    id: '4',
    name: 'Sophia Bennet',
    w9Status: 'missing',
    nec1099: null,
    misc1099: null,
    necStatus: 'no_payments',
    miscStatus: 'no_payments',
  },
  {
    id: '5',
    name: 'Ava Johnson',
    w9Status: 'missing',
    nec1099: 3200,
    misc1099: null,
  },
  {
    id: '6',
    name: 'Noah Miller',
    w9Status: 'missing',
    nec1099: null,
    misc1099: null,
    necStatus: 'unassigned',
    miscStatus: 'unassigned',
  },
  {
    id: '7',
    name: 'Emma Davis',
    w9Status: 'requested',
    nec1099: 5100,
    misc1099: 890.5,
  },
  {
    id: '8',
    name: 'Bob Padilla',
    w9Status: 'received',
    nec1099: 12000,
    misc1099: 3400,
  },
  {
    id: '9',
    name: 'Pam Barnes',
    w9Status: 'received',
    nec1099: 7650,
    misc1099: 2100,
  },
  {
    id: '10',
    name: 'Fernando Bowen',
    w9Status: 'received',
    nec1099: 9800,
    misc1099: null,
  },
  {
    id: '11',
    name: 'Carlos Holmes',
    w9Status: 'received',
    nec1099: 15400,
    misc1099: 4200,
  },
];
