import type { Transaction } from "./types";

// GL Code options for categorization (used internally for transaction generation)
const glCodeOptions = [
  { value: '', label: '' },
  { value: 'bank-fees', label: 'Bank Fees' },
  { value: 'business-meals', label: 'Business Meals' },
  { value: 'cogs', label: 'COGS' },
  { value: 'credit-loan-payments', label: 'Credit & Loan Payments' },
  { value: 'employee-benefits', label: 'Employee Benefits' },
  { value: 'entertainment', label: 'Entertainment' },
  { value: 'financing-proceeds', label: 'Financing Proceeds' },
  { value: 'insurance', label: 'Insurance' },
  { value: 'interest-earned', label: 'Interest Earned' },
  { value: 'inventory-materials', label: 'Inventory & Materials' },
  { value: 'legal-professional', label: 'Legal & Professional Services' },
  { value: 'marketing-advertising', label: 'Marketing & Advertising' },
  { value: 'office-supplies-equipment', label: 'Office Supplies & Equipment' },
  { value: 'payment-processing-fees', label: 'Payment Processing Fees' },
  { value: 'payroll', label: 'Payroll' },
  { value: 'rent-utilities', label: 'Rent & Utilities' },
  { value: 'revenue', label: 'Revenue' },
  { value: 'shipping-postage', label: 'Shipping & Postage' },
  { value: 'software-subscriptions', label: 'Software & Subscriptions' },
  { value: 'taxes', label: 'Taxes' },
  { value: 'transfer', label: 'Transfer' },
  { value: 'travel-transportation', label: 'Travel & Transportation' },
];

// Names for generating realistic transactions
const vendorNames = [
  "Mercury Working Capital", "Acme Corp", "NASA", "Google", "Amazon AWS",
  "Stripe", "Gusto", "Office Stop Co.", "Trader John's", "Deli 77",
  "Lily's Eatery", "The Plant Organic Cafe", "Milgram Brokerage",
  "Monarch Books", "Tech Solutions Inc", "Design Studio Pro",
  "Cloud Services LLC", "Marketing Partners", "HR Solutions",
  "Insurance Co", "Bank of America", "Chase", "Wells Fargo"
];

const accountNames = [
  "Ops / Payroll", "AR", "Credit account", "Treasury", "Savings"
];

const cardHolders = [
  "Jane B.", "Landon S.", "Jessica A.", "Aluna T.", "Mike R."
];

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function formatDateISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Generate a random transaction
 */
function generateTransaction(id: string, date: Date): Transaction {
  const isIncoming = Math.random() > 0.55; // Slightly more outgoing
  const vendor = randomChoice(vendorNames);
  
  // Generate amount based on type
  let amount: number;
  const methodType = randomChoice(['loan', 'invoice', 'transfer', 'card'] as const);
  
  if (methodType === 'loan' || methodType === 'transfer') {
    // Larger amounts for loans and transfers
    amount = Math.round((Math.random() * 50000 + 5000) * 100) / 100;
  } else if (methodType === 'invoice') {
    // Medium amounts for invoices
    amount = Math.round((Math.random() * 10000 + 100) * 100) / 100;
  } else {
    // Smaller amounts for card transactions
    amount = Math.round((Math.random() * 500 + 5) * 100) / 100;
  }
  
  // Make negative for outgoing
  if (!isIncoming) {
    amount = -amount;
  }

  const transaction: Transaction = {
    id,
    date: formatDateISO(date),
    toFrom: {
      name: isIncoming ? `Payment from ${vendor}` : vendor,
      initials: getInitials(vendor),
      icon: vendor.toLowerCase().includes('mercury') ? 'mercury' : undefined,
    },
    amount,
    account: randomChoice(accountNames),
    method: {
      type: methodType,
      direction: isIncoming ? 'in' : 'out',
      ...(methodType === 'card' ? {
        cardLast4: String(Math.floor(Math.random() * 9000) + 1000),
        cardHolder: randomChoice(cardHolders),
      } : {}),
    },
    status: Math.random() > 0.95 ? 'failed' : Math.random() > 0.9 ? 'pending' : 'completed',
  };

  // Add GL code for some card transactions
  if (methodType === 'card' && Math.random() > 0.5) {
    const glOption = randomChoice(glCodeOptions.filter(o => o.value));
    transaction.glCode = glOption.label;
    transaction.glCodeAutoApplied = Math.random() > 0.5;
  }

  // Add attachment for some transactions
  if (Math.random() > 0.85) {
    transaction.hasAttachment = true;
  }

  return transaction;
}

/**
 * Generate transactions for a date range
 */
function generateTransactions(
  count: number = 500,
  startDate?: Date,
  endDate?: Date
): Transaction[] {
  const transactions: Transaction[] = [];
  
  const end = endDate || new Date();
  const start = startDate || new Date(end.getTime() - 365 * 24 * 60 * 60 * 1000); // 1 year back
  
  const timeRange = end.getTime() - start.getTime();
  
  for (let i = 0; i < count; i++) {
    const randomTime = start.getTime() + Math.random() * timeRange;
    const date = new Date(randomTime);
    transactions.push(generateTransaction(String(i + 1), date));
  }
  
  // Sort by date descending (most recent first)
  transactions.sort((a, b) => b.date.localeCompare(a.date));
  
  return transactions;
}

/**
 * Generate initial transactions for the app
 */
export function generateInitialTransactions(): Transaction[] {
  return generateTransactions(500);
}
