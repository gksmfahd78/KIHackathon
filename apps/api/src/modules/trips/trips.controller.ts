import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AuthUser } from '../../common/interfaces/auth-user.interface';
import { CreateTripDto } from './dto/create-trip.dto';
import { UpdateTripDto } from './dto/update-trip.dto';
import { TripsService } from './trips.service';

@ApiTags('trips')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('trips')
export class TripsController {
  constructor(private readonly tripsService: TripsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a trip' })
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateTripDto) {
    return this.tripsService.create(user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: 'List trips owned by the authenticated user' })
  findAll(@CurrentUser() user: AuthUser) {
    return this.tripsService.findAll(user.id);
  }

  @Get(':tripId')
  @ApiOperation({ summary: 'Get one trip with its itinerary' })
  findOne(@CurrentUser() user: AuthUser, @Param('tripId', ParseUUIDPipe) tripId: string) {
    return this.tripsService.findOne(user.id, tripId);
  }

  @Patch(':tripId')
  @ApiOperation({ summary: 'Update a trip' })
  update(
    @CurrentUser() user: AuthUser,
    @Param('tripId', ParseUUIDPipe) tripId: string,
    @Body() dto: UpdateTripDto,
  ) {
    return this.tripsService.update(user.id, tripId, dto);
  }

  @Delete(':tripId')
  @ApiOperation({ summary: 'Delete a trip and dependent itinerary items' })
  remove(@CurrentUser() user: AuthUser, @Param('tripId', ParseUUIDPipe) tripId: string) {
    return this.tripsService.remove(user.id, tripId);
  }
}
