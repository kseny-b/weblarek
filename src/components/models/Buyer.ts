import { IBuyer, TPayment } from '../../types';

export class Buyer {
  protected payment: TPayment;
  protected address: string;
  protected email: string;
  protected phone: string;

  constructor() {
    this.payment = '';
    this.address = '';
    this.email = '';
    this.phone = '';
  }

  setBuyer(data: Partial<IBuyer>): void {
    Object.assign(this, data);
  }

  getBuyer(): IBuyer {
    return {
      payment: this.payment,
      address: this.address,
      email: this.email,
      phone: this.phone,
    };
  }

  clear(): void {
    this.payment = '';
    this.address = '';
    this.email = '';
    this.phone = '';
  }

  validateBuyer(): Partial<Record<keyof IBuyer, string>> {
    const errors: Partial<Record<keyof IBuyer, string>> = {};

    if (this.payment !== 'card' && this.payment !== 'cash') {
      errors.payment = 'Не выбран вид оплаты';
    }

    if (!this.address.trim()) {
      errors.address = 'Укажите адрес доставки';
    }

    if (!this.email.trim()) {
      errors.email = 'Укажите email';
    }

    if (!this.phone.trim()) {
      errors.phone = 'Укажите телефон';
    }

    return errors;
  }
}
