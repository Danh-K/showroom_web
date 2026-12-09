import { MongoClient, ObjectId, type Db } from 'mongodb';
import type { Booking, BookingStatus, Branch, Car, Post, Promotion } from '@/types';
import { SEED_BRANCHES, SEED_CARS, SEED_POSTS } from '@/lib/seed-data';
import { BUSINESS_INFO } from '@/lib/business';
import { getCloudflareContext } from '@opennextjs/cloudflare';

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;

  interface CloudflareEnv {
    MONGODB_URI?: string;
    MONGODB_DB_NAME?: string;
  }
}

async function getDb(): Promise<Db | null> {
  const cloudflareEnv =
    process.env.NODE_ENV === 'production' ? getCloudflareContext().env : undefined;
  const uri = process.env.MONGODB_URI || cloudflareEnv?.MONGODB_URI;
  if (!uri) return null;

  if (!globalThis._mongoClientPromise) {
    const client = new MongoClient(uri);
    globalThis._mongoClientPromise = client.connect();
  }

  const client = await globalThis._mongoClientPromise;
  const dbName =
    process.env.MONGODB_DB_NAME || cloudflareEnv?.MONGODB_DB_NAME || 'dream_vehicle_vn';
  return client.db(dbName);
}

function serializeDoc<T extends { _id?: unknown }>(doc: T): Omit<T, '_id'> & { _id?: string } {
  const { _id, ...rest } = doc;
  return {
    ...rest,
    _id: _id ? String(_id) : undefined,
  };
}

function buildIdFilter(id: string): Record<string, unknown> {
  if (ObjectId.isValid(id)) {
    return { $or: [{ _id: new ObjectId(id) }, { _id: id }] };
  }
  return { _id: id };
}

function serializeCar(doc: Record<string, unknown>): Car {
  const base = serializeDoc(doc) as unknown as Car;
  return {
    ...base,
    usageType: base.usageType === 'service' ? 'service' : 'personal',
    range: base.range || 'Đang cập nhật',
  };
}

// ---------- CARS ----------

export async function getCars(featuredOnly = false): Promise<Car[]> {
  try {
    const db = await getDb();
    if (!db) {
      return featuredOnly ? SEED_CARS.filter((c) => c.isFeatured) : SEED_CARS;
    }
    const filter = featuredOnly ? { isFeatured: true } : {};
    const rows = await db.collection('cars').find(filter).sort({ createdAt: -1 }).toArray();
    if (rows.length === 0 && !featuredOnly) {
      return SEED_CARS;
    }
    return rows.map((row) => serializeCar(row as Record<string, unknown>));
  } catch {
    return featuredOnly ? SEED_CARS.filter((c) => c.isFeatured) : SEED_CARS;
  }
}

export async function getCarBySlug(slug: string): Promise<Car | null> {
  try {
    const db = await getDb();
    if (!db) {
      return SEED_CARS.find((c) => c.slug === slug) || null;
    }
    const row = await db.collection('cars').findOne({ slug });
    if (!row) {
      return SEED_CARS.find((c) => c.slug === slug) || null;
    }
    return serializeCar(row as Record<string, unknown>);
  } catch {
    return SEED_CARS.find((c) => c.slug === slug) || null;
  }
}

export async function createCar(car: Omit<Car, '_id'>): Promise<Car> {
  const db = await getDb();
  if (!db) {
    throw new Error('MONGODB_URI chưa được cấu hình. Không thể lưu dữ liệu mới.');
  }
  const result = await db.collection('cars').insertOne(car);
  return { ...car, _id: String(result.insertedId) };
}

export async function replaceCarsWithSeedData(): Promise<number> {
  const db = await getDb();
  if (!db) {
    throw new Error('MONGODB_URI chưa được cấu hình. Không thể thay thế danh sách xe.');
  }

  const cars = SEED_CARS.map(({ _id, ...car }) => car);
  const slugs = cars.map((car) => car.slug);
  if (new Set(slugs).size !== cars.length) {
    throw new Error('Dữ liệu seed có slug xe bị trùng.');
  }

  const carCollection = db.collection('cars');
  await carCollection.bulkWrite(
    cars.map((car) => ({
      replaceOne: {
        filter: { slug: car.slug },
        replacement: car,
        upsert: true,
      },
    }))
  );
  await carCollection.deleteMany({
    slug: { $nin: slugs },
  });

  return cars.length;
}

export async function updateCar(id: string, data: Partial<Car>): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    throw new Error('MONGODB_URI chưa được cấu hình.');
  }
  const { _id, ...updateFields } = data;
  void _id;
  const cars = db.collection('cars');
  let result = await cars.updateOne(buildIdFilter(id), { $set: updateFields });
  if (result.matchedCount > 0) return true;

  if (!SEED_CARS.some((car) => car._id === id) || (await cars.countDocuments()) > 0) {
    return false;
  }

  await cars.bulkWrite(
    SEED_CARS.map((car) => {
      if (!car._id) {
        throw new Error('Xe mẫu thiếu mã định danh.');
      }
      return {
        updateOne: {
          filter: buildIdFilter(car._id),
          update: { $setOnInsert: car },
          upsert: true,
        },
      };
    })
  );

  result = await cars.updateOne(buildIdFilter(id), { $set: updateFields });
  return result.matchedCount > 0;
}

