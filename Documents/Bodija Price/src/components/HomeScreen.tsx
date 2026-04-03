import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Bell, Star, Clock, Truck, TrendingUp } from 'lucide-react';
import { useCart } from './CartContext';
interface HomeScreenProps {
    onNavigate: (screen: string) => void;
}
const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate })=>{
    const { addToCart } = useCart();
    const categories = [
        {
            id: 'grains',
            name: 'Grains',
            icon: '🌾',
            color: 'bg-green-100'
        },
        {
            id: 'seeds',
            name: 'Seeds',
            icon: '🌰',
            color: 'bg-amber-100'
        },
        {
            id: 'cereals',
            name: 'Cereals',
            icon: '🌽',
            color: 'bg-yellow-100'
        },
        {
            id: 'others',
            name: 'Others',
            icon: '🥔',
            color: 'bg-orange-100'
        }
    ];
    const featuredProducts = [
        {
            id: '1',
            name: 'Premium White Rice',
            price: 2500,
            unit: 'per kg',
            image: '🌾',
            rating: 4.8,
            category: 'Grains',
            discount: 10
        },
        {
            id: '2',
            name: 'Yellow Maize',
            price: 800,
            unit: 'per kg',
            image: '🌽',
            rating: 4.6,
            category: 'Cereals',
            discount: 0
        },
        {
            id: '3',
            name: 'Melon Seeds (Bojuri)',
            price: 1200,
            unit: 'per kg',
            image: '🌰',
            rating: 4.9,
            category: 'Seeds',
            discount: 15
        }
    ];
    const handleAddToCart = (product: any)=>{
        console.log('Adding to cart:', product);
    };
    return (<div className="flex flex-col min-h-screen bg-gradient-to-br from-green-50 to-green-100" data-spec-id="home-screen">
      {}
      <div className="bg-green-600 text-white p-4 rounded-b-3xl shadow-lg" data-spec-id="home-header">
        <div className="flex items-center justify-between mb-4" data-spec-id="IJ0Qjy0WMYrUR83D">
          <div className="flex items-center space-x-2" data-spec-id="LOFJlfmRTa05ONLu">
            <MapPin className="h-5 w-5" data-spec-id="tvtZn4MJut8BxKSq"/>
            <div data-spec-id="WksWfqzimS78p8vg">
              <p className="text-sm opacity-90" data-spec-id="NkXuIf3f3DOdeBOw">Deliver to</p>
              <p className="font-semibold" data-spec-id="63bxBnyzabJrclvs">Bodija Market, Ibadan</p>
            </div>
          </div>
          <div className="flex items-center space-x-3" data-spec-id="EJin97z70bvMgOdP">
            <div className="relative" data-spec-id="ZkVUP2OS8a5DdBT5">
              <Bell className="h-6 w-6 cursor-pointer hover:scale-110 transition-transform" onClick={()=>onNavigate('notifications')} data-spec-id="notification-bell"/>
              <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1" data-spec-id="5lM1hTBoW6aRVmb0">3</Badge>
            </div>
          </div>
        </div>

        {}
        <div className="mb-4" data-spec-id="welcome-section">
          <h1 className="text-2xl font-bold mb-1" data-spec-id="vzXq9OQlI8co4ffq">Welcome to Bodija Price!</h1>
          <p className="text-green-100" data-spec-id="L9mb22MQBzVwDXsN">Fresh raw foodstuffs delivered to your doorstep</p>
        </div>

        {}
        <Button onClick={()=>onNavigate('search')} variant="secondary" className="w-full justify-start text-gray-500 bg-white/95 hover:bg-white" data-spec-id="search-button">
          <Search className="h-5 w-5 mr-3" data-spec-id="i7i31xSc0wIGhr2y"/>
          Search for grains, seeds, cereals...
        </Button>
      </div>

      {}
      <div className="grid grid-cols-3 gap-3 p-4" data-spec-id="quick-stats">
        <Card className="bg-white/80 backdrop-blur border-green-200" data-spec-id="gSnReIb6aJSW88oA">
          <CardContent className="p-3 text-center" data-spec-id="WQoxLHkkL9cPU6yu">
            <Truck className="h-6 w-6 text-green-600 mx-auto mb-1" data-spec-id="MDSCqFjrjsMCALuk"/>
            <p className="text-xs text-gray-600" data-spec-id="J1b82E9xRfJsphMH">Fast Delivery</p>
            <p className="text-sm font-semibold text-green-700" data-spec-id="k9MUs9AZAmiUdB22">30-45 mins</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur border-green-200" data-spec-id="kb2wJEcLm3A1djZb">
          <CardContent className="p-3 text-center" data-spec-id="CxpOaHYkzGD1xVIc">
            <Star className="h-6 w-6 text-yellow-500 mx-auto mb-1" data-spec-id="ZVQD4SukNhtapBXY"/>
            <p className="text-xs text-gray-600" data-spec-id="ES8xoA5Tx1QzFy17">Quality</p>
            <p className="text-sm font-semibold text-green-700" data-spec-id="RWUAOWZg641dj62o">4.8★ Rating</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur border-green-200" data-spec-id="Lj3ATqOku3OwdvO7">
          <CardContent className="p-3 text-center" data-spec-id="kNFp6Z1BR52WNgM1">
            <Clock className="h-6 w-6 text-blue-600 mx-auto mb-1" data-spec-id="LFthnvewCYr70Z5g"/>
            <p className="text-xs text-gray-600" data-spec-id="xAIEeuE7GkOmj3u2">Orders Today</p>
            <p className="text-sm font-semibold text-green-700" data-spec-id="kdC7FwlkfBUwvpwk">200+</p>
          </CardContent>
        </Card>
      </div>

      <div className="px-4 mb-6" data-spec-id="categories-section">
        <div className="flex items-center justify-between mb-3" data-spec-id="UozRGCscaJUspkw7">
          <h2 className="text-lg font-bold text-gray-800" data-spec-id="4it2UTvO8adglH91">Shop by Category</h2>
          <Button variant="ghost" size="sm" onClick={()=>onNavigate('products')} className="text-green-600" data-spec-id="view-all-categories">
            View All
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-3" data-spec-id="3sy5nyPNVlfiQvDf">
          {categories.map((category)=>(<Card key={category.id} className="cursor-pointer hover:shadow-md transition-all duration-200 border-green-200" onClick={()=>onNavigate('products')} data-spec-id={`category-${category.id}`}>
              <CardContent className="p-4 text-center" data-spec-id="i6cNpUoOjrVC6nVc">
                <div className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center mx-auto mb-2`} data-spec-id="PQkRpRFNoxPWHnFd">
                  <span className="text-2xl" data-spec-id="PjEAQCDUJ6T1rJl6">{category.icon}</span>
                </div>
                <p className="font-semibold text-gray-800" data-spec-id="kxe4hGTlhRWt6qIF">{category.name}</p>
              </CardContent>
            </Card>))}
        </div>
      </div>

      {}
      <div className="px-4 mb-6" data-spec-id="featured-products">
        <div className="flex items-center justify-between mb-3" data-spec-id="yPgbENHWdVg7zbiA">
          <h2 className="text-lg font-bold text-gray-800" data-spec-id="AwDRHXF2n0PFJUrO">Featured Products</h2>
          <Button variant="ghost" size="sm" onClick={()=>onNavigate('products')} className="text-green-600" data-spec-id="view-all-products">
            View All
          </Button>
        </div>
        <div className="space-y-3" data-spec-id="l7stw4b6PJKxC0Ir">
          {featuredProducts.map((product)=>(<Card key={product.id} className="bg-white/90 backdrop-blur border-green-200 hover:shadow-lg transition-all duration-200" data-spec-id={`featured-product-${product.id}`}>
              <CardContent className="p-4" data-spec-id="eq568a64gZSoPHPn">
                <div className="flex items-center space-x-4" data-spec-id="Cc2j6NbJCeKJwjep">
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center" data-spec-id="L2zTjFcGCGMOxBcl">
                    <span className="text-3xl" data-spec-id="ZqBBmii8212mMCWQ">{product.image}</span>
                  </div>
                  <div className="flex-1" data-spec-id="UGSqdCL6mfzLEShQ">
                    <div className="flex items-center justify-between mb-1" data-spec-id="MRSnWqnOqkxg095R">
                      <h3 className="font-semibold text-gray-800" data-spec-id="WYYBb3ZIncbAkRYZ">{product.name}</h3>
                      {product.discount > 0 && (<Badge className="bg-red-100 text-red-600" data-spec-id="uqMWREca8tqAZsBo">{product.discount}% OFF</Badge>)}
                    </div>
                    <p className="text-sm text-gray-600 mb-1" data-spec-id="GFY0C5GonD84fe9i">{product.category}</p>
                    <div className="flex items-center justify-between" data-spec-id="8Ei4MxH05izFazkd">
                      <div data-spec-id="ULb3YpJp7luFMMVI">
                        <span className="text-lg font-bold text-green-600" data-spec-id="R6GrQzbCuvNTHlfd">₦{product.price.toLocaleString()}</span>
                        <span className="text-sm text-gray-500 ml-1" data-spec-id="xZP05mdpNGT2UcbF">{product.unit}</span>
                      </div>
                      <div className="flex items-center space-x-2" data-spec-id="lerBFooqL8EM62W4">
                        <div className="flex items-center" data-spec-id="Kaj8V9GmAMxjvnoi">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" data-spec-id="T09gNmZ8fk06LUTz"/>
                          <span className="text-sm text-gray-600 ml-1" data-spec-id="Mq1PvrNFkNxVeNDn">{product.rating}</span>
                        </div>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={()=>handleAddToCart(product)} data-spec-id={`add-to-cart-${product.id}`}>
                          Add
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>))}
        </div>
      </div>

      {}
      <div className="px-4 mb-6" data-spec-id="promo-banner">
        <Card className="bg-gradient-to-r from-green-600 to-green-700 text-white border-none" data-spec-id="sIUoSh4jsw8cQaoU">
          <CardContent className="p-4 text-center" data-spec-id="Xb9PqIVIGsmH7dwZ">
            <h3 className="font-bold text-lg mb-1" data-spec-id="3rt6O3aCezHK6J4e">🎉 Grand Opening Offer!</h3>
            <p className="text-green-100 text-sm mb-3" data-spec-id="El61zK8tyhGQoQQx">Get 20% off on your first order above ₦5,000</p>
            <Button variant="secondary" size="sm" className="bg-white text-green-600 hover:bg-green-50" data-spec-id="promo-claim-button">
              Claim Offer
            </Button>
          </CardContent>
        </Card>
      </div>

      {}
      <div className="px-4 mb-6" data-spec-id="recent-orders">
        <div className="flex items-center justify-between mb-3" data-spec-id="5TsRdxT9Y1y7O3zu">
          <h2 className="text-lg font-bold text-gray-800" data-spec-id="znMzw3ruRXsUUmvt">Recent Orders</h2>
          <Button variant="ghost" size="sm" onClick={()=>onNavigate('profile')} className="text-green-600" data-spec-id="view-order-history">
            View History
          </Button>
        </div>
        <Card className="bg-white/90 backdrop-blur border-green-200" data-spec-id="Eiaf04vNGU8VrqQU">
          <CardContent className="p-4" data-spec-id="rKkW8HeQIajsj78Q">
            <div className="flex items-center justify-between" data-spec-id="TPJIcFaK57YreaXh">
              <div data-spec-id="j84LvbzfMCmP4lLK">
                <p className="font-semibold text-gray-800" data-spec-id="VgF7z4nouBOSlrGS">Order #BO12345</p>
                <p className="text-sm text-gray-600" data-spec-id="vpPff0VztaDPb0Ez">Rice, Beans, Maize • ₦4,500</p>
                <p className="text-xs text-gray-500" data-spec-id="wTZifqeMj20rCChm">Delivered 2 days ago</p>
              </div>
              <Button size="sm" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50" data-spec-id="reorder-button">
                Reorder
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>);
};
export default HomeScreen;
