'use client';

import {getSettings} from '@/app/actions/settings';
import {Button} from '@/components/ui/button';
import {Form, FormControl, FormField, FormItem, FormMessage} from '@/components/ui/form';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {RadioGroup, RadioGroupItem} from '@/components/ui/radio-group';
import {useCart} from '@/contexts/cart-context';
import {useCheckoutForm} from '@/hooks/use-checkout-form';
import {CreditCard, MapPin, Minus, Plus, Smartphone, Trash2, Store} from 'lucide-react';
import {useLocale, useTranslations} from 'next-intl';
import Image from 'next/image';
import {useEffect, useState} from 'react';

export default function CheckoutPage() {
  const t = useTranslations('CheckoutPage');
  const locale = useLocale();
  const {cart, totalPrice, updateQuantity, removeFromCart} = useCart();
  const {form, isSubmitting, handleSubmitOrder} = useCheckoutForm();
  const [deliveryFee, setDeliveryFee] = useState(0);

  const deliveryType = form.watch('deliveryType');
  const grandTotal = totalPrice + (deliveryType === 'delivery' ? deliveryFee : 0);

  useEffect(() => {
    getSettings().then((settings) => {
      if (settings) {
        setDeliveryFee(Number(settings.delivery_fee));
      }
    });
  }, []);

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 py-10">
      <div className="container mx-auto px-4">
        <Form {...form}>
          <form onSubmit={handleSubmitOrder} className="flex flex-col lg:flex-row gap-8">
            {/* Left Column: Complete your order */}
            <div className="flex flex-col gap-4 flex-1">
              <h2 className="text-2xl font-bold text-white">
                {t('title')}
              </h2>

              {/* Delivery Type Selector */}
              <div className="bg-stone-800 p-8 rounded-lg border border-stone-700 flex flex-col gap-6">
                <div className="flex gap-3">
                  <Store className="text-green-500 flex-shrink-0" size={22} />
                  <div>
                    <p className="text-white font-semibold">Tipo de Entrega</p>
                    <p className="text-stone-400 text-sm">Escolha como deseja receber seu pedido</p>
                  </div>
                </div>

                <FormField
                  control={form.control}
                  name="deliveryType"
                  render={({field}) => (
                    <FormItem>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="grid grid-cols-2 gap-3"
                        >
                          <div>
                            <RadioGroupItem value="delivery" id="delivery" className="peer sr-only" />
                            <Label
                              htmlFor="delivery"
                              className="flex items-center justify-center gap-2 p-4 bg-stone-700 border-2 border-stone-600 rounded-lg cursor-pointer transition-all hover:bg-stone-600 peer-data-[state=checked]:bg-green-900/30 peer-data-[state=checked]:border-green-500 text-stone-200 text-sm font-medium"
                            >
                              <MapPin className="text-green-400" size={18} />
                              Entrega
                            </Label>
                          </div>
                          <div>
                            <RadioGroupItem value="pickup" id="pickup" className="peer sr-only" />
                            <Label
                              htmlFor="pickup"
                              className="flex items-center justify-center gap-2 p-4 bg-stone-700 border-2 border-stone-600 rounded-lg cursor-pointer transition-all hover:bg-stone-600 peer-data-[state=checked]:bg-green-900/30 peer-data-[state=checked]:border-green-500 text-stone-200 text-sm font-medium"
                            >
                              <Store className="text-green-400" size={18} />
                              Retirada
                            </Label>
                          </div>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Address Card - Only show if delivery */}
              {deliveryType === 'delivery' && (
              <div className="bg-stone-800 p-8 rounded-lg border border-stone-700 flex flex-col gap-6">
                <div className="flex gap-3">
                  <MapPin className="text-amber-500 flex-shrink-0" size={22} />
                  <div>
                    <p className="text-white font-semibold">
                      {t('addressTitle')}
                    </p>
                    <p className="text-stone-400 text-sm">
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
                          <Input className="bg-stone-700 border-stone-600 text-white placeholder:text-stone-400" placeholder={t('address_cep')} {...field} />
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
                          <Input className="bg-stone-700 border-stone-600 text-white placeholder:text-stone-400" placeholder={t('address_street')} {...field} />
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
                          <Input className="bg-stone-700 border-stone-600 text-white placeholder:text-stone-400" placeholder={t('address_number')} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="complement"
                    render={({field}) => (
                      <FormItem className="md:col-span-4">
                        <FormControl>
                          <Input className="bg-stone-700 border-stone-600 text-white placeholder:text-stone-400" placeholder={t('address_complement')} {...field} />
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
                          <Input className="bg-stone-700 border-stone-600 text-white placeholder:text-stone-400" placeholder={t('address_neighborhood')} {...field} />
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
                          <Input className="bg-stone-700 border-stone-600 text-white placeholder:text-stone-400" placeholder={t('address_city')} {...field} />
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
                          <Input className="bg-stone-700 border-stone-600 text-white placeholder:text-stone-400 uppercase" placeholder={t('address_uf')} maxLength={2} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              )}

              {/* Payment Card */}
              <div className="bg-stone-800 p-8 rounded-lg border border-stone-700 flex flex-col gap-6">
                <div className="flex gap-3">
                  <CreditCard className="text-purple-500 flex-shrink-0" size={22} />
                  <div>
                    <p className="text-white font-semibold">
                      {t('paymentTitle')}
                    </p>
                    <p className="text-stone-400 text-sm">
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
                            <RadioGroupItem value="credit_card" id="credit" className="peer sr-only" />
                            <Label
                              htmlFor="credit"
                              className="flex items-center justify-center gap-2 p-4 bg-stone-700 border-2 border-stone-600 rounded-lg cursor-pointer transition-all hover:bg-stone-600 peer-data-[state=checked]:bg-purple-900/30 peer-data-[state=checked]:border-purple-500 text-stone-200 text-sm font-medium"
                            >
                              <CreditCard className="text-purple-400" size={18} />
                              {t('payment_credit')}
                            </Label>
                          </div>
                          <div>
                            <RadioGroupItem value="debit_card" id="debit" className="peer sr-only" />
                            <Label
                              htmlFor="debit"
                              className="flex items-center justify-center gap-2 p-4 bg-stone-700 border-2 border-stone-600 rounded-lg cursor-pointer transition-all hover:bg-stone-600 peer-data-[state=checked]:bg-purple-900/30 peer-data-[state=checked]:border-purple-500 text-stone-200 text-sm font-medium"
                            >
                              <CreditCard className="text-purple-400" size={18} />
                              {t('payment_debit')}
                            </Label>
                          </div>
                          <div>
                            <RadioGroupItem value="pix" id="pix" className="peer sr-only" />
                            <Label
                              htmlFor="pix"
                              className="flex items-center justify-center gap-2 p-4 bg-stone-700 border-2 border-stone-600 rounded-lg cursor-pointer transition-all hover:bg-stone-600 peer-data-[state=checked]:bg-purple-900/30 peer-data-[state=checked]:border-purple-500 text-stone-200 text-sm font-medium"
                            >
                              <Smartphone className="text-purple-400" size={18} />
                              PIX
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
              <h2 className="text-2xl font-bold text-white">
                {t('selectedCoffees')}
              </h2>

              <div className="bg-stone-800 p-8 rounded-lg border border-stone-700 flex flex-col gap-6">
                <div className="flex flex-col gap-6 max-h-[400px] overflow-y-auto">
                  {cart.length === 0 ? (
                    <p className="text-center text-stone-400 py-10">Seu carrinho está vazio</p>
                  ) : (
                    cart.map((item) => (
                      <div key={item.id} className="flex items-start justify-between py-4 border-b border-stone-700 last:border-0">
                        <div className="flex gap-4">
                          {/* Circular Coffee Image */}
                          <div className="relative w-16 h-16 rounded-full overflow-hidden bg-stone-700 border-2 border-stone-600 flex-shrink-0">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <p className="text-white font-medium">
                              {item.name}
                            </p>
                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-1 bg-stone-700 p-1.5 rounded-md border border-stone-600">
                                <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-purple-400 hover:text-purple-300 px-1">
                                  <Minus size={14} />
                                </button>
                                <span className="text-white min-w-[20px] text-center text-sm font-semibold">
                                  {item.quantity}
                                </span>
                                <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-purple-400 hover:text-purple-300 px-1">
                                  <Plus size={14} />
                                </button>
                              </div>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeFromCart(item.id)}
                                className="bg-stone-700 text-stone-200 hover:bg-stone-600 text-xs gap-1 px-2 h-[32px]"
                              >
                                <Trash2 className="text-red-400" size={14} />
                                Remover
                              </Button>
                            </div>
                          </div>
                        </div>
                        <p className="font-bold text-white whitespace-nowrap">
                          R$ {(item.price * item.quantity).toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                {cart.length > 0 && (
                  <>
                    <div className="flex flex-col gap-3 pt-6 border-t border-stone-700">
                      <div className="flex justify-between text-sm">
                        <span className="text-stone-400">Total de itens</span>
                        <span className="text-white">R$ {totalPrice.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</span>
                      </div>
                      {deliveryType === 'delivery' && (
                        <div className="flex justify-between text-sm">
                          <span className="text-stone-400">Entrega</span>
                          <span className="text-white">R$ {deliveryFee.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</span>
                        </div>
                      )}
                      {deliveryType === 'pickup' && (
                        <div className="flex justify-between text-sm">
                          <span className="text-stone-400">Entrega</span>
                          <span className="text-green-400">Grátis (Retirada)</span>
                        </div>
                      )}
                      <div className="flex justify-between text-xl font-bold pt-2">
                        <span className="text-white">Total</span>
                        <span className="text-purple-400">R$ {grandTotal.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</span>
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-6 text-base disabled:opacity-50"
                    >
                      {isSubmitting ? t('processing') : t('confirm_button')}
                    </Button>
                  </>
                )}
              </div>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
