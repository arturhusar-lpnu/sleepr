import { Injectable } from '@nestjs/common';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { UpdateReservationDto } from './dto/update-reservation.dto';
import { ReservationsRepository } from './reservations.repository';

@Injectable()
export class ReservationsService {
  constructor(private readonly _reservationsRepository: ReservationsRepository) {}

  create(createReservationDto: CreateReservationDto) {
    return this._reservationsRepository.create({
      ...createReservationDto,
      timestamp: new Date(),
      userId: '123',
    });
  }

  findAll() {
    return this._reservationsRepository.find({});
  }

  findOne(_id: string) {
    return this._reservationsRepository.findOne({ _id });
  }

  update(_id: string, updateReservationDto: UpdateReservationDto) {
    return this._reservationsRepository.findOneAndUpdate({ _id }, { $set: updateReservationDto });
  }

  remove(_id: string) {
    return this._reservationsRepository.findOneAndDelete({ _id });
  }
}
