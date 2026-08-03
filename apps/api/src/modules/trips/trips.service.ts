import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTripDto } from './dto/create-trip.dto';
import { UpdateTripDto } from './dto/update-trip.dto';

const tripInclude = {
  participants: true,
  itineraryItems: { orderBy: { startsAt: 'asc' as const } },
};

@Injectable()
export class TripsService {
  constructor(private readonly prisma: PrismaService) {}

  create(userId: string, dto: CreateTripDto) {
    this.validateDates(dto.startDate, dto.endDate);
    return this.prisma.trip.create({
      data: {
        ownerId: userId,
        title: dto.title ?? `${dto.destinationCity} Trip`,
        destinationCountry: dto.destinationCountry,
        destinationCity: dto.destinationCity,
        purpose: dto.purpose,
        startDate: new Date(dto.startDate),
        endDate: new Date(dto.endDate),
        participantCount: dto.participantCount,
      },
      include: tripInclude,
    });
  }

  findAll(userId: string) {
    return this.prisma.trip.findMany({
      where: { ownerId: userId },
      orderBy: { startDate: 'desc' },
      include: { _count: { select: { itineraryItems: true, participants: true } } },
    });
  }

  async findOne(userId: string, tripId: string) {
    const trip = await this.prisma.trip.findFirst({ where: { id: tripId, ownerId: userId }, include: tripInclude });
    if (!trip) throw new NotFoundException('Trip not found');
    return trip;
  }

  async update(userId: string, tripId: string, dto: UpdateTripDto) {
    const current = await this.findOne(userId, tripId);
    const startDate = dto.startDate ?? current.startDate.toISOString();
    const endDate = dto.endDate ?? current.endDate.toISOString();
    this.validateDates(startDate, endDate);

    const data: Prisma.TripUpdateInput = {
      title: dto.title,
      destinationCountry: dto.destinationCountry,
      destinationCity: dto.destinationCity,
      purpose: dto.purpose,
      participantCount: dto.participantCount,
      status: dto.status,
      startDate: dto.startDate ? new Date(dto.startDate) : undefined,
      endDate: dto.endDate ? new Date(dto.endDate) : undefined,
    };
    return this.prisma.trip.update({ where: { id: tripId }, data, include: tripInclude });
  }

  async remove(userId: string, tripId: string) {
    await this.findOne(userId, tripId);
    await this.prisma.trip.delete({ where: { id: tripId } });
    return { deleted: true, tripId };
  }

  private validateDates(startDate: string, endDate: string) {
    if (new Date(endDate).getTime() <= new Date(startDate).getTime()) {
      throw new BadRequestException('endDate must be after startDate');
    }
  }
}
