import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronRight, MapPin, Clock, Star, Truck } from 'lucide-react';
interface WelcomeScreenProps {
    onComplete: () => void;
}
const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onComplete })=>{
    const [currentSlide, setCurrentSlide] = useState(0);
    const slides = [
        {
            icon: '🏪',
            title: 'Welcome to Bodija Price',
            subtitle: 'Fresh foodstuffs from Bodija Market',
            description: 'Get premium grains, seeds, cereals and more delivered straight from Nigeria\'s premier agricultural market.',
            color: 'from-green-600 to-green-700'
        },
        {
            icon: '🚚',
            title: 'Fast & Reliable Delivery',
            subtitle: '30-45 minutes delivery',
            description: 'We deliver fresh raw foodstuffs to your doorstep with real-time tracking and quality guarantee.',
            color: 'from-blue-600 to-blue-700'
        },
        {
            icon: '💰',
            title: 'Best Market Prices',
            subtitle: 'Direct from farmers',
            description: 'Compare prices in real-time and get the best deals on quality agricultural products.',
            color: 'from-amber-600 to-orange-600'
        },
        {
            icon: '🎁',
            title: 'Rewards & Discounts',
            subtitle: 'Loyalty program benefits',
            description: 'Earn points with every purchase and unlock exclusive discounts for frequent customers.',
            color: 'from-purple-600 to-purple-700'
        }
    ];
    const nextSlide = ()=>{
        if (currentSlide < slides.length - 1) {
            setCurrentSlide(currentSlide + 1);
        } else {
            onComplete();
        }
    };
    const skipOnboarding = ()=>{
        onComplete();
    };
    return (<div className="flex flex-col min-h-screen bg-white" data-spec-id="welcome-screen">
      {}
      <div className="flex justify-end p-4" data-spec-id="aBAr8USFtXuePIlj">
        <Button variant="ghost" onClick={skipOnboarding} className="text-gray-500 hover:text-gray-700" data-spec-id="skip-onboarding">
          Skip
        </Button>
      </div>

      {}
      <div className="flex-1 flex flex-col items-center justify-center p-8" data-spec-id="JyKF614im6ILZEwy">
        <div className={`w-32 h-32 bg-gradient-to-br ${slides[currentSlide].color} rounded-full flex items-center justify-center mb-8 shadow-lg`} data-spec-id="slide-icon">
          <span className="text-6xl" data-spec-id="fhpLK25am6EjAfjt">{slides[currentSlide].icon}</span>
        </div>

        <div className="text-center mb-8" data-spec-id="slide-content">
          <h1 className="text-3xl font-bold text-gray-800 mb-2" data-spec-id="0HyDA0S6pEEdcCst">{slides[currentSlide].title}</h1>
          <p className="text-lg text-green-600 font-semibold mb-4" data-spec-id="7rllLFe7jyuAckmZ">{slides[currentSlide].subtitle}</p>
          <p className="text-gray-600 leading-relaxed max-w-sm" data-spec-id="UQKHGP4zMBMuQRDn">{slides[currentSlide].description}</p>
        </div>

        {}
        <div className="flex space-x-2 mb-8" data-spec-id="slide-indicators">
          {slides.map((_, index)=>(<div key={index} className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-green-600 w-8' : 'bg-gray-300'}`} data-spec-id={`indicator-${index}`}/>))}
        </div>

        {}
        <Button onClick={nextSlide} className={`bg-gradient-to-r ${slides[currentSlide].color} hover:opacity-90 text-white px-8 py-3 rounded-full shadow-lg`} data-spec-id="next-slide-button">
          {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
          <ChevronRight className="h-5 w-5 ml-2" data-spec-id="vGD2ecnyOsn2MxMY"/>
        </Button>
      </div>

      {}
      <div className="p-6 bg-gray-50" data-spec-id="T6G29Tnn2IlcaJUw">
        <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto" data-spec-id="features-preview">
          <div className="text-center" data-spec-id="b8xCSE54o4Oo4drd">
            <Clock className="h-6 w-6 text-green-600 mx-auto mb-1" data-spec-id="qjl3E2EZHq2bgHOt"/>
            <p className="text-xs text-gray-600" data-spec-id="KfDBqfuTK7GPidZg">Quick Delivery</p>
          </div>
          <div className="text-center" data-spec-id="1ajt8ive9icXiywZ">
            <Star className="h-6 w-6 text-yellow-500 mx-auto mb-1" data-spec-id="5DwoArSd7HOtrIYi"/>
            <p className="text-xs text-gray-600" data-spec-id="IOSeNWP2eQHkTotD">Quality Products</p>
          </div>
          <div className="text-center" data-spec-id="vAdddM9IuJ3wVUCy">
            <MapPin className="h-6 w-6 text-blue-600 mx-auto mb-1" data-spec-id="rCH0dOrE9ylpAnb4"/>
            <p className="text-xs text-gray-600" data-spec-id="r7Y7oR30K17gqd5N">Live Tracking</p>
          </div>
        </div>
      </div>
    </div>);
};
export default WelcomeScreen;
