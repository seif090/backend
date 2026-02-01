import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment, PaymentMethod, PaymentStatus } from './entities/payment.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private paymentRepo: Repository<Payment>,
  ) {}

  async processPayment(
    userId: string,
    amount: number,
    method: PaymentMethod,
    eventId?: string,
  ) {
    // Simulate payment processing
    const isSuccess = Math.random() > 0.1; // 90% success rate
    
    const transactionId = `TXN-${Date.now()}-${Math.floor(Math.random() * 1000000)}`;
    
    const payment = this.paymentRepo.create({
      userId,
      eventId,
      amount,
      method,
      transactionId,
      status: isSuccess ? PaymentStatus.COMPLETED : PaymentStatus.FAILED,
      metadata: {
        processedAt: new Date(),
        gateway: 'INOVENT_GATEWAY',
      },
    });

    const savedPayment = await this.paymentRepo.save(payment);

    if (!isSuccess) {
      throw new Error('Payment declined by bank');
    }

    return savedPayment;
  }

  async findOne(id: string) {
    return this.paymentRepo.findOne({
      where: { id },
      relations: ['user', 'event'],
    });
  }

  async findByUser(userId: string) {
    return this.paymentRepo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
      relations: ['event'],
    });
  }

  async findByEvent(eventId: string) {
    return this.paymentRepo.find({
      where: { eventId },
      order: { createdAt: 'DESC' },
      relations: ['user'],
    });
  }

  async refundPayment(id: string) {
    const payment = await this.findOne(id);
    if (!payment) {
      throw new Error('Payment not found');
    }
    
    if (payment.status !== PaymentStatus.COMPLETED) {
      throw new Error('Only completed payments can be refunded');
    }

    payment.status = PaymentStatus.REFUNDED;
    payment.metadata = {
      ...payment.metadata,
      refundedAt: new Date(),
    };

    return this.paymentRepo.save(payment);
  }
}