export async function deleteCar(id: string): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    throw new Error('MONGODB_URI chưa được cấu hình.');
  }
  const result = await db.collection('cars').deleteOne(buildIdFilter(id));
  return result.deletedCount > 0;
}

// ---------- BOOKINGS ----------

export async function getBookings(): Promise<Booking[]> {
  try {
    const db = await getDb();
    if (!db) return [];
    const rows = await db.collection('bookings').find({}).sort({ createdAt: -1 }).toArray();
    return rows.map((row) => serializeDoc(row) as unknown as Booking);
  } catch {
    return [];
  }
}

export async function createBooking(booking: Omit<Booking, '_id'>): Promise<Booking> {
  const db = await getDb();
  if (!db) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('MONGODB_URI chưa được cấu hình. Không thể lưu lịch đặt xe.');
    }
    // Allow form submission to still succeed gracefully in demo mode if DB is not connected yet
    return { ...booking, _id: `demo-${Date.now()}` };
  }
  const result = await db.collection('bookings').insertOne(booking);
  return { ...booking, _id: String(result.insertedId) };
}

export async function updateBookingStatus(id: string, status: BookingStatus): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    throw new Error('MONGODB_URI chưa được cấu hình.');
  }
  const result = await db
    .collection('bookings')
    .updateOne(buildIdFilter(id), { $set: { status } });
  return result.matchedCount > 0;
}

// ---------- POSTS ----------

export async function getPosts(): Promise<Post[]> {
  try {
    const db = await getDb();
    if (!db) return SEED_POSTS;
    const rows = await db.collection('posts').find({}).sort({ publishedAt: -1 }).toArray();
    if (rows.length === 0) return SEED_POSTS;
    return rows.map((row) => serializeDoc(row) as unknown as Post);
  } catch {
    return SEED_POSTS;
  }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const db = await getDb();
    if (!db) return SEED_POSTS.find((p) => p.slug === slug) || null;
    const row = await db.collection('posts').findOne({ slug });
    if (!row) return SEED_POSTS.find((p) => p.slug === slug) || null;
    return serializeDoc(row) as unknown as Post;
  } catch {
    return SEED_POSTS.find((p) => p.slug === slug) || null;
  }
}

export async function createPost(post: Omit<Post, '_id'>): Promise<Post> {
  const db = await getDb();
  if (!db) {
    throw new Error('MONGODB_URI chưa được cấu hình.');
  }
  const result = await db.collection('posts').insertOne(post);
  return { ...post, _id: String(result.insertedId) };
}

export async function deletePost(id: string): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    throw new Error('MONGODB_URI chưa được cấu hình.');
  }
  const result = await db.collection('posts').deleteOne(buildIdFilter(id));
  return result.deletedCount > 0;
}

// ---------- BRANCHES ----------

export async function getBranches(): Promise<Branch[]> {
  try {
    const db = await getDb();
    if (!db) return SEED_BRANCHES;
    const rows = await db.collection('branches').find({}).toArray();
    const officialRows = rows.filter((row) => {
      const address = String(row.address || '').toLocaleLowerCase();
      return address.includes('đặng thúc vịnh') && address.includes('đông thạnh');
    });
    if (officialRows.length === 0) return SEED_BRANCHES;
    const branch = serializeDoc(officialRows[0]) as unknown as Branch;
    return [
      {
        ...branch,
        name: SEED_BRANCHES[0].name,
        address: BUSINESS_INFO.showroomAddress,
        hotline: BUSINESS_INFO.salesPhone,
        workingHours: BUSINESS_INFO.workingHours,
        mapEmbedUrl: BUSINESS_INFO.mapEmbedUrl,
      },
    ];
  } catch {
    return SEED_BRANCHES;
  }
}

export async function createBranch(branch: Omit<Branch, '_id'>): Promise<Branch> {
  const db = await getDb();
  if (!db) {
    throw new Error('MONGODB_URI chưa được cấu hình.');
  }
  const result = await db.collection('branches').insertOne(branch);
  return { ...branch, _id: String(result.insertedId) };
}

// ---------- PROMOTIONS & SERVICES ----------

export async function getPromotions(activeOnly = false): Promise<Promotion[]> {
  try {
    const db = await getDb();
    if (!db) return [];
    const filter = activeOnly ? { isActive: true } : {};
    const rows = await db.collection('promotions').find(filter).sort({ createdAt: -1 }).toArray();
    return rows.map((row) => serializeDoc(row) as unknown as Promotion);
  } catch {
    return [];
  }
}

export async function getActivePromotions(): Promise<Promotion[]> {
  return getPromotions(true);
}

export async function createPromotion(promotion: Omit<Promotion, '_id'>): Promise<Promotion> {
  const db = await getDb();
  if (!db) {
    throw new Error('MONGODB_URI chưa được cấu hình.');
  }
  const result = await db.collection('promotions').insertOne(promotion);
  return { ...promotion, _id: String(result.insertedId) };
}

export async function updatePromotion(id: string, data: Partial<Promotion>): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    throw new Error('MONGODB_URI chưa được cấu hình.');
  }
  const { _id, ...updateFields } = data;
  void _id;
  const result = await db
    .collection('promotions')
    .updateOne(buildIdFilter(id), { $set: updateFields });
  return result.matchedCount > 0;
}

export async function deletePromotion(id: string): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    throw new Error('MONGODB_URI chưa được cấu hình.');
  }
  const result = await db.collection('promotions').deleteOne(buildIdFilter(id));
  return result.deletedCount > 0;
}
