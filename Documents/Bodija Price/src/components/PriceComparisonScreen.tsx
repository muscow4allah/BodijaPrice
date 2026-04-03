import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Search, TrendingUp, TrendingDown, Minus, Star, MapPin, Calendar } from 'lucide-react';
interface PriceComparisonScreenProps {
    onNavigate: (screen: string) => void;
}
const PriceComparisonScreen: React.FC<PriceComparisonScreenProps> = ({ onNavigate })=>{
    const [selectedProduct, setSelectedProduct] = useState('rice');
    const products = [
        {
            id: 'rice',
            name: 'Premium White Rice',
            category: 'Grains'
        },
        {
            id: 'maize',
            name: 'Yellow Maize',
            category: 'Cereals'
        },
        {
            id: 'beans',
            name: 'Brown Beans',
            category: 'Others'
        },
        {
            id: 'melon',
            name: 'Melon Seeds',
            category: 'Seeds'
        }
    ];
    const priceData = {
        rice: {
            current: 2500,
            yesterday: 2450,
            lastWeek: 2300,
            trend: 'up',
            change: '+8.7%',
            locations: [
                {
                    market: 'Bodija Market',
                    price: 2500,
                    rating: 4.8,
                    distance: '0.5km'
                },
                {
                    market: 'Oja Oba Market',
                    price: 2650,
                    rating: 4.5,
                    distance: '2.1km'
                },
                {
                    market: 'Agodi Gate Market',
                    price: 2400,
                    rating: 4.6,
                    distance: '3.8km'
                },
                {
                    market: 'Sango Market',
                    price: 2750,
                    rating: 4.3,
                    distance: '5.2km'
                }
            ]
        },
        maize: {
            current: 800,
            yesterday: 820,
            lastWeek: 850,
            trend: 'down',
            change: '-5.9%',
            locations: [
                {
                    market: 'Bodija Market',
                    price: 800,
                    rating: 4.8,
                    distance: '0.5km'
                },
                {
                    market: 'Oja Oba Market',
                    price: 850,
                    rating: 4.5,
                    distance: '2.1km'
                },
                {
                    market: 'Agodi Gate Market',
                    price: 780,
                    rating: 4.6,
                    distance: '3.8km'
                },
                {
                    market: 'Sango Market',
                    price: 900,
                    rating: 4.3,
                    distance: '5.2km'
                }
            ]
        }
    };
    const currentData = priceData[selectedProduct as keyof typeof priceData] || priceData.rice;
    return (<div className="flex flex-col min-h-screen bg-gradient-to-br from-green-50 to-green-100" data-spec-id="price-comparison-screen">
      {}
      <div className="bg-green-600 text-white p-4 rounded-b-3xl shadow-lg" data-spec-id="price-header">
        <div className="flex items-center space-x-3 mb-4" data-spec-id="hnOK1KBssBA5pf7F">
          <Button variant="ghost" size="sm" onClick={()=>onNavigate('home')} className="text-white hover:bg-green-700 p-2" data-spec-id="back-from-price">
            <ArrowLeft className="h-6 w-6" data-spec-id="i2LI5CqZxkHJlBXM"/>
          </Button>
          <h1 className="text-xl font-bold" data-spec-id="ZtPHnkglodfKhDAJ">Price Comparison</h1>
        </div>

        {}
        <div className="flex space-x-2 overflow-x-auto pb-2" data-spec-id="product-selector">
          {products.map((product)=>(<Button key={product.id} onClick={()=>setSelectedProduct(product.id)} variant={selectedProduct === product.id ? "secondary" : "ghost"} size="sm" className={`whitespace-nowrap ${selectedProduct === product.id ? 'bg-white text-green-600' : 'text-green-100 hover:bg-green-700'}`} data-spec-id={`select-${product.id}`}>
              {product.name}
            </Button>))}
        </div>
      </div>

      {}
      <div className="p-4" data-spec-id="price-content">
        <Card className="bg-white/95 backdrop-blur border-green-200 mb-4" data-spec-id="current-price-card">
          <CardContent className="p-6" data-spec-id="5eE1RIGfNpGOQ5Si">
            <div className="text-center mb-4" data-spec-id="K3KGNt6YS1WtTb5H">
              <h2 className="text-2xl font-bold text-gray-800 mb-1" data-spec-id="6qQRV6MchRk2CtAe">
                {products.find((p)=>p.id === selectedProduct)?.name}
              </h2>
              <p className="text-gray-600" data-spec-id="3exM3olq8JLGXIN7">Current Market Price</p>
            </div>
            
            <div className="text-center mb-4" data-spec-id="kZkOjW6xreKxLGLm">
              <span className="text-4xl font-bold text-green-600" data-spec-id="pgl5ztKkrSq2xmpJ">₦{currentData.current.toLocaleString()}</span>
              <span className="text-lg text-gray-500 ml-2" data-spec-id="acPBXzrz9dajwG7t">per kg</span>
            </div>

            <div className="flex items-center justify-center space-x-4" data-spec-id="dqIjk4mwiO8L6gND">
              <div className={`flex items-center space-x-1 px-3 py-1 rounded-full ${currentData.trend === 'up' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`} data-spec-id="BMuSfh8Nln3mCKVf">
                {currentData.trend === 'up' ? (<TrendingUp className="h-4 w-4" data-spec-id="LHxqSCeyIyqDxlS7"/>) : (<TrendingDown className="h-4 w-4" data-spec-id="f53BbeLpzAUNuzYN"/>)}
                <span className="text-sm font-semibold" data-spec-id="SbDYFuUZz9iTtfAr">{currentData.change}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600" data-spec-id="vId4t1m8dDPnL7oU">
                <Calendar className="h-4 w-4 mr-1" data-spec-id="WQ3Ekq2NjszZ3O8f"/>
                vs last week
              </div>
            </div>
          </CardContent>
        </Card>

        {}
        <Card className="bg-white/95 backdrop-blur border-green-200 mb-4" data-spec-id="price-history">
          <CardContent className="p-4" data-spec-id="G7gHRo0acJ4TIJKd">
            <h3 className="font-bold text-gray-800 mb-3" data-spec-id="nsgHCV0ZZ8G91Yfw">Price History</h3>
            <div className="space-y-3" data-spec-id="BRS8JYAzMsmGgo34">
              <div className="flex justify-between items-center" data-spec-id="qLJwIpQOochPqS58">
                <span className="text-gray-600" data-spec-id="NmGG2gecnspiPpMj">Today</span>
                <span className="font-semibold text-green-600" data-spec-id="BB9sxykc0834vZyL">₦{currentData.current.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center" data-spec-id="c9NymlhJTKjvK22f">
                <span className="text-gray-600" data-spec-id="dandXoc9rp3eyjwq">Yesterday</span>
                <span className="font-semibold" data-spec-id="eVdni7Rsjb4SInUo">₦{currentData.yesterday.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center" data-spec-id="rNpPnlEQsdEXghNz">
                <span className="text-gray-600" data-spec-id="HJKqwjUeCVTO4VGU">Last Week</span>
                <span className="font-semibold" data-spec-id="t8i2c04vP4TMtbxg">₦{currentData.lastWeek.toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {}
        <Card className="bg-white/95 backdrop-blur border-green-200" data-spec-id="market-comparison">
          <CardContent className="p-4" data-spec-id="uccvRFPPRXB6vPrl">
            <h3 className="font-bold text-gray-800 mb-3" data-spec-id="bOkxJ81ZfteTlPjE">Compare Markets</h3>
            <div className="space-y-3" data-spec-id="IRTTF5xVDEfsa7ux">
              {currentData.locations.map((location, index)=>(<div key={index} className={`p-3 rounded-lg border-2 ${index === 0 ? 'border-green-600 bg-green-50' : 'border-gray-200'}`} data-spec-id={`market-${index}`}>
                  <div className="flex items-center justify-between mb-2" data-spec-id="2zzYEa1q0qFRcs5V">
                    <div className="flex items-center space-x-2" data-spec-id="7BV0aIH9jrxdtzrQ">
                      <MapPin className="h-4 w-4 text-gray-500" data-spec-id="hLiDA835BMA5HLE4"/>
                      <span className="font-semibold text-gray-800" data-spec-id="eOXa6itQndZbgG0h">{location.market}</span>
                      {index === 0 && (<Badge className="bg-green-100 text-green-600 text-xs" data-spec-id="JwKvHDl0NItoDLoQ">Best Price</Badge>)}
                    </div>
                    <span className="font-bold text-green-600" data-spec-id="7MWo82crk3TFcjvU">₦{location.price.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm" data-spec-id="B2CURmjsmXTOa7I9">
                    <div className="flex items-center space-x-3" data-spec-id="TyAIi9ykimM9rwsu">
                      <div className="flex items-center space-x-1" data-spec-id="uA1NxtlClKkhJ0QJ">
                        <Star className="h-3 w-3 text-yellow-400 fill-current" data-spec-id="4GdqCGfeDVMjIoSL"/>
                        <span className="text-gray-600" data-spec-id="skfCuhcuJaXVQ1hF">{location.rating}</span>
                      </div>
                      <span className="text-gray-500" data-spec-id="g6ON3AY4gRNVDCss">{location.distance}</span>
                    </div>
                    {index === 0 && (<Button size="sm" className="bg-green-600 hover:bg-green-700 text-xs px-3 py-1" onClick={()=>onNavigate('products')} data-spec-id={`shop-at-${index}`}>
                        Shop Here
                      </Button>)}
                  </div>
                </div>))}
            </div>
          </CardContent>
        </Card>

        {}
        <Card className="bg-blue-50 border-blue-200" data-spec-id="price-alert">
          <CardContent className="p-4" data-spec-id="U6jlXip3B7t074LA">
            <h3 className="font-bold text-blue-800 mb-2" data-spec-id="RB5IGxqr8uDXnEgN">Price Alert</h3>
            <p className="text-sm text-blue-600 mb-3" data-spec-id="njS2hpDvJIwNRBfp">Get notified when prices drop below your target</p>
            <div className="flex space-x-2" data-spec-id="IKsP0CN5yRJ91dWt">
              <Input placeholder="₦2,000" className="flex-1 border-blue-300" data-spec-id="price-alert-input"/>
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50" data-spec-id="set-price-alert">
                Set Alert
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>);
};
export default PriceComparisonScreen;
