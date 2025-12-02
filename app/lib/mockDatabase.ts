// Mock database with realistic data
export interface Document {
  _id: string;
  [key: string]: any;
}

export interface Collection {
  name: string;
  documents: Document[];
  indexes: string[];
  size: string;
  documentCount: number;
}

export interface Database {
  name: string;
  collections: Collection[];
}

// Generate realistic MongoDB ObjectId
export const generateObjectId = (): string => {
  const timestamp = Math.floor(Date.now() / 1000).toString(16);
  const random = Math.random().toString(16).substring(2, 18);
  return timestamp + random;
};

// Sample realistic data
const generateUsers = (count: number): Document[] => {
  const users: Document[] = [];
  const names = ['John Doe', 'Jane Smith', 'Bob Johnson', 'Alice Williams', 'Charlie Brown', 'Diana Prince', 'Eve Adams', 'Frank Miller', 'Grace Lee', 'Henry Ford'];
  const statuses = ['active', 'inactive', 'pending', 'suspended'];
  const roles = ['admin', 'user', 'moderator', 'viewer'];

  for (let i = 0; i < count; i++) {
    users.push({
      _id: generateObjectId(),
      name: names[i % names.length] + ` ${i + 1}`,
      email: `user${i + 1}@example.com`,
      age: 20 + Math.floor(Math.random() * 40),
      status: statuses[Math.floor(Math.random() * statuses.length)],
      role: roles[Math.floor(Math.random() * roles.length)],
      createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
      lastLogin: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      preferences: {
        theme: Math.random() > 0.5 ? 'dark' : 'light',
        notifications: Math.random() > 0.3,
        language: ['en', 'es', 'fr', 'de'][Math.floor(Math.random() * 4)]
      },
      address: {
        street: `${Math.floor(Math.random() * 9999)} Main St`,
        city: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'][Math.floor(Math.random() * 5)],
        state: ['NY', 'CA', 'IL', 'TX', 'AZ'][Math.floor(Math.random() * 5)],
        zipCode: String(10000 + Math.floor(Math.random() * 90000))
      }
    });
  }
  return users;
};

const generateOrders = (count: number): Document[] => {
  const orders: Document[] = [];
  const statuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

  for (let i = 0; i < count; i++) {
    const itemCount = 1 + Math.floor(Math.random() * 5);
    const items = [];
    for (let j = 0; j < itemCount; j++) {
      items.push({
        productId: generateObjectId(),
        productName: `Product ${j + 1}`,
        quantity: 1 + Math.floor(Math.random() * 5),
        price: 10 + Math.floor(Math.random() * 990)
      });
    }

    orders.push({
      _id: generateObjectId(),
      orderNumber: `ORD-${String(1000 + i).padStart(6, '0')}`,
      userId: generateObjectId(),
      status: statuses[Math.floor(Math.random() * statuses.length)],
      items: items,
      total: items.reduce((sum, item) => sum + (item.price * item.quantity), 0),
      createdAt: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
      shippingAddress: {
        street: `${Math.floor(Math.random() * 9999)} Commerce Blvd`,
        city: ['Seattle', 'Boston', 'Miami', 'Denver', 'Portland'][Math.floor(Math.random() * 5)],
        state: ['WA', 'MA', 'FL', 'CO', 'OR'][Math.floor(Math.random() * 5)],
        zipCode: String(10000 + Math.floor(Math.random() * 90000))
      }
    });
  }
  return orders;
};

const generateProducts = (count: number): Document[] => {
  const products: Document[] = [];
  const categories = ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books', 'Toys'];
  const brands = ['TechCorp', 'FashionPlus', 'HomeStyle', 'SportsPro', 'ReadMore', 'PlayTime'];

  for (let i = 0; i < count; i++) {
    products.push({
      _id: generateObjectId(),
      sku: `SKU-${String(1000 + i).padStart(6, '0')}`,
      name: `Product ${i + 1}`,
      description: `High-quality product for your needs. Product number ${i + 1}.`,
      category: categories[Math.floor(Math.random() * categories.length)],
      brand: brands[Math.floor(Math.random() * brands.length)],
      price: 10 + Math.floor(Math.random() * 990),
      stock: Math.floor(Math.random() * 1000),
      rating: 1 + Math.random() * 4,
      reviews: Math.floor(Math.random() * 500),
      tags: ['popular', 'new', 'sale', 'featured'].filter(() => Math.random() > 0.5),
      createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
    });
  }
  return products;
};

