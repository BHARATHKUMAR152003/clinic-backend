import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Patient, PatientStatus } from '../patients/patient.entity';
import { CreatePatientDto } from './dto/create-patient.dto';

@Injectable()
export class QueueService {
  constructor(
    @InjectRepository(Patient)
    private patientRepository: Repository<Patient>,
  ) {}

  findAll(): Promise<Patient[]> {
    return this.patientRepository.find({
      order: {
        arrivalTime: 'ASC',
      },
    });
  }

  async create(createPatientDto: CreatePatientDto): Promise<Patient> {
    const lastPatient = await this.patientRepository.findOne({
      where: {},
      order: { queueNumber: 'DESC' },
    });
    const newQueueNumber = lastPatient ? lastPatient.queueNumber + 1 : 1;
    const newPatient = this.patientRepository.create({
      ...createPatientDto,
      queueNumber: newQueueNumber,
    });
    return this.patientRepository.save(newPatient);
  }

  async updateStatus(id: number, status: PatientStatus): Promise<Patient> {
    const patient = await this.patientRepository.findOneBy({ id });
    if (!patient) {
      throw new NotFoundException(`Patient with ID "${id}" not found`);
    }
    patient.status = status;
    return this.patientRepository.save(patient);
  }
}