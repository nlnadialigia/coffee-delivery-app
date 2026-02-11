'use client';

import {Button} from '@/components/ui/button';
import {Form, FormControl, FormField, FormItem, FormMessage} from '@/components/ui/form';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {RadioGroup, RadioGroupItem} from '@/components/ui/radio-group';
import {useCart} from '@/contexts/cart-context';
import {useCheckoutForm} from '@/hooks/use-checkout-form';
import {Banknote, CreditCard, DollarSign, MapPin, Minus, Plus, Trash2} from 'lucide-react';
import {useLocale, useTranslations} from 'next-intl';
import Image from 'next/image';

export default function CheckoutPage() {
  const t = useTranslations('CheckoutPage');
  const locale = useLocale();
  const {cart, totalPrice, updateQuantity, removeFromCart} = useCart();
  const {form, handleSubmitOrder} = useCheckoutForm();

  const deliveryFee = 3.5;
  const grandTotal = totalPrice + deliveryFee;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <Form {...form}>
        <form onSubmit={handleSubmitOrder} className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Complete your order */}
          <div className="flex flex-col gap-4 flex-1">
            <h2 className="font-baloo text-lg font-bold text-coffee-subtitle">
              {t('title')}
            </h2>

            {/* Address Card */}
            <div className="bg-coffee-card p-10 rounded-md flex flex-col gap-8">
              <div className="flex gap-2">
                <MapPin className="text-coffee-yellow-dark" size={22} />
                <div>
                  <p className="text-coffee-subtitle font-normal leading-[130%]">
                    {t('addressTitle')}
                  </p>
                  <p className="text-coffee-text text-sm leading-[130%]">
                    {t('addressSubtitle')}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
                <FormField
                  control={form.control}
                  name="cep"
                  render={({field}) => (
                    <FormItem className="md:col-span-2">
                      <FormControl>
                        <Input className="bg-coffee-input/20 border-coffee-input text-coffee-text" placeholder={t('address_cep')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="md:col-span-full"></div>

                <FormField
                  control={form.control}
                  name="street"
                  render={({field}) => (
                    <FormItem className="md:col-span-full">
                      <FormControl>
                        <Input className="bg-coffee-input/20 border-coffee-input text-coffee-text" placeholder={t('address_street')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="number"
                  render={({field}) => (
                    <FormItem className="md:col-span-2">
                      <FormControl>
                        <Input className="bg-coffee-input/20 border-coffee-input text-coffee-text" placeholder={t('address_number')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="complement"
                  render={({field}) => (
                    <FormItem className="md:col-span-4 relative">
                      <FormControl>
                        <div className="relative">
                          <Input className="w-full bg-coffee-input/20 border-coffee-input text-coffee-text" placeholder={t('address_complement')} {...field} />
                          {!field.value && (
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 italic text-xs text-coffee-label italic font-normal pointer-events-none">
                              {t('address_complement_optional')}
                            </span>
                          )}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="neighborhood"
                  render={({field}) => (
                    <FormItem className="md:col-span-2">
                      <FormControl>
                        <Input className="bg-coffee-input/20 border-coffee-input text-coffee-text" placeholder={t('address_neighborhood')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="city"
                  render={({field}) => (
                    <FormItem className="md:col-span-3">
                      <FormControl>
                        <Input className="bg-coffee-input/20 border-coffee-input text-coffee-text" placeholder={t('address_city')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="uf"
                  render={({field}) => (
                    <FormItem className="md:col-span-1">
                      <FormControl>
                        <Input className="bg-coffee-input/20 border-coffee-input text-coffee-text uppercase" placeholder={t('address_uf')} maxLength={2} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Payment Card */}
            <div className="bg-coffee-card p-10 rounded-md flex flex-col gap-8">
              <div className="flex gap-2">
                <DollarSign className="text-coffee-purple" size={22} />
                <div>
                  <p className="text-coffee-subtitle font-normal leading-[130%]">
                    {t('paymentTitle')}
                  </p>
                  <p className="text-coffee-text text-sm leading-[130%]">
                    {t('paymentSubtitle')}
                  </p>
                </div>
              </div>

              <FormField
                control={form.control}
                name="paymentMethod"
                render={({field}) => (
                  <FormItem>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="grid grid-cols-1 md:grid-cols-3 gap-3"
                      >
                        <div>
                          <RadioGroupItem value="credit" id="credit" className="peer sr-only" />
                          <Label
                            htmlFor="credit"
                            className="flex items-center gap-3 p-4 bg-coffee-input/20 border border-transparent rounded-md cursor-pointer transition-all hover:bg-coffee-input/30 peer-data-[state=checked]:bg-coffee-purple-light/20 peer-data-[state=checked]:border-coffee-purple text-coffee-text uppercase text-[10px] whitespace-nowrap"
                          >
                            <CreditCard className="text-coffee-purple" size={16} />
                            {t('payment_credit')}
                          </Label>
                        </div>
                        <div>
                          <RadioGroupItem value="debit" id="debit" className="peer sr-only" />
                          <Label
                            htmlFor="debit"
                            className="flex items-center gap-3 p-4 bg-coffee-input/20 border border-transparent rounded-md cursor-pointer transition-all hover:bg-coffee-input/30 peer-data-[state=checked]:bg-coffee-purple-light/20 peer-data-[state=checked]:border-coffee-purple text-coffee-text uppercase text-[10px] whitespace-nowrap"
                          >
                            <Banknote className="text-coffee-purple" size={16} />
                            {t('payment_debit')}
                          </Label>
                        </div>
                        <div>
                          <RadioGroupItem value="cash" id="cash" className="peer sr-only" />
                          <Label
                            htmlFor="cash"
                            className="flex items-center gap-3 p-4 bg-coffee-input/20 border border-transparent rounded-md cursor-pointer transition-all hover:bg-coffee-input/30 peer-data-[state=checked]:bg-coffee-purple-light/20 peer-data-[state=checked]:border-coffee-purple text-coffee-text uppercase text-[10px] whitespace-nowrap"
                          >
                            <Banknote className="text-coffee-purple" size={16} />
                            {t('payment_cash')}
                          </Label>
                        </div>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          {/* Right Column: Selected coffees */}
          <div className="flex flex-col gap-4 w-full lg:w-[448px]">
            <h2 className="font-baloo text-lg font-bold text-coffee-subtitle">
              {t('selectedCoffees')}
            </h2>

            <div className="bg-coffee-card p-10 rounded-tl-md rounded-tr-[44px] rounded-bl-[44px] rounded-br-md flex flex-col gap-6">
              <div className="flex flex-col gap-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {cart.length === 0 ? (
                  <p className="text-center text-coffee-label py-10">Seu carrinho está vazio</p>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex items-start justify-between py-2 border-b border-coffee-input/20 last:border-0 pb-6">
                      <div className="flex gap-5">
                        <Image src={item.image} alt={item.name} width={64} height={64} className="object-contain" />
                        <div className="flex flex-col gap-2">
                          <p className="text-coffee-subtitle leading-[130%]">
                            {item.name}
                          </p>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1 bg-coffee-purple-light/20 p-1.5 rounded-md">
                              <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-coffee-purple hover:text-coffee-purple-dark px-1">
                                <Minus size={14} />
                              </button>
                              <span className="text-coffee-text min-w-[20px] text-center text-sm font-bold">
                                {item.quantity}
                              </span>
                              <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-coffee-purple hover:text-coffee-purple-dark px-1">
                                <Plus size={14} />
                              </button>
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFromCart(item.id)}
                              className="bg-coffee-input/20 text-coffee-text hover:bg-coffee-input/30 uppercase text-[10px] gap-1 px-2 h-[32px]"
                            >
                              <Trash2 className="text-coffee-purple" size={16} />
                              Remover
                            </Button>
                          </div>
                        </div>
                      </div>
                      <p className="font-bold text-coffee-text whitespace-nowrap">
                        R$ {(item.price * item.quantity).toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                      </p>
                    </div>
                  )
                  ))}
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between text-sm text-coffee-text">
                  <span>{t('summary_total_items')}</span>
                  <span>R$ {totalPrice.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-coffee-text">
                  <span>{t('summary_delivery')}</span>
                  <span>R$ {deliveryFee.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</span>
                </div>
                <div className="flex items-center justify-between text-xl font-bold text-coffee-subtitle">
                  <span>{t('summary_total')}</span>
                  <span>R$ {grandTotal.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</span>
                </div>
              </div>

              <Button
                type="submit"
                disabled={cart.length === 0}
                className="bg-coffee-yellow hover:bg-coffee-yellow-dark text-white uppercase font-bold py-6 rounded-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t('confirm_button')}
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