// Mock database state
export const mockDatabases: Database[] = [
  {
    name: 'production',
    collections: [
      {
        name: 'users',
        documents: generateUsers(150),
        indexes: ['_id', 'email', 'status', 'createdAt'],
        size: '2.4 MB',
        documentCount: 150
      },
      {
        name: 'orders',
        documents: generateOrders(500),
        indexes: ['_id', 'userId', 'orderNumber', 'status', 'createdAt'],
        size: '8.7 MB',
        documentCount: 500
      },
      {
        name: 'products',
        documents: generateProducts(200),
        indexes: ['_id', 'sku', 'category', 'brand'],
        size: '3.2 MB',
        documentCount: 200
      }
    ]
  },
  {
    name: 'development',
    collections: [
      {
        name: 'users',
        documents: generateUsers(50),
        indexes: ['_id', 'email'],
        size: '0.8 MB',
        documentCount: 50
      },
      {
        name: 'test_data',
        documents: [],
        indexes: ['_id'],
        size: '0 KB',
        documentCount: 0
      }
    ]
  }
];

// Query execution engine
export const executeQuery = (query: string, database: string, collection: string): {
  results: Document[],
  executionTime: number,
  scannedDocs: number,
  returnedDocs: number,
  indexUsed: string | null,
  error?: string
} => {
  const startTime = performance.now();

  try {
    // Find the database and collection
    const db = mockDatabases.find(d => d.name === database);
    if (!db) throw new Error(`Database '${database}' not found`);

    const coll = db.collections.find(c => c.name === collection);
    if (!coll) throw new Error(`Collection '${collection}' not found`);

    let results = [...coll.documents];
    let indexUsed: string | null = null;

    // Parse and execute simple queries
    if (query.includes('find')) {
      // Extract filter from find()
      const filterMatch = query.match(/find\((.*?)\)/);
      if (filterMatch && filterMatch[1].trim() !== '{}' && filterMatch[1].trim() !== '') {
        // Simple filter parsing
        const filterStr = filterMatch[1];

        // Age filter
        if (filterStr.includes('age')) {
          const ageMatch = filterStr.match(/age.*?(\d+)/);
          if (ageMatch) {
            const age = parseInt(ageMatch[1]);
            if (filterStr.includes('$gt')) {
              results = results.filter(doc => doc.age > age);
              indexUsed = 'age_1';
            } else if (filterStr.includes('$lt')) {
              results = results.filter(doc => doc.age < age);
              indexUsed = 'age_1';
            } else {
              results = results.filter(doc => doc.age === age);
              indexUsed = 'age_1';
            }
          }
        }

        // Status filter
        if (filterStr.includes('status')) {
          const statusMatch = filterStr.match(/status.*?['"](\w+)['"]/);
          if (statusMatch) {
            results = results.filter(doc => doc.status === statusMatch[1]);
            indexUsed = 'status_1';
          }
        }

        // Email filter
        if (filterStr.includes('email')) {
          const emailMatch = filterStr.match(/email.*?['"]([^'"]+)['"]/);
          if (emailMatch) {
            results = results.filter(doc => doc.email === emailMatch[1]);
            indexUsed = 'email_1';
          }
        }
      }

      // Limit
      const limitMatch = query.match(/limit\((\d+)\)/);
      if (limitMatch) {
        results = results.slice(0, parseInt(limitMatch[1]));
      }

      // Sort
      const sortMatch = query.match(/sort\(\{.*?(\w+).*?(-?1)\}/);
      if (sortMatch) {
        const field = sortMatch[1];
        const order = parseInt(sortMatch[2]);
        results.sort((a, b) => {
          if (a[field] < b[field]) return order === 1 ? -1 : 1;
          if (a[field] > b[field]) return order === 1 ? 1 : -1;
          return 0;
        });
      }
    } else if (query.includes('countDocuments')) {
      const count = results.length;
      results = [{ count } as Document];
    }

    const executionTime = performance.now() - startTime;

    return {
      results,
      executionTime: Math.round(executionTime * 100) / 100,
      scannedDocs: coll.documentCount,
      returnedDocs: results.length,
      indexUsed
    };
  } catch (error) {
    return {
      results: [],
      executionTime: performance.now() - startTime,
      scannedDocs: 0,
      returnedDocs: 0,
      indexUsed: null,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};
