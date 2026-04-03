import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, User, MapPin, CreditCard, Bell, HelpCircle, Settings, LogOut, Star, Gift, Shield, ChevronRight, Phone, Mail, Edit3 } from 'lucide-react';
interface ProfileScreenProps {
    onNavigate: (screen: string) => void;
}
const ProfileScreen: React.FC<ProfileScreenProps> = ({ onNavigate })=>{
    const [user] = useState({
        name: 'Adebayo Johnson',
        email: 'adebayo.johnson@email.com',
        phone: '+234 809 123 4567',
        address: '15, Ogundimu Street, Bodija, Ibadan',
        loyaltyPoints: 1250,
        totalOrders: 24,
        memberSince: 'March 2024'
    });
    const recentOrders = [
        {
            id: 'BO12345',
            date: '2 days ago',
            total: 4500,
            status: 'Delivered',
            items: 3
        },
        {
            id: 'BO12344',
            date: '1 week ago',
            total: 3200,
            status: 'Delivered',
            items: 2
        },
        {
            id: 'BO12343',
            date: '2 weeks ago',
            total: 5800,
            status: 'Delivered',
            items: 5
        }
    ];
    const menuItems = [
        {
            icon: MapPin,
            label: 'Delivery Addresses',
            action: ()=>console.log('Manage addresses')
        },
        {
            icon: CreditCard,
            label: 'Payment Methods',
            action: ()=>console.log('Manage payments')
        },
        {
            icon: Bell,
            label: 'Notifications',
            badge: 'New',
            action: ()=>console.log('Notification settings')
        },
        {
            icon: Gift,
            label: 'Loyalty Program',
            action: ()=>console.log('Loyalty program')
        },
        {
            icon: HelpCircle,
            label: 'Help & Support',
            action: ()=>onNavigate('chat-support')
        },
        {
            icon: Shield,
            label: 'Privacy & Security',
            action: ()=>console.log('Privacy settings')
        },
        {
            icon: Settings,
            label: 'App Settings',
            action: ()=>console.log('App settings')
        }
    ];
    return (<div className="flex flex-col min-h-screen bg-gradient-to-br from-green-50 to-green-100" data-spec-id="profile-screen">
      {}
      <div className="bg-green-600 text-white p-4 rounded-b-3xl shadow-lg" data-spec-id="profile-header">
        <div className="flex items-center space-x-3" data-spec-id="yPNaMiIY5VxvE3s3">
          <Button variant="ghost" size="sm" onClick={()=>onNavigate('home')} className="text-white hover:bg-green-700 p-2" data-spec-id="back-from-profile">
            <ArrowLeft className="h-6 w-6" data-spec-id="QVSfxHb1cYZ5o7UX"/>
          </Button>
          <h1 className="text-xl font-bold" data-spec-id="rw8Akg3AEAIowatx">My Profile</h1>
        </div>
      </div>

      {}
      <div className="p-4" data-spec-id="profile-info">
        <Card className="bg-white/95 backdrop-blur border-green-200 mb-4" data-spec-id="7qCp6WSf2csqGCI6">
          <CardContent className="p-6" data-spec-id="Mvwv0Zt4ziYhKxq8">
            <div className="flex items-center space-x-4 mb-4" data-spec-id="PuE6Ent0wC7gx8x3">
              <Avatar className="w-16 h-16 bg-green-600" data-spec-id="Erpg84yHg1THyMxa">
                <AvatarFallback className="text-white text-xl font-bold" data-spec-id="WBimMxUO2XDEeEXh">AJ</AvatarFallback>
              </Avatar>
              <div className="flex-1" data-spec-id="uL5hr4CHzsRVuNdS">
                <div className="flex items-center space-x-2 mb-1" data-spec-id="NGBmnCxEFpFR8EIY">
                  <h2 className="text-lg font-bold text-gray-800" data-spec-id="5LUNMg7SRZpT88j7">{user.name}</h2>
                  <Button variant="ghost" size="sm" className="text-green-600 hover:bg-green-50 p-1" data-spec-id="edit-profile">
                    <Edit3 className="h-4 w-4" data-spec-id="5lIO6vy0i5psGtX0"/>
                  </Button>
                </div>
                <div className="flex items-center space-x-1 mb-1" data-spec-id="bezrfbXNJtq1VvTS">
                  <Mail className="h-4 w-4 text-gray-500" data-spec-id="dlLjKiL6XJBjT4Yc"/>
                  <p className="text-sm text-gray-600" data-spec-id="R576XpkejFUbJvMU">{user.email}</p>
                </div>
                <div className="flex items-center space-x-1" data-spec-id="NHrCQXDNq0GcUjM2">
                  <Phone className="h-4 w-4 text-gray-500" data-spec-id="KPTcsAJ4OyMcsCRB"/>
                  <p className="text-sm text-gray-600" data-spec-id="bvb8KVCO1yLokM81">{user.phone}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200" data-spec-id="Bj2OAhursxC4Xjef">
              <div className="text-center" data-spec-id="d17xTaAIJnYa2d9x">
                <p className="text-2xl font-bold text-green-600" data-spec-id="YqKB1xKeKihx6eTf">{user.totalOrders}</p>
                <p className="text-xs text-gray-600" data-spec-id="K7gYqBLsdtqxWpHP">Total Orders</p>
              </div>
              <div className="text-center" data-spec-id="u5VIwZE8FEoaKkRj">
                <p className="text-2xl font-bold text-yellow-500" data-spec-id="ddN7REAbfkLIGWui">{user.loyaltyPoints}</p>
                <p className="text-xs text-gray-600" data-spec-id="uNYNDdEeAHez74CA">Loyalty Points</p>
              </div>
              <div className="text-center" data-spec-id="urJLiARXZObpCRDT">
                <div className="flex items-center justify-center" data-spec-id="o3k0ah3kGKWzbqQk">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" data-spec-id="6wilVXWEdowksuIh"/>
                  <span className="text-lg font-bold text-gray-700 ml-1" data-spec-id="AAbobpXYaQJe4L4y">4.9</span>
                </div>
                <p className="text-xs text-gray-600" data-spec-id="CqVW5DbcmYzd9XF4">Customer Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {}
        <Card className="bg-gradient-to-r from-green-600 to-green-700 text-white mb-6" data-spec-id="loyalty-card">
          <CardContent className="p-4" data-spec-id="7zcPkk4rfILCF4ds">
            <div className="flex items-center justify-between" data-spec-id="tT2kDBLQIhC5ILvD">
              <div data-spec-id="rXgIVl1CwHWrvBcB">
                <h3 className="font-bold text-lg" data-spec-id="GmNBJvdpD1f1dHto">Bodija Gold Member</h3>
                <p className="text-green-100 text-sm" data-spec-id="3QN6WEq8EXpPPgzs">Member since {user.memberSince}</p>
              </div>
              <Gift className="h-8 w-8 text-green-200" data-spec-id="NKHCUjYkcDxZ9iqm"/>
            </div>
            <div className="mt-3" data-spec-id="Xj6wPDHnKqHe2dY6">
              <p className="text-sm text-green-100 mb-1" data-spec-id="Zl7tiIvAs4wkNpu1">Points to next reward: 250</p>
              <div className="w-full bg-green-700 rounded-full h-2" data-spec-id="hdNL7nXOPayROawi">
                <div className="bg-green-300 h-2 rounded-full w-4/5" data-spec-id="c7Ny1pomH6p6uKep"></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {}
        <div className="mb-6" data-spec-id="recent-orders-profile">
          <div className="flex items-center justify-between mb-3" data-spec-id="Ddxpga3bnKdPy6CG">
            <h2 className="text-lg font-bold text-gray-800" data-spec-id="GMmxKdgF4C4JhQV1">Recent Orders</h2>
            <Button variant="ghost" size="sm" className="text-green-600" data-spec-id="view-all-orders">
              View All
            </Button>
          </div>
          <div className="space-y-3" data-spec-id="VC50pryZv6hChWFJ">
            {recentOrders.slice(0, 2).map((order)=>(<Card key={order.id} className="bg-white/90 backdrop-blur border-green-200" data-spec-id={`recent-order-${order.id}`}>
                <CardContent className="p-4" data-spec-id="bB56nBgvbErByUk3">
                  <div className="flex items-center justify-between" data-spec-id="5ytGCaUT6s705It6">
                    <div data-spec-id="4MMBGffzw1mw3AJ8">
                      <p className="font-semibold text-gray-800" data-spec-id="tbvy1Tguc1iBeaG0">Order #{order.id}</p>
                      <p className="text-sm text-gray-600" data-spec-id="h0EejnQv2yz07c8K">{order.items} items • ₦{order.total.toLocaleString()}</p>
                      <p className="text-xs text-gray-500" data-spec-id="rL9dh0AIOgWGao3e">{order.date}</p>
                    </div>
                    <Badge className="bg-green-100 text-green-700" data-spec-id="TPi5VVAL2NK4oDq1">{order.status}</Badge>
                  </div>
                </CardContent>
              </Card>))}
          </div>
        </div>

        {}
        <div className="space-y-2 mb-6" data-spec-id="profile-menu">
          {menuItems.map((item, index)=>(<Card key={index} className="bg-white/90 backdrop-blur border-green-200 cursor-pointer hover:shadow-md transition-all duration-200" onClick={item.action} data-spec-id={`menu-item-${index}`}>
              <CardContent className="p-4" data-spec-id="qrfoJdWiyTMMlpYJ">
                <div className="flex items-center justify-between" data-spec-id="KBO3N4CXcNt5WXef">
                  <div className="flex items-center space-x-3" data-spec-id="15mUqob5iS8gsLyu">
                    <item.icon className="h-5 w-5 text-gray-600"/>
                    <span className="text-gray-800" data-spec-id="Znt6Jpr1u2Q7sEaH">{item.label}</span>
                  </div>
                  <div className="flex items-center space-x-2" data-spec-id="RqAxbau36AkoVWuY">
                    {item.badge && (<Badge className="bg-red-100 text-red-600 text-xs" data-spec-id="P0ScSxRNPCl2WGDi">{item.badge}</Badge>)}
                    <ChevronRight className="h-4 w-4 text-gray-400" data-spec-id="j7jNSepx2DfuzItH"/>
                  </div>
                </div>
              </CardContent>
            </Card>))}
        </div>

        {}
        <Card className="bg-white/90 backdrop-blur border-red-200" data-spec-id="logout-section">
          <CardContent className="p-4" data-spec-id="6wRXeBYwJF725Pu6">
            <Button variant="ghost" className="w-full justify-start text-red-600 hover:bg-red-50" data-spec-id="logout-button">
              <LogOut className="h-5 w-5 mr-3" data-spec-id="JpWD8H2SBUO36b7H"/>
              Sign Out
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>);
};
export default ProfileScreen;
