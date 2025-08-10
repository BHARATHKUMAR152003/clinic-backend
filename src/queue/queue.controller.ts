import { Controller, Get, Post, Body, Patch, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { QueueService } from './queue.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientStatusDto } from './dto/update-patient-status.dto';

//@UseGuards(AuthGuard('jwt'))
@Controller('queue')
export class QueueController {
  constructor(private readonly queueService: QueueService) {}

  @Get()
  findAll() {
    return this.queueService.findAll();
  }

  @Post()
  create(@Body() createPatientDto: CreatePatientDto) {
    return this.queueService.create(createPatientDto);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body() updatePatientStatusDto: UpdatePatientStatusDto,
  ) {
    return this.queueService.updateStatus(+id, updatePatientStatusDto.status);
  }
}