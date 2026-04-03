import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, MapPin, Clock, Phone, MessageCircle, Truck, CheckCircle, Package, Navigation, Star } from 'lucide-react';
interface OrderTrackingScreenProps {
    onNavigate: (screen: string) => void;
}
const OrderTrackingScreen: React.FC<OrderTrackingScreenProps> = ({ onNavigate })=>{
    const [currentOrder] = useState({
        id: 'BO12346',
        status: 'in_transit',
        estimatedTime: '25 minutes',
        progress: 75,
        items: [
            {
                name: 'Premium White Rice',
                quantity: 2,
                unit: 'kg'
            },
            {
                name: 'Yellow Maize',
                quantity: 1,
                unit: 'kg'
            },
            {
                name: 'Melon Seeds',
                quantity: 1,
                unit: 'kg'
            }
        ],
        total: 6200,
        driver: {
            name: 'Ibrahim Adeyemi',
            phone: '+234 803 456 7890',
            rating: 4.9,
            vehicle: 'Honda CG 125 - ABC 123 XY'
        },
        timeline: [
            {
                status: 'Order Placed',
                time: '2:30 PM',
                completed: true
            },
            {
                status: 'Confirmed by Vendor',
                time: '2:35 PM',
                completed: true
            },
            {
                status: 'Being Prepared',
                time: '2:40 PM',
                completed: true
            },
            {
                status: 'Out for Delivery',
                time: '2:50 PM',
                completed: true,
                current: true
            },
            {
                status: 'Delivered',
                time: 'Est. 3:15 PM',
                completed: false
            }
        ]
    });
    const [liveLocation, setLiveLocation] = useState({
        lat: 7.4002,
        lng: 3.9167,
        address: 'Approaching Bodija Junction'
    });
    const handleCallDriver = ()=>{
        console.log('Calling driver:', currentOrder.driver.phone);
    };
    const handleChatDriver = ()=>{
        console.log('Opening chat with driver');
    };
    const getStatusColor = (status: string)=>{
        switch(status){
            case 'preparing':
                return 'bg-yellow-500';
            case 'in_transit':
                return 'bg-blue-500';
            case 'delivered':
                return 'bg-green-500';
            default:
                return 'bg-gray-500';
        }
    };
    return (<div className="flex flex-col min-h-screen bg-gradient-to-br from-green-50 to-green-100" data-spec-id="tracking-screen">
      {}
      <div className="bg-green-600 text-white p-4 rounded-b-3xl shadow-lg" data-spec-id="tracking-header">
        <div className="flex items-center space-x-3 mb-4" data-spec-id="6Kpt7hPtosD42feO">
          <Button variant="ghost" size="sm" onClick={()=>onNavigate('home')} className="text-white hover:bg-green-700 p-2" data-spec-id="back-from-tracking">
            <ArrowLeft className="h-6 w-6" data-spec-id="8fphs5Wu5kZbnsSO"/>
          </Button>
          <h1 className="text-xl font-bold" data-spec-id="r0fujcREHsIUXZ7n">Order Tracking</h1>
        </div>

        {}
        <Card className="bg-white/95 backdrop-blur border-none text-gray-800" data-spec-id="ZZwdSCQ3MhTflYCA">
          <CardContent className="p-4" data-spec-id="2gHuXrEbKbCNFOBO">
            <div className="flex items-center justify-between mb-2" data-spec-id="amUdpjiw2QEcb3cB">
              <div data-spec-id="VXjsfWECfWrtm1Fs">
                <h2 className="font-bold text-lg" data-spec-id="LTYTjYksAQaakavY">Order #{currentOrder.id}</h2>
                <p className="text-sm text-gray-600" data-spec-id="w8vPZW62KRKAa933">Estimated delivery in {currentOrder.estimatedTime}</p>
              </div>
              <Badge className={`${getStatusColor(currentOrder.status)} text-white`} data-spec-id="19srdsHZPTibWqod">
                In Transit
              </Badge>
            </div>
            <Progress value={currentOrder.progress} className="w-full h-2" data-spec-id="OLVJWth3nAiUNnX9"/>
          </CardContent>
        </Card>
      </div>

      {}
      <div className="p-4" data-spec-id="live-tracking">
        <Card className="bg-white/95 backdrop-blur border-green-200 mb-4" data-spec-id="42Tp3UUtL0A9Ba8J">
          <CardContent className="p-4" data-spec-id="ZDu1JI2UADdzwNJ1">
            <div className="flex items-center justify-between mb-3" data-spec-id="HIK3vqePoVNmE8EW">
              <h3 className="font-bold text-gray-800" data-spec-id="VX0eHG1EIM1dks5k">Live Tracking</h3>
              <Badge className="bg-blue-100 text-blue-600" data-spec-id="qAfFyvJrARLmWWS2">
                <Navigation className="h-3 w-3 mr-1" data-spec-id="NGTVPJgjZdjydRng"/>
                Live
              </Badge>
            </div>
            
            {}
            <div className="bg-green-100 h-40 rounded-lg flex items-center justify-center mb-3" data-spec-id="map-container">
              <div className="text-center" data-spec-id="GrsUy2FCMlDP1SqU">
                <MapPin className="h-12 w-12 text-green-600 mx-auto mb-2" data-spec-id="LvgiozwhLBAdIx0i"/>
                <p className="text-sm text-gray-600" data-spec-id="XqbAhjoSAuUpdZhp">Your delivery is on the way!</p>
                <p className="text-xs text-gray-500" data-spec-id="tjIhmnrt0zlgawVa">{liveLocation.address}</p>
              </div>
            </div>

            {}
            <div className="flex items-center justify-between" data-spec-id="driver-info">
              <div className="flex items-center space-x-3" data-spec-id="Lv8g0yF9hFozYTjX">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center" data-spec-id="5Cpox8oODma0H7vX">
                  <span className="text-white font-bold" data-spec-id="QwIXjHef4cBwwYbD">IA</span>
                </div>
                <div data-spec-id="j9YErt4lg81ysonk">
                  <p className="font-semibold text-gray-800" data-spec-id="eTdwdlWq1FQ1kVC1">{currentOrder.driver.name}</p>
                  <div className="flex items-center space-x-1" data-spec-id="fFNoVQ0FLGqb61LQ">
                    <Star className="h-3 w-3 text-yellow-400 fill-current" data-spec-id="tu00eTjDkAXJ7Pkb"/>
                    <span className="text-sm text-gray-600" data-spec-id="MHPoLfmlK6JjgVnQ">{currentOrder.driver.rating}</span>
                  </div>
                  <p className="text-xs text-gray-500" data-spec-id="HuQcyb5HivV8lA87">{currentOrder.driver.vehicle}</p>
                </div>
              </div>
              <div className="flex space-x-2" data-spec-id="AdSPu3XkgGgnBQyj">
                <Button variant="outline" size="sm" onClick={handleCallDriver} className="border-green-600 text-green-600 hover:bg-green-50" data-spec-id="call-driver">
                  <Phone className="h-4 w-4" data-spec-id="XP8ajcnY1J74qxS3"/>
                </Button>
                <Button variant="outline" size="sm" onClick={handleChatDriver} className="border-green-600 text-green-600 hover:bg-green-50" data-spec-id="chat-driver">
                  <MessageCircle className="h-4 w-4" data-spec-id="cVT0DUzuMx1skZSp"/>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {}
        <Card className="bg-white/95 backdrop-blur border-green-200 mb-4" data-spec-id="order-timeline">
          <CardContent className="p-4" data-spec-id="uUyNt3FECrE0yLY8">
            <h3 className="font-bold text-gray-800 mb-4" data-spec-id="YwXDipUA5w75fW32">Order Progress</h3>
            <div className="space-y-4" data-spec-id="x8eXPtEVGL4IQmBu">
              {currentOrder.timeline.map((step, index)=>(<div key={index} className="flex items-center space-x-3" data-spec-id={`timeline-step-${index}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step.completed ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'}`} data-spec-id="oYoee7lQ4Kyp3ikY">
                    {step.completed ? (<CheckCircle className="h-4 w-4" data-spec-id="9vLusi4YSlp6lC2h"/>) : (<div className="w-2 h-2 bg-gray-400 rounded-full" data-spec-id="py4qpoXzQm89QzsO"></div>)}
                  </div>
                  <div className="flex-1" data-spec-id="dM1OIvBTvRMDyTUo">
                    <p className={`font-medium ${step.current ? 'text-green-600' : step.completed ? 'text-gray-800' : 'text-gray-500'}`} data-spec-id="Lilz1IRfSEP6j1wl">
                      {step.status}
                    </p>
                    <p className="text-sm text-gray-500" data-spec-id="XjUEkzMq5nsiWnpV">{step.time}</p>
                  </div>
                  {step.current && (<Badge className="bg-blue-100 text-blue-600" data-spec-id="pel9zqOozk8eUDzJ">Current</Badge>)}
                </div>))}
            </div>
          </CardContent>
        </Card>

        {}
        <Card className="bg-white/95 backdrop-blur border-green-200 mb-4" data-spec-id="order-details">
          <CardContent className="p-4" data-spec-id="zekeMfpFEomSd5AJ">
            <h3 className="font-bold text-gray-800 mb-4" data-spec-id="R8pzVJ5FcoDkbt6o">Order Details</h3>
            <div className="space-y-3" data-spec-id="VBdiIrnecGIBwXl7">
              {currentOrder.items.map((item, index)=>(<div key={index} className="flex items-center justify-between" data-spec-id={`order-item-${index}`}>
                  <span className="text-gray-700" data-spec-id="tqvsHFZKenWT95HJ">{item.name}</span>
                  <span className="text-gray-600" data-spec-id="M6qqvtjHjXSosptD">{item.quantity} {item.unit}</span>
                </div>))}
            </div>
            <Separator className="my-3" data-spec-id="jXeDoA1sS9svGOlv"/>
            <div className="flex items-center justify-between" data-spec-id="tpJJ5qgsNRVpEHmd">
              <span className="font-bold text-gray-800" data-spec-id="c5ImKG5tp5NQe6y7">Total</span>
              <span className="font-bold text-green-600" data-spec-id="JRdu9NX0DID2nUvE">₦{currentOrder.total.toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>

        {}
        <Card className="bg-white/95 backdrop-blur border-green-200" data-spec-id="delivery-address">
          <CardContent className="p-4" data-spec-id="VKIVKCVPDKKpOPHs">
            <div className="flex items-center space-x-3" data-spec-id="HFLAud2IidObUdfl">
              <MapPin className="h-5 w-5 text-green-600" data-spec-id="u6yq0GSawN1b637X"/>
              <div data-spec-id="wfu7xjYE0vYcADc1">
                <p className="font-semibold text-gray-800" data-spec-id="pmmrFpC3S23U31Qn">Delivery Address</p>
                <p className="text-sm text-gray-600" data-spec-id="FsPARrY3A49MLQVW">15, Ogundimu Street, Bodija, Ibadan</p>
                <p className="text-xs text-gray-500" data-spec-id="0MkYfosjL1vOyoMi">Oyo State, Nigeria</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>);
};
export default OrderTrackingScreen;
