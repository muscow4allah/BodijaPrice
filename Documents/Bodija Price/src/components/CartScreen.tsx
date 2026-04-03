import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Plus, Minus, Trash2, ShoppingBag, Truck, CreditCard } from 'lucide-react';
import { useCart } from './CartContext';
interface CartScreenProps {
    onNavigate: (screen: string) => void;
}
const CartScreen: React.FC<CartScreenProps> = ({ onNavigate })=>{
    const { items, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart();
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const deliveryFee = 500;
    const serviceFee = 200;
    const subtotal = getTotalPrice();
    const total = subtotal + deliveryFee + serviceFee;
    const handleCheckout = ()=>{
        console.log('Navigating to checkout...');
        onNavigate('checkout');
    };
    if (items.length === 0) {
        return (<div className="flex flex-col min-h-screen bg-gradient-to-br from-green-50 to-green-100" data-spec-id="empty-cart">
        {}
        <div className="bg-green-600 text-white p-4 rounded-b-3xl shadow-lg" data-spec-id="0Mgs8sKYF22VMONd">
          <div className="flex items-center space-x-3" data-spec-id="2JIS6fJBW1XQrEuz">
            <Button variant="ghost" size="sm" onClick={()=>onNavigate('home')} className="text-white hover:bg-green-700 p-2" data-spec-id="back-from-cart">
              <ArrowLeft className="h-6 w-6" data-spec-id="pKrO7jrRTq82YAJY"/>
            </Button>
            <h1 className="text-xl font-bold" data-spec-id="aeQepDnnlDRyYbxC">My Cart</h1>
          </div>
        </div>

        {}
        <div className="flex-1 flex flex-col items-center justify-center p-8" data-spec-id="pzyuMkN85BX4EvvP">
          <div className="text-8xl mb-6" data-spec-id="hOeqnK8BAwXLBVPm">🛒</div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2" data-spec-id="9Quq8c1xDtwZAFkC">Your cart is empty</h2>
          <p className="text-gray-500 text-center mb-6" data-spec-id="mDK1Gie1fRSnFC81">Add some delicious items from Bodija Market to get started!</p>
          <Button onClick={()=>onNavigate('products')} className="bg-green-600 hover:bg-green-700" data-spec-id="start-shopping-button">
            <ShoppingBag className="h-5 w-5 mr-2" data-spec-id="o97FGNbRqV9WlWg9"/>
            Start Shopping
          </Button>
        </div>
      </div>);
    }
    return (<div className="flex flex-col min-h-screen bg-gradient-to-br from-green-50 to-green-100" data-spec-id="cart-screen">
      {}
      <div className="bg-green-600 text-white p-4 rounded-b-3xl shadow-lg" data-spec-id="cart-header">
        <div className="flex items-center justify-between" data-spec-id="DpE6Irj3ppbx23FE">
          <div className="flex items-center space-x-3" data-spec-id="ojPuPs82WvRW1hjG">
            <Button variant="ghost" size="sm" onClick={()=>onNavigate('home')} className="text-white hover:bg-green-700 p-2" data-spec-id="back-from-cart-filled">
              <ArrowLeft className="h-6 w-6" data-spec-id="7eu6aHahZ1Tumuix"/>
            </Button>
            <h1 className="text-xl font-bold" data-spec-id="7ykz0lYJBS0CVBd9">My Cart</h1>
          </div>
          <Button variant="ghost" size="sm" onClick={clearCart} className="text-white hover:bg-green-700 p-2" data-spec-id="clear-cart-button">
            <Trash2 className="h-5 w-5" data-spec-id="vTu5IGCw7CSh32Zx"/>
          </Button>
        </div>
        <div className="mt-2" data-spec-id="JgWMgE1z2mE1t8CK">
          <Badge className="bg-green-700 text-green-100" data-spec-id="4yzurVXHTDbK0Wn6">
            {items.length} {items.length === 1 ? 'item' : 'items'}
          </Badge>
        </div>
      </div>

      {}
      <div className="flex-1 p-4" data-spec-id="cart-items">
        <div className="space-y-4 mb-6" data-spec-id="nfwo3m3Lnng6HiK9">
          {items.map((item)=>(<Card key={item.id} className="bg-white/90 backdrop-blur border-green-200" data-spec-id={`cart-item-${item.id}`}>
              <CardContent className="p-4" data-spec-id="UzwGWylauWmxJSlw">
                <div className="flex items-center space-x-4" data-spec-id="6WCDajiOoL1LLUQh">
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center" data-spec-id="1l8SqavdqQ9yUgQe">
                    <span className="text-2xl" data-spec-id="rrMMSiyIzDBxqpGm">{item.image}</span>
                  </div>
                  <div className="flex-1" data-spec-id="zOdEKTbHsPsLog6y">
                    <h3 className="font-semibold text-gray-800" data-spec-id="qSd2BP8nScEdmFNN">{item.name}</h3>
                    <p className="text-sm text-gray-600" data-spec-id="uoGa4RXh07PnrOsW">{item.category}</p>
                    <div className="flex items-center justify-between mt-2" data-spec-id="Oiv1ZMpU78Y9nGKd">
                      <span className="text-lg font-bold text-green-600" data-spec-id="1zrSEBsl8o00jnR8">₦{item.price.toLocaleString()}</span>
                      <div className="flex items-center space-x-3" data-spec-id="1pyTxW58X3OGiV5U">
                        <Button variant="outline" size="sm" onClick={()=>updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 p-0 border-green-300 text-green-600" data-spec-id={`decrease-quantity-${item.id}`}>
                          <Minus className="h-4 w-4" data-spec-id="hPRT89zchHqLujou"/>
                        </Button>
                        <span className="font-semibold text-gray-800 min-w-[20px] text-center" data-spec-id="OAfgIqvL71QftV95">
                          {item.quantity}
                        </span>
                        <Button variant="outline" size="sm" onClick={()=>updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 p-0 border-green-300 text-green-600" data-spec-id={`increase-quantity-${item.id}`}>
                          <Plus className="h-4 w-4" data-spec-id="RKtiNBedzjcIat3t"/>
                        </Button>
                        <Button variant="ghost" size="sm" onClick={()=>removeFromCart(item.id)} className="text-red-500 hover:bg-red-50 p-2" data-spec-id={`remove-item-${item.id}`}>
                          <Trash2 className="h-4 w-4" data-spec-id="Jkzx5YGvp8nU33dn"/>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>))}
        </div>

        {}
        <Card className="bg-white/95 backdrop-blur border-green-200 sticky bottom-4" data-spec-id="order-summary">
          <CardContent className="p-4" data-spec-id="HxalR6ManAkieGpv">
            <h3 className="font-bold text-gray-800 mb-3" data-spec-id="rOtg9MOdzzAD7LvW">Order Summary</h3>
            
            <div className="space-y-2 mb-3" data-spec-id="4OjGdXZ8LNanoFLj">
              <div className="flex justify-between text-sm" data-spec-id="SrVZCL0MaxNG8uJv">
                <span className="text-gray-600" data-spec-id="Qae5QytjHyfGt1TJ">Subtotal</span>
                <span className="font-semibold" data-spec-id="0gZiEscRF96HEB9l">₦{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm" data-spec-id="8DVG27zcJoss3Otc">
                <span className="text-gray-600" data-spec-id="fFpRPJEPqjgUMGc4">Delivery Fee</span>
                <span className="font-semibold" data-spec-id="kSzaxZmDxRCbmCFg">₦{deliveryFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm" data-spec-id="gScb1t9qWxIOm9jc">
                <span className="text-gray-600" data-spec-id="bqLqEZP1whLiG2uS">Service Fee</span>
                <span className="font-semibold" data-spec-id="HHr6azj7LV0cBnYn">₦{serviceFee.toLocaleString()}</span>
              </div>
              <Separator className="my-2" data-spec-id="HjZ6WzFasItbwuZx"/>
              <div className="flex justify-between text-lg" data-spec-id="ZNPf4gPSuZS2CQhZ">
                <span className="font-bold text-gray-800" data-spec-id="txqRviYYET1FvugW">Total</span>
                <span className="font-bold text-green-600" data-spec-id="eaQAfFaLeyzpuT9f">₦{total.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2 mb-4 p-3 bg-green-50 rounded-lg" data-spec-id="8TGDtSYSSZ6BLRvC">
              <Truck className="h-5 w-5 text-green-600" data-spec-id="hcLpVVhBIduO7HjT"/>
              <div data-spec-id="PsoNpP9YOugUY0Wb">
                <p className="text-sm font-semibold text-green-700" data-spec-id="b7n8TPRpa74iW4VW">Estimated Delivery</p>
                <p className="text-xs text-green-600" data-spec-id="zC73CETvFQNx5j4R">30-45 minutes</p>
              </div>
            </div>

            <Button onClick={handleCheckout} disabled={isCheckingOut} className="w-full bg-green-600 hover:bg-green-700 py-3" data-spec-id="checkout-button">
              <CreditCard className="h-5 w-5 mr-2" data-spec-id="s7TYqWV8WvXoZrZ7"/>
              {isCheckingOut ? 'Processing...' : `Checkout - ₦${total.toLocaleString()}`}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>);
};
export default CartScreen;
