import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomeScreen from '../components/HomeScreen';
import ProductsScreen from '../components/ProductsScreen';
import CartScreen from '../components/CartScreen';
import ProfileScreen from '../components/ProfileScreen';
import OrderTrackingScreen from '../components/OrderTrackingScreen';
import SearchScreen from '../components/SearchScreen';
import WelcomeScreen from '../components/WelcomeScreen';
import CheckoutScreen from '../components/CheckoutScreen';
import NotificationScreen from '../components/NotificationScreen';
import PriceComparisonScreen from '../components/PriceComparisonScreen';
import ChatSupportScreen from '../components/ChatSupportScreen';
import BottomNavigation from '../components/BottomNavigation';
import { CartProvider } from '../components/CartContext';
const Index = ()=>{
    const [currentScreen, setCurrentScreen] = useState('home');
    const [showWelcome, setShowWelcome] = useState(()=>{
        return !localStorage.getItem('bodija-onboarding-completed');
    });
    const handleWelcomeComplete = ()=>{
        localStorage.setItem('bodija-onboarding-completed', 'true');
        setShowWelcome(false);
        console.log('Onboarding completed');
    };
    const renderScreen = ()=>{
        switch(currentScreen){
            case 'home':
                return <HomeScreen onNavigate={setCurrentScreen} data-spec-id="AlWnp5L1uHvrGsZ6"/>;
            case 'products':
                return <ProductsScreen onNavigate={setCurrentScreen} data-spec-id="1qSDlkyaWwp21WIH"/>;
            case 'cart':
                return <CartScreen onNavigate={setCurrentScreen} data-spec-id="OxoRFm8OXq9Sob1k"/>;
            case 'profile':
                return <ProfileScreen onNavigate={setCurrentScreen} data-spec-id="ntLHLNsJhCT7yQDG"/>;
            case 'tracking':
                return <OrderTrackingScreen onNavigate={setCurrentScreen} data-spec-id="2xqRwPUg8gQvDELv"/>;
            case 'search':
                return <SearchScreen onNavigate={setCurrentScreen} data-spec-id="H3cR315gVDTDfy4o"/>;
            case 'checkout':
                return <CheckoutScreen onNavigate={setCurrentScreen} data-spec-id="checkout-screen-main"/>;
            case 'notifications':
                return <NotificationScreen onNavigate={setCurrentScreen} data-spec-id="notifications-screen-main"/>;
            case 'price-comparison':
                return <PriceComparisonScreen onNavigate={setCurrentScreen} data-spec-id="price-comparison-main"/>;
            case 'chat-support':
                return <ChatSupportScreen onNavigate={setCurrentScreen} data-spec-id="chat-support-main"/>;
            default:
                return <HomeScreen onNavigate={setCurrentScreen} data-spec-id="SuiyWmU8wOZL86qU"/>;
        }
    };
    if (showWelcome) {
        return <WelcomeScreen onComplete={handleWelcomeComplete} data-spec-id="welcome-screen-main"/>;
    }
    return (<CartProvider data-spec-id="ChlVUBZsScb43I6F">
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex flex-col max-w-md mx-auto border-x border-gray-200" data-spec-id="app-root">
        <div className="flex-1 overflow-y-auto pb-20" data-spec-id="GRM2mI7U9TaQs02Y">
          {renderScreen()}
        </div>
        <BottomNavigation currentScreen={currentScreen} onNavigate={setCurrentScreen} data-spec-id="iNXS50fHV7LFw596"/>
      </div>
    </CartProvider>);
};
export default Index;
