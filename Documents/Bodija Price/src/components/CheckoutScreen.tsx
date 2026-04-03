import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeft, MapPin, CreditCard, Smartphone, Building2, Wallet, Clock, Shield, CheckCircle } from 'lucide-react';
import { useCart } from './CartContext';
interface CheckoutScreenProps {
    onNavigate: (screen: string) => void;
}
const CheckoutScreen: React.FC<CheckoutScreenProps> = ({ onNavigate })=>{
    const { items, getTotalPrice } = useCart();
    const [selectedPayment, setSelectedPayment] = useState('card');
    const [deliveryAddress, setDeliveryAddress] = useState({
        street: '15, Ogundimu Street',
        area: 'Bodija',
        city: 'Ibadan',
        state: 'Oyo State'
    });
    const deliveryFee = 500;
    const serviceFee = 200;
    const subtotal = getTotalPrice();
    const total = subtotal + deliveryFee + serviceFee;
    const paymentMethods = [
        {
            id: 'card',
            name: 'Debit/Credit Card',
            icon: CreditCard,
            description: 'Visa, Mastercard, Verve'
        },
        {
            id: 'transfer',
            name: 'Bank Transfer',
            icon: Building2,
            description: 'Direct bank transfer'
        },
        {
            id: 'ussd',
            name: 'USSD Payment',
            icon: Smartphone,
            description: '*737# or *770#'
        },
        {
            id: 'wallet',
            name: 'Digital Wallet',
            icon: Wallet,
            description: 'OPay, Kuda, PalmPay'
        }
    ];
    const handlePlaceOrder = ()=>{
        console.log('Placing order with payment method:', selectedPayment);
        console.log('Delivery address:', deliveryAddress);
        console.log('Order total:', total);
        onNavigate('tracking');
    };
    return (<div className="flex flex-col min-h-screen bg-gradient-to-br from-green-50 to-green-100" data-spec-id="checkout-screen">
      {}
      <div className="bg-green-600 text-white p-4 rounded-b-3xl shadow-lg" data-spec-id="checkout-header">
        <div className="flex items-center space-x-3" data-spec-id="Qd2VeLud0OkmWipP">
          <Button variant="ghost" size="sm" onClick={()=>onNavigate('cart')} className="text-white hover:bg-green-700 p-2" data-spec-id="back-to-cart">
            <ArrowLeft className="h-6 w-6" data-spec-id="kRCAeqtjMxziNUBZ"/>
          </Button>
          <h1 className="text-xl font-bold" data-spec-id="FUHyRbVd0zzsMchC">Checkout</h1>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-4" data-spec-id="checkout-content">
        {}
        <Card className="bg-white/95 backdrop-blur border-green-200" data-spec-id="delivery-section">
          <CardContent className="p-4" data-spec-id="2riMarWltm5Wzvd5">
            <div className="flex items-center space-x-2 mb-3" data-spec-id="T1NilH2PuB2HEjnE">
              <MapPin className="h-5 w-5 text-green-600" data-spec-id="i6NBa2gYS82kdb4d"/>
              <h3 className="font-bold text-gray-800" data-spec-id="Cp2IWrP8ghvRzorM">Delivery Address</h3>
            </div>
            <div className="space-y-2" data-spec-id="RTcSOuLbFYJUMCQl">
              <p className="text-gray-700" data-spec-id="7ZmYeipuuKViWF5Q">{deliveryAddress.street}</p>
              <p className="text-gray-700" data-spec-id="U7wVRagAYEskWECa">{deliveryAddress.area}, {deliveryAddress.city}</p>
              <p className="text-gray-600" data-spec-id="L203IoIbjsB49plm">{deliveryAddress.state}</p>
              <Button variant="outline" size="sm" className="mt-2 border-green-600 text-green-600 hover:bg-green-50" data-spec-id="change-address">
                Change Address
              </Button>
            </div>
          </CardContent>
        </Card>

        {}
        <Card className="bg-white/95 backdrop-blur border-green-200" data-spec-id="checkout-summary">
          <CardContent className="p-4" data-spec-id="JwLS8i0QyJ9BCMlZ">
            <h3 className="font-bold text-gray-800 mb-3" data-spec-id="60gIa4upN40FaNof">Order Summary</h3>
            <div className="space-y-2 mb-3" data-spec-id="Q16RT9Eicz85P392">
              {items.slice(0, 3).map((item)=>(<div key={item.id} className="flex justify-between text-sm" data-spec-id={`summary-item-${item.id}`}>
                  <span className="text-gray-600" data-spec-id="jf1b2nQBCoVqVRHs">{item.name} x{item.quantity}</span>
                  <span className="font-semibold" data-spec-id="l4nhIQ09i1sKvI4N">₦{(item.price * item.quantity).toLocaleString()}</span>
                </div>))}
              {items.length > 3 && (<p className="text-sm text-gray-500" data-spec-id="e3QW87eY0uDLnOao">...and {items.length - 3} more items</p>)}
              <Separator className="my-2" data-spec-id="7QMvi2s9o6feJB4u"/>
              <div className="flex justify-between text-sm" data-spec-id="lxeZT9LwSaClkfJk">
                <span className="text-gray-600" data-spec-id="XbKkuNBFua4bFc8X">Subtotal</span>
                <span className="font-semibold" data-spec-id="aG4nHEJkrJYy1IZE">₦{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm" data-spec-id="1DKitUgbnM5jAa9S">
                <span className="text-gray-600" data-spec-id="I2Nphjjs9eWjZsa2">Delivery Fee</span>
                <span className="font-semibold" data-spec-id="icl5pgq91oUUTNbY">₦{deliveryFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm" data-spec-id="ccqqAGVei6YiEs81">
                <span className="text-gray-600" data-spec-id="LJuIwZurlve3SxYS">Service Fee</span>
                <span className="font-semibold" data-spec-id="grakyJLyV42T8tfr">₦{serviceFee.toLocaleString()}</span>
              </div>
              <Separator className="my-2" data-spec-id="4SKJ5wpiQFKBIGPl"/>
              <div className="flex justify-between text-lg" data-spec-id="wfw3I2PB7GtlSrGV">
                <span className="font-bold text-gray-800" data-spec-id="Uj0VYoRCMj9gHhM4">Total</span>
                <span className="font-bold text-green-600" data-spec-id="qER0FLZEaw1E446e">₦{total.toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {}
        <Card className="bg-white/95 backdrop-blur border-green-200" data-spec-id="payment-methods">
          <CardContent className="p-4" data-spec-id="xwW4SuSqGATjgS8h">
            <div className="flex items-center space-x-2 mb-4" data-spec-id="PSLMGkXqtnCSvGIK">
              <CreditCard className="h-5 w-5 text-green-600" data-spec-id="MR2oPeDHGFrL8v5y"/>
              <h3 className="font-bold text-gray-800" data-spec-id="KWUkFg0jkBo4C3pY">Payment Method</h3>
            </div>
            <RadioGroup value={selectedPayment} onValueChange={setSelectedPayment} data-spec-id="FTbtYkgu1m3Pq9mH">
              <div className="space-y-3" data-spec-id="UUnRdyHalBmqP7Aw">
                {paymentMethods.map((method)=>{
        const Icon = method.icon;
        return (<div key={method.id} className={`flex items-center space-x-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${selectedPayment === method.id ? 'border-green-600 bg-green-50' : 'border-gray-200 hover:border-green-300'}`} onClick={()=>setSelectedPayment(method.id)} data-spec-id={`payment-${method.id}`}>
                      <RadioGroupItem value={method.id} id={method.id} data-spec-id="tTG0IDYuCK9BBGev"/>
                      <Icon className="h-5 w-5 text-gray-600" data-spec-id="b0PGwxrXLIkHD04W"/>
                      <div className="flex-1" data-spec-id="1i7ChtejNhR8WAta">
                        <p className="font-semibold text-gray-800" data-spec-id="vx2Bh1kwbOoGJmwl">{method.name}</p>
                        <p className="text-sm text-gray-600" data-spec-id="ecc5nwx902OU0I5J">{method.description}</p>
                      </div>
                      {selectedPayment === method.id && (<CheckCircle className="h-5 w-5 text-green-600" data-spec-id="qk98qpAEWinOpJKv"/>)}
                    </div>);
    })}
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {}
        <Card className="bg-blue-50 border-blue-200" data-spec-id="security-notice">
          <CardContent className="p-4" data-spec-id="wLkencPsqvEwwbzT">
            <div className="flex items-center space-x-2" data-spec-id="TzCONQm4XzoebdoZ">
              <Shield className="h-5 w-5 text-blue-600" data-spec-id="rvVKHlbBUaeMVOcJ"/>
              <div data-spec-id="RbCJ4WHUKVRDfgZG">
                <p className="text-sm font-semibold text-blue-800" data-spec-id="YnZKdKASADzAVsRJ">Secure Payment</p>
                <p className="text-xs text-blue-600" data-spec-id="TO95GAWbAD2rAVON">Your payment information is encrypted and secure</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {}
        <Card className="bg-green-50 border-green-200" data-spec-id="delivery-estimate">
          <CardContent className="p-4" data-spec-id="uyaPDaGftUVXb9kL">
            <div className="flex items-center space-x-2" data-spec-id="t3OaSgOUHv3k9CBq">
              <Clock className="h-5 w-5 text-green-600" data-spec-id="2YJ2NFN6wYDpXYUr"/>
              <div data-spec-id="IZCyvYIyw5od8JIq">
                <p className="text-sm font-semibold text-green-800" data-spec-id="7fF89nNWFcEtoZ6X">Estimated Delivery</p>
                <p className="text-xs text-green-600" data-spec-id="t8BT5mjaV4rnQsUX">30-45 minutes after order confirmation</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {}
        <div className="sticky bottom-4" data-spec-id="place-order-section">
          <Button onClick={handlePlaceOrder} className="w-full bg-green-600 hover:bg-green-700 py-4 text-lg font-semibold shadow-lg" data-spec-id="place-order-button">
            Place Order - ₦{total.toLocaleString()}
          </Button>
        </div>
      </div>
    </div>);
};
export default CheckoutScreen;
