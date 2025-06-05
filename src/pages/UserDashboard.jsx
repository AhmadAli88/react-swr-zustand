import useAuthStore from '@/store/authStore';
import { useProfile } from '@/hooks/useSWR';

export default function UserDashboard() {
  const user = useAuthStore((state) => state.user?.data);
  const { profile, isLoading: profileLoading } = useProfile();
  console.log("profile", profile);
  // const { data: notifications, isLoading: notificationsLoading } = useNotifications();
  
  return (
    <div className="p-6 bg-gray-50 min-h-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">User Dashboard</h1>
        <p className="text-gray-600 mt-2">Hello, {user?.firstName || 'User'}! Here's your overview.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">My Profile</h3>
          <p className="text-sm text-gray-600 mb-4">Manage your account settings</p>
          {profileLoading ? (
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          ) : (
            <div className="space-y-1">
                <p className="text-sm"><span className="font-medium">Name:</span> {profile?.data?.firstName || user?.firstName}</p>
              <p className="text-sm"><span className="font-medium">Email:</span> {profile?.email || user?.email}</p>
              <p className="text-sm"><span className="font-medium">Role:</span> {profile?.userRole || user?.userRole}</p>
            </div>
          )}
          <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
            View Profile
          </button>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">My Tasks</h3>
          <p className="text-3xl font-bold text-orange-600 mb-2">8</p>
          <p className="text-sm text-gray-500">Pending tasks</p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Notifications</h3>
          {/* {notificationsLoading ? ( */}
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
            </div>
          {/* ) : (
            <>
              <p className="text-3xl font-bold text-red-600 mb-2">{notifications?.unread || 3}</p>
              <p className="text-sm text-gray-500">Unread messages</p>
            </>
          )} */}
        </div>
      </div>
    </div>
  );
}
