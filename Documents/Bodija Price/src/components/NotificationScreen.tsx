import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Bell, Package, Gift, AlertCircle, CheckCircle, Clock, Trash2, Settings } from 'lucide-react';
interface NotificationScreenProps {
    onNavigate: (screen: string) => void;
}
const NotificationScreen: React.FC<NotificationScreenProps> = ({ onNavigate })=>{
    const [notifications, setNotifications] = useState([
        {
            id: '1',
            type: 'order',
            title: 'Order Delivered Successfully',
            message: 'Your order #BO12345 has been delivered to your address.',
            time: '2 minutes ago',
            read: false,
            icon: CheckCircle,
            color: 'text-green-600'
        },
        {
            id: '2',
            type: 'promotion',
            title: 'Special Discount Available!',
            message: 'Get 15% off on all grain products this weekend.',
            time: '1 hour ago',
            read: false,
            icon: Gift,
            color: 'text-purple-600'
        },
        {
            id: '3',
            type: 'order',
            title: 'Order Out for Delivery',
            message: 'Ibrahim is on the way with your order #BO12346.',
            time: '3 hours ago',
            read: true,
            icon: Package,
            color: 'text-blue-600'
        },
        {
            id: '4',
            type: 'system',
            title: 'Price Update',
            message: 'Rice prices have been updated based on market rates.',
            time: '1 day ago',
            read: true,
            icon: AlertCircle,
            color: 'text-orange-600'
        },
        {
            id: '5',
            type: 'promotion',
            title: 'Welcome to Bodija Price!',
            message: 'Thanks for joining us. Enjoy 20% off your first order.',
            time: '3 days ago',
            read: true,
            icon: Gift,
            color: 'text-green-600'
        }
    ]);
    const markAsRead = (id: string)=>{
        setNotifications((prev)=>prev.map((notif)=>notif.id === id ? {
                    ...notif,
                    read: true
                } : notif));
    };
    const deleteNotification = (id: string)=>{
        setNotifications((prev)=>prev.filter((notif)=>notif.id !== id));
    };
    const markAllAsRead = ()=>{
        setNotifications((prev)=>prev.map((notif)=>({
                    ...notif,
                    read: true
                })));
    };
    const unreadCount = notifications.filter((n)=>!n.read).length;
    return (<div className="flex flex-col min-h-screen bg-gradient-to-br from-green-50 to-green-100" data-spec-id="notifications-screen">
      {}
      <div className="bg-green-600 text-white p-4 rounded-b-3xl shadow-lg" data-spec-id="notifications-header">
        <div className="flex items-center justify-between mb-2" data-spec-id="ocYcGrXbV2cWJvCh">
          <div className="flex items-center space-x-3" data-spec-id="tAGSXlkfUydALEUC">
            <Button variant="ghost" size="sm" onClick={()=>onNavigate('home')} className="text-white hover:bg-green-700 p-2" data-spec-id="back-from-notifications">
              <ArrowLeft className="h-6 w-6" data-spec-id="RbbtsG5klRHArhwW"/>
            </Button>
            <h1 className="text-xl font-bold" data-spec-id="3AVSPB5n598thRJg">Notifications</h1>
          </div>
          <Button variant="ghost" size="sm" className="text-white hover:bg-green-700 p-2" data-spec-id="notification-settings">
            <Settings className="h-5 w-5" data-spec-id="FiM6N5WLychBkxyP"/>
          </Button>
        </div>
        
        <div className="flex items-center justify-between" data-spec-id="kxn1gBBKjrX226ec">
          <Badge className="bg-green-700 text-green-100" data-spec-id="d2pVO181gqmDsW8H">
            {unreadCount} unread
          </Badge>
          {unreadCount > 0 && (<Button variant="ghost" size="sm" onClick={markAllAsRead} className="text-green-100 hover:bg-green-700" data-spec-id="mark-all-read">
              Mark all as read
            </Button>)}
        </div>
      </div>

      {}
      <div className="flex-1 p-4" data-spec-id="notifications-list">
        {notifications.length > 0 ? (<div className="space-y-3" data-spec-id="1uUw89ZNNh9tzsv3">
            {notifications.map((notification)=>{
        const Icon = notification.icon;
        return (<Card key={notification.id} className={`border-green-200 transition-all duration-200 cursor-pointer ${notification.read ? 'bg-white/70 backdrop-blur' : 'bg-white/95 backdrop-blur shadow-md'}`} onClick={()=>markAsRead(notification.id)} data-spec-id={`notification-${notification.id}`}>
                  <CardContent className="p-4" data-spec-id="doCtrzz0EDPCueDX">
                    <div className="flex items-start space-x-3" data-spec-id="qH0cUNQsveIwUShA">
                      <div className={`p-2 rounded-full ${notification.read ? 'bg-gray-100' : 'bg-green-100'}`} data-spec-id="S8qmpWKl0KZ4r2pm">
                        <Icon className={`h-5 w-5 ${notification.color}`} data-spec-id="QyghG1Ld0yzn7unv"/>
                      </div>
                      <div className="flex-1" data-spec-id="LtzLZ4GgrIhqCqGw">
                        <div className="flex items-start justify-between mb-1" data-spec-id="0v6Pj3dNUZYp4wqG">
                          <h4 className={`font-semibold ${notification.read ? 'text-gray-600' : 'text-gray-800'}`} data-spec-id="M9s4SdJb0PV3UyJr">
                            {notification.title}
                          </h4>
                          {!notification.read && (<div className="w-2 h-2 bg-green-600 rounded-full mt-2" data-spec-id="W2dXw5zrsYRtc8mx"></div>)}
                        </div>
                        <p className={`text-sm mb-2 ${notification.read ? 'text-gray-500' : 'text-gray-700'}`} data-spec-id="DVCURDDuusZEsOIR">
                          {notification.message}
                        </p>
                        <div className="flex items-center justify-between" data-spec-id="YyNLV1mLdeLc3d37">
                          <p className="text-xs text-gray-500" data-spec-id="EsghpU2jY4vLzcjw">{notification.time}</p>
                          <Button variant="ghost" size="sm" onClick={(e)=>{
            e.stopPropagation();
            deleteNotification(notification.id);
        }} className="text-gray-400 hover:text-red-500 p-1" data-spec-id={`delete-notification-${notification.id}`}>
                            <Trash2 className="h-4 w-4" data-spec-id="APD3QmXITumTZtR0"/>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>);
    })}
          </div>) : (<div className="text-center py-12" data-spec-id="no-notifications">
            <div className="text-6xl mb-4" data-spec-id="0FKm9JBazxLRtv6r">🔔</div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2" data-spec-id="UjL1Nmlq0TWj5AdU">No notifications</h3>
            <p className="text-gray-500" data-spec-id="arcmcLVxfTCxM7nW">You're all caught up! Check back later for updates.</p>
          </div>)}
      </div>
    </div>);
};
export default NotificationScreen;
