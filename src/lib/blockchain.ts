export type Role = 'FARMER' | 'PROCESSOR' | 'WAREHOUSE' | 'BUYER';

export interface User {
  id: string;
  name: string;
  role: Role;
  location: string;
  walletAddress: string;
}

export interface Block {
  index: number;
  timestamp: number;
  transactions: Transaction[];
  previousHash: string;
  hash: string;
}

export interface Transaction {
  id: string;
  batchId: string;
  action: string;
  fromUserId: string;
  toUserId?: string;
  timestamp: number;
  details: any;
}

export interface CoffeeBatch {
  id: string;
  farmerId: string;
  weight: number;
  size: string;
  pictures: string[];
  receipts: string[];
  status: string;
  currentLocation: string;
  history: Transaction[];
}

// Simulated Local Storage DB
const getStoredData = <T>(key: string, defaultValue: T): T => {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : defaultValue;
};

const setStoredData = (key: string, value: any) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// Initial Mock Users
const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Sam Agaba', role: 'FARMER', location: 'Kanungu', walletAddress: '0x123...abc' },
  { id: 'u2', name: 'Bushenyi Processing Co.', role: 'PROCESSOR', location: 'Bushenyi', walletAddress: '0x456...def' },
  { id: 'u3', name: 'Kampala Central Warehouse', role: 'WAREHOUSE', location: 'Kampala', walletAddress: '0x789...ghi' },
  { id: 'u4', name: 'Global Coffee Importers', role: 'BUYER', location: 'New York', walletAddress: '0xabc...123' },
];

export class BlockchainService {
  private chain: Block[] = [];
  private pendingTransactions: Transaction[] = [];
  private batches: CoffeeBatch[] = [];
  private users: User[] = [];

  constructor() {
    this.chain = getStoredData('blockchain_chain', []);
    this.batches = getStoredData('blockchain_batches', []);
    this.users = getStoredData('blockchain_users', MOCK_USERS);

    if (this.chain.length === 0) {
      this.createGenesisBlock();
    }
  }

  private createGenesisBlock() {
    const genesisBlock: Block = {
      index: 0,
      timestamp: Date.now(),
      transactions: [],
      previousHash: '0',
      hash: this.calculateHash(0, '0', Date.now(), []),
    };
    this.chain.push(genesisBlock);
    this.saveState();
  }

  private calculateHash(index: number, previousHash: string, timestamp: number, transactions: Transaction[]): string {
    // Simple mock hash function
    return btoa(`${index}${previousHash}${timestamp}${JSON.stringify(transactions)}`).substring(0, 32);
  }

  private getLatestBlock(): Block {
    return this.chain[this.chain.length - 1];
  }

  private minePendingTransactions() {
    const latestBlock = this.getLatestBlock();
    const newBlock: Block = {
      index: latestBlock.index + 1,
      timestamp: Date.now(),
      transactions: [...this.pendingTransactions],
      previousHash: latestBlock.hash,
      hash: '',
    };
    newBlock.hash = this.calculateHash(newBlock.index, newBlock.previousHash, newBlock.timestamp, newBlock.transactions);
    
    this.chain.push(newBlock);
    this.pendingTransactions = [];
    this.saveState();
  }

  private addTransaction(transaction: Transaction) {
    this.pendingTransactions.push(transaction);
    this.minePendingTransactions(); // Auto-mine for simplicity in this demo
  }

  private saveState() {
    setStoredData('blockchain_chain', this.chain);
    setStoredData('blockchain_batches', this.batches);
    setStoredData('blockchain_users', this.users);
  }

  // API Methods
  getUsers(): User[] {
    return this.users;
  }

  getUser(id: string): User | undefined {
    return this.users.find(u => u.id === id);
  }

  getBatches(): CoffeeBatch[] {
    return this.batches;
  }

  getBatch(id: string): CoffeeBatch | undefined {
    return this.batches.find(b => b.id === id);
  }

  getChain(): Block[] {
    return this.chain;
  }

  registerBatch(farmerId: string, weight: number, size: string, pictures: string[], receipts: string[]): CoffeeBatch {
    const batchId = `BATCH-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const farmer = this.getUser(farmerId);
    
    const transaction: Transaction = {
      id: `TX-${Date.now()}`,
      batchId,
      action: 'REGISTERED',
      fromUserId: farmerId,
      timestamp: Date.now(),
      details: { weight, size, location: farmer?.location }
    };

    const newBatch: CoffeeBatch = {
      id: batchId,
      farmerId,
      weight,
      size,
      pictures,
      receipts,
      status: 'HARVESTED',
      currentLocation: farmer?.location || 'Unknown',
      history: [transaction]
    };

    this.batches.push(newBatch);
    this.addTransaction(transaction);
    return newBatch;
  }

  updateBatchStatus(batchId: string, userId: string, newStatus: string, action: string, details: any = {}) {
    const batch = this.batches.find(b => b.id === batchId);
    const user = this.getUser(userId);
    if (!batch || !user) return;

    const transaction: Transaction = {
      id: `TX-${Date.now()}`,
      batchId,
      action,
      fromUserId: userId,
      timestamp: Date.now(),
      details: { ...details, location: user.location }
    };

    batch.status = newStatus;
    batch.currentLocation = user.location;
    batch.history.push(transaction);
    
    this.addTransaction(transaction);
  }

  transferBatch(batchId: string, fromUserId: string, toUserId: string) {
    const batch = this.batches.find(b => b.id === batchId);
    const toUser = this.getUser(toUserId);
    if (!batch || !toUser) return;

    const transaction: Transaction = {
      id: `TX-${Date.now()}`,
      batchId,
      action: 'TRANSFERRED',
      fromUserId,
      toUserId,
      timestamp: Date.now(),
      details: { toLocation: toUser.location }
    };

    batch.currentLocation = 'In Transit to ' + toUser.location;
    batch.history.push(transaction);
    
    this.addTransaction(transaction);
  }
}

export const blockchain = new BlockchainService();
