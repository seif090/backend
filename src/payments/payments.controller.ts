import { Controller, Post, Get, Body, Param, UseGuards, Request } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PaymentMethod } from './entities/payment.entity';

@Controller('payments')
@UseGuards(JwtAuthGuard)
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('process')
  async processPayment(
    @Request() req,
    @Body() body: { amount: number; method: PaymentMethod; eventId?: string },
  ) {
    try {
      const payment = await this.paymentsService.processPayment(
        req.user.userId,
        body.amount,
        body.method,
        body.eventId,
      );

      return {
        success: true,
        transactionId: payment.transactionId,
        status: payment.status,
        amount: payment.amount,
        method: payment.method,
        date: payment.createdAt,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }

  @Get(':id')
  async getPayment(@Param('id') id: string) {
    return this.paymentsService.findOne(id);
  }

  @Get('user/:userId')
  async getUserPayments(@Param('userId') userId: string) {
    return this.paymentsService.findByUser(userId);
  }

  @Get('event/:eventId')
  async getEventPayments(@Param('eventId') eventId: string) {
    return this.paymentsService.findByEvent(eventId);
  }

  @Post(':id/refund')
  async refundPayment(@Param('id') id: string) {
    return this.paymentsService.refundPayment(id);
  }
}
