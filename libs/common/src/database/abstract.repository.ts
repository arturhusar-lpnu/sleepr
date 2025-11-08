import { FilterQuery, Model, Types, UpdateQuery } from 'mongoose';
import { AbstractDocumnet } from './abstract.schema';
import { Logger, NotFoundException } from '@nestjs/common';

export abstract class AbstractRepository<TDocument extends AbstractDocumnet> {
  protected abstract readonly _logger: Logger;

  constructor(protected readonly model: Model<TDocument>) {}

  async create(document: Omit<TDocument, '_id'>): Promise<TDocument> {
    const created = new this.model({
      ...document,
      _id: new Types.ObjectId(),
    });

    return (await created.save()).toJSON() as unknown as TDocument;
  }

  async findOne(filterQuery: FilterQuery<TDocument>): Promise<TDocument> {
    const doc = await this.model.findOne(filterQuery).lean<TDocument>(true);

    if (!doc) {
      this._logger.warn('Doc is not found with filter query: ', filterQuery);
      throw new NotFoundException('Document was not found');
    }

    return doc;
  }

  async findOneAndUpdate(
    filterQuery: FilterQuery<TDocument>,
    update: UpdateQuery<TDocument>,
  ): Promise<TDocument> {
    const doc = await this.model
      .findOneAndUpdate(filterQuery, update, { new: true })
      .lean<TDocument>(true);

    if (!doc) {
      this._logger.warn('Doc is not found with filter query: ', filterQuery);
      throw new NotFoundException('Document was not found');
    }

    return doc;
  }

  async find(filterQuery: FilterQuery<TDocument>): Promise<TDocument[]> {
    return this.model.find(filterQuery).lean<TDocument[]>(true);
  }

  async findOneAndDelete(filterQuery: FilterQuery<TDocument>): Promise<TDocument | null> {
    return this.model.findOneAndDelete(filterQuery).lean<TDocument>(true);
  }
}
