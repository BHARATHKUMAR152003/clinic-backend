import { Controller, Get, Post, Body, Patch, Param, NotFoundException, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from './appointment.entity';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';

@UseGuards(AuthGuard('jwt'))
@Controller('appointments')
export class AppointmentsController {
  constructor(
    @InjectRepository(Appointment)
    private appointmentRepository: Repository<Appointment>,
  ) {}

  @Get()
  findAll(): Promise<Appointment[]> {
    return this.appointmentRepository.find({
      relations: ['doctor'],
      order: { appointmentTime: 'ASC' },
    });
  }

  // This is the new method to find appointments for a specific doctor
  @Get('doctor/:doctorId')
  findByDoctor(@Param('doctorId') doctorId: string): Promise<Appointment[]> {
    return this.appointmentRepository.find({
      where: { doctorId: +doctorId },
      relations: ['doctor'],
      order: { appointmentTime: 'ASC' },
    });
  }

  @Post()
  create(@Body() appointment: Partial<Appointment>): Promise<Appointment> {
    const newAppointment = this.appointmentRepository.create(appointment);
    return this.appointmentRepository.save(newAppointment);
  }

  @Patch(':id')
  async updateStatus(
    @Param('id') id: string,
    @Body() updateAppointmentDto: UpdateAppointmentDto,
  ): Promise<Appointment> {
    const appointment = await this.appointmentRepository.findOneBy({ id: +id });
    if (!appointment) {
      throw new NotFoundException(`Appointment with ID "${id}" not found`);
    }
    appointment.status = updateAppointmentDto.status;
    return this.appointmentRepository.save(appointment);
  }
}