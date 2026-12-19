import type {
  EnquiryListQuery,
  EnquiryRecord,
  EnquiryRepository,
  EnquiryStatus,
  NewEnquiryInput,
} from './types.ts';

export class SyntheticEnquiryRepository implements EnquiryRepository {
  private records = new Map<string, EnquiryRecord>();
  private sequence = 0;

  private key(tenantId: string, enquiryId: string): string {
    return `${tenantId}:${enquiryId}`;
  }

  seed(record: EnquiryRecord): void {
    this.records.set(this.key(record.tenantId, record.id), { ...record });
  }

  async listByTenant(tenantId: string, query: EnquiryListQuery): Promise<EnquiryRecord[]> {
    return [...this.records.values()]
      .filter((record) => record.tenantId === tenantId && (!query.status || record.status === query.status))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(query.offset, query.offset + query.limit)
      .map((record) => ({ ...record }));
  }

  async findByTenant(tenantId: string, enquiryId: string): Promise<EnquiryRecord | null> {
    const record = this.records.get(this.key(tenantId, enquiryId));
    return record ? { ...record } : null;
  }

  async insertForTenant(input: {
    tenantId: string;
    actorUserId: string;
    enquiry: NewEnquiryInput;
    source: EnquiryRecord['source'];
  }): Promise<EnquiryRecord> {
    this.sequence += 1;
    const timestamp = new Date('2026-01-01T00:00:00.000Z').toISOString();
    const record: EnquiryRecord = {
      id: `synthetic-${this.sequence}`,
      tenantId: input.tenantId,
      source: input.source,
      status: 'new',
      name: input.enquiry.name ?? null,
      email: input.enquiry.email ?? null,
      phone: input.enquiry.phone ?? null,
      serviceRequested: input.enquiry.serviceRequested ?? null,
      message: input.enquiry.message,
      area: input.enquiry.area ?? null,
      createdAt: timestamp,
      updatedAt: timestamp,
      closedAt: null,
    };
    this.records.set(this.key(input.tenantId, record.id), record);
    return { ...record };
  }

  async transitionForTenant(input: {
    tenantId: string;
    enquiryId: string;
    actorUserId: string;
    expectedStatus: EnquiryStatus;
    nextStatus: EnquiryStatus;
  }): Promise<EnquiryRecord | null> {
    const key = this.key(input.tenantId, input.enquiryId);
    const current = this.records.get(key);
    if (!current || current.status !== input.expectedStatus) return null;
    const updated = {
      ...current,
      status: input.nextStatus,
      updatedAt: new Date('2026-01-01T00:01:00.000Z').toISOString(),
      closedAt: input.nextStatus === 'closed' ? new Date('2026-01-01T00:01:00.000Z').toISOString() : null,
    };
    this.records.set(key, updated);
    return { ...updated };
  }

  async deleteForTenant(input: {
    tenantId: string;
    enquiryId: string;
    actorUserId: string;
  }): Promise<boolean> {
    return this.records.delete(this.key(input.tenantId, input.enquiryId));
  }
}
