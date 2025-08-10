import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DoctorsModule } from './doctors/doctors.module';
import { QueueModule } from './queue/queue.module';
import { AppointmentsModule } from './appointments/appointments.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      // --- IMPORTANT ---
      // Replace these with your actual MySQL username and password.
      username: 'root',
      password: 'Bharath152003',
      // --- IMPORTANT ---
      database: 'clinic_db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    DoctorsModule,
    QueueModule,
    AppointmentsModule,
    AuthModule,
  ],
})
export class AppModule {}